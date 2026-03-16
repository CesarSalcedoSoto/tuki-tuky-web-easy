import Image from "next/image";
import Link from "next/link";
import { FeaturedItems } from "@/components/FeaturedItems";
import { HeroSection } from "@/components/HeroSection";
import menuData from "@/data/menu.json";

export default function Home() {
  const featuredItems = menuData.filter((item) =>
    ["Tuki Burger", "Completo Italiano", "Chorrillana Tuki"].includes(
      item.name,
    ),
  );

  return (
    <div className="pb-16">
      <HeroSection />

      <FeaturedItems items={featuredItems} />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 overflow-hidden rounded-4xl border-2 border-brand-black/10 bg-brand-black text-white shadow-[0_24px_70px_rgba(20,20,20,0.16)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
              Donde estamos
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase leading-none sm:text-6xl">
              Pasa por Av. Oriente #2332
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
              Cocina callejera con ritmo rapido, porciones generosas y sabor
              chileno. Puedes pasar a retirar, pedir por WhatsApp o revisar la
              ubicacion antes de salir.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/ubicacion"
                className="inline-flex items-center justify-center rounded-full bg-brand-yellow px-6 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-brand-black transition-transform duration-200 hover:-translate-y-1"
              >
                Ver ubicacion
              </Link>
              <a
                href="https://maps.app.goo.gl/ESihNAFdiUU3WGsM8"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                Como llegar
              </a>
            </div>
          </div>

          <div className="relative min-h-70 bg-[linear-gradient(135deg,#fcbf49_0%,#f77f00_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.42),transparent_28%)]" />
            <div className="relative flex h-full items-center justify-center p-8">
              <div className="w-full max-w-sm overflow-hidden rounded-[1.75rem] border-4 border-brand-black bg-surface p-4 text-brand-black shadow-[12px_12px_0_rgba(20,20,20,0.85)]">
                <Image
                  src="/map-card.svg"
                  alt="Vista ilustrada de la ubicacion de Tuki Tuky"
                  width={640}
                  height={440}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-4xl border-2 border-brand-red bg-brand-red px-8 py-12 text-white shadow-[0_24px_60px_rgba(214,40,40,0.28)] sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-yellow">
            Cierra con hambre
          </p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl uppercase leading-none sm:text-6xl">
                El menu esta listo para pedir
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
                Revisa sandwiches, completos, snacks, papas y postres. Tuki
                Tuky esta pensado para servir rapido y dejarte con ganas de
                volver.
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full bg-brand-black px-6 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-brand-yellow transition-transform duration-200 hover:-translate-y-1"
            >
              Abrir menu completo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
