const beneficios = [
  { titulo: "Algodón 100%", texto: "Telas suaves para la piel del bebé", fondo: "bg-menta", d: "M7 16a5 5 0 1 1 1-9.9A6 6 0 0 1 19 9a3.5 3.5 0 0 1-1 7z" },
  { titulo: "Hecho a mano", texto: "Cortado y cosido en San Luis", fondo: "bg-rosa", d: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.400-7.5 10-7.5 10z" },
  { titulo: "Envíos a todo el país", texto: "Lo coordinamos por WhatsApp", fondo: "bg-cielo", d: "M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  { titulo: "Pagá como quieras", texto: "Tarjeta, transferencia o efectivo", fondo: "bg-miel", d: "M3 6h18v12H3zM3 10h18M6.500 14.500h4" },
];

export default function Beneficios() {
  return (
    <section aria-label="Por qué elegirnos" className="px-5 -mt-10 relative z-10">
      <ul className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 bg-white rounded-[32px] p-4 md:p-6 shadow-[0_20px_40px_-28px_rgba(74,65,84,0.45)]">
        {beneficios.map((b) => (
          <li key={b.titulo} className="flex flex-col lg:flex-row items-center text-center lg:text-left gap-3">
            <span className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center ${b.fondo}`}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4a4154" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={b.d} />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-titulo font-semibold text-ciruela text-[17px] leading-tight">{b.titulo}</span>
              <span className="text-[13px] text-gris-calido">{b.texto}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
