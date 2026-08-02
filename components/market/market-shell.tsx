import { KIND_META, type CatalogKind } from '@/lib/catalog/kinds';
import { cn } from '@/lib/cn';

export function MarketShell({
  kind,
  children,
  toolbar,
  className,
}: {
  kind: CatalogKind;
  children: React.ReactNode;
  toolbar?: React.ReactNode;
  className?: string;
}) {
  const meta = KIND_META[kind];

  return (
    <div className={cn('mx-auto w-full max-w-6xl px-4 py-8 md:px-6', className)}>
      <header className="mb-6 space-y-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-fd-muted-foreground">
          Market · {meta.labelEn}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-fd-foreground md:text-3xl">
          {meta.label}
        </h1>
        <p className="max-w-2xl text-sm text-fd-muted-foreground">{meta.description}</p>
      </header>
      {toolbar ? <div className="mb-5">{toolbar}</div> : null}
      {children}
    </div>
  );
}
