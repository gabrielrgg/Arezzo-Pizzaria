import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

const TEXT = ["AREZZO", "58 SABORES", "PIZZAS SALGADAS", "PIZZAS DOCES", "CALZONE", "DELIVERY"];

export function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    const tween = gsap.to(el, { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 250, 6);
        const dir = self.direction;
        gsap.to(tween, { timeScale: dir * (1 + v), duration: 0.2, overwrite: true });
        gsap.to(tween, { timeScale: dir, duration: 1.2, delay: 0.25 });
      },
    });
    return () => {
      st.kill();
      tween.kill();
    };
  }, []);
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b"}>
      {[...TEXT, "AREZZO"].map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={i % 2 ? "px-6 font-serif text-[clamp(2.5rem,6vw,5rem)] italic" : "px-6 font-display text-[clamp(3rem,8vw,7rem)] uppercase"}>{t}</span>
          <span className="text-gold">•</span>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Arezzo — 58 sabores, pizzas salgadas, pizzas doces, calzone e delivery" className="overflow-hidden bg-secondary py-6 text-cream md:py-10">
      <div ref={track} className="flex w-max -rotate-1 whitespace-nowrap">
        {row("a")}
        {row("b")}
      </div>
    </section>
  );
}
