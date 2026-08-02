import { CopyButton } from '@/components/ui/copy-button';
import type { CatalogItem } from '@/lib/catalog/types';

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

export function InstallPanel({ item }: { item: CatalogItem }) {
  const source = item.extra.source as
    | { kind?: string; location?: string; ref?: string | null; subPath?: string | null }
    | null
    | undefined;
  const permissions = asStringArray(item.extra.permissions);
  const capabilities = asStringArray(item.extra.capabilities);
  const deepLink =
    typeof item.extra.installDeepLink === 'string'
      ? item.extra.installDeepLink
      : null;
  const packageName =
    typeof item.extra.packageName === 'string' ? item.extra.packageName : null;
  const bundled = Boolean(item.extra.bundled);

  return (
    <div className="space-y-4 rounded-2xl border border-fd-border/70 bg-fd-card/60 p-4">
      <div>
        <h3 className="text-sm font-semibold text-fd-foreground">安装与来源</h3>
        <p className="mt-1 text-xs text-fd-muted-foreground">
          {bundled
            ? '此插件随 Cradle 内置分发，在 Desktop Plugin Center 中启用即可。'
            : '通过 Cradle Desktop 的 Plugin Center 或 deep link 安装。'}
        </p>
      </div>

      {packageName ? (
        <MetaRow label="Package" value={packageName} copyable />
      ) : null}

      {source?.location ? (
        <MetaRow
          label="Source"
          value={`${source.kind ?? 'git'}:${source.location}${source.subPath ? `/${source.subPath}` : ''}${source.ref ? `@${source.ref}` : ''}`}
          copyable
        />
      ) : null}

      {deepLink ? (
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-fd-muted-foreground">Deep Link</p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-md bg-fd-secondary/50 px-2 py-1.5 text-[11px]">
              {deepLink}
            </code>
            <CopyButton value={deepLink} label="复制链接" />
          </div>
        </div>
      ) : null}

      {permissions.length > 0 ? (
        <ListBlock title="Permissions" items={permissions} />
      ) : null}
      {capabilities.length > 0 ? (
        <ListBlock title="Capabilities" items={capabilities} />
      ) : null}
    </div>
  );
}

function MetaRow({
  label,
  value,
  copyable,
}: {
  label: string;
  value: string;
  copyable?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-medium text-fd-muted-foreground">{label}</p>
      <div className="flex items-center gap-2">
        <code className="min-w-0 flex-1 truncate rounded-md bg-fd-secondary/50 px-2 py-1.5 text-[11px]">
          {value}
        </code>
        {copyable ? <CopyButton value={value} /> : null}
      </div>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-medium text-fd-muted-foreground">{title}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-md border border-fd-border/50 bg-fd-background/40 px-2 py-1 text-[11.5px] text-fd-foreground/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillTriggerList({ triggers }: { triggers: string[] }) {
  if (triggers.length === 0) {
    return null;
  }
  return (
    <div className="rounded-2xl border border-fd-border/70 bg-fd-card/60 p-4">
      <h3 className="text-sm font-semibold text-fd-foreground">触发场景</h3>
      <ul className="mt-2 space-y-1.5">
        {triggers.map((trigger) => (
          <li
            key={trigger}
            className="rounded-md bg-fd-secondary/40 px-2 py-1.5 text-[12px] text-fd-muted-foreground"
          >
            {trigger}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RelatedItems({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div className="rounded-2xl border border-fd-border/70 bg-fd-card/60 p-4">
      <h3 className="text-sm font-semibold text-fd-foreground">{title}</h3>
      <ul className="mt-2 space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-[12.5px] text-fd-primary underline-offset-2 hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
