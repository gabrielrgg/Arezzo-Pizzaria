import { pizzaContour } from "./pizza-contour";
import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatNumero, type Pizza } from "@/data/pizzas";
import { mensagemPedido, waLink } from "@/lib/whatsapp";
import { WhatsIcon, btnWhats } from "./ui";

export function OrderDialog({ pizza, onClose }: { pizza: Pizza | null; onClose: () => void }) {
  const [qtd, setQtd] = useState(1);
  const [obs, setObs] = useState("");
  const [calzone, setCalzone] = useState(false);

  useEffect(() => {
    if (pizza) {
      setQtd(1);
      setObs("");
      setCalzone(false);
    }
  }, [pizza]);

  const href = pizza
    ? waLink(mensagemPedido({ numero: formatNumero(pizza.numero), nome: pizza.nome, quantidade: qtd, observacoes: obs, calzone }))
    : "#";

  return (
    <Dialog open={Boolean(pizza)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="z-[120] flex w-[calc(100%-1.5rem)] max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-3xl [&>button]:z-10 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-ink border-cream/10 bg-charcoal p-0 text-cream sm:max-w-lg sm:rounded-3xl">
        {pizza && (
          <>
            <div data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain">
            <div className="relative grid h-[clamp(96px,17dvh,160px)] w-full place-items-center overflow-hidden">

              {pizza.imagem ? (
                <img src={[25,28,39,43].includes(pizza.numero) ? `/images/pizza-${pizza.nome.toLowerCase()}.webp` : pizza.imagem} style={[25,28,39,43].includes(pizza.numero) ? undefined : {clipPath: pizzaContour(pizza.numero)}} alt={`Pizza ${pizza.nome}`} width={768} height={768} decoding="async" className="relative aspect-square h-full min-h-0 max-w-full object-contain drop-shadow-lg" />
              ) : (
                <span className="relative font-display text-8xl text-cream/90">{formatNumero(pizza.numero)}</span>
              )}
            </div>
            <div className="px-5 pb-3 sm:px-6">
              <p className="mb-2 text-xs text-cream/50">Imagens ilustrativas.</p>
              <p className="font-serif text-lg italic text-gold">Nº {formatNumero(pizza.numero)}</p>
              <DialogTitle className="font-display text-4xl uppercase leading-none">{pizza.nome}</DialogTitle>
              <DialogDescription className="mt-3 text-cream/70">{pizza.descricao}</DialogDescription>
              {pizza.sazonal && <p className="mt-2 text-xs font-bold uppercase tracking-wide text-accent">Sabor sazonal — consulte a disponibilidade</p>}

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wide text-cream/70">Quantidade</span>
                <div className="flex items-center gap-1 rounded-full border border-cream/15 p-1">
                  <button onClick={() => setQtd((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade" className="grid size-9 place-items-center rounded-full hover:bg-cream/10 disabled:opacity-30" disabled={qtd <= 1}>
                    <Minus className="size-4" />
                  </button>
                  <span className="w-8 text-center font-bold" aria-live="polite">{qtd}</span>
                  <button onClick={() => setQtd((q) => Math.min(20, q + 1))} aria-label="Aumentar quantidade" className="grid size-9 place-items-center rounded-full hover:bg-cream/10">
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>

              <label className="mt-5 block">
                <span className="text-sm font-semibold uppercase tracking-wide text-cream/70">Observações</span>
                <textarea
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  maxLength={300}
                  rows={3}
                  placeholder="Ex.: sem azeitonas, por favor."
                  className="mt-2 w-full resize-none rounded-2xl border border-cream/15 bg-ink/60 p-4 text-cream outline-hidden placeholder:text-cream/30 focus:border-accent"
                />
              </label>

              {pizza.tipo === "salgada" && (
                <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl border border-cream/10 p-4 hover:bg-cream/5">
                  <input type="checkbox" checked={calzone} onChange={(e) => setCalzone(e.target.checked)} className="size-5 accent-accent" />
                  <span className="text-sm">Quero saber se esse sabor está disponível como calzone</span>
                </label>
              )}

            </div></div>
            <div className="shrink-0 border-t border-cream/10 p-3 sm:p-4">
              <a href={href} target="_blank" rel="noopener noreferrer" className={`${btnWhats} min-h-12 w-full`}>
                <WhatsIcon /> Continuar no WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-cream/50">O valor e o prazo de entrega são confirmados pela nossa equipe no WhatsApp.</p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
