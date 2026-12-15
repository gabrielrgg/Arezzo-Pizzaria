import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import chef from "@/assets/logo-chef.webp.asset.json";
import wordmark from "@/assets/logo-wordmark.webp.asset.json";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL, waLink, mensagemGeral } from "@/lib/whatsapp";
import { scrollToId, scrollTop } from "./smooth";
import { Magnetic, WhatsIcon } from "./ui";

const LINKS = [
  { id: "inicio", label: "Início" },
  { id: "preparo", label: "Nosso preparo" },
  { id: "cardapio", label: "Cardápio" },
  { id: "localizacao", label: "Localização" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 40);
      setProgress(h > 0 ? window.scrollY / h : 0);
      const mid = window.innerHeight * 0.4;
      let cur = "inicio";
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = l.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,backdrop-filter] duration-500",
        scrolled ? "bg-ink/75 py-2 backdrop-blur-xl" : "bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <button onClick={scrollTop} className="flex items-center gap-2" aria-label="Arezzo Pizzaria — voltar ao início">
          <img src={chef.url} alt="" width={48} height={48} className={cn("h-auto transition-all duration-500", scrolled ? "w-9" : "w-12")} />
          <img src={wordmark.url} alt="Arezzo Pizzaria Delivery" width={110} height={57} className={cn("h-auto transition-all duration-500", scrolled ? "w-20" : "w-28")} />
        </button>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              aria-current={active === l.id ? "true" : undefined}
              className="group relative px-4 py-2 text-sm font-semibold text-cream/80 transition-colors hover:text-cream"
            >
              {l.label}
              <span
                className={cn(
                  "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300",
                  active === l.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                )}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-block">
            <a
              href={waLink(mensagemGeral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary"
            >
              <WhatsIcon className="size-4" /> Peça agora
            </a>
          </Magnetic>
          <button
            className="grid size-11 place-items-center rounded-full border border-cream/20 text-cream lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-cream/5">
        <div className="h-full origin-left bg-linear-to-r from-primary via-accent to-gold" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu móvel"
            initial={{ clipPath: "circle(0% at 92% 0%)" }}
            animate={{ clipPath: "circle(150% at 92% 0%)" }}
            exit={{ clipPath: "circle(0% at 92% 0%)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-x-0 top-0 h-dvh overflow-y-auto -z-10 flex flex-col justify-center gap-2 bg-ink px-8 lg:hidden"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                onClick={() => go(l.id)}
                className="text-left font-display text-5xl uppercase text-cream"
              >
                {l.label}
              </motion.button>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-bold text-ink">
              <WhatsIcon /> Peça agora
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
