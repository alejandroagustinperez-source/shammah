const frases = [
  "Hecho a mano en San Luis",
  "Algodón 100%",
  "Piezas únicas",
  "Pedí por WhatsApp",
  "Sets listos para regalar",
];

export default function Ticker() {
  const items = [...frases, ...frases, ...frases, ...frases];
  return (
    <div className="bg-ciruela text-niebla text-sm font-bold py-2.5 overflow-hidden" aria-hidden="true">
      <div className="cinta">
        {items.map((f, i) => (
          <span key={i} className="flex items-center gap-7 pr-7 whitespace-nowrap">
            {f}
            <span className="w-1.5 h-1.5 rounded-full bg-durazno" />
          </span>
        ))}
      </div>
    </div>
  );
}
