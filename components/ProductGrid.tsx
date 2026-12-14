"use client";
import { useEffect, useState } from "react";
import { products, categories, Product } from "@/data/products";
import ProductCard from "./ProductCard";

type Grupo = { id: string; label: string; items: Product[] };

function Categoria({ grupo, columnas, oculto }: { grupo: Grupo; columnas: string; oculto: boolean }) {
  return (
    <div id={grupo.id} className={`scroll-mt-24 flex flex-col gap-6 ${oculto ? "hidden" : ""}`}>
      <div className="flex items-center gap-4">
        <h3 className="font-titulo font-semibold text-ciruela text-2xl md:text-[28px]">{grupo.label}</h3>
        <div aria-hidden="true" className="flex-1 border-t-2 border-dashed border-costura" />
      </div>
      <div className={`grid ${columnas} gap-x-4 gap-y-8 md:gap-x-6`}>
        {grupo.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default function ProductGrid() {
  const [filtro, setFiltro] = useState("todo");

  // Si llegan desde una categoría (#baberos), mostramos todo y bajamos a esa sección.
  useEffect(() => {
    const alCambiarHash = () => setFiltro("todo");
    window.addEventListener("hashchange", alCambiarHash);
    return () => window.removeEventListener("hashchange", alCambiarHash);
  }, []);

  const grupos: Grupo[] = categories
    .map((cat) => ({ id: cat.id, label: cat.label, items: products.filter((p) => p.category === cat.id) }))
    .filter((g) => g.items.length > 0);

  const chicas = grupos.filter((g) => g.items.length <= 2);
  const grandes = grupos.filter((g) => g.items.length > 2);
  const oculto = (id: string) => filtro !== "todo" && filtro !== id;
  const tabs = [{ id: "todo", label: "Todo" }, ...grupos.map((g) => ({ id: g.id, label: g.label }))];

  return (
    <section id="productos" className="px-5 pt-6 pb-16 md:pb-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-titulo font-semibold text-ciruela text-[32px] md:text-[42px] leading-tight">
            Nuestros productos
          </h2>
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filtrar productos">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={filtro === t.id}
                onClick={() => setFiltro(t.id)}
                className={`min-h-[44px] px-5 rounded-full border-2 font-bold text-[15px] transition-colors ${
                  filtro === t.id ? "bg-frambuesa border-frambuesa text-white" : "bg-white border-costura text-ciruela hover:border-frambuesa"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-y-14 gap-x-10 lg:grid-cols-2">
          {chicas.map((g) => (
            <div key={g.id} className={oculto(g.id) ? "hidden" : ""}>
              <Categoria grupo={g} columnas="grid-cols-2" oculto={false} />
            </div>
          ))}
        </div>
        {grandes.map((g) => (
          <Categoria key={g.id} grupo={g} columnas="grid-cols-2 md:grid-cols-3 lg:grid-cols-4" oculto={oculto(g.id)} />
        ))}
      </div>
    </section>
  );
}
