import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Tienda | Shammah Bebé",
  description:
    "Comprá cunas, cochecitos, sillas para auto, pañales, baberos artesanales y más productos para bebés. Envíos a todo Argentina.",
};

export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${playfair.variable} ${dmSans.variable}`}>{children}</div>;
}
