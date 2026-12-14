"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, getWhatsAppUrl } from "@/data/products";
import IconoWhatsApp from "./IconoWhatsApp";

function modelo(src: string) {
  const nombre = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  return nombre.split("-").slice(1).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export default function ProductDetail({ product, relacionados }: { product: Product; relacionados: Product[] }) {
  const [i, setI] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const tieneFotos = product.images.length > 0 && product.images[0] !== "/images/placeholder.jpg";
  const variante = product.images.length > 1 ? modelo(product.images[i]) : "";
  const sufijoModelo = variante ? `\nModelo: ${variante}` : "";
  const mensaje = `Hola Shammah Bebé!\n\nQuiero pedir:\n>> *${product.name}*${sufijoModelo}\nCantidad: ${cantidad}\n\n¿Tienen disponible?`;

  return (
    <main className="min-h-screen bg-lino">
      <div className="max-w-6xl mx-auto px-5 pt-6 text-[15px] font-bold">
        <Link href="/#productos" className="text-frambuesa hover:underline">Colección</Link>
        <span className="text-gris-calido"> / {product.name}</span>
      </div>

      <section className="max-w-6xl mx-auto px-5 py-8 flex flex-wrap gap-10 lg:gap-14">
        <div className="flex-[1_1_420px] min-w-0 flex flex-col gap-4">
          <div className="relative aspect-square rounded-[32px] overflow-hidden bg-durazno-suave">
            {tieneFotos && (
              <Image src={product.images[i]} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
            )}
            {product.badge && (
              <span className="absolute top-4 left-4 bg-white text-ciruela text-sm font-bold rounded-full px-3.5 py-2">{product.badge.replace("⭐ ", "")}</span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {product.images.map((src, n) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Ver modelo ${n + 1}`}
                  aria-pressed={n === i}
                  className={`w-[80px] h-[80px] rounded-2xl overflow-hidden bg-white border-[3px] ${n === i ? "border-frambuesa" : "border-white"}`}
                >
                  <Image src={src} alt="" width={160} height={160} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-[1_1_380px] min-w-0 flex flex-col gap-6">
          <h1 className="font-titulo font-semibold text-ciruela text-4xl lg:text-5xl leading-tight">{product.name}</h1>
          <div className="flex items-baseline gap-4">
            <span className="font-titulo font-semibold text-ciruela text-4xl">${product.currentPrice.toLocaleString("es-AR")}</span>
            <span className="text-[15px] font-bold text-gris-calido">Hecho a mano, algodón 100%</span>
          </div>
          <p className="text-[17px] leading-relaxed text-gris-calido max-w-[34em]">{product.description}</p>
          {variante && <p className="font-bold text-ciruela">Modelo: {variante}</p>}

          <div className="flex items-center gap-4">
            <span className="font-bold text-ciruela">Cantidad</span>
            <div className="flex items-center border-2 border-ciruela rounded-full h-12">
              <button type="button" aria-label="Menos" onClick={() => setCantidad((c) => Math.max(1, c - 1))} className="w-12 h-11 text-2xl text-ciruela">−</button>
              <span className="min-w-8 text-center font-bold text-ciruela">{cantidad}</span>
              <button type="button" aria-label="Más" onClick={() => setCantidad((c) => c + 1)} className="w-12 h-11 text-2xl text-ciruela">+</button>
            </div>
          </div>

          <a
            href={getWhatsAppUrl(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[62px] rounded-full bg-[#25a05a] hover:bg-[#1f8a4d] text-white font-bold text-[19px] transition-colors"
          >
            <IconoWhatsApp size={24} />
            Pedir por WhatsApp
          </a>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-bold text-ciruela">
            {["Algodón 100%", "Cosido a mano", "Pedido directo por WhatsApp"].map((k) => (
              <li key={k} className="bg-white rounded-2xl px-4 py-3.5">{k}</li>
            ))}
          </ul>
        </div>
      </section>

      {relacionados.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pb-20">
          <h2 className="font-titulo font-semibold text-ciruela text-[32px] mb-6">Combina con</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {relacionados.map((p) => (
              <Link key={p.id} href={`/producto/${p.id}`} className="elevar bg-white rounded-3xl p-2.5 pb-4 flex flex-col gap-2.5 shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]">
                <span className="relative block aspect-square rounded-2xl overflow-hidden bg-durazno-suave">
                  {p.images[0] && <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 1024px) 50vw, 260px" className="object-cover" />}
                </span>
                <span className="px-2 font-bold text-ciruela">{p.name}</span>
                <span className="px-2 font-titulo font-semibold text-ciruela text-xl">${p.currentPrice.toLocaleString("es-AR")}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
