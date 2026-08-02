import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex size-6 items-center justify-center rounded-md bg-fd-primary text-[11px] font-bold text-fd-primary-foreground">
            C
          </span>
          {appName}
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      {
        text: '聚合首页',
        url: '/',
        active: 'url',
      },
      {
        text: '插件',
        url: '/market/plugins',
        active: 'nested-url',
      },
      {
        text: 'Skills',
        url: '/market/skills',
        active: 'nested-url',
      },
      {
        text: '教程',
        url: '/market/tutorials',
        active: 'nested-url',
      },
      {
        text: '搜索',
        url: '/search',
        active: 'url',
      },
      {
        text: '文档',
        url: '/docs',
        active: 'nested-url',
      },
    ],
  };
}
