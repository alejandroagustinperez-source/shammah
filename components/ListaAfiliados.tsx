"use client";
import { useState } from "react";
import type { AfiliadoProducto } from "@/data/afiliados";

type Cat = { id: string; label: string; emoji: string };

export default function ListaAfiliados({
  productos,
  categorias,
}: {
  productos: AfiliadoProducto[];
  categorias: Cat[];
}) {
  const [cat, setCat] = useState<string>("todas");
  const visibles = cat === "todas" ? productos : productos.filter((p) => p.category === cat);
  const usadas = categorias.filter((c) => productos.some((p) => p.category === c.id));

  return (
    <div>
      {usadas.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 -mx-1 px-1" role="tablist" aria-label="Categorías">
          {[{ id: "todas", label: "Todo", emoji: "✨" }, ...usadas].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold min-h-[44px] transition-colors ${
                cat === c.id
                  ? "bg-ciruela text-white"
                  : "bg-white text-gris-calido border border-niebla hover:border-lavanda"
              }`}
            >
              <span aria-hidden="true">{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {visibles.map((p) => (
          <li
            key={p.id}
            className="bg-white rounded-2xl border border-niebla overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-lavanda hover:shadow-lg"
          >
            <div className="relative h-40 sm:h-48 bg-[#fafafa]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-3" />
              {p.badge && (
                <span className="absolute top-2 right-2 bg-ciruela text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="p-3 sm:p-4 flex flex-col flex-1 gap-2">
              <h3 className="font-bold text-ciruela text-sm leading-snug line-clamp-3">{p.name}</h3>
              {p.note && <p className="text-xs text-gris-calido leading-snug">{p.note}</p>}
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="mt-auto flex items-center justify-center w-full bg-frambuesa hover:bg-frambuesa-oscuro text-white font-bold py-2.5 px-3 rounded-xl text-sm min-h-[44px] transition-colors text-center"
              >
                Ver precio en Mercado Libre
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
