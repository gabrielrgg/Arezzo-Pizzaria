// Cardápio oficial da Arezzo Pizzaria — 58 sabores, transcritos do cardápio impresso.
// Para alterar um sabor, edite a lista RAW abaixo (número | nome | ingredientes).
import mussarelaImg from "@/assets/pizza-mussarela.webp.asset.json";
import frangoImg from "@/assets/pizza-frango.webp.asset.json";
import eleganteImg from "@/assets/pizza-elegante.webp.asset.json";
import pepperoniImg from "@/assets/pizza-pepperoni.webp.asset.json";
import bananaImg from "@/assets/doce-banana.webp.asset.json";
import romeuImg from "@/assets/doce-romeu-julieta.webp.asset.json";
import sensazioneImg from "@/assets/doce-sensazione.webp.asset.json";
import prestigioImg from "@/assets/doce-prestigio.webp.asset.json";
import brigatoneImg from "@/assets/doce-brigatone.webp.asset.json";

import { MENU_PHOTOS } from "./menu-photos";

export type PizzaTipo = "salgada" | "doce";

export interface Pizza {
  numero: number;
  nome: string;
  descricao: string;
  ingredientes: string[];
  tipo: PizzaTipo;
  imagem?: string;
  miniatura?: string;
  /** true quando a imagem tem fundo transparente (pizza recortada). */
  recorte?: boolean;
  sazonal?: boolean;
}

const SALGADAS: [number, string, string][] = [
  [1, "Alho", "Alho, mussarela, parmesão e azeitonas."],
  [2, "Alemã", "Calabresa moída, cebola, catupiry e azeitonas."],
  [3, "À Moda da Casa", "Presunto, palmito, ervilha, ovos, mussarela e azeitonas."],
  [4, "À Moda do Pizzaiolo", "Presunto, frango, milho, catupiry, mussarela e azeitonas."],
  [5, "Azure", "Mussarela, tomate seco e azeitonas."],
  [6, "Arezzo", "Camarão, palmito, catupiry, mussarela, tomate e azeitonas."],
  [7, "Atum", "Atum, cebola, tomate e azeitonas."],
  [8, "Baiana", "Calabresa moída com pimenta, cebola, mussarela e azeitonas."],
  [9, "Bacon", "Bacon, mussarela, ovos e azeitonas."],
  [10, "Brasil", "Brócolis, catupiry, palmito, ervilha, alcaparras e azeitonas."],
  [11, "Brócolis I", "Brócolis, bacon, alho, peito de peru, catupiry e azeitonas."],
  [12, "Brócolis II", "Brócolis, bacon, mussarela e azeitonas."],
  [13, "Basca", "Carne seca, tomate, mussarela e azeitonas."],
  [14, "Brasileira", "Atum, milho, palmito, catupiry e azeitonas."],
  [15, "Bambina", "Presunto, bacon, ervilha, cebola, mussarela e azeitonas."],
  [16, "Bauru", "Presunto, mussarela, tomate e azeitonas."],
  [17, "Calabresa", "Calabresa, cebola e azeitonas."],
  [18, "Catupiry", "Catupiry e azeitonas."],
  [19, "Camarão", "Camarão, catupiry, tomate e azeitonas."],
  [20, "Cinco Queijos", "Mussarela, catupiry, provolone, parmesão, cheddar e azeitonas."],
  [21, "Caipira", "Frango, milho, bacon, mussarela e azeitonas."],
  [22, "Champignon", "Champignon, mussarela, bacon e azeitonas."],
  [23, "Escarola", "Escarola, mussarela, bacon e azeitonas."],
  [24, "Espanhola", "Atum, palmito, cebola, mussarela e azeitonas."],
  [25, "Elegante", "Mussarela de búfala, tomate seco, rúcula e azeitonas."],
  [26, "Florença", "Calabresa, palmito, ervilhas, ovos, provolone e azeitonas."],
  [27, "Florentino", "Presunto, palmito, mussarela, manjericão e azeitonas."],
  [28, "Frango", "Frango, catupiry e azeitonas."],
  [29, "Francesa", "Peito de peru, champignon, mussarela e azeitonas."],
  [30, "Gaúcha", "Bacon, lombo canadense, champignon, mussarela e azeitonas."],
  [31, "Inglesa", "Presunto, champignon, catupiry, cheddar e azeitonas."],
  [32, "Italiana", "Escarola, palmito, ervilha, ovos, bacon, mussarela, tomate e azeitonas."],
  [33, "Lombo", "Lombo, cebola e azeitonas."],
  [34, "Mineira", "Frango, ervilha, palmito, catupiry, cheddar e azeitonas."],
  [35, "Marguerita", "Mussarela, parmesão, tomate, manjericão e azeitonas."],
  [36, "Milho", "Milho verde, catupiry e azeitonas."],
  [37, "Maresia", "Atum, catupiry e azeitonas."],
  [38, "Milano", "Peito de peru, ervilha, cebola, mussarela e azeitonas."],
  [39, "Mussarela", "Mussarela, tomate e azeitonas."],
  [40, "Napolitana", "Mussarela, tomate, parmesão e azeitonas."],
  [41, "Nordestina", "Carne seca, calabresa moída, mussarela e azeitonas."],
  [42, "Portuguesa", "Presunto, mussarela, ovos e azeitonas."],
  [43, "Pepperoni", "Mussarela, salame pepperoni, manjericão e azeitonas."],
  [44, "Peito de Peru", "Peito de peru, mussarela e azeitonas."],
  [45, "Palmito", "Palmito, mussarela e azeitonas."],
  [46, "Paulista", "Atum, palmito, mussarela e azeitonas."],
  [47, "Pizzani", "Calabresa moída, catupiry, champignon, cheddar, cebola e azeitonas."],
  [48, "Siciliana", "Frango, bacon, catupiry, champignon, tomate e azeitonas."],
  [49, "Toscana", "Calabresa, cebola, mussarela e azeitonas."],
  [50, "Três Queijos", "Mussarela, catupiry, provolone e azeitonas."],
  [51, "Valência", "Calabresa, alcaparras, palmito, mussarela e azeitonas."],
  [52, "Vicenzo", "Palmito, bacon, pimentão, ervilhas, cebola, mussarela e azeitonas."],
  [53, "Vegetariana", "Brócolis, milho, ervilha, champignon, palmito e cebola."],
];

const DOCES: [number, string, string][] = [
  [54, "Banana Especiale", "Banana, açúcar, canela e leite condensado."],
  [55, "Romeu e Julieta", "Mussarela e goiabada."],
  [56, "Sensazione", "Chocolate cremoso, morango e granulado."],
  [57, "Prestígio", "Chocolate coberto com coco."],
  [58, "Brigatone", "Chocolate e granulado."],
];

const IMAGENS: Record<number, { src: string; recorte: boolean }> = {
  39: { src: mussarelaImg.url, recorte: true },
  28: { src: frangoImg.url, recorte: true },
  25: { src: eleganteImg.url, recorte: true },
  43: { src: pepperoniImg.url, recorte: true },
  54: { src: bananaImg.url, recorte: false },
  55: { src: romeuImg.url, recorte: false },
  56: { src: sensazioneImg.url, recorte: false },
  57: { src: prestigioImg.url, recorte: false },
  58: { src: brigatoneImg.url, recorte: false },
};

export function splitIngredientes(descricao: string): string[] {
  return descricao
    .replace(/\.$/, "")
    .split(/,\s*|\s+e\s+(?=[^,]*$)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function build(rows: [number, string, string][], tipo: PizzaTipo): Pizza[] {
  return rows.map(([numero, nome, descricao]) => {
    const img = IMAGENS[numero];
    const p: Pizza = { numero, nome, descricao, ingredientes: splitIngredientes(descricao), tipo };
    if (img) {
      p.imagem = img.src;
      p.recorte = img.recorte;
    }
    const photo = MENU_PHOTOS[numero];
    if (photo) {
      p.imagem = photo.src;
      p.miniatura = photo.thumbnail;
      p.recorte = false;
    }
    if (numero === 56) p.sazonal = true;
    return p;
  });
}

export const PIZZAS: Pizza[] = [...build(SALGADAS, "salgada"), ...build(DOCES, "doce")];

export const formatNumero = (n: number) => String(n).padStart(2, "0");

export const DESTAQUES = [39, 28, 25, 43];
export const DOCES_NUMEROS = [54, 55, 56, 57, 58];

export const getPizza = (n: number) => PIZZAS.find((p) => p.numero === n);
