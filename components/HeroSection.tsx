import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="px-4 pb-8 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-4xl border-2 border-brand-black bg-brand-yellow px-8 py-10 text-brand-black shadow-[0_24px_70px_rgba(20,20,20,0.16)] sm:px-10 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-brand-red">
            Tuki Tuky
          </p>
          <h1 className="mt-4 font-display text-7xl uppercase leading-[0.9] sm:text-8xl lg:text-[7rem]">
            Sandwiches y completos con sabor chileno
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-black/78 sm:text-lg">
            Pan tostado, papas crujientes, salsas intensas y una carta directa.
            Tuki Tuky mezcla rapidez, color y porciones contundentes en cada
            pedido.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-white transition-transform duration-200 hover:-translate-y-1"
            >
              Abrir menu
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-full border-2 border-brand-black px-6 py-3 text-sm font-extrabold uppercase tracking-[0.18em] text-brand-black transition-colors duration-200 hover:border-brand-red hover:text-brand-red"
            >
              Hacer pedido
            </Link>
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-4xl border-2 border-brand-black bg-brand-red shadow-[0_24px_70px_rgba(214,40,40,0.28)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(252,191,73,0.28),transparent_32%)]" />
          <div className="relative flex h-full items-center justify-center p-8">
            <div className="w-full max-w-lg rounded-4xl border-4 border-brand-black bg-surface p-4 shadow-[14px_14px_0_rgba(20,20,20,0.85)]">
              <Image
                src="/hero-burger.svg"
                alt="Ilustracion de sandwich estrella de Tuki Tuky"
                width={720}
                height={720}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}