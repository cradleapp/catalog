import { Inbox } from 'lucide-react';

import { cn } from '@/lib/cn';

export function EmptyState({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-fd-border/80 bg-fd-card/40 px-6 py-14 text-center',
        className,
      )}
    >
      <Inbox className="mb-3 size-8 text-fd-muted-foreground/70" aria-hidden="true" />
      <p className="text-sm font-medium text-fd-foreground">{title}</p>
      {description ? (
        <p className="mt-1 max-w-md text-xs text-fd-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

export function StaleBanner({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
      {message}
    </div>
  );
}
