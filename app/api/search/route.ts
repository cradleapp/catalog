import { createSearchAPI } from 'fumadocs-core/search/server';

import { buildCatalogSearchIndexes } from '@/lib/catalog/search-indexes';

export const { GET } = createSearchAPI('simple', {
  indexes: buildCatalogSearchIndexes(),
});
