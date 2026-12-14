import Link from "next/link";
import Logo from "./Logo";
import { getWhatsAppUrl } from "@/data/products";

export default function Footer() {
  return (
    <footer className="nubes bg-rosa text-gris-calido px-5 pt-14 pb-24 md:pb-14" style={{ ["--nube" as string]: "#fce3ea" }}>
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex flex-col gap-2 max-w-[360px]">
            <span className="self-start bg-white rounded-3xl p-3"><Logo alto={84} /></span>
            <span className="text-[15px]">Productos para bebé hechos a mano en San Luis, Argentina.</span>
          </div>
          <div className="flex flex-col gap-2 text-[15px]">
            <span className="font-bold text-ciruela">Contacto</span>
            <a
              href={getWhatsAppUrl("Hola Shammah Bebé!")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gris-calido hover:text-frambuesa"
            >
              WhatsApp +54 9 266 400-3795
            </a>
          </div>
          <div className="flex flex-col gap-2 text-[15px]">
            <span className="font-bold text-ciruela">Tienda</span>
            <Link href="/#productos" className="text-gris-calido hover:text-frambuesa">Productos artesanales</Link>
            <Link href="/combo" className="text-gris-calido hover:text-frambuesa">Armá tu combo</Link>
            <Link href="/tienda" className="text-gris-calido hover:text-frambuesa">Catálogo completo</Link>
          </div>
          <div className="flex flex-col gap-2 text-[15px]">
            <span className="font-bold text-ciruela">Envíos y pagos</span>
            <span>Envíos a todo el país</span>
            <span>Mercado Pago, transferencia o efectivo</span>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 text-sm text-gris-calido border-t border-ciruela/15 pt-6">
          <p>
            &copy; {new Date().getFullYear()} Shammah Bebé.{" · "}
            <Link href="/privacidad" className="text-gris-calido hover:text-frambuesa underline underline-offset-2">Privacidad</Link>
          </p>
          <p>
            Sitio hecho por{" "}
            <a
              href="https://ap-cm.vercel.app/"
              target="_blank"
              rel="noopener"
              title="Diseño de páginas web en San Luis"
              className="text-gris-calido hover:text-frambuesa underline underline-offset-2"
            >
              AP Community Manager
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
