export const appName = 'Cradle Catalog';
export const appTagline = 'Cradle 生态聚合市场 — 插件、Skill、教程与更多';
export const docsRoute = '/docs';
export const tutorialsRoute = '/tutorials';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'cradleapp',
  repo: 'catalog',
  branch: 'main',
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
  'https://catalog.cradle.wibus.ren';
