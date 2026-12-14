import Image from "next/image";
import { categories, products } from "@/data/products";

const fotos: Record<string, { src: string; anillo: string }> = {
  baberos: { src: "/images/babero-animalitos-azul.png", anillo: "bg-cielo" },
  portachupetes: { src: "/images/portachupete-animalitos-azul.png", anillo: "bg-menta" },
  babitas: { src: "/images/babita-pintitas-celeste.png", anillo: "bg-miel" },
  mantas: { src: "/images/manta-conejos-blanca.png", anillo: "bg-rosa" },
  muneco: { src: "/images/peluche-unicornio.png", anillo: "bg-lila" },
};

export default function Categorias() {
  return (
    <section className="px-5 py-16 md:py-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-9">
        <h2 className="font-titulo font-semibold text-ciruela text-center text-[32px] md:text-[40px] leading-tight">
          Elegí por categoría
        </h2>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-7 md:gap-x-9">
          {categories.map((cat) => {
            const precios = products.filter((p) => p.category === cat.id).map((p) => p.currentPrice);
            const desde = precios.length ? Math.min(...precios) : null;
            return (
              <a key={cat.id} href={`#${cat.id}`} className="group w-[calc(50%-8px)] sm:w-[168px] flex flex-col items-center gap-2 text-center">
                <span className={`block w-full max-w-[168px] aspect-square rounded-full p-2 ${fotos[cat.id].anillo}`}>
                  <span className="relative block w-full h-full rounded-full overflow-hidden border-4 border-white">
                    <Image src={fotos[cat.id].src} alt="" fill sizes="170px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  </span>
                </span>
                <span className="font-titulo text-lg md:text-xl font-semibold text-ciruela leading-tight">{cat.label}</span>
                {desde !== null && <span className="text-sm text-gris-calido -mt-1">Desde ${desde.toLocaleString("es-AR")}</span>}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
