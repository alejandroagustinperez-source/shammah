import Image from "next/image";
import { getWhatsAppUrl } from "@/data/products";
import IconoWhatsApp from "./IconoWhatsApp";

const confianza = ["Algodón 100%", "Cosido pieza por pieza", "Pedido directo por WhatsApp"];

export default function Hero() {
  return (
    <section className="relative px-5 pt-10 pb-16 md:pt-14 md:pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-8 lg:gap-12">
        <div className="flex-[1_1_420px] min-w-0 flex flex-col gap-6 relative z-10">
          <h1 className="font-titulo font-semibold text-ciruela leading-[1.06] text-[38px] sm:text-5xl lg:text-[64px]">
            Cosido a mano, suave desde el primer día.
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-gris-calido max-w-[30em]">
            Baberos, babitas, mantas y muñecos de tela hechos en San Luis con algodón 100%, para la piel más delicada.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#productos"
              className="inline-flex items-center min-h-[56px] px-8 rounded-full bg-frambuesa hover:bg-frambuesa-oscuro text-white font-bold text-[17px] transition-colors"
            >
              Ver la colección
            </a>
            <a
              href="#conjuntos"
              className="inline-flex items-center min-h-[56px] px-7 rounded-full border-2 border-ciruela text-ciruela font-bold text-[17px] hover:bg-ciruela hover:text-lino transition-colors"
            >
              Armar un regalo
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-bold text-ciruela">
            {confianza.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a34466" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12.5l2.7 2.7L16.5 9" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
          <a
            href={getWhatsAppUrl("Hola Shammah Bebé! Quiero hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-frambuesa font-bold underline underline-offset-4 w-fit"
          >
            <IconoWhatsApp size={18} />
            ¿Dudas? Escribinos
          </a>
        </div>

        <div className="flex-[1_1_400px] min-w-0 relative h-[360px] sm:h-[520px] lg:h-[560px]">
          <div aria-hidden="true" className="absolute right-0 top-6 w-[230px] h-[230px] sm:right-2 sm:top-2 sm:w-[400px] sm:h-[400px] rounded-full" style={{ background: "#dceff7" }} />
          <div aria-hidden="true" className="absolute left-0 bottom-2 w-[160px] h-[160px] sm:bottom-6 sm:w-[280px] sm:h-[280px] rounded-full bg-[#ffe3d8]" />
          <Image
            src="/images/peluche-caballito.png"
            alt="Caballito de tela hecho a mano"
            width={290}
            height={390}
            priority
            style={{ ["--r" as string]: "-3deg" }}
            className="flotar absolute left-0 sm:left-10 top-8 sm:top-4 w-[150px] h-[205px] sm:w-[270px] sm:h-[370px] object-cover rounded-[28px] shadow-[0_30px_50px_-28px_rgba(59,37,70,0.5)]"
          />
          <Image
            src="/images/manta-conejos-blanca.png"
            alt="Manta de conejos"
            width={240}
            height={320}
            style={{ ["--r" as string]: "4deg", animationDelay: "-3s" }}
            className="flotar absolute right-0 sm:right-6 top-24 sm:top-20 w-[140px] h-[190px] sm:w-[230px] sm:h-[310px] object-cover rounded-[28px] shadow-[0_30px_50px_-28px_rgba(59,37,70,0.5)]"
          />
          <Image
            src="/images/babero-ositos-blanco.png"
            alt="Babero de ositos"
            width={180}
            height={180}
            style={{ animationDelay: "-1.5s" }}
            className="flotar absolute left-[30%] sm:left-[38%] bottom-0 w-[100px] h-[100px] sm:w-[170px] sm:h-[170px] object-cover rounded-full border-[6px] border-white shadow-[0_24px_40px_-24px_rgba(59,37,70,0.5)]"
          />
          <svg className="girar absolute right-1 top-0 sm:top-auto sm:right-0 sm:bottom-10 w-[88px] h-[88px] sm:w-[128px] sm:h-[128px]" viewBox="0 0 132 132" role="img" aria-label="Hecho a mano en San Luis, pieza única">
            <defs>
              <path id="circ" d="M66 66m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" />
            </defs>
            <circle cx="66" cy="66" r="64" fill="#3b2546" />
            <text fontSize="10" fontWeight="800" fill="#ffe3d8" textLength="296" lengthAdjust="spacing">
              <textPath href="#circ">HECHO A MANO EN SAN LUIS · PIEZA ÚNICA · </textPath>
            </text>
            <path d="M66 54c-6-9-20-3-14 8 3 5 14 12 14 12s11-7 14-12c6-11-8-17-14-8z" fill="#ffb6a3" />
          </svg>
        </div>
      </div>
      <svg className="puntada hidden md:block absolute left-12 right-12 bottom-0 h-11 w-[calc(100%-96px)]" viewBox="0 0 1264 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30C160 6 300 54 470 30S800 6 960 30s220 22 304 0" fill="none" stroke="#d9b3a1" strokeWidth="3" strokeDasharray="9 11" strokeLinecap="round" />
      </svg>
    </section>
  );
}
