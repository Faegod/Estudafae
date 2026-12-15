import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import {
  modules,
  catalog,
  activeModules,
  progressOf,
  resume,
  lessons,
  resources,
  schedule,
  score,
  average,
  weaknesses,
  decode,
  empty,
  shuffle,
  num,
  aula,
  key,
  type Question,
  type Attempt,
  type Progress,
  type Schedule,
} from "../src/lib";
import bank from "../src/data/questions.json";

const ids = lessons.map((l) => l.id);
const questions: Record<string, Question[]> = bank;
const folder = "src/content/docs/aulas";
const text = (s: string) => expect(s).toMatch(/\S/);
function unique(values: string[]) {
  const seen = new Set<string>();
  for (const raw of values) {
    text(raw);
    const k = raw
      .normalize("NFKC")
      .trim()
      .toLocaleLowerCase("pt-BR")
      .replace(/\s+/g, " ");
    expect(seen.has(k), "Duplicado: " + raw).toBe(false);
    seen.add(k);
  }
}

describe("Catálogo e publicação", () => {
  it("mantém 12 módulos e pré-requisitos que apontam para aulas anteriores", () => {
    expect(modules).toHaveLength(12);
    unique(modules.map((m) => m.title));
    const known = new Set<string>();
    modules.forEach((m, i) => {
      text(m.requires);
      for (const ref of m.requires.match(/\b\d{2}\b/g) ?? []) {
        expect(+ref).toBeGreaterThan(0);
        expect(+ref).toBeLessThanOrEqual(i);
      }
      expect(m.skills.length).toBeGreaterThan(0);
      unique(m.skills);
      expect(m.lessons.length).toBeGreaterThan(0);
      unique(m.lessons.map((l) => l.title));
      m.lessons.forEach((l, j) => {
        text(l.goal);
        text(l.requires);
        for (const ref of l.requires.match(/\b\d{2}\.\d{2}\b/g) ?? []) {
          expect(known.has(ref), l.title + " requer " + ref).toBe(true);
        }
        known.add(num(i + 1) + "." + num(j + 1));
      });
    });
  });
  it("publica as doze aulas com um MDX, recursos e banco correspondentes", () => {
    expect(ids).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
    ]);
    expect(activeModules.map((m) => m.moduleId)).toEqual(["01", "02"]);
    expect(catalog.flatMap((m) => m.entries)).toHaveLength(72);
    expect(lessons.map((l) => l.ref)).toEqual([
      "01.01",
      "01.02",
      "01.03",
      "01.04",
      "01.05",
      "01.06",
      "02.01",
      "02.02",
      "02.03",
      "02.04",
      "02.05",
      "02.06",
    ]);
    expect(
      catalog
        .slice(2)
        .flatMap((m) => m.entries)
        .every((e) => !e.available && e.id === null),
    ).toBe(true);
    expect(Object.keys(resources).sort()).toEqual(ids);
    expect(Object.keys(questions).sort()).toEqual(ids);
    expect(
      readdirSync(folder)
        .filter((f) => f.endsWith(".mdx"))
        .sort(),
    ).toEqual(ids.map((id) => id + ".mdx"));
  });
  it("não repete enunciados, inclusive entre aulas", () => {
    unique(
      Object.values(questions)
        .flat()
        .map((item) => item.q),
    );
  });
  for (const { id, title } of lessons) {
    it(
      id +
        " · título, estrutura didática, diagrama e exercício com comandos comentados",
      () => {
        const mdx = readFileSync(folder + "/" + id + ".mdx", "utf8").replaceAll(
          "\r\n",
          "\n",
        );
        expect(mdx.startsWith("---\n")).toBe(true);
        expect(mdx.split("\n---\n")[0]).toContain('title: "' + title + '"');
        for (const h of [
          "Objetivos de aprendizagem",
          "Pré-requisitos",
          "Laboratório prático",
          "Erros comuns",
          "Resumo",
        ]) {
          expect(mdx.split("\n## " + h + "\n"), h).toHaveLength(2);
        }
        expect(mdx).toMatch(/^```mermaid\b[\s\S]+?^```$/m);
        const lab = mdx.split("## Laboratório prático")[1].split("\n## ")[0];
        expect(lab).toMatch(
          /^```\w+[^\n]*\n[\s\S]*?^# .+\n[^#\n]+[\s\S]*?^```$/m,
        );
        expect(aula(id, "laboratório-prático")).toBe(
          import.meta.env.BASE_URL.replace(/\/$/, "") +
            "/aulas/" +
            id +
            "/#laboratório-prático",
        );
      },
    );
    it(
      id +
        " · glossário bilíngue, flashcards e referências HTTPS sem credenciais",
      () => {
        const { lab, glossary, cards, sources } = resources[id];
        text(lab);
        for (const rows of [glossary, cards, sources]) {
          expect(rows.length).toBeGreaterThanOrEqual(rows === sources ? 1 : 5);
          unique(rows.map((row) => row[0]));
          for (const row of rows) {
            expect(row).toHaveLength(rows === glossary ? 3 : 2);
            row.forEach(text);
          }
        }
        unique(sources.map((row) => row[1]));
        for (const [, url] of sources) {
          const link = new URL(url);
          expect(link.protocol).toBe("https:");
          expect(link.hostname).toContain(".");
          expect(link.username + link.password).toBe("");
          expect(url).not.toMatch(/\s/);
        }
      },
    );
    it(
      id +
        " · pelo menos 20 questões, quatro alternativas e correção comentada",
      () => {
        expect(questions[id].length).toBeGreaterThanOrEqual(20);
        for (const { q, a, why, topic } of questions[id]) {
          text(q);
          text(topic);
          text(why);
          expect(a, q).toHaveLength(4);
          unique(a);
          expect(why).not.toBe(a[0]);
        }
      },
    );
  }
});

const now = 1_800_000_000_000;
function attempt(correct: number, id = "01"): Attempt {
  return {
    id,
    date: now,
    answers: questions[id]
      .slice(0, 10)
      .map((q, i) => ({ ...q, choice: q.a[Number(i >= correct)] })),
  };
}
describe("Avaliação e revisão", () => {
  it("calcula notas de zero a cem e diferencia nenhuma prova de média zero", () => {
    for (let i = 0; i <= 10; i++) expect(score(attempt(i))).toBe(i * 10);
    expect(average([])).toBe("—");
    expect(average([attempt(0)])).toBe("0%");
    expect(average([attempt(7), attempt(9)])).toBe("80%");
    expect(average([attempt(10), attempt(8), attempt(5, "02")])).toBe("77%");
  });
  it("embaralha sem modificar o gabarito nem repetir questões", () => {
    const original = structuredClone(questions["01"]);
    const rng = vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      const randomized = shuffle(questions["01"]);
      expect(randomized).not.toEqual(original);
      expect(questions["01"]).toEqual(original);
      expect(new Set(randomized)).toEqual(new Set(questions["01"]));
      unique(randomized.slice(0, 10).map((q) => q.q));
      for (const { a } of randomized) expect(shuffle(a).at(-1)).toBe(a[0]);
    } finally {
      rng.mockRestore();
    }
  });
  it("retira um erro corrigido, preserva outras aulas e registra recaídas", () => {
    expect(weaknesses([])).toEqual([]);
    const misses = [attempt(8), attempt(8), attempt(9, "02")];
    expect(weaknesses(misses)).toHaveLength(3);
    const fixed = [...misses, attempt(10)];
    expect(weaknesses(fixed).map((a) => a.id)).toEqual(["02"]);
    expect(weaknesses([...fixed, attempt(9)]).map((a) => a.q)).toContain(
      questions["01"][9].q,
    );
  });
  it("espaça acertos, limita o intervalo e reinicia em dez minutos após erro", () => {
    let current: Schedule | undefined;
    [1, 3, 7, 14, 30, 60, 60].forEach((days, i) => {
      current = schedule(current, true, now);
      expect(current).toEqual({
        level: Math.min(i + 1, 6),
        due: now + days * 86_400_000,
      });
    });
    const reset = schedule(current, false, now);
    expect(reset).toEqual({ level: 0, due: now + 600_000 });
    expect(schedule(reset, true, now)).toEqual(schedule(undefined, true, now));
  });
});

const state: Progress = {
  version: 1,
  last: "04",
  done: ["01"],
  stars: ["02"],
  notes: { "06": "Tensão e corrente\nV = RI" },
  reviews: { "06-0": schedule(undefined, true, now) },
  history: [attempt(8)],
};
describe("Persistência e portabilidade", () => {
  it("reimporta o estado inicial e um progresso completo sem perda de informação", () => {
    for (const p of [empty, state])
      expect(decode(JSON.stringify(p))).toEqual(p);
  });
  it("rejeita JSON inválido, versões desconhecidas, referências órfãs e tipos incorretos", () => {
    for (const s of ["null", "{", "[]", "{}"])
      expect(() => decode(s)).toThrow();
    for (const changes of [
      { version: 2 },
      { last: "00" },
      { done: ["01", "01"] },
      { stars: ["99"] },
      { done: null },
      { notes: { "00": "ABC" } },
      { notes: { "01": 42 } },
      { notes: [] },
      { reviews: { "01-999": { level: 1, due: now } } },
      { reviews: { "06-0": { level: 7, due: now } } },
      { reviews: { "06-0": { level: 2, due: -1 } } },
      { history: {} },
    ])
      expect(() => decode(JSON.stringify({ ...state, ...changes }))).toThrow();
  });
  it("rejeita tentativas incompletas e respostas malformadas", () => {
    const t = attempt(6);
    for (const change of [
      { id: "42" },
      { date: 0 },
      { answers: t.answers.slice(1) },
    ]) {
      expect(() =>
        decode(JSON.stringify({ ...state, history: [{ ...t, ...change }] })),
      ).toThrow();
    }
    for (const change of [
      { a: ["a", "a", "c", "d"] },
      { choice: "fora da lista" },
      { topic: false },
      { why: null },
      { a: t.answers[0].a.slice(0, 3) },
    ]) {
      const invalid = attempt(10);
      Object.assign(invalid.answers[0], change);
      expect(() =>
        decode(JSON.stringify({ ...state, history: [invalid] })),
      ).toThrow();
    }
  });
  it("restaura a sessão antes de alterar favoritos, avisa sobre falha de gravação e recupera o estado", async () => {
    const browser = new EventTarget();
    const updates = vi.fn();
    browser.addEventListener("progress-update", updates);
    const saved = new Map([[key, JSON.stringify(state)]]);
    const setItem = vi.fn((k: string, v: string) => saved.set(k, v));
    const dataset: Record<string, string> = {};
    vi.stubGlobal("window", browser);
    vi.stubGlobal("document", { documentElement: { dataset } });
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => saved.get(k),
      setItem,
    });
    try {
      const { save, toggle } = await import("../src/store");
      save({ stars: toggle(state.stars, "01") });
      expect(decode(saved.get(key)!)).toEqual({
        ...state,
        stars: ["02", "01"],
      });
      setItem.mockImplementationOnce(() => {
        throw Error("QuotaExceededError");
      });
      save({ done: ["01", "02"] });
      expect(dataset.storage).toBe("error");
      expect(decode(saved.get(key)!).done).toEqual(["01"]);
      save({ stars: toggle(["02", "01"], "01") });
      expect(dataset.storage).toBeUndefined();
      expect(decode(saved.get(key)!)).toEqual({ ...state, done: ["01", "02"] });
      expect(updates).toHaveBeenCalledTimes(3);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe("Transição de Fundamentos para Redes", () => {
  it("preserva o export v1, os cartões e as notas dos dois módulos", () => {
    const imported = decode(JSON.stringify(state));
    const combined = decode(
      JSON.stringify({
        ...imported,
        last: "08",
        done: [...imported.done, "07"],
        stars: [...imported.stars, "10"],
        notes: { ...imported.notes, "08": "VLAN 10" },
        history: [...imported.history, attempt(6, "08")],
        reviews: {
          ...imported.reviews,
          "10-2": schedule(undefined, false, now),
        },
      }),
    );
    expect(combined.history[0]).toEqual(state.history[0]);
    expect(combined.notes).toEqual({
      "06": state.notes["06"],
      "08": "VLAN 10",
    });
    expect(combined.stars).toEqual(["02", "10"]);
    expect(combined.reviews["06-0"]).toEqual(state.reviews["06-0"]);
    expect(average(combined.history)).toBe("70%");
    expect(
      activeModules.map((m) =>
        average(
          combined.history.filter((t) =>
            m.available.some((l) => l.id === t.id),
          ),
        ),
      ),
    ).toEqual(["80%", "60%"]);
    expect(
      activeModules.map((m) => progressOf(m.available, combined.done).count),
    ).toEqual([1, 1]);
    expect(
      activeModules.map((m) => progressOf(m.available, imported.done).count),
    ).toEqual([1, 0]);
  });
  it("retoma a última aula, avança pela fronteira e recupera pendências", () => {
    expect(resume("", []).id).toBe("01");
    expect(resume("09", []).id).toBe("09");
    expect(resume("09", ["09"]).id).toBe("10");
    expect(resume("06", ids.slice(0, 6)).id).toBe("07");
    expect(resume("12", ids.slice(1)).id).toBe("01");
    expect(resume("12", ids).id).toBe("12");
  });
  for (const id of ids.slice(6)) {
    it(
      id + " · conserva o gabarito nas 24 ordens das quatro alternativas",
      () => {
        function orders(a: string[]): string[][] {
          return a.length
            ? a.flatMap((item) =>
                orders(a.filter((x) => x !== item)).map((row) => [
                  item,
                  ...row,
                ]),
              )
            : [[]];
        }
        for (const q of questions[id]) {
          const permutations = orders(q.a);
          expect(permutations).toHaveLength(24);
          for (const options of permutations) {
            const results = options.map((choice) =>
              score({ id, date: now, answers: [{ ...q, choice }] }),
            );
            expect(results).toEqual(
              options.map((x) => (x === q.a[0] ? 100 : 0)),
            );
          }
        }
      },
    );
  }
});
