import { MetadataRoute } from 'next'
import { afiliadosProductos } from '@/data/afiliados'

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
    ...(afiliadosProductos.length > 0
      ? [
          {
            url: 'https://shammah-bebe.vercel.app/recomendados',
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
          },
        ]
      : []),
  ]
}
