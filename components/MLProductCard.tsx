"use client";
import { useState } from "react";

export type MLProduct = {
  name: string;
  mlId?: string;
  price: number;
  href: string;
  image: string;
  badge?: string;
  originalPrice?: number;
  discount?: string;
  installments?: string;
};

function formatPrice(n: number) {
  return "$" + n.toLocaleString("es-AR");
}

export default function MLProductCard({ product }: { product: MLProduct }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="elevar bg-white rounded-3xl p-2.5 pb-4 flex flex-col gap-3 h-full shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]">
      <div className="relative aspect-square rounded-2xl bg-lino overflow-hidden">
        {imgError ? (
          <div className="w-full h-full bg-niebla" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-3"
            onError={() => setImgError(true)}
          />
        )}
        {product.discount && (
          <span className="absolute top-2.5 left-2.5 bg-frambuesa text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.discount}
          </span>
        )}
        {product.badge && (
          <span className="absolute top-2.5 right-2.5 bg-white text-ciruela text-xs font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      <div className="px-2 flex flex-col flex-1 gap-1.5">
        <h3 className="font-bold text-ciruela text-sm leading-snug line-clamp-2">{product.name}</h3>
        <span className="font-titulo font-semibold text-ciruela text-2xl">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-xs text-gris-calido line-through -mt-1">{formatPrice(product.originalPrice)}</span>
        )}
        {product.installments && <span className="text-xs text-gris-calido">{product.installments}</span>}

        <a
          href={product.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-1 flex items-center justify-center w-full min-h-[46px] rounded-full bg-[#ffe600] hover:bg-[#f5dc00] text-[#2d3277] font-bold text-sm transition-colors"
        >
          Comprar en Mercado Libre
        </a>
      </div>
    </div>
  );
}
