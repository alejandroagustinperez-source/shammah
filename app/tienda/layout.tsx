import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo | Shammah Bebé",
  description:
    "Baberos, babitas, portachupetes, mantas y muñecos de tela hechos a mano en San Luis. Pedidos por WhatsApp y envíos a todo el país.",
};

export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
