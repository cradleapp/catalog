import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

/** Shared author block used across markets. */
export const authorSchema = z.object({
  name: z.string().min(1),
  url: z.string().nullable().optional(),
});

/** Cradle marketplace source (git | npm). */
export const marketplaceSourceSchema = z
  .object({
    kind: z.enum(['git', 'npm']),
    location: z.string().min(1),
    ref: z.string().nullable().optional(),
    subPath: z.string().nullable().optional(),
  })
  .nullable()
  .optional();

export const PLUGIN_CATEGORIES = [
  'automation',
  'mcp',
  'integration',
  'skill',
  'dev',
] as const;

/** Fields shared by every catalog MDX entry. */
const catalogBase = {
  tags: z.array(z.string()).default([]),
  author: authorSchema.optional(),
  homepage: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
};

export const pluginFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  category: z.enum(PLUGIN_CATEGORIES),
  bundled: z.boolean().default(false),
  source: marketplaceSourceSchema,
  version: z.string().nullable().optional(),
  packageName: z.string().optional(),
  permissions: z.array(z.string()).default([]),
  capabilities: z.array(z.string()).default([]),
  installDeepLink: z.string().optional(),
});

export const skillFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  triggers: z.array(z.string()).default([]),
  relatedPlugins: z.array(z.string()).default([]),
  skillPath: z.string().optional(),
  runtime: z.enum(['claude', 'codex', 'any']).default('any'),
});

export const tutorialFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
  duration: z.string().optional(),
  series: z.string().optional(),
  seriesPart: z.number().optional(),
  audience: z.string().optional(),
});

export const mcpFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  transport: z.enum(['stdio', 'sse', 'http']).default('stdio'),
  packageOrCommand: z.string().min(1),
  toolsPreview: z.array(z.string()).default([]),
});

export const templateFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  stack: z.array(z.string()).default([]),
  repo: z.string().min(1),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
});

export const profileFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  runtime: z.enum(['claude', 'codex', 'system', 'any']).default('any'),
  modelHints: z.array(z.string()).default([]),
  toolPolicy: z.string().optional(),
});

export const workflowFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  triggers: z.array(z.string()).default([]),
  stepsSummary: z.array(z.string()).default([]),
  requiresPlugins: z.array(z.string()).default([]),
});

export const showcaseFrontmatterSchema = pageSchema.extend({
  ...catalogBase,
  id: z.string().min(1),
  outcome: z.string().optional(),
  relatedKinds: z.array(z.string()).default([]),
});

export type PluginFrontmatter = z.infer<typeof pluginFrontmatterSchema>;
export type SkillFrontmatter = z.infer<typeof skillFrontmatterSchema>;
export type TutorialFrontmatter = z.infer<typeof tutorialFrontmatterSchema>;
export type McpFrontmatter = z.infer<typeof mcpFrontmatterSchema>;
export type TemplateFrontmatter = z.infer<typeof templateFrontmatterSchema>;
export type ProfileFrontmatter = z.infer<typeof profileFrontmatterSchema>;
export type WorkflowFrontmatter = z.infer<typeof workflowFrontmatterSchema>;
export type ShowcaseFrontmatter = z.infer<typeof showcaseFrontmatterSchema>;
