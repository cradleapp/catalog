import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineCollections, defineDocs } from 'fumadocs-mdx/macro';

import {
  mcpFrontmatterSchema,
  pluginFrontmatterSchema,
  profileFrontmatterSchema,
  showcaseFrontmatterSchema,
  skillFrontmatterSchema,
  templateFrontmatterSchema,
  tutorialFrontmatterSchema,
  workflowFrontmatterSchema,
} from '@/lib/catalog/schemas';
import { docsContentRoute, docsImageRoute, docsRoute, tutorialsRoute } from '@/lib/shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

const tutorials = defineDocs({
  dir: 'content/tutorials',
  docs: {
    schema: tutorialFrontmatterSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const plugins = defineCollections({
  type: 'doc',
  dir: 'content/plugins',
  schema: pluginFrontmatterSchema,
});

export const skills = defineCollections({
  type: 'doc',
  dir: 'content/skills',
  schema: skillFrontmatterSchema,
});

export const mcpServers = defineCollections({
  type: 'doc',
  dir: 'content/mcp',
  schema: mcpFrontmatterSchema,
});

export const templates = defineCollections({
  type: 'doc',
  dir: 'content/templates',
  schema: templateFrontmatterSchema,
});

export const profiles = defineCollections({
  type: 'doc',
  dir: 'content/profiles',
  schema: profileFrontmatterSchema,
});

export const workflows = defineCollections({
  type: 'doc',
  dir: 'content/workflows',
  schema: workflowFrontmatterSchema,
});

export const showcase = defineCollections({
  type: 'doc',
  dir: 'content/showcase',
  schema: showcaseFrontmatterSchema,
});

/** Tutorial market cards also reuse the tutorials docs collection entries. */
export const tutorialEntries = tutorials;

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const tutorialsSource = loader({
  baseUrl: tutorialsRoute,
  source: tutorials.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function getPageImageUrl(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `/${[page.locale, ...docsImageRoute.split('/'), ...segments].filter(Boolean).join('/')}`,
  };
}

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `/${[page.locale, ...docsContentRoute.split('/'), ...segments].filter(Boolean).join('/')}`,
  };
}

export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}
