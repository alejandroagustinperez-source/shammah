// Productos recomendados (afiliados de Mercado Libre).
// Los precios se verificaron a mano en Mercado Libre en la fecha de `afiliadosPreciosAl`.
// Para actualizar: abrir cada link, copiar el precio y cambiar la fecha.

export type AfiliadoProducto = {
  id: string;
  name: string;
  brand: string;
  image: string;
  href: string;
  category: string; // id de talle
  price: number;
  oldPrice?: number;
  note?: string;
  badge?: string;
};

export const afiliadosPreciosAl = "26/11/2026";

export const afiliadosCategorias: { id: string; label: string; emoji: string }[] = [
  { id: "rn", label: "RN", emoji: "" },
  { id: "p", label: "P", emoji: "" },
  { id: "m", label: "M", emoji: "" },
  { id: "g", label: "G", emoji: "" },
  { id: "xg", label: "XG", emoji: "" },
  { id: "xxg", label: "XXG", emoji: "" },
  { id: "xxxg", label: "XXXG", emoji: "" },
];

const ml = (id: string) => `https://http2.mlstatic.com/D_NQ_NP_2X_${id}-F.webp`;

export const afiliadosProductos: AfiliadoProducto[] = [
  // RN
  { id: "rn-pampers", brand: "Pampers", category: "rn", name: "Pampers Baby-Dry Recién Nacido RN+ x36", price: 20369, oldPrice: 20999, image: ml("909232-MLA99818421729_112025"), href: "https://meli.la/2PVRmkW" },
  // M
  { id: "m-babysec", brand: "Babysec", category: "m", name: "Babysec Premium Soft M x48", price: 19299, oldPrice: 21799, image: ml("728502-MLA99441279000_112025"), href: "https://meli.la/1dGUVdd" },
  { id: "m-huggies", brand: "Huggies", category: "m", name: "Huggies Dermacare M x58", price: 44499, image: ml("740815-MLA99929198885_112025"), href: "https://meli.la/2nHXLmY" },
  // G
  { id: "g-pampers", brand: "Pampers", category: "g", name: "Pampers Deluxe Protection G x44", price: 30034, oldPrice: 47298, image: ml("755978-MLA99451953736_112025"), href: "https://meli.la/33M4y1o" },
  { id: "g-estrella", brand: "Estrella Baby", category: "g", name: "Estrella Baby Super Pack G x60", price: 23100, image: ml("667021-MLA99440393390_112025"), href: "https://meli.la/2X3Vvbw" },
  // XG
  { id: "xg-huggies", brand: "Huggies", category: "xg", name: "Huggies Flexi Comfort XG x52", price: 28635, oldPrice: 41611, image: ml("831516-MLA99335361420_112025"), href: "https://meli.la/1BkSsXp" },
  { id: "xg-estrella", brand: "Estrella Baby", category: "xg", name: "Estrella Baby Super Pack XG x52", price: 22680, oldPrice: 27000, image: ml("713396-MLA101779394650_122025"), href: "https://meli.la/26nsYfN" },
  { id: "xg-toddler", brand: "Toddler", category: "xg", name: "Toddler Deluxe XG x30", price: 11999, oldPrice: 13999, image: ml("750203-MLA99387217930_112025"), href: "https://meli.la/2VaGT8y" },
  // XXG
  { id: "xxg-pampers", brand: "Pampers", category: "xxg", name: "Pampers Deluxe Protection XXG x34", price: 28280, image: ml("748591-MLA99918803271_112025"), href: "https://meli.la/1Mkyf1C" },
  { id: "xxg-huggies", brand: "Huggies", category: "xxg", name: "Huggies Pants Soft Comfort XXG x24", price: 21799, image: ml("713278-MLA99332044964_112025"), href: "https://meli.la/1iXF1Ze" },
  { id: "xxg-babysec", brand: "Babysec", category: "xxg", name: "Babysec Premium Soft XXG x30", price: 19299, oldPrice: 21799, image: ml("998885-MLA99927800429_112025"), href: "https://meli.la/1sZyCWo" },
  // XXXG
  { id: "xxxg-pampers", brand: "Pampers", category: "xxxg", name: "Pampers Premium Care Pants XXXG x46", price: 51409, oldPrice: 52999, image: ml("933219-MLA101577639861_122025"), href: "https://meli.la/2ztK6dM" },
  { id: "xxxg-huggies", brand: "Huggies", category: "xxxg", name: "Huggies Natural Care XXXG x48 + toallitas", price: 48499, image: ml("813873-MLA104655904753_012026"), href: "https://meli.la/1JnyTke" },
];
