import { useEffect, useRef } from "react";
import banner from "@/assets/banner-queijo.webp.asset.json";
import { waLink, mensagemGeral } from "@/lib/whatsapp";
import { gsap, prefersReducedMotion } from "./gsap";
import { Magnetic, SplitWords, WhatsIcon, btnWhats } from "./ui";

export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".fc-img", { scale: 1.02 }, { scale: 1.18, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".fc-title .split-word", { yPercent: 110, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 60%" } });
      gsap.from(".fc-rest > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: el, start: "top 50%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} aria-labelledby="fc-title" className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink">
      <img src={banner.url} alt="Fatia de pizza sendo levantada com queijo derretendo" loading="lazy" width={2172} height={724} className="fc-img absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/75 to-transparent md:via-ink/40" />
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-xl">
          <h2 id="fc-title" className="fc-title font-display text-[clamp(4rem,11vw,9rem)] uppercase leading-[0.85] text-cream">
            <SplitWords text="Deu fome?" />
          </h2>
          <div className="fc-rest">
            <p className="mt-6 text-xl text-cream/80">A sua próxima pizza está a uma mensagem de distância.</p>
            <div className="mt-9">
              <Magnetic>
                <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" className={btnWhats}>
                  <WhatsIcon /> Chamar no WhatsApp
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
