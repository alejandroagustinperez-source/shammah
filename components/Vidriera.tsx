"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

const destacados = [
  { id: "peluche-caballito", foto: "/images/peluche-caballito.png" },
  { id: "manta-estampada", foto: "/images/manta-conejos-blanca.png" },
  { id: "peluche-unicornio", foto: "/images/peluche-unicornio.png" },
  { id: "babero-estampado", foto: "/images/babero-ositos-blanco.png" },
  { id: "peluche-ale", foto: "/images/peluche-ale.png" },
].flatMap((d) => {
  const p = products.find((x) => x.id === d.id);
  return p ? [{ ...d, nombre: p.name, precio: p.currentPrice }] : [];
});

const DURACION = 4500;

// Vidriera: una foto grande que va pasando sola. Se puede elegir con las miniaturas o deslizando.
export default function Vidriera() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const toque = useRef<number | null>(null);
  const total = destacados.length;

  useEffect(() => {
    if (pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % total), DURACION);
    return () => clearTimeout(t);
  }, [i, pausa, total]);

  const actual = destacados[i];

  return (
    <div
      className="w-full max-w-[480px] lg:max-w-[min(440px,calc((100svh-236px)*0.8))] lg:min-w-[340px] mx-auto flex flex-col gap-4"
      role="group"
      aria-roledescription="carrusel"
      aria-label="Productos destacados"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPausa(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPausa(false)}
    >
      <div
        className="relative aspect-[4/5] rounded-[36px] overflow-hidden bg-durazno-suave shadow-[0_40px_60px_-34px_rgba(74,65,84,0.55)]"
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const d = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(d) > 40) setI((n) => (n + (d < 0 ? 1 : total - 1)) % total);
          toque.current = null;
        }}
      >
        {destacados.map((d, n) => (
          <div key={d.id} aria-hidden={n !== i} className={`vidriera-foto absolute inset-0 ${n === i ? "activa" : ""}`}>
            <Image src={d.foto} alt={d.nombre} fill priority={n === 0} sizes="(max-width: 640px) 92vw, 480px" className="object-cover" />
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-3 rounded-[26px] border border-white/70 pointer-events-none" />
        <Link
          key={actual.id}
          href={`/producto/${actual.id}`}
          className="vidriera-ficha absolute left-5 right-5 bottom-5 flex items-center justify-between gap-3 rounded-[22px] bg-white/90 backdrop-blur-md px-5 py-3.5 shadow-lg"
        >
          <span className="flex flex-col text-left">
            <span className="font-titulo font-semibold text-ciruela text-lg leading-tight">{actual.nombre}</span>
            <span className="text-[15px] font-bold text-frambuesa">${actual.precio.toLocaleString("es-AR")}</span>
          </span>
          <span className="shrink-0 w-11 h-11 rounded-full bg-ciruela text-white flex items-center justify-center" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="sr-only">Ver producto</span>
        </Link>
      </div>

      <div className="flex justify-center gap-2.5 sm:gap-3">
        {destacados.map((d, n) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Ver ${d.nombre}`}
            aria-current={n === i}
            className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden transition-all duration-300 ${n === i ? "ring-2 ring-frambuesa ring-offset-2 ring-offset-lino" : "opacity-60 hover:opacity-100"}`}
          >
            <Image src={d.foto} alt="" fill sizes="64px" className="object-cover" />
            {n === i && !pausa && <span className="vidriera-avance absolute left-0 bottom-0 h-1 bg-frambuesa" style={{ animationDuration: `${DURACION}ms` }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
