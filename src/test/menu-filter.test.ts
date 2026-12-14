import { describe, expect, it } from "vitest";
import { PIZZAS } from "@/data/pizzas";
import { filtrar } from "@/lib/menu-filter";
import { mensagemPedido } from "@/lib/whatsapp";

describe("cardápio", () => {
  it("tem 58 sabores, 5 doces", () => {
    expect(PIZZAS).toHaveLength(58);
    expect(PIZZAS.filter((p) => p.tipo === "doce")).toHaveLength(5);
  });
  it("busca ignora acentos e maiúsculas", () => {
    expect(filtrar(PIZZAS, "CAMARAO", "todos", []).map((p) => p.numero)).toEqual([6, 19]);
  });
  it("busca por número", () => {
    expect(filtrar(PIZZAS, "43", "todos", []).map((p) => p.nome)).toEqual(["Pepperoni"]);
  });
  it("categoria com frango vem dos ingredientes", () => {
    expect(filtrar(PIZZAS, "", "frango", []).map((p) => p.numero)).toEqual([4, 21, 28, 34, 48]);
  });
  it("favoritas mostra só as salvas", () => {
    expect(filtrar(PIZZAS, "", "favoritas", [7, 57]).map((p) => p.numero)).toEqual([7, 57]);
  });
  it("mensagem do WhatsApp segue o modelo", () => {
    const m = mensagemPedido({ numero: "43", nome: "Pepperoni", quantidade: 1, observacoes: "Sem azeitonas, por favor." });
    expect(m).toContain("Pizza: 43 - Pepperoni\nQuantidade: 1\nObservações: Sem azeitonas, por favor.");
  });
});
