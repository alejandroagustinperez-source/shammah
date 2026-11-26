"use client";
import { useState } from "react";
import type { AfiliadoProducto } from "@/data/afiliados";

type Cat = { id: string; label: string; emoji: string };
const peso = (n: number) => "$" + Math.round(n).toLocaleString("es-AR");
const unidades = (name: string) => {
  const m = name.match(/x\s?(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
};

export default function ListaAfiliados({
  productos,
  categorias,
  preciosAl,
  titulo = "Pañales para cada etapa",
  bajada = "Elegí el talle y mirá las mejores opciones con el precio de hoy. Envío y garantía de Mercado Libre.",
  etiquetaTabs = "Elegí el talle",
  precioPorUnidad = false,
}: {
  productos: AfiliadoProducto[];
  categorias: Cat[];
  preciosAl: string;
  titulo?: string;
  bajada?: string;
  etiquetaTabs?: string;
  precioPorUnidad?: boolean;
}) {
  const usadas = categorias.filter((c) => productos.some((p) => p.category === c.id));
  const [cat, setCat] = useState<string>(usadas[0]?.id ?? "");
  const visibles = productos
    .filter((p) => p.category === cat)
    .sort((a, b) => a.price - b.price);
  const masBarato = visibles[0]?.id;

  return (
    <div className="font-[family-name:var(--font-dmsans)]">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#f3dfe2] px-6 py-8 sm:px-10 sm:py-10 mb-6">
        <div aria-hidden="true" className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-[#c23a68]/10" />
        <div aria-hidden="true" className="absolute right-16 -bottom-14 w-36 h-36 rounded-full bg-white/50" />
        <p className="relative text-sm font-semibold text-[#c23a68]">Comprás en Mercado Libre</p>
        <h3 className="relative mt-1 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl tracking-[-0.015em] leading-[1.08] text-[#2b1822]">
          {titulo}
        </h3>
        <p className="relative mt-3 max-w-md text-[#6f5b66] text-[16px] leading-relaxed">
          {bajada}
        </p>
        <ul className="relative mt-5 flex flex-wrap gap-2 text-[13px] font-semibold text-[#2b1822]">
          {["Precios verificados " + preciosAl, "Envío a todo el país", "Compra protegida"].map((t) => (
            <li key={t} className="rounded-full bg-white/80 px-3.5 py-1.5">
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Talles */}
      {usadas.length > 1 && <p className="text-sm font-semibold text-[#2b1822] mb-2">{etiquetaTabs}</p>}
      <div className={`${usadas.length > 1 ? "flex" : "hidden"} gap-2.5 overflow-x-auto pb-3 -mx-1 px-1`} role="tablist" aria-label="Talle">
        {usadas.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`flex-shrink-0 min-w-[72px] min-h-[52px] px-5 rounded-2xl text-lg font-[family-name:var(--font-playfair)] font-medium transition-all ${
              cat === c.id
                ? "bg-[#c23a68] text-white shadow-[0_16px_28px_-14px_rgba(194,58,104,.9)] -translate-y-0.5"
                : "bg-white text-[#2b1822] border border-[#e8dcdc] hover:border-[#c23a68] hover:-translate-y-0.5"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Productos */}
      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibles.map((p) => {
          const desc = p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
          const u = precioPorUnidad ? unidades(p.name) : null;
          return (
            <li
              key={p.id}
              className="group bg-white rounded-[28px] border border-[#e8dcdc] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(43,24,34,.35)]"
            >
              <div className="relative h-60 bg-gradient-to-b from-[#f8f2f1] to-[#f3dfe2]/70">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-5 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[13px] font-semibold text-[#2b1822]">
                  {p.brand}
                </span>
                {desc >= 5 && (
                  <span className="absolute top-3 right-3 rounded-full bg-[#c23a68] px-3 py-1 text-[13px] font-bold text-white">
                    -{desc}%
                  </span>
                )}
                {p.id === masBarato && visibles.length > 1 && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#2b1822] px-3 py-1 text-[12px] font-semibold text-white">
                    Mejor precio
                  </span>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1 gap-3">
                <h4 className="font-[family-name:var(--font-playfair)] text-[21px] leading-tight tracking-[-0.015em] text-[#2b1822]">
                  {p.name}
                </h4>
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-[family-name:var(--font-playfair)] text-[32px] leading-none text-[#2b1822]">
                      {peso(p.price)}
                    </span>
                    {p.oldPrice && p.oldPrice > p.price && (
                      <span className="text-sm text-[#6f5b66] line-through">{peso(p.oldPrice)}</span>
                    )}
                  </div>
                  {u && <p className="mt-1.5 text-sm text-[#6f5b66]">{peso(p.price / u)} por pañal · {u} unidades</p>}
                </div>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#c23a68] hover:bg-[#a02c54] text-white font-semibold px-6 py-3.5 min-h-[50px] shadow-[0_18px_34px_-18px_rgba(194,58,104,.8)] transition-colors"
                >
                  Comprar en Mercado Libre
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-[13px] text-[#6f5b66] max-w-2xl">
        Somos afiliados de Mercado Libre: si comprás desde estos enlaces podemos recibir una comisión, sin costo extra
        para vos. El precio y el stock los define Mercado Libre y pueden cambiar.
      </p>
    </div>
  );
}
