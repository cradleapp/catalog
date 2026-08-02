import Link from 'next/link';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Children, isValidElement } from 'react';

import { CatalogCard } from '@/components/market/catalog-card';
import { CopyButton } from '@/components/ui/copy-button';
import { isCatalogKind } from '@/lib/catalog/kinds';
import { getCatalogItem } from '@/lib/catalog/load';

function InstallSnippet({
  command,
  title = 'Install',
}: {
  command: string;
  title?: string;
}) {
  return (
    <div className="not-prose my-4 rounded-xl border border-fd-border/70 bg-fd-card/70 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium text-fd-muted-foreground">{title}</p>
        <CopyButton value={command} />
      </div>
      <pre className="overflow-x-auto rounded-lg bg-black/40 px-3 py-2 text-[12px] text-fd-foreground">
        <code>{command}</code>
      </pre>
    </div>
  );
}

function Callout({
  title,
  children,
  type = 'info',
}: {
  title?: string;
  children: React.ReactNode;
  type?: 'info' | 'warn' | 'tip';
}) {
  const tones = {
    info: 'border-sky-500/30 bg-sky-500/10',
    warn: 'border-amber-500/30 bg-amber-500/10',
    tip: 'border-emerald-500/30 bg-emerald-500/10',
  } as const;

  return (
    <div className={`not-prose my-4 rounded-xl border px-3 py-2.5 text-sm ${tones[type]}`}>
      {title ? <p className="mb-1 text-[12px] font-semibold">{title}</p> : null}
      <div className="text-[12.5px] text-fd-foreground/90">{children}</div>
    </div>
  );
}

function Steps({ children }: { children: React.ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <ol className="not-prose my-4 space-y-3">
      {items.map((child, index) => (
        <li
          key={index}
          className="flex gap-3 rounded-xl border border-fd-border/60 bg-fd-card/40 p-3"
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-fd-primary text-[11px] font-semibold text-fd-primary-foreground">
            {index + 1}
          </span>
          <div className="min-w-0 text-[13px] text-fd-foreground/90">{child}</div>
        </li>
      ))}
    </ol>
  );
}

function CatalogEmbed({
  kind,
  id,
}: {
  kind: string;
  id: string;
}) {
  if (!isCatalogKind(kind)) {
    return (
      <p className="not-prose text-xs text-amber-200">
        Unknown catalog kind: {kind}
      </p>
    );
  }
  const item = getCatalogItem(kind, id);
  if (!item) {
    return (
      <p className="not-prose text-xs text-amber-200">
        Catalog entry not found: {kind}/{id}.{' '}
        <Link href={`/market/${kind}`} className="underline">
          Browse market
        </Link>
      </p>
    );
  }
  return (
    <div className="not-prose my-4 max-w-md">
      <CatalogCard item={item} />
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    InstallSnippet,
    Callout,
    Steps,
    CatalogEmbed,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
