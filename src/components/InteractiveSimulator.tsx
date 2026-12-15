import { useState, type ReactNode } from "react";
import {
  weights,
  byte,
  gates,
  hierarchy,
  schedule,
  paging,
  boot,
  partition,
  allocate,
  circuit,
} from "./models";
import "./simulation.css";

export const simulators: Record<string, string[]> = {
  "01": ["Hierarquia de memória"],
  "02": ["Sistema binário", "Portas lógicas"],
  "03": ["Escalonamento de processos", "Memória virtual"],
  "04": ["Inicialização"],
  "05": ["MBR e GPT", "Armazenamento em blocos"],
  "06": ["Circuito resistivo em corrente contínua"],
};

const fmt = (n: number) =>
  n.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
function Range({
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
function Choice<T extends string>({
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
function Result({ children }: { children: ReactNode }) {
  return (
    <div className="sm-result" role="status" aria-atomic="true">
      {children}
    </div>
  );
}

function Binary() {
  const [n, set] = useState(42);
  const { bits, signed, hex } = byte(n);
  return (
    <>
      <p>
        Ative os bits que somam 128 + 4 + 1. Como muda o sinal se o bit da
        esquerda for desligado?
      </p>
      <Range label="Decimal sem sinal" n={n} set={set} min={0} max={255} />
      <div className="sm-bits">
        {weights.map((w, i) => (
          <button
            key={w}
            aria-label={"Bit de peso " + w + " " + bits[i]}
            aria-pressed={!!bits[i]}
            onClick={() => set(n ^ w)}
          >
            <small>{w}</small> <strong>{bits[i]}</strong>
          </button>
        ))}
      </div>
      <Result>
        <b>
          {weights.filter((_, i) => bits[i]).join(" + ") || 0} = {n}
        </b>{" "}
        · Hexadecimal <code>0x{hex}</code>
        <br />
        Em complemento de dois, o peso do bit mais alto é −128. A leitura com
        sinal dá <b>{signed}</b>
        {n >= 128 ? " (" + n + " − 256)" : ""}.
      </Result>
    </>
  );
}
function Logic() {
  const [a, A] = useState(true),
    [b, B] = useState(true);
  const [gate, set] = useState<keyof typeof gates>("XOR");
  const output = gates[gate](a, b);
  const unary = gate === "NOT";
  return (
    <>
      <p>
        Com as duas entradas ligadas, compare OR e XOR. Depois, inverta uma
        entrada por vez.
      </p>
      <div className="sm-flex">
        <Choice
          label="Porta"
          options={Object.keys(gates) as (keyof typeof gates)[]}
          current={gate}
          set={set}
        />
        <button className="sm-key" aria-pressed={a} onClick={() => A(!a)}>
          A = {Number(a)}
        </button>
        {!unary && (
          <button className="sm-key" aria-pressed={b} onClick={() => B(!b)}>
            B = {Number(b)}
          </button>
        )}
      </div>
      <svg aria-hidden="true" viewBox="0 0 310 86">
        <path
          className={a ? "sm-on" : ""}
          d={unary ? "M40 43H108" : "M40 21H108"}
        />
        <text x="23" y={unary ? 48 : 26}>
          A
        </text>
        {!unary && (
          <>
            <path className={b ? "sm-on" : ""} d="M40 65H108" />
            <text x="23" y="70">
              B
            </text>
          </>
        )}
        <rect x="108" y="8" width="90" height="70" rx="4" />
        <text x="153" y="48">
          {gate}
        </text>
        <path className={output ? "sm-on" : ""} d="M198 43H268" />
        <text x="285" y="48">
          {Number(output)}
        </text>
      </svg>
      <Result>
        Saída <b>{Number(output)}</b>.{" "}
        {
          {
            AND: "Só vale 1 se ambas valem 1.",
            OR: "Vale 1 se ao menos uma entrada vale 1.",
            XOR: "Vale 1 se as entradas são diferentes.",
            NAND: "É a negação de AND. Só vale 0 se ambas valem 1.",
            NOR: "É a negação de OR. Só vale 1 se ambas valem 0.",
            NOT: "Inverte a única entrada, A.",
          }[gate]
        }
      </Result>
    </>
  );
}

const sample = [0, 1, 0, 2, 1, 3, 4, 0];
function Trace({
  trace,
  set,
  kind,
}: {
  trace: number[];
  set: (t: number[]) => void;
  kind: string;
}) {
  return (
    <>
      <div className="sm-flex">
        <span>Acessar {kind}</span>
        {[0, 1, 2, 3, 4].map((k) => (
          <button
            className="sm-key"
            key={k}
            disabled={trace.length >= 24}
            aria-label={"Acessar " + kind + " " + k}
            onClick={() => set([...trace, k])}
          >
            {k}
          </button>
        ))}
        <button className="sm-key" onClick={() => set([])}>
          Limpar
        </button>
      </div>
      <div className="sm-trace">
        Sequência · {trace.length ? trace.join(" → ") : "vazia"}
      </div>
      {trace.length >= 24 && (
        <small>Limite de 24 leituras. Limpe a sequência para recomeçar.</small>
      )}
    </>
  );
}
function Slots({
  label,
  values,
  capacity,
  active = false,
}: {
  label: string;
  values: number[];
  capacity: number;
  active?: boolean;
}) {
  return (
    <div className={"sm-slots" + (active ? " sm-active" : "")}>
      <b>{label}</b>
      {Array.from({ length: capacity }, (_, i) => (
        <span key={i}>{values[i] ?? "–"}</span>
      ))}
    </div>
  );
}
function Memory() {
  const [trace, set] = useState(sample.slice(0, 4));
  const events = hierarchy(trace),
    last = events.at(-1);
  return (
    <>
      <p>
        Solicite o bloco 1 duas vezes. Observe qual nível fornece os dados antes
        e depois da promoção para L1.
      </p>
      <Trace trace={trace} set={set} kind="bloco" />
      <div className="sm-levels">
        <Slots
          label="L1"
          capacity={2}
          values={last?.l1 ?? []}
          active={last?.source === "L1"}
        />
        <Slots
          label="L2"
          capacity={4}
          values={last?.l2 ?? []}
          active={last?.source === "L2"}
        />
        <Slots
          label="RAM"
          capacity={5}
          values={[0, 1, 2, 3, 4]}
          active={last?.source === "RAM"}
        />
      </div>
      <Result>
        {last ? (
          <>
            Bloco {last.block} veio de <b>{last.source}</b> em {last.time} ns.
            Média de{" "}
            <b>
              {fmt(events.reduce((s, e) => s + e.time, 0) / events.length)} ns
            </b>{" "}
            por leitura.
          </>
        ) : (
          "Caches vazias. Selecione um bloco."
        )}
      </Result>
      <p>
        Modelo inclusivo com custo total ilustrativo de 1, 5 ou 85 ns. L1 e L2
        registram cada acesso. O bloco mais recente fica à esquerda e o menos
        recente sai quando falta espaço. A figura mostra o estado após a
        leitura.
      </p>
    </>
  );
}
function Virtual() {
  const [trace, set] = useState([0, 1, 2, 0, 3]);
  const [policy, change] = useState<"FIFO" | "LRU">("FIFO");
  const events = paging(trace, policy),
    last = events.at(-1);
  return (
    <>
      <p>
        Alterne a política e compare a vítima da última substituição. A
        sequência é recalculada desde os três quadros vazios.
      </p>
      <Choice
        label="Substituição"
        options={["FIFO", "LRU"] as const}
        current={policy}
        set={change}
      />
      <Trace trace={trace} set={set} kind="página" />
      <Slots label="RAM" capacity={3} values={last?.frames ?? []} />
      <Result>
        {last ? (
          <>
            Página {last.page} → quadro {last.frame} (contando de 0).{" "}
            <b>{last.miss ? "Falta de página" : "Página presente"}</b>.{" "}
            {last.evicted !== undefined
              ? "Saiu a página " + last.evicted + ". "
              : ""}
            Faltas acumuladas{" "}
            <b>
              {events.filter((e) => e.miss).length} de {trace.length}
            </b>
            .
          </>
        ) : (
          "Nenhuma página residente."
        )}
      </Result>
      <p>
        {policy === "FIFO"
          ? "FIFO remove a primeira que entrou, mesmo quando houve nova leitura."
          : "LRU remove a que está há mais tempo sem ser lida."}{" "}
        Todas as páginas são válidas neste modelo. Uma falta indica ausência na
        RAM e pode ser resolvida sem leitura de disco.
      </p>
    </>
  );
}
function Cpu() {
  const [times, set] = useState([7, 2, 4]);
  const [q, change] = useState(2);
  const [mode, choose] = useState("Round Robin");
  const rr = mode === "Round Robin";
  const { history, wait, total } = schedule(times, rr ? q : Infinity);
  return (
    <>
      <p>
        Três processos chegam juntos, em ordem, a uma CPU. Diminua o quantum e
        veja a espera de P2. Não há E/S nem custo de troca.
      </p>
      <div className="sm-flex">
        {times.map((t, i) => (
          <Range
            key={i}
            label={"P" + (i + 1)}
            unit="ms"
            n={t}
            max={9}
            set={(n) => set(times.map((v, k) => (k === i ? n : v)))}
          />
        ))}
      </div>
      <div className="sm-flex">
        <Choice
          label="Política"
          current={mode}
          set={choose}
          options={["FCFS", "Round Robin"]}
        />
        {rr && <Range label="Quantum" unit="ms" n={q} set={change} max={9} />}
      </div>
      <div className="sm-timeline" aria-hidden="true">
        {history.map((h) => (
          <span
            key={h.start}
            data-process={h.pid}
            style={{ flex: h.end - h.start }}
          >
            {h.pid + 1}
          </span>
        ))}
      </div>
      <div className="sm-axis" aria-hidden="true">
        <span>0 ms</span>
        <span>{total} ms</span>
      </div>
      <details>
        <summary>Intervalos de execução</summary>
        {history.map((h) => (
          <div key={h.start}>
            P{h.pid + 1} · {h.start}–{h.end} ms
          </div>
        ))}
      </details>
      <Result>
        Espera ·{" "}
        {wait.map((v, i) => "P" + (i + 1) + " = " + v + " ms").join(" · ")}
        <br />
        Média de <b>{fmt(wait.reduce((s, v) => s + v, 0) / wait.length)} ms</b>.
        Cada espera equivale ao instante de conclusão menos o tempo de CPU.
      </Result>
    </>
  );
}
function Boot() {
  const [mode, set] = useState<"UEFI" | "BIOS">("UEFI");
  const [fault, inject] = useState(2);
  const { stages, hint } = boot(mode, fault);
  return (
    <>
      <p>
        Escolha onde interromper a partida. Quais etapas já funcionaram? Mude o
        modo e compare o diagnóstico na terceira etapa.
      </p>
      <Choice
        label="Firmware"
        options={["UEFI", "BIOS"] as const}
        current={mode}
        set={set}
      />
      <div className="sm-flow">
        {stages.map((s, i) => (
          <button
            key={s}
            className="sm-key"
            aria-pressed={fault === i}
            onClick={() => inject(i)}
          >
            <small>0{i + 1}</small> {s}
            <span>
              {fault === i
                ? "Falha"
                : fault < 0 || fault > i
                  ? "OK"
                  : "Pendente"}
            </span>
          </button>
        ))}
      </div>
      <button className="btn secondary" onClick={() => inject(-1)}>
        Simular sem falha
      </button>
      <Result>{hint}</Result>
      <p>
        Fluxo simplificado de um PC com um disco local, sem outra opção de boot.{" "}
        {mode === "UEFI"
          ? "Aqui a entrada do firmware aponta para um carregador na partição do sistema EFI."
          : "Aqui o código do primeiro setor encadeia os próximos estágios do carregador."}
      </p>
    </>
  );
}
function Partition() {
  const [size, resize] = useState(4),
    [count, create] = useState(5);
  const [scheme, set] = useState<"GPT" | "MBR">("MBR");
  const [sector, choose] = useState("512");
  const { mbrLimit, limit, outside, fits } = partition(
    scheme,
    Number(sector),
    size,
    count,
  );
  return (
    <>
      <p>
        Um disco de 4 TiB precisa de cinco partições primárias. Mude apenas o
        setor lógico. Isso resolve os dois limites?
      </p>
      <div className="sm-flex">
        <Choice
          label="Tabela"
          options={["MBR", "GPT"] as const}
          current={scheme}
          set={set}
        />
        <Choice
          label="Setor lógico (B)"
          options={["512", "4096"]}
          current={sector}
          set={choose}
        />
      </div>
      <div className="sm-flex">
        <Range label="Disco" n={size} unit="TiB" max={20} set={resize} />
        <Range label="Partições" n={count} max={8} set={create} />
      </div>
      <div className="sm-disk" aria-hidden="true">
        <span style={{ width: ((size - outside) * 100) / size + "%" }} />
      </div>
      <Result>
        <b>{fits ? "Layout compatível" : "Layout incompatível"}</b>.{" "}
        {fmt(size - outside)} de {size} TiB na faixa de endereçamento. {count}{" "}
        partições para {limit} entradas.
        {outside > 0 && (
          <>
            {" "}
            Sobram <b>{outside} TiB</b> fora da faixa.
          </>
        )}
        {count > limit && (
          <>
            {" "}
            Faltam <b>{count - limit} entradas</b>.
          </>
        )}
      </Result>
      <p>
        Janela MBR convencional de 2³² setores × {sector} B = {mbrLimit} TiB.
        Consideramos apenas entradas primárias no MBR e uma GPT com 128 entradas
        e endereços de 64 bits. A barra mede endereçamento, sem descontar
        metadados.
      </p>
    </>
  );
}
function Storage() {
  const [file, set] = useState(4097);
  const [size, choose] = useState("4096");
  const { blocks, allocated, slack } = allocate(file, +size);
  return (
    <>
      <p>
        Compare um arquivo de 4.096 B com outro de 4.097 B. Observe quanto
        espaço o último byte pode exigir.
      </p>
      <div className="sm-flex">
        <Choice
          label="Bloco (B)"
          options={["1024", "2048", "4096"]}
          current={size}
          set={choose}
        />
        <Range label="Arquivo" unit="B" n={file} set={set} max={8192} />
      </div>
      <div className="sm-flex">
        {[4095, 4096, 4097].map((n) => (
          <button key={n} className="sm-key" onClick={() => set(n)}>
            {fmt(n)} B
          </button>
        ))}
      </div>
      <div className="sm-blocks" aria-hidden="true">
        {Array.from({ length: blocks }, (_, i) => (
          <div className="sm-disk" key={i}>
            <span
              style={{
                width: Math.min(100, (file / Number(size) - i) * 100) + "%",
              }}
            />
          </div>
        ))}
      </div>
      <Result>
        <b>
          {blocks} × {fmt(+size)} B = {fmt(allocated)} B
        </b>{" "}
        alocados. A fragmentação interna é de <b>{fmt(slack)} B</b> no último
        bloco.
      </Result>
      <p>
        Dados em azul e espaço ocioso em hachuras. Modelo de alocação em blocos
        inteiros, sem compressão, lacunas, dados embutidos ou custo de
        metadados.
      </p>
    </>
  );
}
function Circuit() {
  const [v, V] = useState(5),
    [r, R] = useState(1000),
    [closed, toggle] = useState(true);
  const { resistor, contact, amps, watts } = circuit(v, r, closed);
  return (
    <>
      <p>
        Compare as tensões nos dois componentes. O que muda quando a chave
        interrompe a corrente?
      </p>
      <div className="sm-flex">
        <Range label="Fonte ideal" n={v} unit="V" set={V} max={12} />
        <Range label="Resistência" n={r} unit="Ω" min={50} max={1000} set={R} />
      </div>
      <svg aria-hidden="true" viewBox="0 0 312 137">
        <path d="M38 62V36H132 M168 36H251V62 L241 67L261 74L241 81L261 88L251 93V112H38V75 M21 62H55 M28 75H48" />
        <path className="sm-on" d={closed ? "M132 36H168" : "M132 36L163 12"} />
        <circle cx="132" cy="36" r="3" />
        <circle cx="168" cy="36" r="3" />
        <text x="87" y="74">
          {v} V
        </text>
        <text x="194" y="83">
          {r} Ω
        </text>
      </svg>
      <button
        aria-pressed={closed}
        className="sm-key"
        onClick={() => toggle(!closed)}
      >
        Chave {closed ? "fechada" : "aberta"}
      </button>
      <Result>
        Corrente <b>{fmt(amps * 1000)} mA</b> · Potência dissipada{" "}
        <b>{fmt(watts * 1000)} mW</b>
        <br />
        Quedas de tensão · chave {fmt(contact)} V + resistor {fmt(resistor)} V =
        fonte {v} V.
      </Result>
      <p>
        Com a chave fechada, I = V/R e P = I²R. Ao abrir a chave, a corrente
        zera e a tensão da fonte aparece nos contatos abertos. Modelo virtual
        com fios e contatos ideais.
      </p>
    </>
  );
}

const widgets: Record<string, Array<() => ReactNode>> = {
  "01": [Memory],
  "02": [Binary, Logic],
  "03": [Cpu, Virtual],
  "04": [Boot],
  "05": [Partition, Storage],
  "06": [Circuit],
};
export default function InteractiveSimulator({ id }: { id: string }) {
  return (
    <>
      {widgets[id]?.map((Widget, i) => {
        const anchor = "sim-" + id + "-" + (i + 1);
        return (
          <section
            key={anchor}
            id={anchor}
            className="simulation"
            aria-labelledby={anchor + "-title"}
          >
            <h3 id={anchor + "-title"}>{simulators[id]?.[i]}</h3>
            <Widget />
          </section>
        );
      })}
    </>
  );
}
