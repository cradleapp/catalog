import Link from 'next/link';
import {
  BookOpen,
  Cable,
  GitBranch,
  LayoutTemplate,
  Puzzle,
  Sparkles,
  Trophy,
  UserCog,
} from 'lucide-react';

import { CATALOG_KINDS, KIND_META, marketPath, type CatalogKind } from '@/lib/catalog/kinds';
import { cn } from '@/lib/cn';

const icons: Record<CatalogKind, React.ComponentType<{ className?: string }>> = {
  plugins: Puzzle,
  skills: Sparkles,
  tutorials: BookOpen,
  mcp: Cable,
  templates: LayoutTemplate,
  profiles: UserCog,
  workflows: GitBranch,
  showcase: Trophy,
};

export function KindPortalGrid({ counts }: { counts: Record<CatalogKind, number> }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-fd-foreground">品类入口</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CATALOG_KINDS.map((kind) => {
          const meta = KIND_META[kind];
          const Icon = icons[kind];
          return (
            <Link
              key={kind}
              href={marketPath(kind)}
              className={cn(
                'rounded-2xl border border-fd-border/70 bg-fd-card/60 p-4 transition',
                'hover:border-fd-foreground/25 hover:bg-fd-card',
              )}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex size-9 items-center justify-center rounded-xl border border-fd-border/60 bg-fd-secondary/40">
                  <Icon className="size-4 text-fd-muted-foreground" />
                </span>
                <span className="text-[11px] text-fd-muted-foreground">
                  {counts[kind] ?? 0} 项
                </span>
              </div>
              <h3 className="text-[13.5px] font-semibold text-fd-foreground">{meta.label}</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-fd-muted-foreground">
                {meta.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
