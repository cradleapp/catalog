/**
 * Catalog market kinds.
 *
 * Adding a new market = extend this registry + schema + content dir + seed MDX.
 */

export const CATALOG_KINDS = [
  'plugins',
  'skills',
  'tutorials',
  'mcp',
  'templates',
  'profiles',
  'workflows',
  'showcase',
] as const;

export type CatalogKind = (typeof CATALOG_KINDS)[number];

export interface KindMeta {
  kind: CatalogKind;
  /** URL segment under /market */
  slug: CatalogKind;
  /** Short nav label (zh-first) */
  label: string;
  /** English label */
  labelEn: string;
  /** One-line description */
  description: string;
  /** Lucide icon name hint for UI */
  icon: string;
  /** Accent color token (tailwind-ish) */
  accent: string;
}

export const KIND_META: Record<CatalogKind, KindMeta> = {
  plugins: {
    kind: 'plugins',
    slug: 'plugins',
    label: '插件',
    labelEn: 'Plugins',
    description: '扩展 Cradle 的官方与社区插件',
    icon: 'Puzzle',
    accent: 'violet',
  },
  skills: {
    kind: 'skills',
    slug: 'skills',
    label: 'Skills',
    labelEn: 'Skills',
    description: '可复用的 Agent Skill 与触发场景',
    icon: 'Sparkles',
    accent: 'amber',
  },
  tutorials: {
    kind: 'tutorials',
    slug: 'tutorials',
    label: '教程',
    labelEn: 'Tutorials',
    description: '从入门到插件开发的实战指南',
    icon: 'BookOpen',
    accent: 'sky',
  },
  mcp: {
    kind: 'mcp',
    slug: 'mcp',
    label: 'MCP',
    labelEn: 'MCP Servers',
    description: '可接入 Cradle 的 MCP Server 聚合',
    icon: 'Cable',
    accent: 'emerald',
  },
  templates: {
    kind: 'templates',
    slug: 'templates',
    label: '模板',
    labelEn: 'Templates',
    description: '工作区 / 项目启动模板',
    icon: 'LayoutTemplate',
    accent: 'rose',
  },
  profiles: {
    kind: 'profiles',
    slug: 'profiles',
    label: 'Profiles',
    labelEn: 'Agent Profiles',
    description: 'Agent 配置预设与工具策略',
    icon: 'UserCog',
    accent: 'indigo',
  },
  workflows: {
    kind: 'workflows',
    slug: 'workflows',
    label: '工作流',
    labelEn: 'Workflows',
    description: '自动化与 Session Await 配方',
    icon: 'GitBranch',
    accent: 'orange',
  },
  showcase: {
    kind: 'showcase',
    slug: 'showcase',
    label: 'Showcase',
    labelEn: 'Showcase',
    description: '社区案例与精选工作流展示',
    icon: 'Trophy',
    accent: 'fuchsia',
  },
};

export function isCatalogKind(value: string): value is CatalogKind {
  return (CATALOG_KINDS as readonly string[]).includes(value);
}

export function marketPath(kind: CatalogKind, slug?: string): string {
  return slug ? `/market/${kind}/${slug}` : `/market/${kind}`;
}
