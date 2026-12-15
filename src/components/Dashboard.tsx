import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Circle,
  CircleCheck,
  Cpu,
  Binary,
  Monitor,
  Power,
  HardDrive,
  CircuitBoard,
  Layers,
  FlaskConical,
  Box,
  ClipboardCheck,
  BookOpen,
} from "lucide-react";
import Processor from "./Processor";
import {
  aula,
  lessons,
  modules,
  href,
  average,
  weaknesses,
  lesson,
} from "../lib";
import { useProgress } from "../store";
export default function Dashboard() {
  const { last, done, history } = useProgress();
  const current =
    lesson(last && !done.includes(last) ? last : "") ||
    lessons.find((l) => !done.includes(l.id)) ||
    lesson(last) ||
    lessons[0];
  const errors = weaknesses(history).length,
    pct = Math.round((done.length / lessons.length) * 100);
  return (
    <>
      <div className="between title">
        <h1 id="_top">Meu painel</h1>
        <a href={href("curriculo")}>
          Ver currículo <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="highlight">
        <Processor />
        <div>
          <span className="eyebrow">
            <BookOpen size={17} />
            Módulo 01 <i /> Aula {current.id}
          </span>
          <h2>{current.title}</h2>
          <p>
            {current.id === "01"
              ? "Entenda como processador, memória e dispositivos trabalham juntos para executar um programa."
              : current.goal}
          </p>
          <a className="btn" href={aula(current.id)}>
            {current.id === last
              ? "Continuar aula"
              : done.includes(current.id)
                ? "Revisar aula"
                : "Iniciar aula"}{" "}
            <ArrowRight size={19} />
          </a>
        </div>
      </div>
      <div className="dashgrid">
        <section>
          <div className="between">
            <span className="eyebrow">Módulo 01</span>
            <small>{lessons.length} aulas</small>
          </div>
          <h2>{modules[0].title}</h2>
          <div className="rows">
            {lessons.map(({ title, id }, i) => {
              const Icon =
                [Cpu, Binary, Monitor, Power, HardDrive, CircuitBoard][i] ||
                BookOpen;
              return (
                <a key={id} href={aula(id)} className="lessonrow">
                  <span className="tile">
                    <Icon size={22} />
                  </span>
                  <span>
                    <small>Aula {id}</small>
                    <strong>{title}</strong>
                  </span>
                  {done.includes(id) ? (
                    <CircleCheck
                      className="ok"
                      aria-label="Concluída"
                      size={18}
                    />
                  ) : (
                    <Circle
                      size={17}
                      className="undone"
                      aria-label="Pendente"
                    />
                  )}
                  <ChevronRight size={18} />
                </a>
              );
            })}
          </div>
        </section>
        <aside>
          <section className="panel stats">
            <h2>Seu progresso</h2>
            <div className="progressline">
              <div
                className="ring"
                style={{
                  background:
                    "conic-gradient(var(--green) " + pct + "%, var(--line) 0)",
                }}
              >
                <b>{pct}%</b>
              </div>
              <div>
                <strong>
                  {done.length} de {lessons.length} aulas
                </strong>
                <small>Módulo 01</small>
              </div>
            </div>
            <div className="between">
              Média geral <b>{average(history)}</b>
            </div>
            <a className="between" href={href("revisao")}>
              Pontos para revisar <b>{errors}</b>
            </a>
          </section>
          <section className="panel quick">
            <h2>Acesso rápido</h2>
            {(
              [
                ["Laboratórios", FlaskConical, "laboratorios"],
                ["Simuladores", Box, "simuladores"],
                ["Flashcards", Layers, "revisao"],
                ["Avaliações", ClipboardCheck, "provas"],
              ] as const
            ).map(([name, Icon, path]) => (
              <a key={path} href={href(path)}>
                <Icon size={19} />
                {name}
                <ChevronRight size={16} />
              </a>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}
