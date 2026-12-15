import { useState } from "react";
import {
  aula,
  average,
  decode,
  href,
  lesson,
  lessons,
  catalog,
  activeModules,
  progressOf,
  resources,
  score,
  weaknesses,
  type Progress,
} from "../lib";
import { save, useProgress, useReady } from "../store";
import {
  ExamResult,
  Flashcard,
  GlossaryTerm,
  SourceReference,
  ComparisonTable,
} from "./Education";
import { simulators } from "./InteractiveSimulator";
import { ChevronRight } from "lucide-react";
function Backup() {
  const p = useProgress();
  const ready = useReady();
  const [msg, set] = useState(""),
    [incoming, preview] = useState<Progress>();
  return (
    <section className="panel">
      <h2>Progresso local</h2>
      <p>
        Suas anotações, tentativas, favoritos e cartões ficam neste navegador.
        Baixe uma cópia antes de trocar de aparelho ou limpar os dados do site.
        Guarde o arquivo em local privado.
      </p>
      <button
        disabled={!ready}
        className="btn"
        onClick={() => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(
            new Blob([JSON.stringify(p)], { type: "application/json" }),
          );
          a.download = "it-academy.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }}
      >
        Exportar JSON
      </button>
      <h3>Importar uma cópia</h3>
      <input
        aria-label="Importar JSON"
        type="file"
        disabled={!ready}
        accept=".json"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          e.target.value = "";
          preview(undefined);
          try {
            const data = decode(await file.text());
            preview(data);
            set(
              data.done.length +
                " aulas concluídas e " +
                data.history.length +
                " provas. A importação substitui os dados atuais.",
            );
          } catch {
            set("Arquivo inválido. Seus dados foram preservados.");
          }
        }}
      />
      <p role="status">{msg}</p>
      {incoming && (
        <div className="actions">
          <button
            className="btn"
            onClick={() => {
              save(incoming);
              preview(undefined);
              set("Dados importados.");
            }}
          >
            Substituir meus dados
          </button>
          <button
            className="btn secondary"
            onClick={() => {
              preview(undefined);
              set("");
            }}
          >
            Cancelar
          </button>
        </div>
      )}
    </section>
  );
}
export default function Directory({
  page,
  title,
}: {
  page: string;
  title: string;
}) {
  const { done, history, notes, stars } = useProgress();
  const errors = weaknesses(history);
  const personal = lessons.filter((l) =>
    page === "anotacoes" ? notes[l.id]?.trim() : stars.includes(l.id),
  );
  const jump = (id: string, name: string, anchor = "") => (
    <a key={id + anchor} className="entry" href={aula(id, anchor)}>
      <small>Aula {lesson(id).ref}</small>
      <span>{name}</span>
      <ChevronRight size={17} />
    </a>
  );
  return (
    <div className="directory">
      <h1 id="_top">{title}</h1>
      {page === "curriculo" && (
        <>
          <p>
            {catalog.length} módulos ·{" "}
            {catalog.flatMap((m) => m.entries).length} aulas na grade ·{" "}
            {lessons.length} disponíveis
          </p>
          <div className="road">
            {catalog.map((m) => (
              <details
                id={"m" + m.moduleId}
                key={m.moduleId}
                open={m.available.length > 0}
              >
                <summary>
                  <span>{m.moduleId}</span>
                  <strong>{m.title}</strong>
                  <small>
                    {m.available.length
                      ? progressOf(m.available, done).count +
                        " de " +
                        m.available.length +
                        " concluídas"
                      : "Planejado"}
                  </small>
                  <ChevronRight size={18} />
                </summary>
                <p>
                  <b>Pré-requisitos</b> · {m.requires}
                </p>
                <p>
                  <b>Competências</b> · {m.skills.join(" · ")}
                </p>
                {m.entries.map((l) => (
                  <section key={l.title}>
                    <b>
                      {l.ref}{" "}
                      {l.id ? <a href={aula(l.id)}>{l.title}</a> : l.title}
                    </b>
                    <p>{l.goal}</p>
                    <small>Pré-requisitos · {l.requires}</small>
                  </section>
                ))}
              </details>
            ))}
          </div>
        </>
      )}
      {page === "dados" && <Backup />}
      {page === "desempenho" && (
        <>
          <p>
            Média geral <b>{average(history)}</b> · {done.length} de{" "}
            {lessons.length} aulas concluídas
          </p>
          {activeModules.map((m) => {
            const attempts = history.filter(
              (t) => lesson(t.id).moduleId === m.moduleId,
            );
            return (
              <section key={m.moduleId}>
                <h2>
                  {m.moduleId} · {m.title}
                </h2>
                <p>
                  Média do módulo <b>{average(attempts)}</b> ·{" "}
                  {progressOf(m.available, done).count} de {m.available.length}{" "}
                  aulas concluídas
                </p>
                <ComparisonTable
                  headers={["Aula", "Provas", "Média", "Última"]}
                  rows={m.available.map((l) => {
                    const ts = attempts.filter((t) => t.id === l.id);
                    return [
                      l.title,
                      String(ts.length),
                      average(ts),
                      ts.length ? score(ts[ts.length - 1]) + "%" : "—",
                    ];
                  })}
                />
              </section>
            );
          })}
          <h2>Histórico de provas</h2>
          {!history.length && (
            <a href={href("provas")}>Fazer a primeira avaliação</a>
          )}
          {history
            .slice()
            .reverse()
            .map((t, i) => (
              <details key={i}>
                <summary>
                  Aula {lesson(t.id).ref} ·{" "}
                  {new Date(t.date).toLocaleString("pt-BR")} · {score(t)}%
                </summary>
                <ExamResult t={t} />
              </details>
            ))}
        </>
      )}
      {page === "revisao" && (
        <>
          <h2>Flashcards</h2>
          <p>
            Os acertos voltam em 1, 3, 7, 14, 30 e depois 60 dias. Se precisar
            rever, o intervalo volta a 10 minutos.
          </p>
          <Flashcard />
          <h2>Pontos para revisar ({errors.length})</h2>
          <p>
            Questões erradas saem desta lista quando você volta a acertá-las em
            outra tentativa.
          </p>
          {errors
            .sort(
              (a, b) =>
                a.id.localeCompare(b.id) || a.topic.localeCompare(b.topic),
            )
            .map((a, i) => (
              <details key={i}>
                <summary>
                  Aula {lesson(a.id).ref} · {a.topic} · {a.q}
                </summary>
                <p>Você escolheu {a.choice}.</p>
                <p>
                  <b>{a.a[0]}</b> · {a.why}
                </p>
                <a href={aula(a.id)}>Revisar {lesson(a.id).title}</a>
              </details>
            ))}
        </>
      )}
      {["favoritos", "anotacoes"].includes(page) &&
        (personal.length ? (
          personal.map((l) => (
            <section key={l.id}>
              {jump(l.id, l.title, page === "anotacoes" ? "anotacoes" : "")}
              {page === "anotacoes" && <p className="note">{notes[l.id]}</p>}
            </section>
          ))
        ) : (
          <p>
            {page === "favoritos"
              ? "Use o marcador no topo da aula para salvá-la."
              : "Escreva na seção Anotações de uma aula para encontrá-las aqui."}{" "}
            <a href={href("curriculo")}>Explorar aulas</a>
          </p>
        ))}
      {page === "glossario" && (
        <dl>
          {Object.values(resources)
            .flatMap((r) => r.glossary)
            .sort((a, b) => a[0].localeCompare(b[0], "pt-BR"))
            .map((term, i) => (
              <GlossaryTerm key={i} term={term} />
            ))}
        </dl>
      )}
      {page === "referencias" &&
        lessons.map((l) => (
          <section key={l.id}>
            <h2>
              {l.ref} · {l.title}
            </h2>
            <ul>
              {resources[l.id]?.sources.map((pair) => (
                <SourceReference key={pair[1]} pair={pair} />
              ))}
            </ul>
          </section>
        ))}
      {page === "laboratorios" &&
        lessons.map((l) =>
          jump(l.id, resources[l.id]?.lab, "laboratório-prático"),
        )}
      {page === "simuladores" &&
        lessons.flatMap((l) =>
          simulators[l.id].map((name, i) =>
            jump(l.id, name, "sim-" + l.id + "-" + (i + 1)),
          ),
        )}
      {page === "provas" && (
        <>
          <p>
            Cada tentativa tem dez questões. Busque 80% de acertos e consulte
            seu <a href={href("desempenho")}>histórico</a> para acompanhar a
            evolução.
          </p>
          {lessons.map((l) => jump(l.id, l.title, "avaliacao"))}
        </>
      )}
    </div>
  );
}
