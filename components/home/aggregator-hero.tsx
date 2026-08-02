import Link from 'next/link';
import { ArrowRight, Layers3 } from 'lucide-react';

import { appTagline } from '@/lib/shared';

export function AggregatorHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-fd-border/70 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.22),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.15),transparent_40%),#0a0a0c] px-6 py-10 md:px-10 md:py-14">
      <div className="relative z-10 max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-300">
          <Layers3 className="size-3.5" />
          Cradle Ecosystem Aggregator
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Cradle Catalog
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 md:text-[15px]">
          {appTagline}
          。统一发现插件、Skill、教程、MCP、模板与工作流——人类可读，机器可消费。
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link
            href="/market/plugins"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[12.5px] font-medium text-zinc-950 transition hover:bg-zinc-200"
          >
            浏览插件市场
            <ArrowRight className="size-3.5" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-[12.5px] font-medium text-zinc-100 transition hover:bg-white/10"
          >
            贡献指南
          </Link>
        </div>
      </div>
    </section>
  );
}
