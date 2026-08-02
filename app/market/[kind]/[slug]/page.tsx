import { notFound } from 'next/navigation';
import type { MDXContent } from 'mdx/types';

import { DetailView } from '@/components/market/detail-view';
import { CATALOG_KINDS, isCatalogKind } from '@/lib/catalog/kinds';
import { getCatalogItem, getRawEntry, listCatalogItems } from '@/lib/catalog/load';

export function generateStaticParams() {
  return CATALOG_KINDS.flatMap((kind) =>
    listCatalogItems(kind, { includeDrafts: true }).map((item) => ({
      kind,
      slug: item.slug,
    })),
  );
}

export async function generateMetadata(props: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { kind, slug } = await props.params;
  if (!isCatalogKind(kind)) {
    return {};
  }
  const item = getCatalogItem(kind, slug);
  if (!item) {
    return {};
  }
  return {
    title: `${item.title} · Cradle Catalog`,
    description: item.description,
  };
}

export default async function MarketDetailPage(props: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { kind, slug } = await props.params;
  if (!isCatalogKind(kind)) {
    notFound();
  }

  const item = getCatalogItem(kind, slug);
  const raw = getRawEntry(kind, slug);
  if (!item || !raw?.body) {
    notFound();
  }

  const Body = raw.body as MDXContent;

  return <DetailView item={item} Body={Body} />;
}
