import { notFound } from 'next/navigation';

import { MarketBrowser } from '@/components/market/market-browser';
import { MarketShell } from '@/components/market/market-shell';
import { isCatalogKind, KIND_META } from '@/lib/catalog/kinds';
import { listCatalogItems } from '@/lib/catalog/load';

export function generateStaticParams() {
  return Object.keys(KIND_META).map((kind) => ({ kind }));
}

export async function generateMetadata(props: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await props.params;
  if (!isCatalogKind(kind)) {
    return {};
  }
  const meta = KIND_META[kind];
  return {
    title: `${meta.label} · Cradle Catalog`,
    description: meta.description,
  };
}

export default async function MarketKindPage(props: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await props.params;
  if (!isCatalogKind(kind)) {
    notFound();
  }

  const items = listCatalogItems(kind);

  return (
    <MarketShell kind={kind}>
      <MarketBrowser kind={kind} items={items} />
    </MarketShell>
  );
}
