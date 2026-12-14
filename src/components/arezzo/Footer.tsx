import { ArrowUp } from "lucide-react";
import chef from "@/assets/logo-chef.webp.asset.json";
import wordmark from "@/assets/logo-wordmark.webp.asset.json";
import { MAPS_URL, PHONES, WHATSAPP_LABEL, waLink, mensagemGeral } from "@/lib/whatsapp";
import { scrollToId, scrollTop } from "./smooth";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-cream md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.2fr_1fr_1fr_auto] md:px-8">
        <div className="flex items-center gap-3">
          <img src={chef.url} alt="" loading="lazy" className="w-14" />
          <img src={wordmark.url} alt="Arezzo Pizzaria Delivery" loading="lazy" className="w-32" />
        </div>
        <nav aria-label="Rodapé" className="grid gap-2 text-sm text-cream/70">
          {[["inicio", "Início"], ["preparo", "Nosso preparo"], ["cardapio", "Cardápio"], ["localizacao", "Localização"]].map(([id, l]) => (
            <button key={id} onClick={() => scrollToId(id!)} className="w-fit hover:text-cream">{l}</button>
          ))}
        </nav>
        <div className="grid gap-2 text-sm text-cream/70">
          <a href={waLink(mensagemGeral)} target="_blank" rel="noopener noreferrer" className="hover:text-cream">WhatsApp {WHATSAPP_LABEL}</a>
          {PHONES.map((p) => <a key={p.href} href={p.href} className="hover:text-cream">Telefone {p.label}</a>)}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cream">Google Maps</a>
        </div>
        <button onClick={scrollTop} aria-label="Voltar ao topo" className="grid size-12 place-items-center self-start rounded-full border border-cream/20 transition hover:bg-cream hover:text-ink">
          <ArrowUp className="size-5" />
        </button>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-cream/10 px-5 pt-6 text-xs text-cream/50 md:px-8">
        © {new Date().getFullYear()} Arezzo Pizzaria. Todos os direitos reservados. Imagens ilustrativas.
      </p>
    </footer>
  );
}
