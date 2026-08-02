import { DocsLayout } from 'fumadocs-ui/layouts/docs';

import { baseOptions } from '@/lib/layout.shared';
import { tutorialsSource } from '@/lib/source';

export default function TutorialsLayout({
  children,
}: LayoutProps<'/tutorials'>) {
  return (
    <DocsLayout tree={tutorialsSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
