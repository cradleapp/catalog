import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import type { CatalogItem } from '@/lib/catalog/types';
import { cn } from '@/lib/cn';

import { KindBadge, StatusBadge } from './kind-badge';

export function CatalogCard({
  item,
  featured = false,
  className,
}: {
  item: CatalogItem;
  featured?: boolean;
  className?: string;
}) {
  const category =
    typeof item.extra.category === 'string' ? item.extra.category : null;
  const bundled = Boolean(item.extra.bundled);

  return (
    <Link
      href={item.href}
      className={cn(
        'group relative flex min-w-0 flex-col gap-3 rounded-2xl border border-fd-border/70 bg-fd-card/70 p-4 transition',
        'hover:border-fd-foreground/25 hover:bg-fd-card',
        featured && 'min-w-[260px] max-w-[300px] shrink-0',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-fd-border/60 bg-fd-secondary/40 text-sm font-semibold text-fd-muted-foreground">
          {item.icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.icon} alt="" className="size-full object-cover" />
          ) : (
            item.title.slice(0, 1).toUpperCase()
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-[13.5px] font-semibold tracking-tight text-fd-foreground">
              {item.title}
            </h3>
            <ArrowUpRight className="size-3.5 shrink-0 text-fd-muted-foreground opacity-0 transition group-hover:opacity-100" />
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            <KindBadge kind={item.kind} />
            {item.featured ? <StatusBadge tone="featured">精选</StatusBadge> : null}
            {bundled ? <StatusBadge tone="bundled">内置</StatusBadge> : null}
            {category ? <StatusBadge>{category}</StatusBadge> : null}
          </div>
        </div>
      </div>

      <p className="line-clamp-2 text-[12px] leading-relaxed text-fd-muted-foreground">
        {item.description}
      </p>

      {item.tags.length > 0 ? (
        <div className="mt-auto flex flex-wrap gap-1">
          {item.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-fd-secondary/50 px-1.5 py-0.5 text-[10.5px] text-fd-muted-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
