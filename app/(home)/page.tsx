import { AggregatorHero } from '@/components/home/aggregator-hero';
import { KindPortalGrid } from '@/components/home/kind-portal-grid';
import { RecentUpdates } from '@/components/home/recent-updates';
import { FeaturedRail } from '@/components/market/featured-rail';
import { CATALOG_KINDS, type CatalogKind } from '@/lib/catalog/kinds';
import { listCatalogItems, listFeatured, listRecent } from '@/lib/catalog/load';
import { appName, appTagline } from '@/lib/shared';

export const metadata = {
  title: appName,
  description: appTagline,
};

export default function HomePage() {
  const featured = listFeatured(10);
  const recent = listRecent(8);
  const counts = Object.fromEntries(
    CATALOG_KINDS.map((kind) => [kind, listCatalogItems(kind).length]),
  ) as Record<CatalogKind, number>;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-6 md:py-12">
      <AggregatorHero />
      <section>
        <h2 className="mb-3 text-sm font-semibold text-fd-foreground">跨品类精选</h2>
        <FeaturedRail items={featured} title="Featured across Cradle" />
      </section>
      <KindPortalGrid counts={counts} />
      <RecentUpdates items={recent} />
    </div>
  );
}
