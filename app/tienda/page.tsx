"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products as artisanProducts } from "@/data/products";
import ListaAfiliados from "@/components/ListaAfiliados";
import { afiliadosCategorias, afiliadosPreciosAl, afiliadosProductos, biberonesProductos, camarasProductos, cochecitosProductos, cunasProductos } from "@/data/afiliados";

interface TiendaCategory {
  id: string;
  label: string;
  emoji: string;
}

const allCategories: TiendaCategory[] = [
  { id: "baberos", label: "Baberos", emoji: "🍼" },
  { id: "portachupetes", label: "Portachupetes", emoji: "🌈" },
  { id: "babitas", label: "Babitas", emoji: "☁️" },
  { id: "mantas", label: "Mantas", emoji: "🧸" },
  { id: "muneco", label: "Muñecos de tela", emoji: "🪆" },
  { id: "paniales", label: "Pañales", emoji: "👶" },
  { id: "cunas", label: "Cunas", emoji: "🛏️" },
  { id: "cochecitos", label: "Cochecitos", emoji: "🚼" },
  { id: "biberones", label: "Biberones", emoji: "🥛" },
  { id: "camaras", label: "Cámaras para bebé", emoji: "📹" },
];

export default function TiendaPage() {
  const [activeCategory, setActiveCategory] = useState<string>("baberos");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToCategory = (id: string) => {
    const el = document.querySelector(`[data-category-id="${id}"]`);
    el?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-category-id");
            if (id) setActiveCategory(id);
          }
        }
      },
      { rootMargin: "-90px 0px -55% 0px" }
    );

    const sections = document.querySelectorAll("[data-category-id]");
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    setTimeout(() => scrollToCategory(hash), 800);
  }, []);

  return (
    <div className="min-h-screen bg-lino">
      {/* Top bar */}
      <div className="bg-ciruela py-3.5 px-5 flex items-center justify-between">
        <Link href="/" className="text-niebla hover:text-white text-sm font-bold transition-colors min-h-[44px] flex items-center">
          ← Volver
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

      <div className="max-w-6xl mx-auto px-5 pt-10 pb-2">
        <h1 className="font-titulo font-semibold text-ciruela text-[34px] md:text-5xl leading-tight">La tienda completa</h1>
        <p className="text-gris-calido text-lg mt-2 max-w-[34em]">
          Nuestros productos hechos a mano y los recomendados de Mercado Libre, todo para tu bebé.
        </p>
      </div>

      <div className="max-w-6xl mx-auto lg:flex lg:gap-8 px-5 pt-6">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <nav className="sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto space-y-0.5 scrollbar-hide">
            <div className="font-titulo font-semibold text-ciruela text-lg mb-3 px-2">
              Categorías
            </div>
            {allCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`w-full text-left px-4 min-h-[44px] rounded-full text-[15px] font-bold transition-colors flex items-center ${
                  activeCategory === cat.id
                    ? "bg-ciruela text-white"
                    : "text-ciruela hover:bg-niebla"
                }`}
              >
                <span className="truncate">{cat.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile hamburger + drawer */}
        <div className="lg:hidden sticky top-16 z-20 mb-4 sm:mb-6">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-ciruela text-white font-bold text-[15px] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            Categorías
          </button>
        </div>

        {menuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-30"
              onClick={() => setMenuOpen(false)}
            />
            <div className="fixed top-0 left-0 right-0 z-40 bg-white rounded-b-2xl shadow-xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between px-4 py-3 border-b border-niebla">
                <span className="font-titulo font-semibold text-ciruela text-xl">Categorías</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-niebla text-ciruela"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 p-3">
                {allCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className={`text-left px-4 min-h-[48px] rounded-full flex items-center font-bold text-[15px] ${
                      activeCategory === cat.id ? "bg-ciruela text-white" : "bg-lino text-ciruela"
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Content */}
        <main className="flex-1 min-w-0 pb-16">
          {allCategories.map((cat) => {
            const filtered = artisanProducts.filter((p) => p.category === cat.id);
            return (
              <section
                key={cat.id}
                id={cat.id}
                data-category-id={cat.id}
                className="mb-12 sm:mb-16 scroll-mt-32"
              >
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="font-titulo font-semibold text-ciruela text-2xl md:text-[28px]">
                    {cat.label}
                  </h2>
                  <div aria-hidden="true" className="flex-1 border-t-2 border-dashed border-costura" />
                </div>
                {cat.id === "paniales" ? (
                  <ListaAfiliados productos={afiliadosProductos} categorias={afiliadosCategorias} preciosAl={afiliadosPreciosAl} precioPorUnidad />
                ) : cat.id === "cunas" ? (
                  <ListaAfiliados
                    productos={cunasProductos}
                    categorias={[{ id: "cunas", label: "Cunas", emoji: "" }]}
                    preciosAl={afiliadosPreciosAl}
                    titulo="Cunas y practicunas"
                    bajada="Cuatro opciones muy bien valoradas, con el precio de hoy. Envío y garantía de Mercado Libre."
                  />
                ) : cat.id === "cochecitos" ? (
                  <ListaAfiliados
                    productos={cochecitosProductos}
                    categorias={[{ id: "cochecitos", label: "Cochecitos", emoji: "" }]}
                    preciosAl={afiliadosPreciosAl}
                    titulo="Cochecitos para pasear tranquilos"
                    bajada="Desde el paraguita liviano hasta el travel system 3 en 1, con el precio de hoy. Envío y garantía de Mercado Libre."
                  />
                ) : cat.id === "biberones" ? (
                  <ListaAfiliados
                    productos={biberonesProductos}
                    categorias={[{ id: "biberones", label: "Biberones", emoji: "" }]}
                    preciosAl={afiliadosPreciosAl}
                    titulo="Biberones para cada toma"
                    bajada="Tres opciones, anticólicas y de boca ancha, de marcas conocidas, con el precio de hoy. Envío y garantía de Mercado Libre."
                  />
                ) : cat.id === "camaras" ? (
                  <ListaAfiliados
                    productos={camarasProductos}
                    categorias={[{ id: "camaras", label: "Cámaras para bebé", emoji: "" }]}
                    preciosAl={afiliadosPreciosAl}
                    titulo="Cámaras para cuidar a tu bebé"
                    bajada="Baby calls con cámara, visión nocturna y audio bidireccional para mirarlo desde otra habitación, con el precio de hoy. Envío y garantía de Mercado Libre."
                  />
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
                    {filtered.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
}
