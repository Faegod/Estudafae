import { useEffect, useState, type ReactNode } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import {
  aula,
  href,
  lesson,
  lessons,
  resources,
  score,
  schedule,
  shuffle,
  type Question,
  type Attempt,
} from "../lib";
import { useProgress, toggle, save, useReady } from "../store";
export function LessonHeader({ id }: { id: string }) {
  const ready = useReady();
  const { stars } = useProgress();
  useEffect(() => save({ last: id }), [id]);
  const on = stars.includes(id);
  const { moduleId, local } = lesson(id);
  return (
    <header className="lesson-head">
      <div className="between">
        <span className="eyebrow">
          <a href={href("curriculo") + "#m" + moduleId}>Módulo {moduleId}</a>{" "}
          <ChevronRight size={15} /> Aula {local}
        </span>
        <button
          className="icon"
          title="Favoritar"
          disabled={!ready}
          aria-label="Favoritar"
          aria-pressed={on}
          onClick={() => save({ stars: toggle(stars, id) })}
        >
          {on ? <BookmarkCheck /> : <Bookmark />}
        </button>
      </div>
      <h1 id="_top">{lesson(id).title}</h1>
    </header>
  );
}
type Block = { children: ReactNode };
export const LearningObjectives = ({ children }: Block) => (
  <div className="objectives">{children}</div>
);
export const ConceptCard = ({ children }: Block) => (
  <aside className="concept">{children}</aside>
);
export const TechnicalDiagram = ({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) => (
  <figure className="technical">
    <img src={src} alt={alt} />
    <figcaption>{alt}</figcaption>
  </figure>
);
export const ComparisonTable = ({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) => (
  <div className="wide">
    <table>
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
export const CommandBlock = ({ children }: Block) => (
  <pre className="command">
    <code>{children}</code>
  </pre>
);
export const TerminalDemo = ({
  command,
  output,
}: {
  command: string;
  output: string;
}) => (
  <figure>
    <CommandBlock>{command}</CommandBlock>
    <figcaption>Saída esperada</figcaption>
    <pre>{output}</pre>
  </figure>
);
export const TroubleshootingCase = ({ children }: Block) => (
  <section className="case">{children}</section>
);
export const PracticalLab = ({ children }: Block) => (
  <section className="lab">{children}</section>
);
export const SourceReference = ({ pair }: { pair: string[] }) => (
  <li>
    <a href={pair[1]}>{pair[0]}</a>
  </li>
);
export const GlossaryTerm = ({ term }: { term: string[] }) => (
  <div>
    <dt>
      {term[0]} <em lang="en">{term[1]}</em>
    </dt>
    <dd> {term[2]}</dd>
  </div>
);
export function ExamResult({ t }: { t: Attempt }) {
  const pct = score(t);
  return (
    <div className="result">
      <h3 tabIndex={-1}>
        {pct}% de acertos · {pct / 10} de 10
      </h3>
      <p>
        {pct >= 80
          ? "Meta de domínio alcançada."
          : "A meta sugerida é 80%. Você pode seguir estudando e retomar os pontos abaixo."}{" "}
        <a href={href("revisao")}>Abrir revisão</a>
      </p>
      {t.answers.map((a, i) => (
        <section key={i}>
          <strong>
            {i + 1}. {a.q}
          </strong>
          <p className={a.choice === a.a[0] ? "ok" : "error"}>
            {a.choice === a.a[0] ? "Acertou" : "Errou"} · {a.choice}
          </p>
          {a.choice !== a.a[0] && (
            <p>
              Resposta correta: <b>{a.a[0]}</b>
            </p>
          )}
          {a.why}
        </section>
      ))}
    </div>
  );
}
export function Quiz({ id, bank }: { id: string; bank: Question[] }) {
  const ready = useReady();
  const { history } = useProgress();
  const [qs, setQs] = useState<(Question & { options: string[] })[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Attempt>();
  function start() {
    setQs(
      shuffle(bank)
        .slice(0, 10)
        .map((q) => ({ ...q, options: shuffle(q.a) })),
    );
    setAnswers({});
    setResult(undefined);
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(".quiz legend")?.focus(),
    );
  }
  if (!qs.length)
    return (
      <div className="panel">
        <p>
          Responda 10 questões sorteadas de um banco de {bank.length}. A meta é
          80%. O resultado não bloqueia a próxima aula.
        </p>
        <button disabled={!ready} className="btn" onClick={start}>
          Iniciar prova
        </button>
      </div>
    );
  if (result)
    return (
      <>
        <ExamResult t={result} />
        <button disabled={!ready} className="btn" onClick={start}>
          Refazer prova
        </button>
      </>
    );
  return (
    <form
      className="quiz"
      onSubmit={(e) => {
        e.preventDefault();
        const t = {
          id,
          date: Date.now(),
          answers: qs.map(({ q, a, why, topic }, i) => ({
            q,
            a,
            why,
            topic,
            choice: answers[i],
          })),
        };
        save({ history: [...history, t] });
        setResult(t);
        requestAnimationFrame(() =>
          document.querySelector<HTMLElement>(".result h3")?.focus(),
        );
      }}
    >
      {qs.map(({ q, options }, i) => (
        <fieldset key={i}>
          <legend tabIndex={-1}>
            {i + 1}. {q}
          </legend>
          {options.map((v) => (
            <label key={v}>
              <input
                type="radio"
                name={"q" + i}
                required
                checked={answers[i] === v}
                onChange={() => setAnswers({ ...answers, [i]: v })}
              />
              {v}
            </label>
          ))}
        </fieldset>
      ))}
      <div className="between">
        <span aria-live="polite">{Object.keys(answers).length} de 10</span>
        <button className="btn">Finalizar prova</button>
      </div>
    </form>
  );
}
export function Flashcard({ id }: { id?: string }) {
  const ready = useReady();
  const { reviews } = useProgress(),
    [show, reveal] = useState(false);
  const [clock, setClock] = useState(0);
  useEffect(() => {
    setClock(Date.now());
    const timer = setInterval(() => setClock(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);
  const list = lessons
    .filter((l) => !id || id === l.id)
    .flatMap(({ id: k }) =>
      resources[k].cards.map(([q, a], i) => ({ k, q, a, key: k + "-" + i })),
    )
    .sort((a, b) => (reviews[a.key]?.due || 0) - (reviews[b.key]?.due || 0));
  const due = list.filter((x) => (reviews[x.key]?.due || 0) <= clock);
  const card = due[0];
  if (!card)
    return (
      <div className="panel">
        Revisão em dia. Próximo cartão em{" "}
        {new Date(reviews[list[0].key].due).toLocaleString("pt-BR")}.
      </div>
    );
  function rate(ok: boolean) {
    save({
      reviews: { ...reviews, [card.key]: schedule(reviews[card.key], ok) },
    });
    reveal(false);
    setClock(Date.now());
  }
  return (
    <section className="panel flash" aria-live="polite">
      <small>
        Aula {lesson(card.k).ref} · {due.length} pendentes
      </small>
      <h3>{card.q}</h3>
      {show ? (
        <>
          <p>{card.a}</p>
          <div className="actions">
            <button className="btn secondary" onClick={() => rate(false)}>
              Rever em 10 min
            </button>
            <button className="btn" onClick={() => rate(true)}>
              Lembrei
            </button>
          </div>
        </>
      ) : (
        <button className="btn" disabled={!ready} onClick={() => reveal(true)}>
          Mostrar resposta
        </button>
      )}
    </section>
  );
}
export function Notes({ id }: { id: string }) {
  const ready = useReady();
  const { notes } = useProgress();
  return (
    <>
      <textarea
        disabled={!ready}
        rows={5}
        aria-label="Anotações da aula"
        placeholder="Registre uma dúvida, um comando ou uma descoberta…"
        value={notes[id] || ""}
        onChange={(e) => save({ notes: { ...notes, [id]: e.target.value } })}
      />
      <small>Salvamento automático neste navegador.</small>
    </>
  );
}
export function Finish({ id }: { id: string }) {
  const ready = useReady();
  const { done } = useProgress();
  const on = done.includes(id);
  const index = lessons.findIndex((l) => l.id === id);
  const prev = lessons[index - 1],
    next = lessons[index + 1];
  return (
    <footer className="finish">
      <button
        disabled={!ready}
        className={"btn " + (on ? "secondary" : "")}
        aria-pressed={on}
        onClick={() => save({ done: toggle(done, id) })}
      >
        <Check size={18} />
        {on ? "Aula concluída · desfazer" : "Marcar como concluída"}
      </button>
      <div className="between">
        <a href={prev ? aula(prev.id) : href("curriculo")}>
          <ArrowLeft size={16} /> {prev ? "Aula anterior" : "Currículo"}
        </a>
        <a href={next ? aula(next.id) : href("desempenho")}>
          {next ? "Próxima aula" : "Desempenho"} <ArrowRight size={16} />
        </a>
      </div>
    </footer>
  );
}
