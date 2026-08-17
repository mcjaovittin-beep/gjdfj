import type { MetadataRoute } from 'next'
import { site, accommodations } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/o-hotel`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/acomodacoes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/experiencias`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/gastronomia`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/a-regiao`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/galeria`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/reservas`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/contato`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ]

  const accommodationRoutes: MetadataRoute.Sitemap = accommodations.map((a) => ({
    url: `${base}/acomodacoes/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...accommodationRoutes]
}
