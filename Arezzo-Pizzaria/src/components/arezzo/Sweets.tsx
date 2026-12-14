import { useEffect, useRef } from "react";
import { DOCES_NUMEROS, formatNumero, getPizza, type Pizza } from "@/data/pizzas";
import { gsap, prefersReducedMotion } from "./gsap";
import { Eyebrow } from "./ui";

export function Sweets({ onPick }: { onPick: (p: Pizza) => void }) {
  const root = useRef<HTMLElement>(null);
  const list = DOCES_NUMEROS.map(getPizza).filter((p): p is Pizza => Boolean(p));

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = el.querySelector<HTMLElement>(".sw-track");
      if (!track) return;
      const dist = () => track.scrollWidth - window.innerWidth + 64;
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".sw-img").forEach((img, i) => {
        gsap.fromTo(img, { rotate: -25 + i * 6 }, { rotate: 25, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="doces-title" className="relative overflow-hidden bg-linear-to-br from-[oklch(0.26_0.05_35)] via-[oklch(0.2_0.03_30)] to-[oklch(0.3_0.09_15)] py-24 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow className="text-[oklch(0.8_0.1_15)] [&>span]:bg-[oklch(0.8_0.1_15)]">Pizzas doces</Eyebrow>
        <h2 id="doces-title" className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] uppercase leading-[0.92] text-cream">
          Sempre cabe uma <span className="font-serif normal-case italic text-[oklch(0.8_0.12_15)]">sobremesa.</span>
        </h2>
      </div>
      <div className="mt-12 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-8 lg:overflow-visible">
        <ul className="sw-track flex w-max snap-x snap-mandatory gap-5 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {list.map((p) => (
            <li key={p.numero} className="w-[78vw] max-w-[380px] snap-center">
              <article className="group overflow-hidden rounded-[2rem] bg-cream/5 ring-1 ring-cream/10 backdrop-blur">
                <div className="relative aspect-square overflow-hidden">
                  <img src={p.imagem} alt={`Pizza doce ${p.nome}`} loading="lazy" className="sw-img h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-125" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-serif text-sm italic text-gold">Nº {formatNumero(p.numero)}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl uppercase text-cream">{p.nome}</h3>
                  {p.sazonal && <p className="mt-1 text-xs font-bold uppercase tracking-wide text-accent">Sabor sazonal</p>}
                  <p className="mt-2 min-h-12 text-sm text-cream/70">{p.descricao}</p>
                  <button onClick={() => onPick(p)} className="mt-5 rounded-full bg-cream px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-gold active:scale-95">
                    Quero essa
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
