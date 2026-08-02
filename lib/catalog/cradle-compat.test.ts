import { describe, expect, it } from 'vitest';

import {
  buildCradleMarketplaceCatalogFromItems,
  cradleMarketplaceCatalogSchema,
  mapPluginItemToCradleEntry,
} from './cradle-compat-core';
import type { CatalogItem } from './types';

const samplePlugin: CatalogItem = {
  kind: 'plugins',
  id: 'aghub',
  slug: 'aghub',
  title: 'AGHub',
  description: 'Mirror AGHub providers',
  icon: 'https://example.com/icon.png',
  tags: ['provider', 'aghub'],
  author: { name: 'Cradle', url: 'https://github.com/wibus-wee' },
  homepage: 'https://github.com/cradleapp/plugins',
  featured: true,
  draft: false,
  updatedAt: '2026-07-19T03:18:00Z',
  href: '/market/plugins/aghub',
  extra: {
    category: 'integration',
    bundled: false,
    version: '0.1.0',
    packageName: '@cradleapp/aghub',
    permissions: ['filesystem.aghub.read'],
    capabilities: ['external-provider-source.aghub'],
    source: {
      kind: 'git',
      location: 'cradleapp/plugins',
      ref: 'main',
      subPath: 'plugins/aghub',
    },
  },
};

const bundledPlugin: CatalogItem = {
  ...samplePlugin,
  id: 'browser-use',
  slug: 'browser-use',
  title: 'Browser Use',
  href: '/market/plugins/browser-use',
  extra: {
    category: 'automation',
    bundled: true,
    version: '0.1.0',
  },
};

describe('cradle marketplace compatibility', () => {
  it('maps installable plugins with source', () => {
    const entry = mapPluginItemToCradleEntry(samplePlugin);
    expect(entry).toMatchObject({
      id: 'aghub',
      displayName: 'AGHub',
      category: 'integration',
      bundled: false,
      featured: true,
      version: '0.1.0',
      source: {
        kind: 'git',
        location: 'cradleapp/plugins',
        ref: 'main',
        subPath: 'plugins/aghub',
      },
    });
    expect(entry).not.toHaveProperty('packageName');
    expect(entry).not.toHaveProperty('permissions');
  });

  it('maps bundled plugins with null source', () => {
    const entry = mapPluginItemToCradleEntry(bundledPlugin);
    expect(entry.bundled).toBe(true);
    expect(entry.source).toBeNull();
    expect(entry.category).toBe('automation');
  });

  it('builds a schema-valid catalog payload', () => {
    const catalog = buildCradleMarketplaceCatalogFromItems([
      samplePlugin,
      bundledPlugin,
    ]);
    const parsed = cradleMarketplaceCatalogSchema.parse(catalog);
    expect(parsed.version).toBe(1);
    expect(parsed.plugins).toHaveLength(2);
    expect(parsed.updatedAt).toBe('2026-07-19T03:18:00Z');
  });
});
