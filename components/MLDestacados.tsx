import Link from "next/link";
import MLProductCard from "./MLProductCard";
import { mlProductsMap, mlCategoryLabels } from "@/data/mlProducts";

const destacadas = ["cunas", "silla-auto", "cochecito", "paniales", "banadera", "biberon", "mochila", "silla-comer"];

export default function MLDestacados() {
  const items = destacadas
    .filter((k) => mlProductsMap[k]?.length)
    .map((k) => ({ key: k, label: mlCategoryLabels[k].label, producto: mlProductsMap[k][0] }));

  return (
    <section id="todo-para-el-bebe" className="px-5 py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="bg-ciruela rounded-[32px] p-7 md:p-12 flex flex-wrap items-center gap-6 justify-between">
          <div className="flex-[1_1_380px] min-w-0 flex flex-col gap-3">
            <h2 className="font-titulo font-semibold text-white text-[30px] md:text-[40px] leading-tight">
              Y todo lo demás para el bebé, en un solo lugar
            </h2>
            <p className="text-niebla text-lg leading-relaxed">
              Cunas, cochecitos, butacas, pañales y más, de las marcas que ya conocés. Los elegís acá y la compra la hacés en Mercado Libre.
            </p>
          </div>
          <Link
            href="/tienda"
            className="inline-flex items-center min-h-[54px] px-8 rounded-full bg-durazno hover:bg-[#ffc5b5] text-ciruela font-bold text-[17px] transition-colors"
          >
            Ver todos los recomendados
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((it) => (
            <div key={it.key} className="flex flex-col gap-2">
              <span className="text-sm font-bold text-frambuesa">{it.label}</span>
              <MLProductCard product={it.producto} />
            </div>
          ))}
        </div>
        <p className="text-sm text-gris-calido">Comprás en Mercado Libre, con sus envíos y su protección al comprador.</p>
      </div>
    </section>
  );
}
