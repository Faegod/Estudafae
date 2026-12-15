import {
  LayoutDashboard,
  Map,
  ChartNoAxesColumn,
  Layers,
  FlaskConical,
  Box,
  BookOpen,
  LibraryBig,
  NotebookPen,
  Bookmark,
  ClipboardCheck,
  CircleCheck,
  Database,
} from "lucide-react";
import { href, lessons, aula, lesson, catalog, progressOf } from "../lib";
import { useProgress } from "../store";
const groups = [
  [
    "Estudos",
    [
      ["", "Meu painel", LayoutDashboard],
      ["curriculo", "Currículo", Map],
      ["desempenho", "Desempenho", ChartNoAxesColumn],
      ["revisao", "Revisão", Layers],
    ],
  ],
  [
    "Prática",
    [
      ["laboratorios", "Laboratórios", FlaskConical],
      ["simuladores", "Simuladores", Box],
      ["provas", "Avaliações", ClipboardCheck],
    ],
  ],
  [
    "Biblioteca",
    [
      ["glossario", "Glossário", BookOpen],
      ["referencias", "Referências", LibraryBig],
      ["favoritos", "Favoritos", Bookmark],
      ["anotacoes", "Anotações", NotebookPen],
    ],
  ],
] as const;
export function LessonProgress({ moduleId }: { moduleId?: string }) {
  const { done } = useProgress();
  const { count, total, percent } = progressOf(
    moduleId ? catalog[+moduleId - 1].available : lessons,
    done,
  );
  const title = moduleId ? "Módulo " + moduleId : "Progresso geral";
  return (
    <div className="side-progress">
      <div className="between">
        <strong>{title}</strong>
        <span>{percent}%</span>
      </div>
      <progress
        aria-label={moduleId ? "Progresso do módulo " + moduleId : title}
        value={count}
        max={total}
      />
      <small>
        {count} de {total} aulas concluídas
      </small>
    </div>
  );
}
export function Sidebar({ page }: { page: string }) {
  const { done } = useProgress();
  const current = page.startsWith("aulas/") ? lesson(page.split("/")[1]) : null;
  const group = current && catalog[+current.moduleId - 1];
  return (
    <nav aria-label="Principal">
      {group && (
        <section className="chapters">
          <a href={href("curriculo") + "#m" + group.moduleId}>← Currículo</a>
          <h2>{group.title}</h2>
          {group.available.map((l) => (
            <a
              key={l.id}
              href={aula(l.id)}
              aria-current={page === "aulas/" + l.id ? "page" : undefined}
            >
              {done.includes(l.id) ? (
                <CircleCheck size={16} aria-label="Concluída" />
              ) : (
                <small>{l.local}</small>
              )}
              {l.title}
            </a>
          ))}
        </section>
      )}
      {groups.map(([title, items]) => (
        <section key={title}>
          <h2>{title}</h2>
          {items.map(([path, name, Icon]) => (
            <a
              key={name}
              href={href(path)}
              aria-current={page === path ? "page" : undefined}
            >
              <Icon size={19} />
              {name}
            </a>
          ))}
        </section>
      ))}
      <a className="mobile" href={href("dados")}>
        <Database size={19} /> Meus dados
      </a>
      <LessonProgress moduleId={current?.moduleId} />
    </nav>
  );
}
