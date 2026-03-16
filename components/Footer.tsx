import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-black/10 bg-brand-black text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr_0.85fr] lg:px-8">
        <div>
          <p className="font-display text-4xl uppercase text-brand-yellow">
            Tuki Tuky
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/72">
            Sandwiches y completos con sabor chileno, listos para retiro rapido
            y pedidos directos.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-yellow">
            Navegacion
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm uppercase tracking-[0.14em] text-white/78">
            <Link href="/">Inicio</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/ubicacion">Ubicacion</Link>
            <Link href="/contacto">Contacto</Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-yellow">
            Datos utiles
          </p>
          <div className="mt-4 space-y-3 text-sm leading-6 text-white/78">
            <p>Av. Oriente #2332</p>
            <p>WhatsApp: +56 9 7381 9874</p>
            <p>Todos los dias con sabor callejero.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs uppercase tracking-[0.18em] text-white/55 sm:px-6 lg:px-8">
        {year} Creado por César Salcedo - version de prueba sin fines comerciales
      </div>
    </footer>
  );
}