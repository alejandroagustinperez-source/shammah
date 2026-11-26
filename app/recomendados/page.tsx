import type { Metadata } from "next";
import Link from "next/link";
import ListaAfiliados from "@/components/ListaAfiliados";
import { afiliadosCategorias, afiliadosProductos } from "@/data/afiliados";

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
    <main className="min-h-screen bg-crema">
      <div className="bg-ciruela py-3 px-4 flex items-center justify-between">
        <Link href="/" className="text-lavanda hover:text-white text-xs sm:text-sm font-semibold transition-colors">
          ← Volver
        </Link>
        <div className="flex items-baseline gap-0.5">
          <span className="font-black text-white tracking-widest text-sm uppercase">Shammah</span>
          <span className="font-bold text-[#f472b6] text-sm italic">Bebé</span>
        </div>
        <a
          href="https://wa.me/5492664003795"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#25D366] text-sm font-bold"
        >
          Consultar
        </a>
      </div>

      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-10">
        <h1 className="text-2xl sm:text-3xl font-black text-ciruela">Recomendados para tu bebé</h1>
        <p className="mt-2 text-gris-calido max-w-2xl">
          Elegimos estos productos para que encuentres rápido lo que necesitás. Comprás directo en Mercado Libre, con
          sus garantías y envíos.
        </p>

        <div className="mt-6">
          {hayProductos ? (
            <ListaAfiliados productos={afiliadosProductos} categorias={afiliadosCategorias} />
          ) : (
            <div className="rounded-2xl border border-niebla bg-white p-8 text-center text-gris-calido">
              Estamos armando la selección. Volvé en unos días.
            </div>
          )}
        </div>

        <p className="mt-10 text-xs text-gris-calido max-w-2xl">
          Somos afiliados de Mercado Libre: si comprás desde estos enlaces, podemos recibir una comisión, sin costo
          extra para vos. El precio y la disponibilidad los define Mercado Libre y pueden cambiar.
        </p>
      </section>
    </main>
  );
}
