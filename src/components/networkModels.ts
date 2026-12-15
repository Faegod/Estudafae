// Modelos didáticos determinísticos. Os dados são fictícios e locais.
function integer(n: number, min: number, max: number) {
  if (!Number.isSafeInteger(n) || n < min || n > max)
    throw new RangeError(`Use um inteiro entre ${min} e ${max}.`);
}

// Ethernet II sem tag, um pacote IPv4 sem opções, MTU de 1.500 B.
export function encapsulate(
  payload: number,
  transport: "TCP" | "UDP",
  rate: number,
) {
  if (transport !== "TCP" && transport !== "UDP")
    throw new RangeError("Transporte inválido.");
  const header = transport === "TCP" ? 20 : 8;
  integer(payload, 1, 1500 - 20 - header);
  integer(rate, 1, 10000);
  const unit = payload + header;
  const packet = unit + 20;
  const padding = Math.max(0, 46 - packet);
  const frame = 14 + packet + padding + 4;
  return {
    header,
    unit,
    packet,
    padding,
    frame,
    bits: frame * 8,
    micros: (frame * 8) / rate,
  };
}

// A e B usam P1 e P2 na VLAN 10. A porta P3 do AP tem uma VLAN de acesso.
// Mudanças no cenário requerem limpar a tabela (não há relógio de envelhecimento).
export const association = [
  "Na VLAN 10",
  "Na VLAN 20",
  "Desconectada",
] as const;
export const frames = ["A → C", "C → A", "A → difusão"] as const;
export type Frame = (typeof frames)[number];
type Port = "P1" | "P2" | "P3";
export function switchTrace(
  wifi: (typeof association)[number],
  events: readonly Frame[],
) {
  if (!association.includes(wifi) || events.some((e) => !frames.includes(e)))
    throw new RangeError("Cenário de comutação inválido.");
  const ports: Record<Port, number> = {
    P1: 10,
    P2: 10,
    P3: wifi === "Na VLAN 20" ? 20 : 10,
  };
  const connected = wifi !== "Desconectada";
  const table = new Map<string, Port>();
  return events.map((event) => {
    const reply = event === "C → A",
      broadcast = event === "A → difusão";
    const input = reply ? "P3" : "P1";
    const vlan = ports[input];
    const accepted = !reply || connected;
    if (accepted) table.set(`${vlan}/${reply ? "C" : "A"}`, input);
    const learned = broadcast
      ? undefined
      : table.get(`${vlan}/${reply ? "A" : "C"}`);
    const outputs = (Object.keys(ports) as Port[]).filter(
      (port) =>
        accepted &&
        port !== input &&
        ports[port] === vlan &&
        (!learned || port === learned),
    );
    const reachesC = connected && outputs.includes("P3");
    return {
      input: accepted ? input : null,
      outputs,
      vlan: accepted ? vlan : null,
      table: Array.from(table.entries()),
      mode: !accepted
        ? "Sem entrada"
        : broadcast
          ? "Difusão"
          : learned
            ? "Unicast conhecido"
            : "Unicast desconhecido",
      delivered: reply ? outputs.includes("P1") : reachesC,
    };
  });
}

// O plano IPv4 varia apenas o quarto octeto. /31 segue a RFC 3021.
export function ipv4Plan(prefix: number, octet = 77) {
  integer(prefix, 24, 32);
  integer(octet, 0, 255);
  const size = 2 ** (32 - prefix);
  const start = Math.floor(octet / size) * size;
  const end = start + size - 1;
  const reserved = prefix <= 30 ? 1 : 0;
  return {
    size,
    start,
    end,
    mask: 256 - size,
    first: start + reserved,
    last: end - reserved,
    usable: size - 2 * reserved,
    broadcast: reserved ? end : null,
  };
}

// Os oito bits abaixo de /56 completam o quarto grupo da rede /64.
export function ipv6Plan(index: number) {
  integer(index, 0, 255);
  const base = `2001:db8:1200:${(0xab00 + index).toString(16)}`;
  return {
    network: base + "::/64",
    last: base + ":ffff:ffff:ffff:ffff",
    bits: index.toString(2).padStart(8, "0"),
  };
}

// Uma única tabela IPv4, sem política por origem ou múltiplos caminhos.
export const routes = [
  { network: "0.0.0.0", prefix: 0, via: "192.0.2.65", metric: 5 },
  { network: "198.51.100.0", prefix: 24, via: "192.0.2.65", metric: 10 },
  { network: "198.51.100.128", prefix: 25, via: "192.0.2.66", metric: 90 },
  { network: "192.0.2.64", prefix: 26, via: null, metric: 0 },
] as const;
function address(ip: string) {
  const bytes = ip.split(".");
  if (
    bytes.length !== 4 ||
    bytes.some((b) => !/^(0|[1-9]\d{0,2})$/.test(b) || Number(b) > 255)
  )
    throw new RangeError("Endereço IPv4 inválido.");
  return bytes.reduce((n, b) => n * 256 + Number(b), 0);
}
export function nextHop(destination: string, disabled: readonly number[] = []) {
  const target = address(destination);
  const matches = routes
    .filter((r) => {
      const block = 2 ** (32 - r.prefix);
      return (
        !disabled.includes(r.prefix) &&
        Math.floor(target / block) === Math.floor(address(r.network) / block)
      );
    })
    .sort((a, b) => b.prefix - a.prefix || a.metric - b.metric);
  const best = matches[0] ?? null;
  return { matches, best, hop: best ? (best.via ?? destination) : null };
}

// HTTP/1.1 sobre TLS 1.3 e TCP. Sem perdas, filas ou rodadas adicionais.
export const sessions = [
  "Nova · sem cache DNS",
  "Nova · com cache DNS",
  "Reutilizada",
] as const;
export function firstByte(
  session: (typeof sessions)[number],
  rtt: number,
  server: number,
) {
  if (!sessions.includes(session)) throw new RangeError("Sessão inválida.");
  integer(rtt, 1, 500);
  integer(server, 0, 500);
  const setup = session === "Reutilizada" ? 0 : rtt;
  const stages = {
    DNS: session === sessions[0] ? 25 : 0,
    TCP: setup,
    TLS: setup,
    HTTP: rtt,
    Servidor: server,
  };
  return { stages, total: Object.values(stages).reduce((a, b) => a + b, 0) };
}

// Cada chamado é uma fotografia coerente do mesmo cliente e instante.
// Paramos no primeiro teste inconclusivo, sem atribuir causa física.
export const hypotheses = [
  "Enlace",
  "Rota",
  "Resolução de nomes",
  "Serviço HTTP",
  "Serviço disponível",
] as const;
export type Hypothesis = (typeof hypotheses)[number];
export const tickets = [
  { link: true, route: true, dns: false, http: null },
  { link: false, route: null, dns: null, http: null },
  { link: true, route: true, dns: true, http: 200 },
  { link: true, route: true, dns: true, http: 503 },
  { link: true, route: false, dns: null, http: null },
] as const;
export function triage(index: number, guess: Hypothesis) {
  integer(index, 0, tickets.length - 1);
  if (!hypotheses.includes(guess))
    throw new RangeError("Escolha uma hipótese.");
  const record = tickets[index]!;
  const cause: Hypothesis = !record.link
    ? "Enlace"
    : !record.route
      ? "Rota"
      : !record.dns
        ? "Resolução de nomes"
        : record.http === 503
          ? "Serviço HTTP"
          : "Serviço disponível";
  const reasons: Record<Hypothesis, string> = {
    Enlace:
      "A interface está sem portadora. Confira o enlace local antes de interpretar testes das camadas superiores.",
    Rota: "A interface está ativa, mas a tabela não oferece caminho até o destino. Compare o prefixo e o gateway com o plano.",
    "Resolução de nomes":
      "O serviço atende em uma verificação que fixa o IP e preserva nome e TLS, mas o resolvedor retorna erro. Confira o registro e o resolvedor usado.",
    "Serviço HTTP":
      "A resposta 503 confirma que um servidor ou intermediário HTTP respondeu. Examine os registros do serviço e de suas dependências.",
    "Serviço disponível":
      "A página esperada foi entregue. A ausência de resposta ao eco ICMP, sozinha, não demonstra indisponibilidade.",
  };
  return { correct: guess === cause, cause, reason: reasons[cause] };
}
