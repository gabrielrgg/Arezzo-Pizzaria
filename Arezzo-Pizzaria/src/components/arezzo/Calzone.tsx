import { useEffect, useRef } from "react";
import pizza from "@/assets/pizza-mussarela.webp.asset.json";
import calzone from "@/assets/doce-calzone.webp.asset.json";
import { waLink } from "@/lib/whatsapp";
import { gsap, prefersReducedMotion } from "./gsap";
import { Eyebrow, Magnetic, btnPrimary } from "./ui";

export function Calzone() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.set(".cz-photo", { autoAlpha: 0, scale: 0.85 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 65%", end: "center 35%", scrub: 1 } });
      tl.to(".cz-top", { rotateX: -178, duration: 1, ease: "power2.inOut" })
        .to(".cz-pizza", { scale: 0.85, y: 40, duration: 0.6 }, "<0.3")
        .to(".cz-pizza", { autoAlpha: 0, duration: 0.3 })
        .to(".cz-photo", { autoAlpha: 1, scale: 1, duration: 0.6 }, "<");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="calzone-title" className="grain relative overflow-hidden bg-charcoal py-24 md:py-36">
      <div className="warm-glow pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <div className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1200px]">
          <div className="cz-pizza absolute inset-0 [transform-style:preserve-3d]">
            <img src={pizza.url} alt="" loading="lazy" className="absolute inset-0 w-full [clip-path:inset(50%_0_0_0)]" />
            <img src={pizza.url} alt="" loading="lazy" className="cz-top absolute inset-0 w-full origin-center [backface-visibility:hidden] [clip-path:inset(0_0_50%_0)]" />
          </div>
          <img src={calzone.url} alt="Calzone aberto com queijo derretido" loading="lazy" className="cz-photo absolute inset-[6%] h-[88%] w-[88%] rounded-[2rem] object-cover shadow-[var(--shadow-deep)] motion-reduce:opacity-100" />
        </div>
        <div>
          <Eyebrow>Calzone</Eyebrow>
          <h2 id="calzone-title" className="mt-4 font-display text-[clamp(2.6rem,5.5vw,5rem)] uppercase leading-[0.92] text-cream">
            E se a sua pizza virasse um <span className="font-serif normal-case italic text-accent">calzone?</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-cream/70">
            Seu sabor favorito em uma versão dobrada e recheada. Consulte as opções disponíveis com a nossa equipe.
          </p>
          <div className="mt-8">
            <Magnetic>
              <a
                href={waLink("Olá, Arezzo! 🍕\n\nVim pelo site e gostaria de saber quais sabores estão disponíveis como calzone.")}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Quero experimentar
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
