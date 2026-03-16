import { MenuCard } from "@/components/MenuCard";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
};

type MenuCategoryProps = {
  title: string;
  items: MenuItem[];
};

export function MenuCategory({ title, items }: MenuCategoryProps) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-red">
            Categoria
          </p>
          <h2 className="mt-2 font-display text-5xl uppercase leading-none text-brand-black sm:text-6xl">
            {title}
          </h2>
        </div>
        <span className="rounded-full border border-brand-black/12 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-black/65">
          {items.length} opciones
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <MenuCard key={`${title}-${item.name}`} item={item} />
        ))}
      </div>
    </section>
  );
}