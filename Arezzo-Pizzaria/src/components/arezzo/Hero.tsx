import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import pizza from "@/assets/pizza-pepperoni.webp.asset.json";
import manjericao from "@/assets/ing-manjericao.webp.asset.json";
import manjericao2 from "@/assets/ing-manjericao2.webp.asset.json";
import tomate from "@/assets/ing-tomate.webp.asset.json";
import azeitona from "@/assets/ing-azeitona.webp.asset.json";
import pepperoni from "@/assets/ing-pepperoni.webp.asset.json";
import queijo from "@/assets/ing-queijo.webp.asset.json";
import farinha from "@/assets/ing-farinha.webp.asset.json";
import { waLink, mensagemGeral } from "@/lib/whatsapp";
import { gsap, prefersReducedMotion } from "./gsap";
import { scrollToId } from "./smooth";
import { Magnetic, SplitWords, WhatsIcon, btnGhost, btnPrimary } from "./ui";

// depth: quanto cada ingrediente reage ao mouse; posição em % do palco da pizza
const FLOATERS = [
  { src: manjericao.url, cls: "left-[-6%] top-[8%] w-[22%]", depth: 40, rot: -20 },
  { src: tomate.url, cls: "right-[-8%] top-[2%] w-[24%]", depth: 55, rot: 15 },
  { src: azeitona.url, cls: "left-[4%] bottom-[2%] w-[12%]", depth: 70, rot: 0 },
  { src: pepperoni.url, cls: "right-[0%] bottom-[6%] w-[18%]", depth: 35, rot: 25 },
  { src: manjericao2.url, cls: "right-[22%] top-[-8%] w-[16%]", depth: 80, rot: 40 },
  { src: queijo.url, cls: "left-[28%] bottom-[-10%] w-[20%]", depth: 25, rot: -10 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduce) {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8 })
          .from(".hero-title .split-word", { yPercent: 110, duration: 1.1, stagger: 0.08 }, "-=0.5")
          .from(".hero-pizza", { scale: 0.6, rotate: -120, opacity: 0, duration: 1.6, ease: "expo.out" }, 0.1)
          .from(".hero-floater", { scale: 0, opacity: 0, duration: 1, stagger: 0.08, ease: "back.out(1.8)" }, 0.6)
          .from(".hero-desc", { y: 20, opacity: 0, duration: 0.8 }, "-=0.8")
          .from(".hero-cta > *", { y: 24, opacity: 0, stagger: 0.12, duration: 0.8 }, "-=0.6")
          .from(".hero-scroll", { opacity: 0, duration: 0.8 }, "-=0.3");

        // scroll: pizza gira e desce, ingredientes se afastam, título sai com máscara
        const st = { trigger: el, start: "top top", end: "bottom top", scrub: 0.8 };
        gsap.to(".hero-pizza-wrap", { rotate: 120, yPercent: 35, scale: 0.85, scrollTrigger: st });
        gsap.utils.toArray<HTMLElement>(".hero-floater").forEach((f, i) => {
          gsap.to(f, { x: (i % 2 ? 1 : -1) * (120 + i * 30), y: -80 - i * 40, rotate: (i % 2 ? 1 : -1) * 90, scrollTrigger: st });
        });
        gsap.to(".hero-copy", { yPercent: -30, opacity: 0, clipPath: "inset(0 0 100% 0)", scrollTrigger: { ...st, end: "70% top" } });
      }
    }, el);

    // parallax com o mouse
    const fine = window.matchMedia("(pointer: fine)").matches;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const setters = layers.map((l) => ({
      x: gsap.quickTo(l, "x", { duration: 1, ease: "power3.out" }),
      y: gsap.quickTo(l, "y", { duration: 1, ease: "power3.out" }),
      d: Number(l.dataset["depth"]),
    }));
    const light = el.querySelector<HTMLElement>(".hero-light");
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setters.forEach((s) => {
        s.x(nx * s.d);
        s.y(ny * s.d);
      });
      if (light) gsap.to(light, { x: nx * 120, y: ny * 80, duration: 1.4 });
    };
    if (fine && !reduce) window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section id="inicio" ref={root} className="grain relative flex min-h-svh items-center overflow-hidden bg-ink pt-28 pb-16 lg:pt-20">
      <div className="hero-light warm-glow pointer-events-none absolute -inset-20" />
      {/* farinha suspensa */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute size-1 rounded-full bg-cream/60"
            style={{ left: `${(i * 37) % 100}%`, top: `${40 + ((i * 23) % 60)}%`, animation: `flour ${6 + (i % 5)}s ${i * 0.6}s linear infinite` }}
          />
        ))}
        <img src={farinha.url} alt="" className="absolute -left-10 bottom-0 w-72 opacity-30" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="hero-copy relative z-10">
          <p className="hero-eyebrow mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-10 bg-gold" /> Arezzo Pizzaria Delivery
          </p>
          <h1 className="hero-title font-display text-[clamp(3.4rem,9vw,7.8rem)] uppercase leading-[0.9] text-cream">
            <SplitWords text="A felicidade vem em" />
            <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span className="split-word inline-block bg-linear-to-r from-accent to-gold bg-clip-text pr-2 font-serif normal-case italic text-transparent">
                fatias.
              </span>
            </span>
          </h1>
          <p className="hero-desc mt-6 max-w-md text-lg leading-relaxed text-cream/75">
            São 58 sabores para você escolher. Encontre o seu favorito e faça seu pedido pelo WhatsApp.
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <button onClick={() => scrollToId("cardapio")} className={btnPrimary}>
                Explorar cardápio
              </button>
            </Magnetic>
            <Magnetic>
              <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <WhatsIcon /> Pedir pelo WhatsApp
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero-pizza-wrap relative mx-auto aspect-square w-[88%] max-w-[640px] lg:w-full">
          <div data-depth="18" className="absolute inset-0">
            <div className="absolute inset-[8%] rounded-full bg-accent/20 blur-3xl" />
            <img
              src={pizza.url}
              alt="Pizza de pepperoni vista de cima, com manjericão e azeitonas"
              width={900}
              height={900}
              fetchPriority="high"
              className="hero-pizza relative w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)]"
            />
          </div>
          {FLOATERS.map((f, i) => (
            <div key={i} data-depth={f.depth} className={`absolute ${f.cls}`}>
              <div className="hero-floater">
              <img
                src={f.src}
                alt=""
                className="w-full drop-shadow-[0_20px_25px_rgba(0,0,0,0.6)]"
                style={{ rotate: `${f.rot}deg`, animation: `floaty ${5 + i}s ease-in-out ${i * 0.4}s infinite` }}
              />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollToId("preparo")}
        className="hero-scroll absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-cream/60 hover:text-cream"
      >
        Descubra o sabor
        <ArrowDown className="size-4 animate-bounce" />
      </button>
    </section>
  );
}
