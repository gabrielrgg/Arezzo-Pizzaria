import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { gsap } from "./gsap";

/** Leve efeito magnético: o conteúdo acompanha um pouco o cursor. */
export function Magnetic({ children, className, strength = 0.25 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.4, ease: "power3.out" });
  };
  const leave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
  return (
    <span ref={ref} onMouseMove={move} onMouseLeave={leave} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

export function WhatsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 fill-current", className)}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.32-1.96 1.37-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-glow)] transition-[background-color,transform] duration-300 hover:bg-secondary active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
export const btnGhost =
  "group inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-4 text-sm font-bold uppercase tracking-wider text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
export const btnWhats =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-sm font-bold uppercase tracking-wider text-ink transition-[filter,transform] duration-300 hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-gold", className)}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

/** Título que revela palavra por palavra quando entra na tela (com GSAP pelo pai). */
export function SplitWords({ text, className, wordClass }: { text: string; className?: string; wordClass?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className={cn("split-word inline-block", wordClass)}>{w}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}
