"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

// Quita tildes y pasa a minúsculas para que "polo" encuentre "Pólo", etc.
const norm = (s) =>
  (s || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function CatalogoClient({
  products,
  categories,
  initialQuery = "",
  initialCategory = "",
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("default");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const results = useMemo(() => {
    const terms = norm(query).split(/\s+/).filter(Boolean);

    const list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (onlyAvailable && p.soldOut) return false;
      if (terms.length === 0) return true;
      const haystack = norm(`${p.name} ${p.category} ${p.description || ""}`);
      return terms.every((t) => haystack.includes(t));
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, query, category, sort, onlyAvailable]);

  const hasFilters = query || category || onlyAvailable || sort !== "default";

  function clearAll() {
    setQuery("");
    setCategory("");
    setSort("default");
    setOnlyAvailable(false);
  }

  const chip = (active) =>
    `px-sm py-xs border transition-colors ${
      active
        ? "border-primary-fixed text-primary-fixed"
        : "border-white/20 text-secondary hover:border-white/50"
    }`;

  return (
    <>
      {/* Buscador */}
      <div className="relative mb-md">
        <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-secondary">
          search
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar productos..."
          aria-label="Buscar productos"
          className="w-full bg-transparent border border-white/20 text-tertiary text-body-md pl-[48px] pr-sm py-sm focus:border-primary-fixed outline-none"
        />
      </div>

      {/* Categorías */}
      <div className="flex flex-wrap gap-sm mb-sm font-label-caps text-label-caps uppercase">
        <button type="button" onClick={() => setCategory("")} className={chip(!category)}>
          Todo
        </button>
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setCategory(c)}
            className={chip(category === c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Orden y disponibilidad */}
      <div className="flex flex-wrap items-center gap-sm mb-md text-body-md text-secondary">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Ordenar productos"
          className="bg-transparent border border-white/20 text-secondary px-xs py-base focus:border-primary-fixed outline-none"
        >
          <option value="default" className="bg-background">Ordenar: destacados</option>
          <option value="price-asc" className="bg-background">Precio: menor a mayor</option>
          <option value="price-desc" className="bg-background">Precio: mayor a menor</option>
          <option value="name" className="bg-background">Nombre A-Z</option>
        </select>

        <label className="flex items-center gap-xs cursor-pointer">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="accent-[#caf300]"
          />
          Solo disponibles
        </label>

        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-primary-fixed underline underline-offset-4"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      <p className="text-secondary text-body-md mb-md" aria-live="polite">
        {results.length} {results.length === 1 ? "producto" : "productos"}
      </p>

      {/* Productos */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {results.length === 0 && (
        <p className="text-secondary text-body-md mt-md">
          No encontramos productos con esa búsqueda. Prueba con otra palabra o limpia los filtros.
        </p>
      )}
    </>
  );
}
