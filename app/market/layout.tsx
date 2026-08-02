import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { baseOptions } from '@/lib/layout.shared';

export default function MarketLayout({ children }: LayoutProps<'/market'>) {
  return <HomeLayout {...baseOptions()}>{children}</HomeLayout>;
}
