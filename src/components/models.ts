// Modelos puros. As escalas de tempo são exemplos, sem telemetria do computador.
export const weights = [128, 64, 32, 16, 8, 4, 2, 1];
export function byte(value: number) {
  const bits = weights.map((w) => Number(Boolean(value & w)));
  return {
    bits,
    signed: value < 128 ? value : value - 256,
    hex: value.toString(16).toUpperCase().padStart(2, "0"),
  };
}

export const gates = {
  AND: (a: boolean, b: boolean) => a && b,
  OR: (a: boolean, b: boolean) => a || b,
  XOR: (a: boolean, b: boolean) => a !== b,
  NAND: (a: boolean, b: boolean) => !(a && b),
  NOR: (a: boolean, b: boolean) => !(a || b),
  NOT: (a: boolean, _b: boolean) => !a,
};

function touch(cache: number[], block: number, capacity: number) {
  return [block, ...cache.filter((b) => b !== block)].slice(0, capacity);
}

export function hierarchy(trace: number[]) {
  let l1: number[] = [],
    l2: number[] = [];
  return trace.map((block) => {
    const source = l1.includes(block)
      ? "L1"
      : l2.includes(block)
        ? "L2"
        : "RAM";
    const time = { L1: 1, L2: 5, RAM: 85 }[source];
    l1 = touch(l1, block, 2);
    // Espelhamos a recência em ambos os níveis, inclusive em hits de L1.
    l2 = touch(l2, block, 4);
    return { block, source, time, l1, l2 };
  });
}

// Uma CPU, todos chegam em t=0. Quantum infinito representa FCFS.
export function schedule(durations: number[], quantum = Infinity) {
  if (
    !(quantum >= 1) ||
    durations.some((n) => !Number.isSafeInteger(n) || n < 1)
  ) {
    throw new RangeError("Durações inválidas");
  }
  const remaining = durations.slice(),
    finish = durations.map(() => 0);
  const history: { pid: number; start: number; end: number }[] = [];
  let t = 0;
  while (remaining.some((n) => n > 0)) {
    remaining.forEach((n, pid) => {
      if (n === 0) return;
      const used = Math.min(quantum, n);
      history.push({ pid, start: t, end: t + used });
      t += used;
      remaining[pid] = n - used;
      finish[pid] = t;
    });
  }
  return {
    history,
    finish,
    wait: finish.map((t, pid) => t - durations[pid]!),
    total: t,
  };
}

export function paging(trace: number[], policy: "FIFO" | "LRU", capacity = 3) {
  const frames: number[] = [];
  const age: number[] = [];
  return trace.map((page, i) => {
    let frame = frames.indexOf(page);
    const miss = frame < 0;
    if (miss)
      frame =
        frames.length < capacity
          ? frames.length
          : age.indexOf(Math.min(...age));
    if (miss || policy === "LRU") age[frame] = i;
    const evicted = miss ? frames[frame] : undefined;
    frames[frame] = page;
    return { page, frame, miss, evicted, frames: frames.slice() };
  });
}

export function boot(mode: "UEFI" | "BIOS", failure: number) {
  // Um caminho fixo, sem fallback para outros dispositivos.
  const stages = [
    "POST",
    "Disco",
    ...(mode === "UEFI" ? ["Aplicativo EFI"] : ["Código do MBR"]),
    "Kernel",
    "Serviços",
  ];
  const hints = [
    "A inicialização de hardware parou. Registre o código de diagnóstico e consulte o manual da placa.",
    "A unidade não foi detectada. Confira se o firmware lista o modelo esperado antes de investigar o sistema de arquivos.",
    mode === "UEFI"
      ? "A entrada configurada aponta para um arquivo EFI ausente. Compare o caminho registrado com os arquivos da partição do sistema EFI."
      : "O firmware leu o primeiro setor, mas o código de inicialização não é válido. Confira a mídia e o modo de boot sem sobrescrever setores.",
    "O carregador iniciou, mas não encontrou a imagem do kernel. Compare o caminho configurado com a versão instalada.",
    "O kernel iniciou. Investigue os registros do serviço que falhou e suas dependências.",
  ];
  return {
    stages,
    hint: hints[failure] ?? "O sistema iniciou os serviços previstos.",
  };
}

export function partition(
  scheme: "MBR" | "GPT",
  sector: number,
  tib: number,
  count: number,
) {
  // Janela convencional de 2^32 setores. Não modela extensões não portáveis.
  const mbrLimit = (2 ** 32 * sector) / 2 ** 40;
  const limit = scheme === "MBR" ? 4 : 128;
  const outside = scheme === "MBR" ? Math.max(tib - mbrLimit, 0) : 0;
  return { mbrLimit, outside, limit, fits: outside === 0 && count <= limit };
}

export function allocate(bytes: number, block: number) {
  const blocks = Math.ceil(bytes / block);
  const allocated = blocks * block;
  return { blocks, allocated, slack: allocated - bytes };
}

export function circuit(volts: number, ohms: number, closed: boolean) {
  const amps = closed ? volts / ohms : 0;
  return {
    amps,
    watts: amps ** 2 * ohms,
    resistor: amps * ohms,
    contact: closed ? 0 : volts,
  };
}
