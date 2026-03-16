import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Canal oficial de contacto de Tuki Tuky por WhatsApp y horarios de atencion.",
};

const openingHours = [
  { day: "Lunes a Jueves", hours: "12:00 - 00:00" },
  { day: "Viernes", hours: "12:30 - 01:00" },
  { day: "Sábado", hours: "15:00 - 01:00" },
  { day: "Domingo", hours: "15:00 - 00:00" },
];

export default function ContactoPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <section className="rounded-4xl border-2 border-brand-red bg-brand-yellow px-8 py-10 text-brand-black shadow-[0_20px_50px_rgba(252,191,73,0.28)] sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-red">
              Contacto directo
            </p>
            <h1 className="mt-4 font-display text-6xl uppercase leading-none sm:text-7xl">
              WhatsApp y retiro rapido
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-brand-black/80 sm:text-lg">
              Centralizamos pedidos, consultas y confirmaciones por WhatsApp
              para responder mas rapido y mantener todo en un solo canal.
            </p>

            <div className="mt-8 rounded-3xl border-2 border-brand-black bg-white/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-black/70">
                Numero de contacto
              </p>
              <p className="mt-2 text-2xl font-black text-brand-black">
                +56 9 7381 9874
              </p>
              <p className="mt-3 text-sm leading-6 text-brand-black/70">
                Presiona el boton para abrir el chat directo con un mensaje
                listo para pedir.
              </p>

              <a
                href="https://wa.me/56912345678?text=Hola%20Tuki%20Tuky%2C%20quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-black px-6 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-white! transition-transform duration-200 hover:-translate-y-1 hover:text-white!"
              >
                Abrir WhatsApp
              </a>
            </div>
          </section>

          <section className="rounded-4xl border-2 border-brand-black bg-brand-black px-8 py-10 text-white shadow-[0_20px_50px_rgba(20,20,20,0.18)] sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-yellow">
              Atencion
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase leading-none sm:text-6xl">
              Horarios de apertura
            </h2>
            <div className="mt-6 space-y-4">
              {openingHours.map((entry) => (
                <div
                  key={entry.day}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 px-4 py-4"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
                    {entry.day}
                  </span>
                  <span className="text-base font-bold text-brand-yellow">
                    {entry.hours}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}