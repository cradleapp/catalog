/**
 * Pure Cradle marketplace.json mappers (no fumadocs collection imports).
 */

import { z } from 'zod';

import { PLUGIN_CATEGORIES } from './schemas';
import type { CatalogItem } from './types';

const marketplaceCategory = z.enum(PLUGIN_CATEGORIES);

const marketplaceSourceSchema = z.object({
  kind: z.enum(['git', 'npm']),
  location: z.string().min(1),
  ref: z.string().nullable(),
  subPath: z.string().nullable(),
});

export const cradleMarketplaceEntrySchema = z.object({
  id: z.string().min(1),
  displayName: z.string().min(1),
  description: z.string(),
  icon: z.string().nullable(),
  category: marketplaceCategory,
  tags: z.array(z.string()),
  author: z.object({
    name: z.string().min(1),
    url: z.string().nullable(),
  }),
  homepage: z.string().nullable(),
  bundled: z.boolean(),
  source: marketplaceSourceSchema.nullable(),
  featured: z.boolean(),
  version: z.string().nullable(),
});

export const cradleMarketplaceCatalogSchema = z.object({
  version: z.number().int().positive(),
  updatedAt: z.string(),
  plugins: z.array(cradleMarketplaceEntrySchema),
});

export type CradleMarketplaceEntry = z.infer<typeof cradleMarketplaceEntrySchema>;
export type CradleMarketplaceCatalog = z.infer<typeof cradleMarketplaceCatalogSchema>;

function asNullableString(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function mapSource(raw: unknown): CradleMarketplaceEntry['source'] {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const source = raw as Record<string, unknown>;
  if (source.kind !== 'git' && source.kind !== 'npm') {
    return null;
  }
  if (typeof source.location !== 'string' || source.location.length === 0) {
    return null;
  }
  return {
    kind: source.kind,
    location: source.location,
    ref: asNullableString(source.ref),
    subPath: asNullableString(source.subPath),
  };
}

export function mapPluginItemToCradleEntry(item: CatalogItem): CradleMarketplaceEntry {
  const category = marketplaceCategory.catch('dev').parse(item.extra.category);

  return {
    id: item.id,
    displayName: item.title,
    description: item.description,
    icon: asNullableString(item.icon),
    category,
    tags: item.tags,
    author: {
      name: item.author?.name ?? 'Cradle',
      url: item.author?.url ?? null,
    },
    homepage: item.homepage ?? null,
    bundled: Boolean(item.extra.bundled),
    source: mapSource(item.extra.source),
    featured: item.featured,
    version: asNullableString(item.extra.version),
  };
}

export function buildCradleMarketplaceCatalogFromItems(
  items: CatalogItem[],
): CradleMarketplaceCatalog {
  const plugins = items.map(mapPluginItemToCradleEntry);
  const updatedAt =
    items
      .map((item) => item.updatedAt ?? item.createdAt)
      .filter((value): value is string => Boolean(value))
      .sort()
      .at(-1) ?? new Date().toISOString();

  return cradleMarketplaceCatalogSchema.parse({
    version: 1,
    updatedAt,
    plugins,
  });
}
