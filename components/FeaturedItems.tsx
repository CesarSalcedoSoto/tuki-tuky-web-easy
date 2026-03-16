import { MenuCard } from "@/components/MenuCard";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
};

type FeaturedItemsProps = {
  items: MenuItem[];
};

export function FeaturedItems({ items }: FeaturedItemsProps) {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-red">
              Destacados
            </p>
            <h2 className="mt-2 font-display text-5xl uppercase leading-none text-brand-black sm:text-6xl">
              Favoritos de la casa
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-brand-black/70">
            Una seleccion pensada para abrir el apetito y mostrar el tono de la
            carta desde la primera vista.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.name} item={item} featured />
          ))}
        </div>
      </div>
    </section>
  );
}