import type { MetadataRoute } from 'next'

import { POSTS } from '@/lib/blog'
import { SITE } from '@/lib/site'
import { GUIDES } from '@/lib/guides'
import { TREATMENTS } from '@/lib/treatments'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: 'monthly', priority: 1 },
    ...Object.values(TREATMENTS).map(({ slug }) => ({ url: `${SITE}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE}/guides`, changeFrequency: 'monthly', priority: 0.7 },
    ...Object.values(GUIDES).map(({ slug, updated }) => ({ url: `${SITE}/guides/${slug}`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${SITE}/how-we-verify`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/tools/dental-insurance-calculator`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/business`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/blog`, changeFrequency: 'monthly', priority: 0.7 },
    ...POSTS.map(({ slug, date }) => ({ url: `${SITE}/blog/${slug}`, lastModified: date, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...['privacy', 'terms', 'messaging', 'accessibility'].map((path) => ({ url: `${SITE}/${path}`, changeFrequency: 'yearly' as const, priority: 0.3 })),
  ]
}
