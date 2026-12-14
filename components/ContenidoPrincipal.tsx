"use client";
import { usePathname } from "next/navigation";
import { HIDDEN_ROUTES } from "./CategoryNav";

// Reserva el espacio del menú fijo solo en las páginas donde el menú se muestra.
export default function ContenidoPrincipal({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const oculto = HIDDEN_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  return <div className={oculto ? "" : "pt-[68px]"}>{children}</div>;
}
