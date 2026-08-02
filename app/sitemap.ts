import type { MetadataRoute } from 'next';

import { CATALOG_KINDS, marketPath } from '@/lib/catalog/kinds';
import { listCatalogItems } from '@/lib/catalog/load';
import { siteUrl } from '@/lib/shared';
import { source, tutorialsSource } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${siteUrl}/search`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${siteUrl}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteUrl}/tutorials`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
  ];

  for (const kind of CATALOG_KINDS) {
    entries.push({
      url: `${siteUrl}${marketPath(kind)}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    });
    for (const item of listCatalogItems(kind)) {
      entries.push({
        url: `${siteUrl}${item.href}`,
        lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
        changeFrequency: 'weekly',
        priority: item.featured ? 0.75 : 0.65,
      });
    }
  }

  for (const page of source.getPages()) {
    entries.push({
      url: `${siteUrl}${page.url}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.55,
    });
  }

  for (const page of tutorialsSource.getPages()) {
    entries.push({
      url: `${siteUrl}${page.url}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  return entries;
}
