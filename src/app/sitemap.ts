import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { getRoutes } from '@/lib/nav'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return getRoutes().map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
}
