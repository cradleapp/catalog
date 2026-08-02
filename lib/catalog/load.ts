import type { CatalogKind } from './kinds';
import { KIND_META, marketPath } from './kinds';
import type { CatalogItem, FilterOptions, SortKey } from './types';
import {
  mcpServers,
  plugins,
  profiles,
  showcase,
  skills,
  templates,
  tutorialEntries,
  workflows,
} from '@/lib/source';

type AnyEntry = {
  id?: string;
  title: string;
  description?: string;
  icon?: string;
  tags?: string[];
  author?: { name: string; url?: string | null };
  homepage?: string | null;
  featured?: boolean;
  draft?: boolean;
  createdAt?: string;
  updatedAt?: string;
  info: { path: string };
  [key: string]: unknown;
};

function slugFromPath(path: string): string {
  return path.replace(/\.mdx?$/i, '').replace(/(^|\/)index$/i, '').split('/').filter(Boolean).join('/') || 'index';
}

function toItem(kind: CatalogKind, entry: AnyEntry): CatalogItem {
  const slug = slugFromPath(entry.info.path);
  const id = typeof entry.id === 'string' && entry.id.length > 0 ? entry.id : slug;

  const reserved = new Set([
    'id',
    'title',
    'description',
    'icon',
    'tags',
    'author',
    'homepage',
    'featured',
    'draft',
    'createdAt',
    'updatedAt',
    'info',
    'body',
    'toc',
    'structuredData',
    '_exports',
    'getText',
    'getMDAST',
    'preload',
  ]);

  const extra: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(entry)) {
    if (!reserved.has(key)) {
      extra[key] = value;
    }
  }

  return {
    kind,
    id,
    slug,
    title: entry.title,
    description: entry.description ?? '',
    icon: entry.icon,
    tags: entry.tags ?? [],
    author: entry.author,
    homepage: entry.homepage,
    featured: Boolean(entry.featured),
    draft: Boolean(entry.draft),
    createdAt: entry.createdAt,
    updatedAt: entry.updatedAt,
    href: marketPath(kind, slug),
    extra,
  };
}

function asEntries(value: readonly unknown[]): AnyEntry[] {
  return value as unknown as AnyEntry[];
}

function collectionEntries(kind: CatalogKind): AnyEntry[] {
  switch (kind) {
    case 'plugins':
      return asEntries(plugins.entries);
    case 'skills':
      return asEntries(skills.entries);
    case 'tutorials':
      return asEntries(tutorialEntries.docs);
    case 'mcp':
      return asEntries(mcpServers.entries);
    case 'templates':
      return asEntries(templates.entries);
    case 'profiles':
      return asEntries(profiles.entries);
    case 'workflows':
      return asEntries(workflows.entries);
    case 'showcase':
      return asEntries(showcase.entries);
    default:
      return [];
  }
}

export function listCatalogItems(kind: CatalogKind, options: FilterOptions = {}): CatalogItem[] {
  const {
    query,
    tags,
    category,
    featuredOnly = false,
    includeDrafts = false,
    sort = 'featured',
  } = options;

  let items = collectionEntries(kind).map((entry) => toItem(kind, entry));

  if (!includeDrafts) {
    items = items.filter((item) => !item.draft);
  }

  if (featuredOnly) {
    items = items.filter((item) => item.featured);
  }

  if (category) {
    items = items.filter((item) => item.extra.category === category);
  }

  if (tags && tags.length > 0) {
    items = items.filter((item) => tags.every((tag) => item.tags.includes(tag)));
  }

  if (query?.trim()) {
    const q = query.trim().toLowerCase();
    items = items.filter((item) => {
      return (
        item.title.toLowerCase().includes(q)
        || item.description.toLowerCase().includes(q)
        || item.id.toLowerCase().includes(q)
        || item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }

  return sortItems(items, sort);
}

export function getCatalogItem(kind: CatalogKind, slug: string): CatalogItem | undefined {
  return listCatalogItems(kind, { includeDrafts: true }).find(
    (item) => item.slug === slug || item.id === slug,
  );
}

export function getRawEntry(kind: CatalogKind, slug: string): AnyEntry | undefined {
  return collectionEntries(kind).find((entry) => {
    const pathSlug = slugFromPath(entry.info.path);
    const id = typeof entry.id === 'string' ? entry.id : pathSlug;
    return pathSlug === slug || id === slug;
  });
}

export function listAllCatalogItems(options: FilterOptions = {}): CatalogItem[] {
  const kinds = Object.keys(KIND_META) as CatalogKind[];
  const items = kinds.flatMap((kind) => listCatalogItems(kind, { ...options, sort: 'updated' }));
  return sortItems(items, options.sort ?? 'featured');
}

export function listFeatured(limit = 8): CatalogItem[] {
  return listAllCatalogItems({ featuredOnly: true, sort: 'featured' }).slice(0, limit);
}

export function listRecent(limit = 10): CatalogItem[] {
  return listAllCatalogItems({ sort: 'updated' }).slice(0, limit);
}

function sortItems(items: CatalogItem[], sort: SortKey): CatalogItem[] {
  const copy = [...items];
  switch (sort) {
    case 'title':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'updated':
      return copy.sort((a, b) => {
        const aTime = Date.parse(a.updatedAt ?? a.createdAt ?? '') || 0;
        const bTime = Date.parse(b.updatedAt ?? b.createdAt ?? '') || 0;
        return bTime - aTime;
      });
    case 'featured':
    default:
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) {
          return a.featured ? -1 : 1;
        }
        return a.title.localeCompare(b.title);
      });
  }
}

export function collectTags(kind: CatalogKind): string[] {
  const set = new Set<string>();
  for (const item of listCatalogItems(kind)) {
    for (const tag of item.tags) {
      set.add(tag);
    }
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}
