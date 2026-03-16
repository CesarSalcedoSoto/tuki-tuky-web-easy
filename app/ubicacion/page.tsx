import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ubicacion",
  description:
    "Encuentra Tuki Tuky en Av. Oriente #2332 con mapa integrado y acceso rapido a Google Maps.",
};

export default function UbicacionPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border-2 border-brand-black bg-brand-yellow px-8 py-10 text-brand-black shadow-[0_24px_60px_rgba(20,20,20,0.16)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-red">
              Ubicacion
            </p>
            <h1 className="mt-4 font-display text-6xl uppercase leading-none sm:text-7xl">
              Av. Oriente #2332
            </h1>
            <p className="mt-4 text-base leading-7 text-brand-black/80 sm:text-lg">
              Tuki Tuky te espera con sandwiches, completos y papas crujientes.
              Revisa el mapa, calcula tu ruta y ven por tu pedido.
            </p>

            <div className="mt-8 space-y-4 rounded-[1.5rem] border-2 border-brand-black bg-white/70 p-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-red">
                  Direccion
                </p>
                <p className="mt-2 text-lg font-bold">Av. Oriente #2332</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-red">
                  Referencia
                </p>
                <p className="mt-2 text-base text-brand-black/75">
                  Ideal para retiro rapido y pedidos directos por WhatsApp.
                </p>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/S7oEd7pTSWmPAXhZ6"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-black px-6 py-3 text-sm font-extrabold uppercase tracking-[0.18em] !text-white transition-transform duration-200 hover:-translate-y-1 hover:!text-white"
            >
              Como llegar
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] border-2 border-brand-black bg-white shadow-[0_24px_60px_rgba(20,20,20,0.14)]">
            <iframe
              title="Mapa de Tuki Tuky"
              src="https://www.google.com/maps?q=-37.4933163,-72.3269768&z=17&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[480px] w-full"
            />
          </div>
        </section>
      </div>
    </div>
  );
}