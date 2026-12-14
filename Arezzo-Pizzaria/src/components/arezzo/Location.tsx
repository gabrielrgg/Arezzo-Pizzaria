import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Phone } from "lucide-react";
import { MAPS_EMBED, MAPS_URL, PHONES, WHATSAPP_LABEL, waLink, mensagemGeral } from "@/lib/whatsapp";
import { Eyebrow, WhatsIcon, btnPrimary } from "./ui";

export function Location() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setShowMap(true), io.disconnect()), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="localizacao" aria-labelledby="local-title" className="bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow className="text-secondary [&>span]:bg-secondary">Localização</Eyebrow>
          <h2 id="local-title" className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.92]">
            Estamos perto <span className="font-serif normal-case italic text-primary">de você.</span>
          </h2>
          <p className="mt-6 text-xl font-bold">Arezzo Pizzaria</p>
          <ul className="mt-6 space-y-4">
            <li>
              <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-cream">
                <span className="grid size-12 place-items-center rounded-full bg-whatsapp text-ink"><WhatsIcon /></span>
                <span><span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">WhatsApp</span><span className="text-lg font-bold">{WHATSAPP_LABEL}</span></span>
              </a>
            </li>
            {PHONES.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-cream">
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-cream"><Phone className="size-5" /></span>
                  <span><span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">Telefone</span><span className="text-lg font-bold">{p.label}</span></span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 p-2">
              <span className="grid size-12 place-items-center rounded-full bg-primary text-cream"><MapPin className="size-5" /></span>
              <span className="text-ink/70">Veja o endereço completo e como chegar no Google Maps.</span>
            </li>
          </ul>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-8`}>
            <Navigation className="size-4" /> Ver rotas
          </a>
        </div>
        <div ref={mapRef} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink shadow-[var(--shadow-deep)] ring-1 ring-ink/10">
          {showMap ? (
            <iframe title="Mapa da Arezzo Pizzaria" src={MAPS_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0 grayscale-[30%]" />
          ) : (
            <div className="grid h-full place-items-center text-cream/50">Carregando mapa…</div>
          )}
        </div>
      </div>
    </section>
  );
}
