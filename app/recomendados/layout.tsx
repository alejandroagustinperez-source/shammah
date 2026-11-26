import { DM_Sans, Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", weight: ["400", "500", "600", "700"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${playfair.variable} ${dmSans.variable}`}>{children}</div>;
}
