import Image from "next/image";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
};

type MenuCardProps = {
  item: MenuItem;
  featured?: boolean;
};

const imageByCategory: Record<string, string> = {
  Sandwich: "/food-sandwich.svg",
  Completos: "/food-completo.svg",
  "Papas Fritas": "/food-fries.svg",
  "Snacks y Chorrillanas": "/food-fries.svg",
  Bebestibles: "/food-drink.svg",
  Postres: "/food-dessert.svg",
  Adicionales: "/food-sandwich.svg",
};

export function MenuCard({ item, featured = false }: MenuCardProps) {
  const imageSrc = imageByCategory[item.category] ?? "/food-sandwich.svg";

  return (
    <article
      className={`group overflow-hidden rounded-4xl border-2 border-brand-black bg-white shadow-[0_16px_44px_rgba(20,20,20,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(20,20,20,0.16)] ${
        featured ? "lg:min-h-[100%]" : ""
      }`}
    >
      <div className="relative overflow-hidden bg-[linear-gradient(135deg,#fcbf49_0%,#f77f00_100%)] p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_28%)]" />
        <div className="relative rounded-[1.5rem] border-2 border-brand-black bg-surface p-3 shadow-[8px_8px_0_rgba(20,20,20,0.9)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <Image
            src={imageSrc}
            alt={item.name}
            width={640}
            height={400}
            className="h-auto w-full"
          />
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-red">
              {item.category}
            </p>
            <h3 className="mt-2 font-display text-4xl uppercase leading-none text-brand-black">
              {item.name}
            </h3>
          </div>
          <span className="rounded-full bg-brand-black px-4 py-2 text-sm font-extrabold uppercase tracking-[0.16em] text-brand-yellow">
            {item.price}
          </span>
        </div>
        <p className="text-sm leading-7 text-brand-black/72 sm:text-base">
          {item.description}
        </p>
      </div>
    </article>
  );
}