import { listCatalogItems } from './load';
import {
  buildCradleMarketplaceCatalogFromItems,
  type CradleMarketplaceCatalog,
} from './cradle-compat-core';

export * from './cradle-compat-core';

/** Build a Cradle-compatible marketplace.json payload from catalog plugins. */
export function buildCradleMarketplaceCatalog(): CradleMarketplaceCatalog {
  return buildCradleMarketplaceCatalogFromItems(listCatalogItems('plugins'));
}
