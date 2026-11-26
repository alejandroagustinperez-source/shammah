import type { Metadata } from "next";
import Link from "next/link";
import ListaAfiliados from "@/components/ListaAfiliados";
import { afiliadosCategorias, afiliadosPreciosAl, afiliadosProductos } from "@/data/afiliados";

const hayProductos = afiliadosProductos.length > 0;

export const metadata: Metadata = {
  title: "Recomendados para bebé | Shammah Bebé",
  description:
    "Una selección de productos para bebé que recomendamos. Comprás directo en Mercado Libre, con sus garantías y envíos.",
  // Mientras no haya productos cargados, la página no se indexa.
  robots: hayProductos ? { index: true, follow: true } : { index: false, follow: true },
};

export default function RecomendadosPage() {
  return (
    <main className="min-h-screen bg-[#f8f2f1] text-[#2b1822] font-[family-name:var(--font-dmsans)] text-[17px] leading-relaxed">
      <div className="border-b border-[#bdb4ba]/60 py-3 px-[6vw] flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-[#6f5b66] hover:text-[#c23a68]">
          ← Volver
        </Link>
        <span className="font-[family-name:var(--font-playfair)] text-2xl">Shammah Bebé</span>
        <a href="https://wa.me/5492664003795" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#c23a68]">
          Consultar
        </a>
      </div>

      <section className="max-w-[1180px] mx-auto px-[6vw] py-10 sm:py-16">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl tracking-[-0.015em] leading-[1.08]">
          Pañales, por talle
        </h1>
        <p className="mt-4 text-[#6f5b66] max-w-xl">
          Elegí el talle y mirá las opciones con su precio. Comprás directo en Mercado Libre, con sus garantías y envíos.
        </p>
        <hr className="my-8 border-0 h-px bg-[#bdb4ba]/70" />

        {hayProductos ? (
          <ListaAfiliados productos={afiliadosProductos} categorias={afiliadosCategorias} preciosAl={afiliadosPreciosAl} />
        ) : (
          <div className="rounded-3xl border border-[#e8dcdc] bg-white p-8 text-center text-[#6f5b66]">
            Estamos armando la selección. Volvé en unos días.
          </div>
        )}

        <p className="mt-12 text-sm text-[#6f5b66] max-w-2xl">
          Somos afiliados de Mercado Libre: si comprás desde estos enlaces, podemos recibir una comisión, sin costo extra
          para vos. El precio y la disponibilidad los define Mercado Libre y pueden cambiar.
        </p>
      </section>
    </main>
  );
}
