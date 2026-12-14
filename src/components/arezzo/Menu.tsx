import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Search, X } from "lucide-react";
import chef from "@/assets/logo-chef.webp.asset.json";
import { PIZZAS, formatNumero, type Pizza } from "@/data/pizzas";
import { CATEGORIAS, filtrar, type Categoria } from "@/lib/menu-filter";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./ui";

const FAV_KEY = "arezzo:favoritos";
const PAGE = 12;

export function useFavoritos() {
  const [favs, setFavs] = useState<number[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) setFavs(JSON.parse(raw) as number[]);
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = (n: number) =>
    setFavs((f) => {
      const next = f.includes(n) ? f.filter((x) => x !== n) : [...f, n];
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
      return next;
    });
  return { favs, toggle };
}

export function Menu({ onPick }: { onPick: (p: Pizza) => void }) {
  const [busca, setBusca] = useState("");
  const [cat, setCat] = useState<Categoria>("todos");
  const [limit, setLimit] = useState(PAGE);
  const { favs, toggle } = useFavoritos();

  const result = useMemo(() => filtrar(PIZZAS, busca, cat, favs), [busca, cat, favs]);
  const searching = busca.trim() !== "" || cat !== "todos";
  const shown = searching ? result : result.slice(0, limit);

  const clear = () => {
    setBusca("");
    setCat("todos");
  };

  return (
    <section id="cardapio" aria-labelledby="cardapio-title" className="relative bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <Eyebrow className="text-secondary [&>span]:bg-secondary">Cardápio digital</Eyebrow>
            <h2 id="cardapio-title" className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] uppercase leading-[0.92]">
              58 sabores. <span className="font-serif normal-case italic text-primary">Uma escolha difícil.</span>
            </h2>
            <p className="mt-4 max-w-xl text-ink/70">
              Dos clássicos às combinações especiais, encontre a pizza que combina com a sua fome.
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-ink/50">Imagens ilustrativas.</p>

        <div className="sticky top-16 z-20 -mx-5 mt-10 bg-paper/90 px-5 py-4 backdrop-blur-md md:top-14 md:mx-0 md:px-0">
          <label className="relative block">
            <span className="sr-only">Buscar sabor</span>
            <Search className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-ink/40" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Busque por nome, ingrediente ou número"
              className="w-full rounded-full border border-ink/10 bg-cream py-4 pl-14 pr-12 text-base text-ink shadow-sm outline-hidden transition placeholder:text-ink/40 focus:border-primary focus:ring-3 focus:ring-primary/20"
            />
            {busca && (
              <button onClick={() => setBusca("")} aria-label="Limpar busca" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/50 hover:text-ink">
                <X className="size-5" />
              </button>
            )}
          </label>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filtros">
            {CATEGORIAS.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                aria-pressed={cat === c.id}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                  cat === c.id ? "border-ink bg-ink text-cream" : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                )}
              >
                {c.id === "favoritas" && <Heart className="mr-1 inline size-3.5 -translate-y-px" />}
                {c.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-ink/60">
            <p aria-live="polite">
              {result.length} {result.length === 1 ? "sabor encontrado" : "sabores encontrados"}
            </p>
            {searching && (
              <button onClick={clear} className="font-semibold text-primary underline-offset-4 hover:underline">
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        <motion.ul layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                layout
                key={p.numero}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <Card p={p} fav={favs.includes(p.numero)} onFav={() => toggle(p.numero)} onPick={() => onPick(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {result.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-ink/20 p-10 text-center">
            <p className="font-display text-3xl uppercase">Nenhum sabor por aqui</p>
            <p className="mt-2 text-ink/60">
              {cat === "favoritas" ? "Toque no coração de um sabor para salvá-lo nas favoritas." : "Tente outro nome, ingrediente ou número."}
            </p>
            <button onClick={clear} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-bold text-cream">
              Ver todos os sabores
            </button>
          </div>
        )}

        {!searching && limit < result.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setLimit((l) => l + PAGE)}
              className="rounded-full border-2 border-ink px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-ink hover:text-cream"
            >
              Ver mais sabores ({result.length - limit} restantes)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Card({ p, fav, onFav, onPick }: { p: Pizza; fav: boolean; onFav: () => void; onPick: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
      <div className={cn("relative grid place-items-center overflow-hidden", p.imagem ? "aspect-square" : "h-28 sm:aspect-[4/3] sm:h-auto", p.tipo === "doce" ? "bg-[oklch(0.3_0.04_40)]" : "bg-ink")}>
        {p.imagem ? (
          <img
            src={p.miniatura ?? p.imagem}
            alt={`Pizza ${p.nome}`}
            width={384}
            height={384}
            decoding="async"
            loading="lazy"
            className={cn(
              "transition-transform duration-700 group-hover:scale-110",
              p.recorte ? "w-[78%] drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)] group-hover:rotate-12" : "h-full w-full object-contain",
            )}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-cream">
            <span className="font-display text-5xl text-cream/90 sm:text-7xl">{formatNumero(p.numero)}</span>
            <img src={chef.url} alt="" loading="lazy" className="absolute bottom-3 right-3 w-10 opacity-30" />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-serif text-sm italic text-gold backdrop-blur">Nº {formatNumero(p.numero)}</span>
        <motion.button
          whileTap={{ scale: 0.7 }}
          onClick={onFav}
          aria-pressed={fav}
          aria-label={fav ? `Remover ${p.nome} das favoritas` : `Adicionar ${p.nome} às favoritas`}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-cream/90 text-primary shadow"
        >
          <motion.span key={String(fav)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
            <Heart className={cn("size-5", fav && "fill-current")} />
          </motion.span>
        </motion.button>
      </div>
      <div className="flex grow flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl uppercase leading-tight">{p.nome}</h3>
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-ink/40">{p.tipo === "doce" ? "Doce" : "Salgada"}</span>
        </div>
        {p.sazonal && <p className="mt-1 text-xs font-bold uppercase tracking-wide text-accent">Sabor sazonal — consulte a disponibilidade</p>}
        <p className="mt-2 grow text-sm leading-relaxed text-ink/65">{p.descricao}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xs text-ink/50">Consultar valor</span>
          <button onClick={onPick} className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-secondary active:scale-95">
            Quero essa
          </button>
        </div>
      </div>
    </article>
  );
}
