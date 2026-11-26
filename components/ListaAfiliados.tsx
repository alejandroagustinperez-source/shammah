"use client";
import { useState } from "react";
import type { AfiliadoProducto } from "@/data/afiliados";

type Cat = { id: string; label: string; emoji: string };
const peso = (n: number) => "$" + n.toLocaleString("es-AR");

export default function ListaAfiliados({
  productos,
  categorias,
  preciosAl,
}: {
  productos: AfiliadoProducto[];
  categorias: Cat[];
  preciosAl: string;
}) {
  const usadas = categorias.filter((c) => productos.some((p) => p.category === c.id));
  const [cat, setCat] = useState<string>(usadas[0]?.id ?? "todas");
  const visibles = productos.filter((p) => p.category === cat);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1" role="tablist" aria-label="Talle">
        {usadas.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`flex-shrink-0 min-w-[64px] px-5 min-h-[46px] rounded-full text-[15px] font-semibold transition-colors ${
              cat === c.id
                ? "bg-[#c23a68] text-white shadow-[0_14px_26px_-16px_rgba(194,58,104,.8)]"
                : "bg-white text-[#2b1822] border border-[#e8dcdc] hover:border-[#c23a68]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-[#6f5b66]">Precios verificados el {preciosAl}.</p>

      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibles.map((p) => (
          <li key={p.id} className="bg-white rounded-3xl border border-[#e8dcdc] overflow-hidden flex flex-col">
            <div className="relative bg-[#f3dfe2]/50 h-56">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-4 mix-blend-multiply" />
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
              <p className="text-sm text-[#6f5b66]">{p.brand}</p>
              <h3 className="font-[family-name:var(--font-playfair)] text-[22px] leading-tight tracking-[-0.015em] text-[#2b1822]">
                {p.name}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-playfair)] text-3xl text-[#2b1822]">{peso(p.price)}</span>
                {p.oldPrice && <span className="text-sm text-[#6f5b66] line-through">{peso(p.oldPrice)}</span>}
              </div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="mt-auto inline-flex items-center justify-center rounded-full bg-[#c23a68] hover:bg-[#a02c54] text-white font-semibold px-6 py-3.5 min-h-[48px] shadow-[0_18px_34px_-18px_rgba(194,58,104,.8)] transition-colors"
              >
                Comprar en Mercado Libre
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
