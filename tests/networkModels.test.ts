import { describe, it, expect } from "vitest";
import {
  encapsulate,
  firstByte,
  ipv4Plan,
  ipv6Plan,
  nextHop,
  switchTrace,
  triage,
  hypotheses,
  sessions,
  type Frame,
  type Hypothesis,
} from "../src/components/networkModels";

describe("02.01 · Encapsulamento", () => {
  it("mede TCP com IPv4 em Ethernet II, incluindo FCS", () => {
    expect(encapsulate(100, "TCP", 100)).toEqual({
      header: 20,
      unit: 120,
      packet: 140,
      padding: 0,
      frame: 158,
      bits: 1264,
      micros: 12.64,
    });
  });
  it("completa a carga mínima sem incluir o preenchimento na unidade IP", () => {
    expect(encapsulate(1, "UDP", 10)).toMatchObject({
      packet: 29,
      padding: 17,
      frame: 64,
      micros: 51.2,
    });
    expect(encapsulate(6, "TCP", 1000)).toMatchObject({
      padding: 0,
      frame: 64,
      micros: 0.512,
    });
    expect(encapsulate(19, "UDP", 100)).toMatchObject({
      padding: 0,
      frame: 65,
    });
  });
  it("respeita a MTU e recusa entradas que não cabem no modelo", () => {
    expect(encapsulate(1460, "TCP", 100)).toMatchObject({
      packet: 1500,
      frame: 1518,
    });
    expect(encapsulate(1472, "UDP", 100).packet).toBe(1500);
    expect(() => encapsulate(1461, "TCP", 100)).toThrow(RangeError);
    expect(() => encapsulate(1473, "UDP", 100)).toThrow(RangeError);
    expect(() => encapsulate(1, "TCP", 0)).toThrow(RangeError);
    expect(() => encapsulate(NaN, "UDP", 10)).toThrow(RangeError);
  });
});

describe("02.02 · Comutação", () => {
  it("aprende a origem e limita a saída depois da resposta", () => {
    const events = switchTrace("Na VLAN 10", [
      "A → C",
      "C → A",
      "A → C",
      "A → difusão",
    ]);
    expect(events.map((e) => e.outputs)).toEqual([
      ["P2", "P3"],
      ["P1"],
      ["P3"],
      ["P2", "P3"],
    ]);
    expect(events[1]?.table).toEqual([
      ["10/A", "P1"],
      ["10/C", "P3"],
    ]);
    expect(events.every((e) => e.delivered)).toBe(true);
    expect(events[3]?.mode).toBe("Difusão");
  });
  it("não confunde MAC aprendido em outra VLAN e não transmite a um cliente desconectado", () => {
    const isolated = switchTrace("Na VLAN 20", [
      "A → C",
      "C → A",
      "A → C",
      "A → difusão",
    ]);
    expect(isolated.map((e) => e.outputs)).toEqual([
      ["P2"],
      [],
      ["P2"],
      ["P2"],
    ]);
    expect(isolated.every((e) => !e.delivered)).toBe(true);
    expect(isolated[2]?.mode).toBe("Unicast desconhecido");
    const offline = switchTrace("Desconectada", ["C → A", "A → difusão"]);
    expect(offline[0]).toMatchObject({ table: [], input: null, outputs: [] });
    expect(offline[1]).toMatchObject({
      outputs: ["P2", "P3"],
      delivered: false,
    });
  });
  it("distingue tabela vazia e evento inválido", () => {
    expect(switchTrace("Na VLAN 10", [])).toEqual([]);
    expect(() => switchTrace("Na VLAN 10", ["inválido" as Frame])).toThrow(
      RangeError,
    );
  });
});

describe("02.03 · Planos de endereçamento", () => {
  it("dimensiona setores e distingue /31 ponto a ponto e /32", () => {
    expect(ipv4Plan(26)).toEqual({
      size: 64,
      start: 64,
      end: 127,
      mask: 192,
      first: 65,
      last: 126,
      usable: 62,
      broadcast: 127,
    });
    expect(ipv4Plan(26, 1)).toMatchObject({
      first: 1,
      last: 62,
      start: 0,
      end: 63,
    });
    expect(ipv4Plan(27, 33)).toMatchObject({
      first: 33,
      last: 62,
      start: 32,
      end: 63,
    });
    expect(ipv4Plan(27).usable).toBe(30);
    expect(ipv4Plan(31)).toMatchObject({
      first: 76,
      last: 77,
      broadcast: null,
      usable: 2,
    });
    expect(ipv4Plan(32)).toMatchObject({
      first: 77,
      last: 77,
      broadcast: null,
      usable: 1,
    });
    expect(ipv4Plan(24)).toMatchObject({ first: 1, last: 254, mask: 0 });
  });
  it("gera 256 prefixos /64 distintos e alcança os dois extremos do /56", () => {
    const plans = Array.from({ length: 256 }, (_, i) => ipv6Plan(i));
    expect(new Set(plans.map((p) => p.network)).size).toBe(256);
    expect(plans[0]?.network).toBe("2001:db8:1200:ab00::/64");
    expect(plans[255]).toEqual({
      bits: "11111111",
      network: "2001:db8:1200:abff::/64",
      last: "2001:db8:1200:abff:ffff:ffff:ffff:ffff",
    });
  });
  it("recusa prefixos e índices fora do plano", () => {
    for (const n of [23, 24.5, 33])
      expect(() => ipv4Plan(n)).toThrow(RangeError);
    for (const n of [-1, 256, NaN])
      expect(() => ipv6Plan(n)).toThrow(RangeError);
  });
});

describe("02.04 · Encaminhamento", () => {
  it("prioriza especificidade mesmo com métrica numérica mais alta", () => {
    const choice = nextHop("198.51.100.150");
    expect(choice.matches.map((m) => m.prefix)).toEqual([25, 24, 0]);
    expect(choice.hop).toBe("192.0.2.66");
    expect(nextHop("198.51.100.150", [25]).hop).toBe("192.0.2.65");
    expect(nextHop("198.51.100.127").best?.prefix).toBe(24);
    expect(nextHop("198.51.100.128").best?.prefix).toBe(25);
  });
  it("distingue entrega direta, rota padrão e ausência de caminho", () => {
    expect(nextHop("192.0.2.90").hop).toBe("192.0.2.90");
    expect(nextHop("198.51.100.30").hop).toBe("192.0.2.65");
    expect(nextHop("192.0.2.80").hop).toBe("192.0.2.80");
    expect(nextHop("203.0.113.8").best?.prefix).toBe(0);
    expect(nextHop("203.0.113.8", [0])).toEqual({
      best: null,
      hop: null,
      matches: [],
    });
  });
  it("rejeita um endereço ambíguo ou inválido", () => {
    for (const target of [
      "192.0.2",
      "192.000.2.3",
      "198.51.100.256",
      "a.0.0.1",
    ])
      expect(() => nextHop(target)).toThrow(RangeError);
  });
});

describe("02.05 · Tempo até o primeiro byte", () => {
  it("compõe DNS, TCP, TLS, HTTP e processamento sem duplicar etapas", () => {
    expect(firstByte(sessions[0], 50, 20)).toEqual({
      stages: { DNS: 25, TCP: 50, TLS: 50, HTTP: 50, Servidor: 20 },
      total: 195,
    });
    expect(firstByte(sessions[1], 50, 20).total).toBe(170);
    expect(firstByte(sessions[2], 50, 20).total).toBe(70);
    expect(firstByte(sessions[2], 1, 0).total).toBe(1);
  });
  it("reproduz o experimento de cache e dobra apenas o RTT do servidor", () => {
    expect(sessions.map((s) => firstByte(s, 40, 15).total)).toEqual([
      160, 135, 55,
    ]);
    expect(sessions.map((s) => firstByte(s, 80, 15).total)).toEqual([
      280, 255, 95,
    ]);
  });
  it("recusa tempos impossíveis", () => {
    expect(() => firstByte(sessions[0], 0, 20)).toThrow(RangeError);
    expect(() => firstByte(sessions[2], 45, -1)).toThrow(RangeError);
  });
});

describe("02.06 · Diagnóstico", () => {
  it("identifica uma hipótese sustentada em cada registro, inclusive com eco sem resposta", () => {
    const answers: Hypothesis[] = [
      "Resolução de nomes",
      "Enlace",
      "Serviço disponível",
      "Serviço HTTP",
      "Rota",
    ];
    answers.forEach((answer, index) => {
      expect(hypotheses.filter((h) => triage(index, h).correct)).toEqual([
        answer,
      ]);
      expect(triage(index, answer).reason).toBeTruthy();
    });
    expect(triage(2, "Enlace").reason).toContain("ICMP");
  });
  it("rejeita registro desconhecido e hipótese externa", () => {
    expect(() => triage(5, "Rota")).toThrow(RangeError);
    expect(() => triage(1, "" as Hypothesis)).toThrow(RangeError);
  });
});
