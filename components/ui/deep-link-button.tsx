'use client';

import { ExternalLink } from 'lucide-react';

import { CopyButton } from '@/components/ui/copy-button';
import { cn } from '@/lib/cn';

export function DeepLinkButton({
  href,
  label = '打开 Deep Link',
  className,
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <a
        href={href}
        className="inline-flex items-center gap-1.5 rounded-md border border-fd-border bg-fd-card px-2.5 py-1.5 text-xs text-fd-foreground transition hover:border-fd-foreground/30"
      >
        <ExternalLink className="size-3.5" />
        {label}
      </a>
      <CopyButton value={href} label="复制链接" />
    </div>
  );
}
