// Tienda de afiliados de Mercado Libre.
// Para sumar un producto, agregá un objeto a `afiliadosProductos`.
// No se muestran precios a propósito: cambian todo el tiempo en Mercado Libre,
// así que el botón lleva a ver el precio actualizado allá.

export type AfiliadoProducto = {
  id: string;
  name: string;
  image: string; // URL de la imagen (mlstatic.com)
  href: string; // link de afiliado (meli.la/...)
  category: string; // id de categoría de `afiliadosCategorias`
  note?: string; // una línea opcional, por qué lo recomendamos
  badge?: string; // etiqueta corta opcional
};

export const afiliadosCategorias: { id: string; label: string; emoji: string }[] = [
  // Ejemplo: { id: "cochecitos", label: "Cochecitos", emoji: "👶" },
];

export const afiliadosProductos: AfiliadoProducto[] = [
  // Ejemplo:
  // {
  //   id: "cochecito-xyz",
  //   name: "Cochecito de paseo plegable",
  //   image: "https://http2.mlstatic.com/D_NQ_NP_2X_000000-MLA000000000_000000-F.webp",
  //   href: "https://meli.la/xxxxxxx",
  //   category: "cochecitos",
  //   note: "Liviano y se pliega con una mano.",
  // },
];
