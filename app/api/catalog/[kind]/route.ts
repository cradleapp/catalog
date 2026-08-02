import { NextResponse } from 'next/server';

import { buildCradleMarketplaceCatalog } from '@/lib/catalog/cradle-compat';
import { isCatalogKind } from '@/lib/catalog/kinds';
import { listCatalogItems } from '@/lib/catalog/load';

export const revalidate = 3600;

export async function GET(
  _request: Request,
  context: { params: Promise<{ kind: string }> },
) {
  const { kind } = await context.params;

  if (kind === 'plugins') {
    const catalog = buildCradleMarketplaceCatalog();
    return NextResponse.json(catalog, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  }

  if (!isCatalogKind(kind)) {
    return NextResponse.json(
      { error: 'unknown_catalog_kind', kind },
      { status: 404 },
    );
  }

  const items = listCatalogItems(kind).map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    description: item.description,
    icon: item.icon ?? null,
    tags: item.tags,
    author: item.author ?? null,
    homepage: item.homepage ?? null,
    featured: item.featured,
    href: item.href,
    updatedAt: item.updatedAt ?? item.createdAt ?? null,
    extra: item.extra,
  }));

  return NextResponse.json(
    {
      version: 1,
      kind,
      updatedAt: new Date().toISOString(),
      items,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  );
}
