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

// Cunas y practicunas (precios verificados el mismo día que `afiliadosPreciosAl`)
const mlO = (id: string) => `https://http2.mlstatic.com/D_NQ_NP_${id}-O.webp`;

export const cunasProductos: AfiliadoProducto[] = [
  { id: "cuna-venecia", brand: "Carestino", category: "cunas", name: "Practicuna Carestino Venecia Beige, completa con bolso", price: 184196, oldPrice: 251999, image: mlO("915741-MLA119875280293_102026"), href: "https://meli.la/2L9JYhR" },
  { id: "cuna-leo", brand: "Mega Baby", category: "cunas", name: "Practicuna Colecho Mega Baby Leo con cambiador y organizador", price: 171145, oldPrice: 236880, image: mlO("677388-MLA99975525399_112025"), href: "https://meli.la/1p2BbWs" },
  { id: "cuna-6en1", brand: "Muebles Santa Clara", category: "cunas", name: "Cuna colecho convertible 6 en 1: moisés y escritorio, 100x50", price: 146442, oldPrice: 183225, image: mlO("971839-MLA96556000480_112025"), href: "https://meli.la/1gvV874" },
  { id: "cuna-modena", brand: "Carestino", category: "cunas", name: "Cuna colecho Carestino Modena Ceniza", price: 180318, oldPrice: 230999, image: mlO("752545-MLA121765843127_112026"), href: "https://meli.la/33x11Up" },
];

// Cochecitos (precios verificados el mismo día que `afiliadosPreciosAl`)
export const cochecitosProductos: AfiliadoProducto[] = [
  { id: "coche-paraguita", brand: "Avanti", category: "cochecitos", name: "Cochecito paraguita Avanti para recién nacidos 0+, gris", price: 109249, oldPrice: 169999, image: mlO("841711-MLA99459948630_112025"), href: "https://meli.la/2ULJmjy" },
  { id: "coche-avanti-ts", brand: "Avanti", category: "cochecitos", name: "Cochecito cuna Travel System Avanti con huevito", price: 249999, oldPrice: 329999, image: mlO("766046-MLA118697393964_102026"), href: "https://meli.la/1bzSLbj" },
  { id: "coche-cagliari", brand: "Belluno Baby", category: "cochecitos", name: "Cochecito de paseo Belluno Baby Cagliari TY-508, beige", price: 295992, oldPrice: 369990, image: mlO("824123-MLA99992709387_112025"), href: "https://meli.la/2cPEk8W" },
  { id: "coche-lanin", brand: "Mega Baby", category: "cochecitos", name: "Cochecito travel system 3 en 1 Mega Baby Lanin, negro", price: 365389, oldPrice: 429870, image: mlO("815819-MLA108087261890_032026"), href: "https://meli.la/2hrXUdT" },
];

// Biberones (precios verificados el mismo día que `afiliadosPreciosAl`)
export const biberonesProductos: AfiliadoProducto[] = [
  { id: "bib-chicco", brand: "Chicco", category: "biberones", name: "Biberón Chicco Natural Feeling 330 ml", price: 29999, image: mlO("629527-MLA99452717442_112025"), href: "https://meli.la/22d1TAe" },
  { id: "bib-drbrown", brand: "Dr. Brown's", category: "biberones", name: "Biberón anticólicos Dr. Brown's 120 ml", price: 39999, oldPrice: 49999, image: mlO("859447-MLA115629156301_082026"), href: "https://meli.la/2CsyEih" },
  { id: "bib-twistshake", brand: "Twistshake", category: "biberones", name: "Biberón anticólico Twistshake 11 oz", price: 20900, image: mlO("935090-MLM45195105824_032021"), href: "https://meli.la/2BYE7Q3" },
  { id: "bib-babelito", brand: "Babelito", category: "biberones", name: "Mamadera boca ancha Babelito 0 a 6 meses, azul animales", price: 22805, oldPrice: 26830, image: mlO("649874-MLA110860409724_052026"), href: "https://meli.la/2ds9fSj" },
];
