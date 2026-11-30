import { notFound } from "next/navigation";
import Link from "next/link";
import MLProductCard from "@/components/MLProductCard";
import { mlProductsMap, mlCategoryLabels } from "@/data/mlProducts";

function getRandomCategories(exclude: string, count: number) {
  const keys = Object.keys(mlCategoryLabels).filter((k) => k !== exclude);
  const shuffled = keys.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const info = mlCategoryLabels[categoria];
  const products = mlProductsMap[categoria];

  if (!info || !products) {
    notFound();
  }

  const relatedCategories = getRandomCategories(categoria, 4);

  return (
    <div className="min-h-screen bg-lino">
      <div className="bg-ciruela py-3.5 px-5 flex items-center justify-between">
        <Link href="/tienda" className="text-niebla hover:text-white text-sm font-bold transition-colors min-h-[44px] flex items-center">
          ← Tienda
        </Link>
        <div className="flex items-baseline gap-1.5">
          <span className="font-titulo font-semibold text-white text-2xl">Shammah</span>
          <span className="font-titulo font-semibold text-durazno text-base">bebé</span>
        </div>
        <a
          href="https://wa.me/5492664003795"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-sm font-bold min-h-[44px] flex items-center px-4 rounded-full bg-[#25a05a] hover:bg-[#1f8a4d] transition-colors"
        >
          WhatsApp
        </a>
      </div>
      <div className="max-w-6xl mx-auto px-5 py-8">
        <nav className="mb-6 text-[15px] font-bold text-gris-calido">
          <Link href="/" className="text-frambuesa hover:underline">
            Inicio
          </Link>
          <span className="mx-2">/</span>
          <Link href="/tienda" className="text-frambuesa hover:underline">
            Tienda
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ciruela">{info.label}</span>
        </nav>

        <h1 className="font-titulo font-semibold text-ciruela text-4xl md:text-5xl leading-tight mb-8">
          {info.label}
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <MLProductCard key={i} product={product} />
          ))}
        </div>

        <section className="mt-12 sm:mt-16">
          <h2 className="font-titulo font-semibold text-ciruela text-3xl mb-5">
            ¿Por qué comprar en Mercado Libre?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-3xl p-5 flex items-center gap-4 shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]">
              <div className="w-10 h-10 rounded-full bg-niebla flex items-center justify-center shrink-0 text-ciruela">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/></svg>
              </div>
              <div>
                <p className="font-bold text-ciruela text-[15px]">Envío gratis</p>
                <p className="text-gris-calido text-sm">En miles de productos a todo el país</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-5 flex items-center gap-4 shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]">
              <div className="w-10 h-10 rounded-full bg-niebla flex items-center justify-center shrink-0 text-ciruela">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg>
              </div>
              <div>
                <p className="font-bold text-ciruela text-[15px]">Hasta 12 cuotas sin interés</p>
                <p className="text-gris-calido text-sm">Con todas las tarjetas de crédito</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-5 flex items-center gap-4 shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]">
              <div className="w-10 h-10 rounded-full bg-niebla flex items-center justify-center shrink-0 text-ciruela">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/></svg>
              </div>
              <div>
                <p className="font-bold text-ciruela text-[15px]">Compra protegida</p>
                <p className="text-gris-calido text-sm">Si no llega, te devolvemos el dinero</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 sm:mt-16">
          <h2 className="font-titulo font-semibold text-ciruela text-3xl mb-6">
            También te puede interesar
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {relatedCategories.map((id) => {
              const cat = mlCategoryLabels[id];
              return (
                <Link
                  key={id}
                  href={`/tienda/${id}`}
                  className="elevar bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_-22px_rgba(59,37,70,0.4)]"
                >
                  <div className="h-3 bg-durazno" aria-hidden="true"></div>
                  <div className="p-3">
                    <p className="font-bold text-[#3d2c4e] text-sm">{cat.label}</p>
                    <p className="text-xs text-[#9b8bb4] mt-0.5">Ver productos →</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="flex justify-center mt-10 sm:mt-12">
          <Link
            href="/tienda"
            className="inline-flex items-center justify-center bg-frambuesa hover:bg-frambuesa-oscuro text-white font-bold px-8 min-h-[54px] rounded-full transition-colors text-[17px]"
          >
            Ver todas las categorías
          </Link>
        </div>
      </div>
    </div>
  );
}
