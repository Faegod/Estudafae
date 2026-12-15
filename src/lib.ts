import modules from "./data/curriculum.json";
export { modules };
export const num = (i: number) => String(i).padStart(2, "0");
// As chaves de armazenamento e as rotas são independentes da posição na grade.
const published: Record<string, string> = {
  "01.01": "01",
  "01.02": "02",
  "01.03": "03",
  "01.04": "04",
  "01.05": "05",
  "01.06": "06",
  "02.01": "07",
  "02.02": "08",
  "02.03": "09",
  "02.04": "10",
  "02.05": "11",
  "02.06": "12",
};
export const catalog = modules.map((m, i) => {
  const moduleId = num(i + 1);
  const entries = m.lessons.map((item, j) => {
    const local = num(j + 1);
    const ref = moduleId + "." + local;
    const id = published[ref] || null;
    return { ...item, moduleId, local, ref, id, available: !!id };
  });
  const available = entries.filter(
    (l): l is typeof l & { id: string } => l.id !== null,
  );
  return { ...m, moduleId, entries, available };
});
export const activeModules = catalog.filter((m) => m.available.length);
export const lessons = catalog.flatMap((m) => m.available);
export function progressOf(list: typeof lessons, done: string[]) {
  const count = list.filter((l) => done.includes(l.id)).length;
  return {
    count,
    total: list.length,
    percent: list.length ? Math.round((count * 100) / list.length) : 0,
  };
}
export function resume(last: string, done: string[]) {
  const current = lessons.findIndex((l) => l.id === last);
  const order =
    current < 0
      ? lessons
      : [...lessons.slice(current), ...lessons.slice(0, current)];
  return order.find((l) => !done.includes(l.id)) || order[0];
}
export type Resource = {
  glossary: string[][];
  cards: string[][];
  sources: string[][];
  lab: string;
};
export const resources: Record<string, Resource> = Object.fromEntries(
  Object.entries(
    import.meta.glob<Resource>("./data/[0-9][0-9].json", {
      eager: true,
      import: "default",
    }),
  ).map(([path, data]) => [path.slice(-7, -5), data]),
);
export const href = (path = "") =>
  import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + (path ? path + "/" : "");
export const aula = (id: string, anchor = "") =>
  href("aulas/" + id) + (anchor ? "#" + anchor : "");
export const lesson = (id: string) => lessons.find((l) => l.id === id)!;
export type Question = { q: string; a: string[]; why: string; topic: string };
export type Answer = Question & { choice: string };
export type Attempt = { id: string; date: number; answers: Answer[] };
export const score = (t: Attempt) =>
  Math.round(
    (t.answers.filter((a) => a.a[0] === a.choice).length / t.answers.length) *
      100,
  );
export const average = (ts: Attempt[]) =>
  ts.length
    ? Math.round(ts.reduce((n, t) => n + score(t), 0) / ts.length) + "%"
    : "—";
export function shuffle<T>(arr: T[]) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export type Schedule = { level: number; due: number };
export function schedule(
  current: Schedule | undefined,
  ok: boolean,
  now = Date.now(),
) {
  const level = ok ? Math.min((current?.level || 0) + 1, 6) : 0;
  return {
    level,
    due: now + [10 / 1440, 1, 3, 7, 14, 30, 60][level] * 86400000,
  };
}
export type Progress = {
  version: 1;
  last: string;
  done: string[];
  stars: string[];
  notes: Record<string, string>;
  history: Attempt[];
  reviews: Record<string, Schedule>;
};
export const empty: Progress = {
  version: 1,
  last: "",
  done: [],
  stars: [],
  notes: {},
  history: [],
  reviews: {},
};
export const key = "it-academy:1";
const isString = (s: unknown) => typeof s === "string";
const validId = (id: string) => !!lesson(id);
const record = (r: unknown) =>
  !!r && typeof r === "object" && !Array.isArray(r);
const date = (n: number) => Number.isSafeInteger(n) && n > 0 && n < 8.64e15;
export function decode(s: string): Progress {
  const x = JSON.parse(s) as Progress;
  if (
    !record(x) ||
    x.version !== 1 ||
    (x.last !== "" && !validId(x.last)) ||
    ![x.done, x.stars].every(
      (a) =>
        Array.isArray(a) && a.every(validId) && new Set(a).size === a.length,
    ) ||
    !record(x.notes) ||
    !Object.entries(x.notes).every(([k, v]) => validId(k) && isString(v)) ||
    !record(x.reviews) ||
    !Object.entries(x.reviews).every(
      ([k, r]) =>
        /^\d{2}-\d+$/.test(k) &&
        !!resources[k.slice(0, 2)]?.cards[Number(k.slice(3))] &&
        Number.isInteger(r.level) &&
        r.level >= 0 &&
        r.level <= 6 &&
        date(r.due),
    ) ||
    !Array.isArray(x.history) ||
    !x.history.every(
      (t) =>
        validId(t.id) &&
        date(t.date) &&
        Array.isArray(t.answers) &&
        t.answers.length === 10 &&
        t.answers.every(
          (a) =>
            [a.q, a.topic, a.why, a.choice].every(isString) &&
            Array.isArray(a.a) &&
            a.a.length === 4 &&
            a.a.every(isString) &&
            new Set(a.a).size === 4 &&
            a.a.includes(a.choice),
        ),
    )
  )
    throw Error("Dados incompatíveis");
  return x;
}
export function weaknesses(history: Attempt[]) {
  const last = new Map<string, Answer & { id: string }>();
  for (const t of history)
    for (const a of t.answers) last.set(t.id + a.q, { ...a, id: t.id });
  return [...last.values()].filter((a) => a.choice !== a.a[0]);
}
