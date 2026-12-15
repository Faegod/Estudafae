import { describe, it, expect } from "vitest";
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
} from "../src/components/models";

describe("Experimentos de fundamentos", () => {
  it("recompõe todos os bytes e interpreta complemento de dois", () => {
    for (let n = 0; n < 256; n++) {
      const { bits, hex, signed } = byte(n);
      expect(bits.reduce((s, b, i) => s + b * weights[i]!, 0)).toBe(n);
      expect(parseInt(hex, 16)).toBe(n);
      expect(signed).toBe(new Int8Array([n])[0]);
    }
  });
  it("implementa cada tabela verdade, na ordem 00 01 10 11", () => {
    const columns = Object.values(gates).map((fn) =>
      [0, 1, 2, 3].map((n) => Number(fn(n > 1, n % 2 === 1))).join(""),
    );
    expect(columns).toEqual(["0001", "0111", "0110", "1110", "1000", "1100"]);
  });
  it("diferencia acerto local, acerto L2 e expulsão LRU", () => {
    const trace = hierarchy([0, 1, 0, 2, 1, 3, 4, 0]);
    expect(trace.map((e) => e.source)).toEqual([
      "RAM",
      "RAM",
      "L1",
      "RAM",
      "L2",
      "RAM",
      "RAM",
      "RAM",
    ]);
    expect(trace[0]?.l1).toEqual([0]);
    expect(trace[6]?.l2).toEqual([4, 3, 1, 2]);
  });
  it("conserva a demanda da CPU, mudando a espera", () => {
    const rr = schedule([5, 1, 2], 2);
    expect(rr.finish).toEqual([8, 3, 5]);
    expect(rr.wait).toEqual([3, 2, 3]);
    expect(schedule([5, 1, 2]).wait).toEqual([0, 5, 6]);
    expect(rr.total).toBe(8);
    expect(() => schedule([3], 0)).toThrow();
  });
  it("acertos alteram a recência sem mover a página entre quadros", () => {
    const trace = [0, 1, 2, 0, 3];
    expect(paging(trace, "FIFO")[4]?.evicted).toBe(0);
    expect(paging(trace, "LRU")[4]?.frames).toEqual([0, 3, 2]);
    expect(paging(trace, "LRU")[3]?.miss).toBe(false);
  });
  it("localiza o carregador para o modo correto", () => {
    expect(boot("UEFI", 2).hint).toContain("EFI");
    expect(boot("BIOS", 2).stages[2]).toContain("MBR");
    expect(boot("UEFI", -1).hint).toContain("iniciou");
  });
  it("separa limites de endereçamento e de entradas primárias", () => {
    expect(partition("MBR", 512, 4, 4).outside).toBe(2);
    expect(partition("MBR", 4096, 4, 4).fits).toBe(true);
    expect(partition("MBR", 4096, 4, 5).fits).toBe(false);
    expect(partition("GPT", 512, 4, 5).fits).toBe(true);
  });
  it("arredonda apenas quando necessário", () => {
    expect(allocate(4096, 4096).slack).toBe(0);
    expect(allocate(4097, 4096)).toEqual({
      blocks: 2,
      allocated: 8192,
      slack: 4095,
    });
  });
  it("com circuito aberto, toda a tensão aparece no contato", () => {
    expect(circuit(5, 100, false)).toEqual({
      amps: 0,
      watts: 0,
      resistor: 0,
      contact: 5,
    });
    expect(circuit(5, 100, true).watts).toBeCloseTo(0.25);
  });
});
