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
  Network,
  Wifi,
  Waypoints,
  Route,
  Server,
  ListChecks,
} from "lucide-react";
import Topology from "./Topology";
import Processor from "./Processor";
import {
  aula,
  catalog,
  activeModules,
  progressOf,
  resume,
  href,
  average,
  weaknesses,
} from "../lib";
import { useProgress } from "../store";
export default function Dashboard() {
  const { last, done, history } = useProgress();
  const current = resume(last, done);
  const group = catalog[+current.moduleId - 1];
  const { count, total, percent: pct } = progressOf(group.available, done);
  const errors = weaknesses(history).length;
  const icons = [
    Cpu,
    Binary,
    Monitor,
    Power,
    HardDrive,
    CircuitBoard,
    Network,
    Wifi,
    Waypoints,
    Route,
    Server,
    ListChecks,
  ];
  return (
    <>
      <div className="between title">
        <h1 id="_top">Meu painel</h1>
        <a href={href("curriculo")}>
          Ver currículo <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="highlight">
        {current.moduleId === "02" ? <Topology /> : <Processor />}
        <div>
          <span className="eyebrow">
            <BookOpen size={17} />
            Módulo {current.moduleId} <i /> Aula {current.local}
          </span>
          <h2>{current.title}</h2>
          <p>
            {current.id === "01"
              ? "Entenda como processador, memória e dispositivos trabalham juntos para executar um programa."
              : current.goal}
          </p>
          <a className="btn" href={aula(current.id)}>
            {current.id === last && !done.includes(current.id)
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
            <span className="eyebrow">Módulo {current.moduleId}</span>
            <small>{total} aulas</small>
          </div>
          <h2>{group.title}</h2>
          <div className="rows">
            {group.available.map(({ title, id, local }) => {
              const Icon = icons[+id - 1] || BookOpen;
              return (
                <a key={id} href={aula(id)} className="lessonrow">
                  <span className="tile">
                    <Icon size={22} />
                  </span>
                  <span>
                    <small>Aula {local}</small>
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
          {activeModules
            .filter((m) => m !== group)
            .map((m) => (
              <a
                key={m.moduleId}
                className="other-module"
                href={aula(
                  m.available.find((l) => !done.includes(l.id))?.id ??
                    m.available[0].id,
                )}
              >
                <span>
                  <small>
                    Módulo {m.moduleId} · {progressOf(m.available, done).count}{" "}
                    de {m.available.length} concluídas
                  </small>
                  <strong>{m.title}</strong>
                </span>
                <ArrowRight size={19} />
              </a>
            ))}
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
                  {count} de {total} aulas
                </strong>
                <small>Módulo {current.moduleId}</small>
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
