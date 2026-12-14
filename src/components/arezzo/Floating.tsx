import { useEffect, useRef, useState } from "react";
import { ArrowUp, BookOpen, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHONES, waLink, mensagemGeral } from "@/lib/whatsapp";
import { gsap } from "./gsap";
import { scrollToId, scrollTop } from "./smooth";
import { WhatsIcon } from "./ui";

export function Floating() {
  const [past, setPast] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  useEffect(() => {
    const on = () => {
      setPast(window.scrollY > window.innerHeight * 0.8);
      setNearEnd(window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 160);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {/* desktop: WhatsApp + topo */}
      <div className={cn("fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 transition-all duration-500 md:flex", past && !nearEnd ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}>
        <button onClick={scrollTop} aria-label="Voltar ao topo" className="grid size-11 place-items-center rounded-full bg-cream/90 text-ink shadow-lg backdrop-blur transition hover:bg-cream">
          <ArrowUp className="size-5" />
        </button>
        <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" aria-label="Faça seu pedido pelo WhatsApp" className="group relative grid size-16 place-items-center rounded-full bg-whatsapp text-ink shadow-[0_15px_40px_-10px] shadow-whatsapp/60 transition hover:scale-105">
          <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40" />
          <WhatsIcon className="relative size-7" />
          <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            Faça seu pedido
          </span>
        </a>
      </div>

      {/* mobile: barra inferior */}
      <nav aria-label="Ações rápidas" className={cn("fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-full bg-ink/90 p-1.5 shadow-2xl ring-1 ring-cream/10 backdrop-blur-xl transition-all duration-500 md:hidden", past ? "translate-y-0" : "translate-y-24")}>
        <button onClick={() => scrollToId("cardapio")} className="flex items-center justify-center gap-1.5 rounded-full py-3 text-xs font-bold text-cream">
          <BookOpen className="size-4" /> Cardápio
        </button>
        <a href={PHONES[0]!.href} className="flex items-center justify-center gap-1.5 rounded-full py-3 text-xs font-bold text-cream">
          <Phone className="size-4" /> Ligar
        </a>
        <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 rounded-full bg-whatsapp py-3 text-xs font-bold text-ink">
          <WhatsIcon className="size-4" /> WhatsApp
        </a>
      </nav>
    </>
  );
}

/** Cursor discreto (apenas desktop com mouse). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = dot.current;
    if (!el) return;
    setOn(true);
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement | null;
      el.classList.toggle("scale-[2.4]", Boolean(t?.closest("a,button")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div
      ref={dot}
      aria-hidden
      className={cn("pointer-events-none fixed left-0 top-0 z-[100] -ml-2 -mt-2 size-4 rounded-full border border-accent bg-accent/20 transition-[scale,opacity] duration-300 mix-blend-screen", on ? "opacity-100" : "opacity-0")}
    />
  );
}
