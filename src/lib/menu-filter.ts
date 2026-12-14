import type { Pizza } from "@/data/pizzas";

export type Categoria =
  | "todos"
  | "salgadas"
  | "doces"
  | "frango"
  | "calabresa"
  | "bacon"
  | "atum"
  | "camarao"
  | "queijos"
  | "favoritas";

export const CATEGORIAS: { id: Categoria; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "salgadas", label: "Salgadas" },
  { id: "doces", label: "Doces" },
  { id: "frango", label: "Com frango" },
  { id: "calabresa", label: "Com calabresa" },
  { id: "bacon", label: "Com bacon" },
  { id: "atum", label: "Com atum" },
  { id: "camarao", label: "Com camarão" },
  { id: "queijos", label: "Queijos" },
  { id: "favoritas", label: "Favoritas" },
];

export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const QUEIJOS = ["mussarela", "catupiry", "provolone", "parmesao", "cheddar", "bufala"];

const has = (p: Pizza, term: string) => p.ingredientes.some((i) => normalize(i).includes(term));

/** Queijos: sabores feitos só de queijos (fora as azeitonas) ou com três tipos ou mais. */
export function isQueijos(p: Pizza): boolean {
  if (p.tipo !== "salgada") return false;
  const ing = p.ingredientes.map(normalize).filter((i) => i !== "azeitonas");
  const cheeses = ing.filter((i) => QUEIJOS.some((q) => i.includes(q)));
  return cheeses.length >= 3 || (ing.length > 0 && cheeses.length === ing.length);
}

export function matchCategoria(p: Pizza, c: Categoria, favoritos: number[]): boolean {
  switch (c) {
    case "todos":
      return true;
    case "salgadas":
      return p.tipo === "salgada";
    case "doces":
      return p.tipo === "doce";
    case "frango":
      return has(p, "frango");
    case "calabresa":
      return has(p, "calabresa");
    case "bacon":
      return has(p, "bacon");
    case "atum":
      return has(p, "atum");
    case "camarao":
      return has(p, "camarao");
    case "queijos":
      return isQueijos(p);
    case "favoritas":
      return favoritos.includes(p.numero);
  }
}

export function matchBusca(p: Pizza, busca: string): boolean {
  const q = normalize(busca);
  if (!q) return true;
  if (/^\d+$/.test(q)) return p.numero === Number(q);
  return normalize(p.nome).includes(q) || normalize(p.descricao).includes(q);
}

export function filtrar(pizzas: Pizza[], busca: string, c: Categoria, favoritos: number[]) {
  return pizzas.filter((p) => matchCategoria(p, c, favoritos) && matchBusca(p, busca));
}
