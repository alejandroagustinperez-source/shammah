import { MetadataRoute } from 'next'
import { products } from '@/data/products'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://shammah-bebe.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://shammah-bebe.vercel.app/tienda',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://shammah-bebe.vercel.app/combo',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    { url: 'https://shammah-bebe.vercel.app/privacidad', lastModified: new Date('2026-12-14'), changeFrequency: 'yearly', priority: 0.2 },
    ...products.map((p) => ({
      url: `https://shammah-bebe.vercel.app/producto/${p.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
