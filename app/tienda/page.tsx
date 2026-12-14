import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Logo from "@/components/Logo";
import IconoWhatsApp from "@/components/IconoWhatsApp";
import Footer from "@/components/Footer";
import { categories, products, getWhatsAppUrl } from "@/data/products";

export default function TiendaPage() {
  return (
    <div className="min-h-screen bg-lino">
      <header className="bg-white border-b border-rosa px-5">
        <div className="max-w-6xl mx-auto h-[68px] flex items-center justify-between gap-3">
          <Link href="/" className="text-sm font-bold text-ciruela min-h-[44px] flex items-center">← Inicio</Link>
          <Link href="/" aria-label="Shammah Bebé, inicio"><Logo alto={52} /></Link>
          <a
            href={getWhatsAppUrl("Hola Shammah Bebé! Quiero hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="min-h-[44px] min-w-[44px] px-3 flex items-center justify-center gap-2 rounded-full bg-frambuesa text-white text-sm font-bold"
          >
            <IconoWhatsApp />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </header>

      <div className="lunares bg-gradient-to-b from-cielo to-lino px-5 pt-10 pb-6 text-center">
        <h1 className="font-titulo font-semibold text-ciruela text-[34px] md:text-5xl leading-tight">Nuestro catálogo</h1>
        <p className="text-gris-calido text-lg mt-2">Todo hecho a mano en San Luis, con algodón 100%.</p>
      </div>

      <nav aria-label="Categorías" className="sticky top-0 z-20 bg-lino/95 backdrop-blur border-b border-rosa">
        <ul className="max-w-6xl mx-auto px-5 py-3 flex gap-2.5 overflow-x-auto scrollbar-hide sm:justify-center">
          {categories.map((c) => (
            <li key={c.id} className="shrink-0">
              <a href={`#${c.id}`} className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-white border-2 border-costura text-ciruela font-bold text-[15px] hover:border-frambuesa">
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="max-w-6xl mx-auto px-5 pt-10 pb-24 flex flex-col gap-14">
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            <h2 className="font-titulo font-semibold text-ciruela text-2xl md:text-[30px] mb-5 text-center">{cat.label}</h2>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {products.filter((p) => p.category === cat.id).map((p) => (
                <div key={p.id} className="grid w-[calc(50%-8px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)]">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
