import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Pizza } from "@/data/pizzas";
import { Calzone } from "@/components/arezzo/Calzone";
import { FinalCta } from "@/components/arezzo/FinalCta";
import { Cursor, Floating } from "@/components/arezzo/Floating";
import { Footer } from "@/components/arezzo/Footer";
import { Header } from "@/components/arezzo/Header";
import { Hero } from "@/components/arezzo/Hero";
import { Highlights } from "@/components/arezzo/Highlights";
import { Location } from "@/components/arezzo/Location";
import { Marquee } from "@/components/arezzo/Marquee";
import { Menu } from "@/components/arezzo/Menu";
import { OrderDialog } from "@/components/arezzo/OrderDialog";
import { Pietro } from "@/components/arezzo/Pietro";
import { PrepStory } from "@/components/arezzo/PrepStory";
import { Sweets } from "@/components/arezzo/Sweets";
import { startSmoothScroll } from "@/components/arezzo/smooth";
import { ScrollTrigger } from "@/components/arezzo/gsap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arezzo Pizzaria | 58 Sabores de Pizza e Delivery" },
      {
        name: "description",
        content:
          "Conheça os 58 sabores da Arezzo Pizzaria, explore nosso cardápio de pizzas salgadas, doces e calzones e faça seu pedido pelo WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [pick, setPick] = useState<Pizza | null>(null);

  useEffect(() => {
    const stop = startSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      stop();
    };
  }, []);

  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <PrepStory />
        <Pietro />
        <Marquee />
        <Highlights onPick={setPick} />
        <Menu onPick={setPick} />
        <Calzone />
        <Sweets onPick={setPick} />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <Floating />
      <Cursor />
      <OrderDialog pizza={pick} onClose={() => setPick(null)} />
    </>
  );
}
