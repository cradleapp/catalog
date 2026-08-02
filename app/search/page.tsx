import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { GlobalSearch } from '@/components/search/global-search';
import { baseOptions } from '@/lib/layout.shared';

export const metadata = {
  title: '搜索',
  description: '跨插件、Skill、教程与文档的全局搜索',
};

export default function SearchPage() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
        <header className="mb-6 space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-fd-muted-foreground">
            Global Search
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-fd-foreground">
            搜索 Cradle Catalog
          </h1>
          <p className="text-sm text-fd-muted-foreground">
            同时检索插件、Skills、教程、MCP、模板、Profiles、工作流、Showcase 与文档。
          </p>
        </header>
        <GlobalSearch />
      </div>
    </HomeLayout>
  );
}
