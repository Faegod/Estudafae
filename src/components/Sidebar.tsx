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
import { href, lessons, aula } from "../lib";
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
export function LessonProgress() {
  const { done } = useProgress();
  return (
    <div className="side-progress">
      <div className="between">
        <strong>Módulo 01</strong>
        <span>{Math.round((100 * done.length) / lessons.length)}%</span>
      </div>
      <progress
        aria-label="Progresso do módulo 01"
        value={done.length}
        max={lessons.length}
      />
      <small>
        {done.length} de {lessons.length} aulas concluídas
      </small>
    </div>
  );
}
export function Sidebar({ page }: { page: string }) {
  const { done } = useProgress();
  return (
    <nav aria-label="Principal">
      {page.startsWith("aulas/") && (
        <section className="chapters">
          <a href={href("curriculo")}>← Currículo</a>
          <h2>Fundamentos da computação</h2>
          {lessons.map((l) => (
            <a
              key={l.id}
              href={aula(l.id)}
              aria-current={page === "aulas/" + l.id ? "page" : undefined}
            >
              {done.includes(l.id) ? (
                <CircleCheck size={16} aria-label="Concluída" />
              ) : (
                <small>{l.id}</small>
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
      <LessonProgress />
    </nav>
  );
}
