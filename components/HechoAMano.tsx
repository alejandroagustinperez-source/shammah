import Image from "next/image";

export default function HechoAMano() {
  return (
    <section className="nubes bg-lila text-ciruela px-5 py-20 md:py-24" style={{ ["--nube" as string]: "#ede5f7" }}>
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-12 lg:gap-16">
        <div className="flex-[1_1_320px] min-w-0 flex justify-center">
          <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-t-full rounded-b-[36px] overflow-hidden border-[8px] border-white shadow-[0_34px_50px_-30px_rgba(74,65,84,0.55)]">
            <Image src="/images/peluche-ale.png" alt="Muñeca de tela artesanal" fill sizes="(max-width: 640px) 90vw, 380px" className="object-cover" />
          </div>
        </div>
        <div className="flex-[1_1_400px] min-w-0 flex flex-col gap-5 text-center lg:text-left">
          <h2 className="font-titulo font-semibold text-[32px] md:text-[42px] leading-tight">
            Cada pieza pasa por nuestras manos
          </h2>
          <p className="text-lg leading-relaxed text-gris-calido">
            Cortamos, cosemos y terminamos cada producto a mano en San Luis. Elegimos telas 100% algodón porque van a estar en contacto con la piel del bebé todo el día.
          </p>
          <p className="text-lg leading-relaxed text-gris-calido">
            Los muñecos de tela son piezas únicas: cuando uno se vende, no vuelve a haber otro igual.
          </p>
        </div>
      </div>
    </section>
  );
}
