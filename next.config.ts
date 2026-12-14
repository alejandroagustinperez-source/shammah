import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Las páginas de productos de terceros ya no existen: llevan a la tienda.
    return [
      { source: "/recomendados", destination: "/tienda", permanent: true },
      { source: "/tienda/:categoria", destination: "/tienda", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
