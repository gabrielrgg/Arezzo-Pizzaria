export const WHATSAPP_NUMBER = "5511977842925";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const MAPS_URL = "https://maps.app.goo.gl/EeEC9isaiihDHwCSA";
export const MAPS_EMBED =
  "https://maps.google.com/maps?q=Arezzo%20Pizzaria%40-23.4289859,-46.7929892&z=17&output=embed";
export const PHONES = [
  { label: "(11) 3911-0204", href: "tel:+551139110204" },
  { label: "(11) 3911-0131", href: "tel:+551139110131" },
];
export const WHATSAPP_LABEL = "(11) 97784-2925";

export function waLink(text: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export interface PedidoInput {
  numero: string;
  nome: string;
  quantidade: number;
  observacoes?: string;
  calzone?: boolean;
}

export function mensagemPedido({ numero, nome, quantidade, observacoes, calzone }: PedidoInput) {
  const linhas = [
    "Olá, Arezzo! 🍕",
    "",
    "Vim pelo site e gostaria de fazer um pedido.",
    "",
    `Pizza: ${numero} - ${nome}`,
    `Quantidade: ${quantidade}`,
  ];
  if (observacoes?.trim()) linhas.push(`Observações: ${observacoes.trim()}`);
  if (calzone) linhas.push("Gostaria de saber se esse sabor está disponível como calzone.");
  linhas.push("", "Poderiam me informar o valor e o prazo de entrega?");
  return linhas.join("\n");
}

export const mensagemGeral =
  "Olá, Arezzo! 🍕\n\nVim pelo site e gostaria de fazer um pedido.";
