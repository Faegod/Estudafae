import type { ReactNode } from "react";
export const fmt = (n: number) =>
  n.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
export function Range({
  label,
  n,
  set,
  max,
  min = 1,
  unit = "",
}: {
  label: string;
  n: number;
  set: (n: number) => void;
  max: number;
  min?: number;
  unit?: string;
}) {
  return (
    <label className="sm-range">
      <span>
        {label}{" "}
        <b>
          {fmt(n)} {unit}
        </b>
      </span>
      <input
        aria-label={label}
        aria-valuetext={fmt(n) + " " + unit}
        type="range"
        min={min}
        max={max}
        value={n}
        onChange={(e) => set(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
export function Choice<T extends string>({
  label,
  current,
  set,
  options,
}: {
  label: string;
  current: T;
  set: (v: T) => void;
  options: readonly T[];
}) {
  return (
    <label className="sm-choice">
      {label}
      <select value={current} onChange={(e) => set(e.currentTarget.value as T)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
export function Result({ children }: { children: ReactNode }) {
  return (
    <div className="sm-result" role="status" aria-atomic="true">
      {children}
    </div>
  );
}
