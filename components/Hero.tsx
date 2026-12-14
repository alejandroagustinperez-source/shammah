import { getWhatsAppUrl } from "@/data/products";
import IconoWhatsApp from "./IconoWhatsApp";
import Vidriera from "./Vidriera";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_85%_30%,#fce3ea_0%,transparent_70%),radial-gradient(60%_55%_at_8%_10%,#e1f1f9_0%,transparent_70%)] px-5 pt-10 pb-20 md:pt-16 md:pb-24 lg:pt-8 lg:pb-16">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-10 lg:gap-14">
        <div className="flex-[1_1_420px] min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left gap-6">
          <span className="bg-white rounded-full px-4 py-2 text-sm font-bold text-frambuesa shadow-sm">
            Algodón 100% · Cosido a mano
          </span>
          <h1 className="font-titulo font-semibold text-ciruela leading-[1.08] text-[40px] sm:text-[52px] lg:text-[62px]">
            Suavidad hecha a mano para <span className="text-frambuesa">tu bebé</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-gris-calido max-w-[29em]">
            Baberos, babitas, portachupetes, mantas y muñecos de tela, hechos uno por uno en San Luis.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            <a href="#productos" className="inline-flex items-center min-h-[56px] px-8 rounded-full bg-frambuesa hover:bg-frambuesa-oscuro text-white font-bold text-[17px] transition-colors shadow-[0_14px_26px_-14px_rgba(184,71,108,0.8)]">
              Ver productos
            </a>
            <a href="#conjuntos" className="inline-flex items-center min-h-[56px] px-7 rounded-full bg-white text-ciruela font-bold text-[17px] border-2 border-costura hover:border-frambuesa transition-colors">
              Armar un regalo
            </a>
          </div>
          <a
            href={getWhatsAppUrl("Hola Shammah Bebé! Quiero hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-frambuesa font-bold underline underline-offset-4"
          >
            <IconoWhatsApp size={18} />
            ¿Dudas? Escribinos
          </a>
        </div>

        <div className="flex-[1_1_380px] min-w-0">
          <Vidriera />
        </div>
      </div>
    </section>
  );
}
