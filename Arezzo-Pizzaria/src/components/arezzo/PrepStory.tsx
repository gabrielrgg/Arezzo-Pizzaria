import { useEffect, useRef } from "react";
import massa from "@/assets/preparo-massa.webp.asset.json";
import molho from "@/assets/preparo-molho.webp.asset.json";
import mussarela from "@/assets/preparo-mussarela.webp.asset.json";
import montada from "@/assets/preparo-montada.webp.asset.json";
import assada from "@/assets/pizza-assada.webp.asset.json";
import forno from "@/assets/forno-pietro.webp.asset.json";
import ingPepperoni from "@/assets/ing-pepperoni.webp.asset.json";
import ingManjericao from "@/assets/ing-manjericao.webp.asset.json";
import ingManjericao2 from "@/assets/ing-manjericao2.webp.asset.json";
import ingAzeitona from "@/assets/ing-azeitona.webp.asset.json";
import ingQueijo from "@/assets/ing-queijo.webp.asset.json";
import ingTomate from "@/assets/ing-tomate.webp.asset.json";
import vapor from "@/assets/ing-vapor.webp.asset.json";
import { gsap, prefersReducedMotion } from "./gsap";
import { scrollToId } from "./smooth";
import { Magnetic, btnPrimary } from "./ui";
import { OvenScene } from "./OvenScene";

const MOMENTOS = [
  { n: "01", t: "Tudo começa com a massa.", d: "Aberta à mão, leve e no ponto certo para receber cada ingrediente." },
  { n: "02", t: "Cada ingrediente faz a diferença.", d: "Molho, mussarela, pepperoni, manjericão e azeitonas — camada por camada." },
  { n: "03", t: "Tecnologia que dá o ponto.", d: "A pizza segue pela esteira do forno Pietro, com tempo e calor controlados." },
  { n: "04", t: "Pronta para conquistar você.", d: "Borda dourada, queijo derretido e aquele aroma que chega antes da pizza." },
];

// Ingredientes que caem sobre a pizza (posição final em % do disco)
const DROPS = [
  { src: ingTomate.url, x: 30, y: 28, w: 22, from: [-260, -320] as const, r: -160 },
  { src: ingQueijo.url, x: 58, y: 52, w: 26, from: [300, -260] as const, r: 120 },
  { src: ingPepperoni.url, x: 34, y: 58, w: 18, from: [-340, 120] as const, r: 200 },
  { src: ingPepperoni.url, x: 62, y: 30, w: 17, from: [320, -80] as const, r: -220 },
  { src: ingManjericao.url, x: 48, y: 40, w: 16, from: [-120, -380] as const, r: 260 },
  { src: ingManjericao2.url, x: 26, y: 46, w: 13, from: [380, 260] as const, r: -140 },
  { src: ingAzeitona.url, x: 68, y: 64, w: 9, from: [-300, 300] as const, r: 90 },
  { src: ingAzeitona.url, x: 46, y: 70, w: 8, from: [260, 340] as const, r: -90 },
];

export function PrepStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (c) => {
      const mobile = Boolean(c.conditions?.["mobile"]);
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: el, start: "top top", end: mobile ? "+=220%" : "+=320%", pin: ".prep-stage", scrub: true, anticipatePin: 1 },
      });
      const txt = (i: number) => `.prep-text-${i}`;
      gsap.set(".prep-text", { autoAlpha: 0, y: 40 });
      gsap.set(txt(0), { autoAlpha: 1, y: 0 });
      gsap.set([".layer-molho", ".layer-mussarela", ".layer-montada", ".layer-assada"], { clipPath: "circle(0% at 50% 50%)" });
      gsap.set(".prep-drop", { autoAlpha: 0 });
      gsap.set(".oven-scene", { autoAlpha: 0 });
      gsap.set(".prep-steam", { autoAlpha: 0 });
      gsap.set(".prep-cta", { autoAlpha: 0, y: 30 });

      // 1 → massa gira levemente
      tl.fromTo(".prep-pizza", { rotate: -40, scale: 0.85 }, { rotate: 0, scale: 1, duration: 1 })
        // 2 → camadas e ingredientes independentes
        .to(txt(0), { autoAlpha: 0, y: -40, duration: 0.4 })
        .to(txt(1), { autoAlpha: 1, y: 0, duration: 0.4 }, "<0.2")
        .to(".layer-molho", { clipPath: "circle(75% at 50% 50%)", duration: 0.8 })
        .to(".layer-mussarela", { clipPath: "circle(75% at 50% 50%)", duration: 0.8 })
        .to(".prep-pizza", { rotate: 90, duration: 2.4, ease: "none" }, "<-0.8");
      DROPS.forEach((d, i) => {
        tl.fromTo(
          `.prep-drop-${i}`,
          { x: d.from[0], y: d.from[1], rotate: d.r, autoAlpha: 0, scale: 1.4 },
          { x: 0, y: 0, rotate: 0, autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" },
          i === 0 ? ">-1.2" : "<0.12",
        );
      });
      tl.to(".layer-montada", { clipPath: "circle(75% at 50% 50%)", duration: 0.6 })
        .to(".prep-drop", { autoAlpha: 0, scale: 0.6, duration: 0.4, stagger: 0.03 }, "<0.2")
        // One reversible timeline: oven chapter lasts ten units (0–100%).
        .to(txt(1), { autoAlpha: 0, y: -40, duration: 0.4 })
        .to(txt(2), { autoAlpha: 1, y: 0, duration: 0.4 }, "<0.2")
        .addLabel("oven")
        .set(".prep-pizza-move", { visibility: "hidden" }, "oven")
        .set(".oven-scene", { autoAlpha: 1 }, "oven")
        // 0–20%: settle from overhead onto the belt, retaining a contact shadow.
        .fromTo(".oven-disc", { attr: { x: 586, y: 223, width: 170, height: 170 } }, { attr: { x: 575, y: 220, width: 164, height: 47 }, duration: 2, immediateRender: false }, "oven")
        // 20–50%: only the mouth contour occludes the advancing pizza.
        .to(".oven-disc", { attr: { x: 427, y: 160, width: 164, height: 47 }, duration: 3, ease: "none" }, "oven+=2")
        .to(".oven-heat", { opacity: 0.8, duration: 1 }, "oven+=4")
        // 50–65%: swap fully behind the mask; editorial cut to exit close-up.
        .set(".oven-raw", { attr: { visibility: "hidden" } }, "oven+=5.5")
        .set(".oven-baked", { attr: { visibility: "visible" } }, "oven+=5.5")
        .set(".oven-frame", { attr: { "clip-path": "url(#pietro-exit-frame)" } }, "oven+=5.8")
        .set(".oven-angle", { attr: { transform: "translate(1000 0) scale(-1 1)" } }, "oven+=5.8")
        .set(".oven-camera", { attr: { viewBox: "210 173 345 125" } }, "oven+=5.8")
        .set(".oven-shot", { opacity: 0 }, "oven+=5.8")
        .set(".oven-exit-shot", { opacity: 1 }, "oven+=5.8")
        // 65–90%: baked crust appears first; steam only once exposed.
        .to(".oven-disc", { attr: { x: 575, y: 220, width: 164, height: 47 }, duration: 2.5, ease: "none" }, "oven+=6.5")
        .to(".oven-vapor", { opacity: 0.3, y: -8, duration: 1.3 }, "oven+=7.7")
        .to(".oven-heat", { opacity: 0.25, duration: 1 }, "oven+=8")
        // 90–100%: hold the finished pizza still with the menu control visible.
        .to(txt(2), { autoAlpha: 0, y: -40, duration: 0.3 }, "oven+=9")
        .to(txt(3), { autoAlpha: 1, y: 0, duration: 0.3 }, "oven+=9.1")
        .to(".prep-cta", { autoAlpha: 1, y: 0, duration: 0.3 }, "oven+=9.2")
        .to({}, { duration: 1 }, "oven+=9");
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="preparo" ref={root} className="relative bg-charcoal" aria-label="Nosso preparo">
      <div className="hidden motion-reduce:block mx-auto max-w-5xl px-5 py-20 text-cream">
        <h2 className="font-display text-4xl uppercase">Da montagem ao forno. Do forno à sua mesa.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[{ src: montada.url, title: "Pizza montada" }, { src: forno.url, title: "Forno Pietro" }, { src: assada.url, title: "Pizza assada" }].map((step) => (
            <figure key={step.title}><img src={step.src} alt={step.title} width={600} height={600} loading="lazy" className="aspect-square w-full object-contain"/><figcaption className="mt-3 text-center font-bold">{step.title}</figcaption></figure>
          ))}
        </div>
        <button onClick={() => scrollToId("cardapio")} className={`${btnPrimary} mt-8`}>Escolher meu sabor</button>
      </div>
      <div className="prep-stage motion-reduce:hidden grain relative flex min-h-svh items-center overflow-hidden">
        <div className="warm-glow pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-24 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:px-8">
          {/* textos */}
          <div className="relative z-20 grid">
            {MOMENTOS.map((m, i) => (
              <div
                key={m.n}
                className={`prep-text prep-text-${i} col-start-1 row-start-1 motion-reduce:row-start-auto motion-reduce:mb-10 ${i > 0 ? "motion-safe:opacity-0" : ""}`}
              >
                <p className="font-serif text-2xl italic text-accent">{m.n}</p>
                <h2 className="mt-2 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] uppercase leading-[0.95] text-cream">{m.t}</h2>
                <p className="mt-4 max-w-sm text-cream/70">{m.d}</p>
                {i === 3 && (
                  <div className="prep-cta mt-8">
                    <Magnetic>
                      <button onClick={() => scrollToId("cardapio")} className={btnPrimary}>
                        Escolher meu sabor
                      </button>
                    </Magnetic>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* palco */}
          <div className="relative mx-auto aspect-square w-full max-w-[620px]">
            <OvenScene />

            <div className="prep-pizza-move absolute inset-0 z-[5]">
              <div className="prep-pizza absolute inset-0">
                <img src={massa.url} alt="Massa aberta" loading="lazy" className="absolute inset-0 w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
                <img src={molho.url} alt="" loading="lazy" className="motion-safe:[clip-path:circle(0%)] layer-molho absolute inset-0 w-full" />
                <img src={mussarela.url} alt="" loading="lazy" className="motion-safe:[clip-path:circle(0%)] layer-mussarela absolute inset-0 w-full" />
                <img src={montada.url} alt="" loading="lazy" className="motion-safe:[clip-path:circle(0%)] layer-montada absolute inset-0 w-full" />
                <img src={assada.url} alt="" loading="lazy" className="motion-safe:[clip-path:circle(0%)] layer-assada absolute inset-0 w-full" />
                {DROPS.map((d, i) => (
                  <img
                    key={i}
                    src={d.src}
                    alt=""
                    loading="lazy"
                    className={`prep-drop prep-drop-${i} absolute opacity-0 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]`}
                    style={{ left: `${d.x - d.w / 2}%`, top: `${d.y - d.w / 2}%`, width: `${d.w}%` }}
                  />
                ))}
              </div>
              <div className="prep-steam pointer-events-none absolute inset-x-0 -top-[10%] flex justify-center gap-8 opacity-0">
                {[0, 1, 2].map((i) => (
                  <img key={i} src={vapor.url} alt="" loading="lazy" className="w-[14%]" style={{ animation: `steam 3.2s ${i * 0.7}s ease-out infinite` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
