import type { CatalogKind } from './kinds';
import { PLUGIN_CATEGORIES } from './schemas';

export type PluginCategory = (typeof PLUGIN_CATEGORIES)[number];

export interface CatalogAuthor {
  name: string;
  url?: string | null;
}

export interface MarketplaceSource {
  kind: 'git' | 'npm';
  location: string;
  ref?: string | null;
  subPath?: string | null;
}

/**
 * Normalized card/list view model shared by market UIs.
 * Kind-specific extras live in `extra`.
 */
export interface CatalogItem {
  kind: CatalogKind;
  /** Stable catalog id (frontmatter `id`) */
  id: string;
  /** URL slug derived from file path */
  slug: string;
  title: string;
  description: string;
  icon?: string;
  tags: string[];
  author?: CatalogAuthor;
  homepage?: string | null;
  featured: boolean;
  draft: boolean;
  createdAt?: string;
  updatedAt?: string;
  href: string;
  extra: Record<string, unknown>;
}

export type SortKey = 'featured' | 'updated' | 'title';

export interface FilterOptions {
  query?: string;
  tags?: string[];
  category?: string;
  featuredOnly?: boolean;
  includeDrafts?: boolean;
  sort?: SortKey;
}
