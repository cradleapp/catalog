import type { CatalogItem } from '@/lib/catalog/types';
import { cn } from '@/lib/cn';

import { CatalogCard } from './catalog-card';
import { EmptyState } from './empty-state';

export function CatalogGrid({
  items,
  emptyTitle = '没有匹配的条目',
  emptyDescription = '试试调整搜索词或分类筛选。',
  className,
}: {
  items: CatalogItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  if (items.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3',
        className,
      )}
    >
      {items.map((item) => (
        <CatalogCard key={`${item.kind}:${item.id}`} item={item} />
      ))}
    </div>
  );
}
