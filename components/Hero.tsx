import Image from "next/image";
import { getWhatsAppUrl } from "@/data/products";
import IconoWhatsApp from "./IconoWhatsApp";

function Estrella({ className, color }: { className: string; color: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill={color}>
      <path d="M12 2.5l2.7 6 6.5.7-4.9 4.4 1.4 6.4L12 16.7 6.3 20l1.4-6.4L2.8 9.2l6.5-.7z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden lunares bg-gradient-to-b from-cielo via-[#f3f8fc] to-lino px-5 pt-10 pb-20 md:pt-16 md:pb-24">
      <Estrella className="flotar absolute left-[4%] top-8 w-6 h-6" color="#ffd66b" />
      <Estrella className="flotar absolute right-[6%] bottom-16 w-8 h-8" color="#ffb6c6" />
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

        <div className="flex-[1_1_380px] min-w-0 flex justify-center gap-3 sm:gap-4">
          <div className="relative w-[58%] max-w-[300px] aspect-[3/4.2] rounded-t-full rounded-b-[36px] overflow-hidden border-[8px] border-white shadow-[0_34px_50px_-30px_rgba(74,65,84,0.55)]">
            <Image src="/images/peluche-caballito.png" alt="Caballito de tela hecho a mano" fill priority sizes="(max-width: 640px) 58vw, 300px" className="object-cover" />
          </div>
          <div className="flex flex-col gap-3 sm:gap-4 w-[38%] max-w-[200px] pt-10">
            <div className="relative aspect-square rounded-full overflow-hidden border-[6px] border-white shadow-lg">
              <Image src="/images/babero-ositos-blanco.png" alt="Babero de ositos" fill priority sizes="200px" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] rounded-[30px] overflow-hidden border-[6px] border-white shadow-lg">
              <Image src="/images/manta-conejos-blanca.png" alt="Manta de conejitos" fill priority sizes="200px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
