'use client';

import { useMemo, useState } from 'react';

import type { CatalogKind } from '@/lib/catalog/kinds';
import type { CatalogItem } from '@/lib/catalog/types';
import { PLUGIN_CATEGORIES } from '@/lib/catalog/schemas';

import { CatalogGrid } from './catalog-grid';
import { FeaturedRail } from './featured-rail';
import { MarketToolbar } from './market-toolbar';

const PLUGIN_CATEGORY_OPTIONS = [
  { value: 'all', label: '全部' },
  ...PLUGIN_CATEGORIES.map((value) => ({ value, label: value })),
];

export function MarketBrowser({
  kind,
  items,
}: {
  kind: CatalogKind;
  items: CatalogItem[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const featured = useMemo(() => {
    if (query.trim() || (kind === 'plugins' && category !== 'all')) {
      return [];
    }
    return items.filter((item) => item.featured);
  }, [items, query, category, kind]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (kind === 'plugins' && category !== 'all' && item.extra.category !== category) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        item.title.toLowerCase().includes(q)
        || item.description.toLowerCase().includes(q)
        || item.tags.some((tag) => tag.toLowerCase().includes(q))
        || item.id.toLowerCase().includes(q)
      );
    });
  }, [items, query, category, kind]);

  return (
    <>
      <MarketToolbar
        query={query}
        onQueryChange={setQuery}
        categories={kind === 'plugins' ? PLUGIN_CATEGORY_OPTIONS : undefined}
        category={kind === 'plugins' ? category : undefined}
        onCategoryChange={kind === 'plugins' ? setCategory : undefined}
      />
      <div className="mt-5">
        <FeaturedRail items={featured} />
        <CatalogGrid
          items={visible}
          emptyTitle="没有匹配的条目"
          emptyDescription="试试别的关键词，或清空筛选条件。"
        />
      </div>
    </>
  );
}
