import { KIND_META, type CatalogKind } from '@/lib/catalog/kinds';
import { cn } from '@/lib/cn';

const accentClass: Record<string, string> = {
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  indigo: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  orange: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
  fuchsia: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300',
};

export function KindBadge({
  kind,
  className,
}: {
  kind: CatalogKind;
  className?: string;
}) {
  const meta = KIND_META[kind];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium',
        accentClass[meta.accent] ?? accentClass.violet,
        className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function StatusBadge({
  children,
  tone = 'default',
  className,
}: {
  children: React.ReactNode;
  tone?: 'default' | 'featured' | 'bundled' | 'warn';
  className?: string;
}) {
  const tones = {
    default: 'border-fd-border bg-fd-secondary/40 text-fd-muted-foreground',
    featured: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
    bundled: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
    warn: 'border-orange-500/40 bg-orange-500/10 text-orange-200',
  } as const;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
