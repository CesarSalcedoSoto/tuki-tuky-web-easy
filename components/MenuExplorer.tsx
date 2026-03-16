"use client";

import { useState } from "react";
import { MenuCategory } from "@/components/MenuCategory";
import menuData from "@/data/menu.json";

const categories = [
  "Todos",
  "Sandwich",
  "Completos",
  "Papas Fritas",
  "Snacks y Chorrillanas",
  "Bebestibles",
  "Postres",
  "Adicionales",
] as const;

export function MenuExplorer() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>(
    "Todos",
  );

  const normalizedSearch = search.trim().toLowerCase();
  const filteredItems = menuData.filter((item) => {
    const matchesCategory =
      activeCategory === "Todos" || item.category === activeCategory;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.description.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  const visibleCategories = categories
    .filter((category) => category !== "Todos")
    .filter((category) =>
      filteredItems.some((item) => item.category === category),
    );

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-4xl border-2 border-brand-black bg-brand-black px-6 py-10 text-white shadow-[0_24px_60px_rgba(20,20,20,0.18)] sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Menu Tuki Tuky
          </p>
          <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-6xl uppercase leading-none sm:text-7xl">
                Sandwiches, completos y mas
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Filtra por categoria o busca tu antojo del momento. Todo el menu
                esta cargado desde un JSON estatico para mantener el sitio rapido
                y listo para produccion.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm uppercase tracking-[0.2em] text-white/78">
              {filteredItems.length} opciones disponibles
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-4xl border border-brand-black/10 bg-white/75 p-6 shadow-[0_18px_50px_rgba(20,20,20,0.08)] backdrop-blur sm:p-8">
          <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.22em] text-brand-black/70">
                Buscar
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ej: italiano, papas, brownie"
                className="w-full rounded-2xl border border-brand-black/15 bg-surface px-4 py-3 text-base text-brand-black outline-none transition-colors placeholder:text-brand-black/45 focus:border-brand-red"
              />
            </label>

            <div>
              <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.22em] text-brand-black/70">
                Filtrar por categoria
              </span>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] transition-all duration-200 ${
                        isActive
                          ? "bg-brand-red text-white shadow-[0_8px_20px_rgba(214,40,40,0.25)]"
                          : "border border-brand-black/15 bg-white text-brand-black hover:-translate-y-0.5 hover:border-brand-red"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 space-y-10">
          {visibleCategories.length > 0 ? (
            visibleCategories.map((category) => (
              <MenuCategory
                key={category}
                title={category}
                items={filteredItems.filter((item) => item.category === category)}
              />
            ))
          ) : (
            <div className="rounded-4xl border border-dashed border-brand-black/20 bg-white/70 px-6 py-16 text-center shadow-[0_16px_40px_rgba(20,20,20,0.06)]">
              <p className="font-display text-4xl uppercase text-brand-black">
                No encontramos resultados
              </p>
              <p className="mt-3 text-base text-brand-black/70">
                Prueba con otro termino o vuelve a mostrar todas las categorias.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}