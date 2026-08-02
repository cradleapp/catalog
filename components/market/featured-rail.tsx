import { Sparkles } from 'lucide-react';

import type { CatalogItem } from '@/lib/catalog/types';

import { CatalogCard } from './catalog-card';

export function FeaturedRail({
  items,
  title = '精选',
}: {
  items: CatalogItem[];
  title?: string;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mb-6">
      <h3 className="mb-2.5 flex items-center gap-1.5 px-0.5 text-[11.5px] font-medium text-fd-muted-foreground">
        <Sparkles className="size-3.5" aria-hidden="true" />
        {title}
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {items.map((item) => (
          <CatalogCard key={`${item.kind}:${item.id}`} item={item} featured />
        ))}
      </div>
    </section>
  );
}
