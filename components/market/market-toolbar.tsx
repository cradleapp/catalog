'use client';

import { Search } from 'lucide-react';

import { CategoryChips } from './category-chips';

export function MarketToolbar({
  query,
  onQueryChange,
  placeholder = '搜索标题、描述或标签…',
  categories,
  category,
  onCategoryChange,
  trailing,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  placeholder?: string;
  categories?: { value: string; label: string }[];
  category?: string;
  onCategoryChange?: (value: string) => void;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-fd-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={placeholder}
            className="h-9 w-full rounded-lg border border-fd-border/70 bg-fd-card pl-8 pr-3 text-[12.5px] text-fd-foreground outline-none transition focus:border-fd-foreground/30 placeholder:text-fd-muted-foreground/70"
          />
        </div>
        {trailing}
      </div>
      {categories && category !== undefined && onCategoryChange ? (
        <CategoryChips
          options={categories}
          value={category}
          onChange={onCategoryChange}
        />
      ) : null}
    </div>
  );
}
