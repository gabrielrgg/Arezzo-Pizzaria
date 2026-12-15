import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DESTAQUES, formatNumero, getPizza, type Pizza } from "@/data/pizzas";
import { cn } from "@/lib/utils";
import { Eyebrow, Magnetic, btnPrimary } from "./ui";

const BGS = ["from-accent/25", "from-gold/25", "from-whatsapp/15", "from-primary/30"];

export function Highlights({ onPick }: { onPick: (p: Pizza) => void }) {
  const list = DESTAQUES.map(getPizza).filter((p): p is Pizza => Boolean(p));
  const [[idx, dir], setState] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setState(([i]) => [(i + d + list.length) % list.length, d]);
  const p = list[idx]!;

  return (
    <section aria-labelledby="destaques-title" className="grain relative overflow-hidden bg-ink py-24 md:py-32">
      <div className={cn("pointer-events-none absolute inset-0 bg-radial-[at_70%_50%] to-transparent to-60% transition-colors duration-1000", BGS[idx])} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Eyebrow>Para começar</Eyebrow>
        <h2 id="destaques-title" className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] uppercase leading-none text-cream">
          Qual vai ser a <span className="font-serif normal-case italic text-accent">de hoje?</span>
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="order-2 min-w-0 lg:order-1" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div key={p.numero} className="min-h-[18rem] lg:min-h-[22rem]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.22 }}>
                <p className="font-serif text-3xl italic text-gold">Nº {formatNumero(p.numero)}</p>
                <h3 className="mt-1 flex flex-wrap font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.9] text-cream">
                  {p.nome.split("").map((ch, i) => (
                    <motion.span key={i} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.035, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} className="inline-block">
                      {ch === " " ? "\u00a0" : ch}
                    </motion.span>
                  ))}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.ingredientes.map((i) => (
                    <li key={i} className="rounded-full border border-cream/15 px-4 py-1.5 text-sm text-cream/80">
                      {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Magnetic>
                    <button onClick={() => onPick(p)} className={btnPrimary}>
                      Quero essa
                    </button>
                  </Magnetic>
                  <span className="text-sm text-cream/50">Consultar valor</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-3">
              <button onClick={() => go(-1)} aria-label="Sabor anterior" className="grid size-12 place-items-center rounded-full border border-cream/20 text-cream transition hover:bg-cream hover:text-ink">
                <ChevronLeft />
              </button>
              <button onClick={() => go(1)} aria-label="Próximo sabor" className="grid size-12 place-items-center rounded-full border border-cream/20 text-cream transition hover:bg-cream hover:text-ink">
                <ChevronRight />
              </button>
              <div className="ml-3 flex gap-2" role="tablist" aria-label="Sabores em destaque">
                {list.map((x, i) => (
                  <button
                    key={x.numero}
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={x.nome}
                    onClick={() => setState([i, i > idx ? 1 : -1])}
                    className={cn("h-2 rounded-full transition-all duration-500", i === idx ? "w-10 bg-accent" : "w-2 bg-cream/30 hover:bg-cream/60")}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative order-1 mx-auto aspect-square w-full max-w-[560px] lg:order-2">
            <div className="absolute inset-[12%] rounded-full bg-accent/20 blur-3xl" />
            <AnimatePresence initial={false} mode="wait" custom={dir}>
              <motion.img
                key={p.numero}
                src={`/images/pizza-${p.nome.toLowerCase()}.webp`}
                alt={`Pizza ${p.nome}`}
                loading="lazy"
                draggable={false}
                custom={dir}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                initial={{ x: dir >= 0 ? 24 : -24, rotate: dir >= 0 ? 5 : -5, opacity: 0, scale: 0.96 }}
                animate={{ x: 0, rotate: 0, opacity: 1, scale: 1 }}
                exit={{ x: dir >= 0 ? -24 : 24, rotate: dir >= 0 ? -5 : 5, opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0 h-full w-full object-contain p-[5%] cursor-grab touch-pan-y drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)] active:cursor-grabbing"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
