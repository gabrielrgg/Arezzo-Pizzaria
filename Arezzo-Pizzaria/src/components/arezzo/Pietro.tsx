import { useEffect, useRef, useState } from "react";
import forno from "@/assets/forno-pietro.webp.asset.json";
import { cn } from "@/lib/utils";
import { gsap, prefersReducedMotion } from "./gsap";
import { Eyebrow, SplitWords } from "./ui";

const HOTSPOTS = [
  { n: "01", t: "Esteira contínua", d: "A pizza percorre o forno durante o processo de cocção.", x: 22, y: 47 },
  { n: "02", t: "Controle de temperatura", d: "O ajuste do calor contribui para um preparo mais regular.", x: 84, y: 40 },
  { n: "03", t: "Tempo de preparo", d: "A velocidade da esteira permite controlar o tempo que a pizza permanece no forno.", x: 55, y: 30 },
];

export function Pietro() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".pietro-title .split-word", { yPercent: 110, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 70%" } });
      gsap.fromTo(".pietro-img", { xPercent: 15, scale: 0.9 }, { xPercent: -5, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".pietro-hot", { scale: 0, stagger: 0.15, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: ".pietro-img", start: "top 70%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  const cur = HOTSPOTS[active]!;

  return (
    <section ref={root} aria-labelledby="pietro-title" className="relative overflow-hidden bg-paper py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <Eyebrow className="text-secondary [&>span]:bg-secondary">Forno de esteira</Eyebrow>
          <h2 id="pietro-title" className="pietro-title mt-5 font-display text-[clamp(2.8rem,6vw,5.5rem)] uppercase leading-[0.92]">
            <SplitWords text="O segredo está no caminho." />
          </h2>
          <p className="mt-4 font-serif text-2xl italic text-secondary">Conheça nosso forno de esteira Pietro.</p>
          <p className="mt-6 max-w-md leading-relaxed text-ink/70">
            Nosso forno de esteira conduz cada pizza por um percurso controlado, ajudando a manter o tempo de exposição e a
            temperatura sob medida. O resultado é um preparo mais uniforme, pizza após pizza.
          </p>

          <ol className="mt-10 space-y-2">
            {HOTSPOTS.map((h, i) => (
              <li key={h.n}>
                <button
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-pressed={active === i}
                  className={cn(
                    "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                    active === i ? "border-secondary/30 bg-cream shadow-lg" : "border-transparent hover:bg-cream/60",
                  )}
                >
                  <span className="font-serif text-xl italic text-primary">{h.n}</span>
                  <span>
                    <span className="block font-bold uppercase tracking-wide">{h.t}</span>
                    <span className={cn("grid transition-all duration-500", active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <span className="overflow-hidden text-sm text-ink/70">{h.d}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative">
          <div className="absolute inset-[10%] rounded-full bg-accent/25 blur-3xl" />
          <div className="pietro-img relative">
            <img src={forno.url} alt="Forno de esteira Pietro usado pela Arezzo Pizzaria" width={1372} height={1003} loading="lazy" className="w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)]" />
            {HOTSPOTS.map((h, i) => (
              <button
                key={h.n}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-label={`${h.n} — ${h.t}`}
                className="pietro-hot absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                <span className={cn("absolute inset-0 rounded-full bg-primary/40", active === i && "animate-ping")} />
                <span className={cn("relative grid size-9 place-items-center rounded-full border-2 border-cream text-xs font-bold text-cream transition-colors", active === i ? "bg-primary" : "bg-ink")}>
                  {h.n}
                </span>
              </button>
            ))}
            <div
              className="pointer-events-none absolute z-10 hidden w-60 -translate-x-1/2 rounded-2xl bg-ink p-4 text-cream shadow-2xl transition-all duration-500 md:block"
              style={{ left: `${Math.min(Math.max(cur.x, 22), 78)}%`, top: `${cur.y + 10}%` }}
            >
              <p className="font-bold uppercase tracking-wide text-accent">{cur.t}</p>
              <p className="mt-1 text-sm text-cream/80">{cur.d}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
