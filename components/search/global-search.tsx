'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { EmptyState } from '@/components/market/empty-state';
import { cn } from '@/lib/cn';

type SearchHit = {
  id: string;
  type?: string;
  content: string;
  url: string;
  breadcrumbs?: string[];
};

export function GlobalSearch({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setHits([]);
      setError(null);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `/api/search?query=${encodeURIComponent(q)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`search failed: ${response.status}`);
        }
        const data = (await response.json()) as SearchHit[];
        setHits(Array.isArray(data) ? data : []);
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        setError('搜索暂时不可用，请稍后重试。');
        setHits([]);
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, SearchHit[]>();
    for (const hit of hits) {
      const key = hit.breadcrumbs?.[0] ?? (hit.type === 'page' ? 'Docs' : 'Results');
      const list = map.get(key) ?? [];
      list.push(hit);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [hits]);

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fd-muted-foreground"
          aria-hidden="true"
        />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索 browser、skill、marketplace…"
          className="h-11 w-full rounded-xl border border-fd-border/70 bg-fd-card pl-10 pr-3 text-sm text-fd-foreground outline-none transition focus:border-fd-foreground/30 placeholder:text-fd-muted-foreground/70"
        />
      </div>

      {error ? (
        <p className="text-xs text-amber-200">{error}</p>
      ) : null}

      {!query.trim() ? (
        <EmptyState
          title="输入关键词开始搜索"
          description="例如：aghub、browser、skill、安装插件"
        />
      ) : loading ? (
        <p className="text-xs text-fd-muted-foreground">搜索中…</p>
      ) : hits.length === 0 ? (
        <EmptyState title="没有匹配结果" description="换个词试试，或去各市场页面浏览。" />
      ) : (
        <div className="space-y-5">
          {grouped.map(([group, groupHits]) => (
            <section key={group}>
              <h2 className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-fd-muted-foreground">
                {group}
              </h2>
              <ul className="overflow-hidden rounded-2xl border border-fd-border/70 bg-fd-card/50">
                {groupHits.map((hit) => (
                  <li key={hit.id} className="border-b border-fd-border/50 last:border-b-0">
                    <Link
                      href={hit.url}
                      className={cn(
                        'block px-4 py-3 transition hover:bg-fd-secondary/30',
                      )}
                    >
                      <p className="text-[13px] font-medium text-fd-foreground">
                        {hit.content.replace(/<\/?mark>/g, '')}
                      </p>
                      <p className="mt-0.5 text-[11px] text-fd-muted-foreground">
                        {(hit.breadcrumbs ?? []).join(' / ') || hit.url}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
