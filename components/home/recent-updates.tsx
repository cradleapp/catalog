import Link from 'next/link';

import type { CatalogItem } from '@/lib/catalog/types';
import { KindBadge } from '@/components/market/kind-badge';

export function RecentUpdates({ items }: { items: CatalogItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-fd-foreground">最近更新</h2>
      <ul className="divide-y divide-fd-border/60 overflow-hidden rounded-2xl border border-fd-border/70 bg-fd-card/50">
        {items.map((item) => (
          <li key={`${item.kind}:${item.id}`}>
            <Link
              href={item.href}
              className="flex items-start justify-between gap-3 px-4 py-3 transition hover:bg-fd-secondary/30"
            >
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <KindBadge kind={item.kind} />
                  <span className="truncate text-[13px] font-medium text-fd-foreground">
                    {item.title}
                  </span>
                </div>
                <p className="line-clamp-1 text-[11.5px] text-fd-muted-foreground">
                  {item.description}
                </p>
              </div>
              <time className="shrink-0 text-[10.5px] text-fd-muted-foreground/80">
                {item.updatedAt ?? item.createdAt ?? '—'}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
