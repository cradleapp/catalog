'use client';

import { cn } from '@/lib/cn';

export function CategoryChips({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-1.5', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            value === option.value
              ? 'border-fd-foreground/30 bg-fd-accent text-fd-accent-foreground'
              : 'border-fd-border/70 text-fd-muted-foreground hover:text-fd-foreground',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
