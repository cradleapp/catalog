import type { MDXContent } from 'mdx/types';

import {
  InstallPanel,
  RelatedItems,
  SkillTriggerList,
} from '@/components/market/install-panel';
import { KindBadge, StatusBadge } from '@/components/market/kind-badge';
import { getMDXComponents } from '@/components/mdx';
import type { CatalogItem } from '@/lib/catalog/types';
import { marketPath } from '@/lib/catalog/kinds';

export function DetailView({
  item,
  Body,
}: {
  item: CatalogItem;
  Body: MDXContent;
}) {
  const triggers = Array.isArray(item.extra.triggers)
    ? item.extra.triggers.filter((value): value is string => typeof value === 'string')
    : [];
  const relatedPlugins = Array.isArray(item.extra.relatedPlugins)
    ? item.extra.relatedPlugins.filter((value): value is string => typeof value === 'string')
    : [];
  const bundled = Boolean(item.extra.bundled);
  const version =
    typeof item.extra.version === 'string' ? item.extra.version : null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <div className="mb-6">
        <a
          href={marketPath(item.kind)}
          className="text-[12px] text-fd-muted-foreground hover:text-fd-foreground"
        >
          ← 返回 {item.kind}
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          <div className="mb-4 flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-fd-border/60 bg-fd-secondary/40 text-lg font-semibold text-fd-muted-foreground">
              {item.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.icon} alt="" className="size-full object-cover" />
              ) : (
                item.title.slice(0, 1).toUpperCase()
              )}
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap gap-1.5">
                <KindBadge kind={item.kind} />
                {item.featured ? <StatusBadge tone="featured">精选</StatusBadge> : null}
                {bundled ? <StatusBadge tone="bundled">内置</StatusBadge> : null}
                {version ? <StatusBadge>v{version}</StatusBadge> : null}
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-fd-foreground md:text-3xl">
                {item.title}
              </h1>
              <p className="mt-2 text-sm text-fd-muted-foreground">{item.description}</p>
              {item.author ? (
                <p className="mt-2 text-[12px] text-fd-muted-foreground">
                  by{' '}
                  {item.author.url ? (
                    <a
                      href={item.author.url}
                      className="underline-offset-2 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.author.name}
                    </a>
                  ) : (
                    item.author.name
                  )}
                </p>
              ) : null}
            </div>
          </div>

          {item.tags.length > 0 ? (
            <div className="mb-6 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-fd-secondary/50 px-2 py-0.5 text-[11px] text-fd-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="prose prose-invert max-w-none rounded-2xl border border-fd-border/60 bg-fd-card/40 p-5 md:p-6">
            <Body components={getMDXComponents()} />
          </div>
        </article>

        <aside className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          {item.kind === 'plugins' ? <InstallPanel item={item} /> : null}
          {item.kind === 'skills' ? <SkillTriggerList triggers={triggers} /> : null}
          {relatedPlugins.length > 0 ? (
            <RelatedItems
              title="关联插件"
              items={relatedPlugins.map((id) => ({
                href: marketPath('plugins', id),
                label: id,
              }))}
            />
          ) : null}
          {item.homepage ? (
            <RelatedItems
              title="链接"
              items={[{ href: item.homepage, label: 'Homepage' }]}
            />
          ) : null}
        </aside>
      </div>
    </div>
  );
}
