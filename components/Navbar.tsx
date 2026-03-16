import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menu" },
  { href: "/ubicacion", label: "Ubicacion" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-black/10 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-brand-black bg-brand-yellow font-display text-3xl uppercase text-brand-red shadow-[4px_4px_0_rgba(20,20,20,0.95)] transition-transform duration-200 group-hover:-translate-y-0.5">
            T
          </span>
          <div>
            <p className="font-display text-3xl uppercase leading-none text-brand-black sm:text-4xl">
              Tuki Tuky
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-black/60">
              Street food chileno
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-brand-black/12 bg-white/70 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-brand-black transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-red hover:bg-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}