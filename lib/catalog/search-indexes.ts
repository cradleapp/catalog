import type { Index } from 'fumadocs-core/search/server';

import { CATALOG_KINDS, KIND_META } from '@/lib/catalog/kinds';
import { listCatalogItems } from '@/lib/catalog/load';
import { source, tutorialsSource } from '@/lib/source';

/** Build Orama/simple search indexes across docs, tutorials, and all markets. */
export function buildCatalogSearchIndexes(): Index[] {
  const indexes: Index[] = [];

  for (const page of source.getPages()) {
    indexes.push({
      title: page.data.title,
      description: page.data.description,
      breadcrumbs: ['Docs'],
      content: `${page.data.title}\n${page.data.description ?? ''}`,
      url: page.url,
      keywords: 'docs documentation',
    });
  }

  for (const page of tutorialsSource.getPages()) {
    indexes.push({
      title: page.data.title,
      description: page.data.description,
      breadcrumbs: ['Tutorials'],
      content: `${page.data.title}\n${page.data.description ?? ''}`,
      url: page.url,
      keywords: 'tutorial guide 教程',
    });
  }

  for (const kind of CATALOG_KINDS) {
    const meta = KIND_META[kind];
    for (const item of listCatalogItems(kind)) {
      indexes.push({
        title: item.title,
        description: item.description,
        breadcrumbs: ['Market', meta.label],
        content: [
          item.title,
          item.description,
          item.id,
          ...item.tags,
          typeof item.extra.category === 'string' ? item.extra.category : '',
        ]
          .filter(Boolean)
          .join('\n'),
        url: item.href,
        keywords: [kind, meta.label, meta.labelEn, ...item.tags].join(' '),
      });
    }
  }

  return indexes;
}
