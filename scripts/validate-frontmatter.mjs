#!/usr/bin/env node
/**
 * Validate catalog MDX frontmatter against Zod schemas (build-time gate).
 * Does not require fumadocs macro compilation.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';

const root = process.cwd();

const authorSchema = z.object({
  name: z.string().min(1),
  url: z.string().nullable().optional(),
});

const base = {
  title: z.string().min(1),
  description: z.string().optional(),
  icon: z.string().optional(),
  tags: z.array(z.string()).default([]),
  author: authorSchema.optional(),
  homepage: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  id: z.string().min(1),
};

const schemas = {
  plugins: z.object({
    ...base,
    category: z.enum(['automation', 'mcp', 'integration', 'skill', 'dev']),
    bundled: z.boolean().default(false),
    source: z
      .object({
        kind: z.enum(['git', 'npm']),
        location: z.string().min(1),
        ref: z.string().nullable().optional(),
        subPath: z.string().nullable().optional(),
      })
      .nullable()
      .optional(),
    version: z.string().nullable().optional(),
    packageName: z.string().optional(),
    permissions: z.array(z.string()).default([]),
    capabilities: z.array(z.string()).default([]),
    installDeepLink: z.string().optional(),
  }),
  skills: z.object({
    ...base,
    triggers: z.array(z.string()).default([]),
    relatedPlugins: z.array(z.string()).default([]),
    skillPath: z.string().optional(),
    runtime: z.enum(['claude', 'codex', 'any']).default('any'),
  }),
  tutorials: z.object({
    ...base,
    level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    duration: z.string().optional(),
    series: z.string().optional(),
    seriesPart: z.number().optional(),
    audience: z.string().optional(),
  }),
  mcp: z.object({
    ...base,
    transport: z.enum(['stdio', 'sse', 'http']).default('stdio'),
    packageOrCommand: z.string().min(1),
    toolsPreview: z.array(z.string()).default([]),
  }),
  templates: z.object({
    ...base,
    stack: z.array(z.string()).default([]),
    repo: z.string().min(1),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  }),
  profiles: z.object({
    ...base,
    runtime: z.enum(['claude', 'codex', 'system', 'any']).default('any'),
    modelHints: z.array(z.string()).default([]),
    toolPolicy: z.string().optional(),
  }),
  workflows: z.object({
    ...base,
    triggers: z.array(z.string()).default([]),
    stepsSummary: z.array(z.string()).default([]),
    requiresPlugins: z.array(z.string()).default([]),
  }),
  showcase: z.object({
    ...base,
    outcome: z.string().optional(),
    relatedKinds: z.array(z.string()).default([]),
  }),
};

function listMdx(dir) {
  try {
    return readdirSync(dir)
      .filter((name) => name.endsWith('.mdx'))
      .map((name) => join(dir, name));
  } catch {
    return [];
  }
}

function extractFrontmatter(text, file) {
  if (!text.startsWith('---\n')) {
    throw new Error(`${file}: missing opening frontmatter fence`);
  }
  const end = text.indexOf('\n---\n', 3);
  if (end < 0) {
    throw new Error(`${file}: missing closing frontmatter fence`);
  }
  return parseYaml(text.slice(4, end));
}

let errors = 0;
let checked = 0;

for (const [kind, schema] of Object.entries(schemas)) {
  const dir = join(root, 'content', kind);
  for (const file of listMdx(dir)) {
    checked += 1;
    try {
      const data = extractFrontmatter(readFileSync(file, 'utf8'), file);
      const result = schema.safeParse(data);
      if (!result.success) {
        errors += 1;
        console.error(`\n✖ ${file}`);
        for (const issue of result.error.issues) {
          console.error(`  - ${issue.path.join('.') || '(root)'}: ${issue.message}`);
        }
        continue;
      }
      for (const [key, value] of Object.entries(data ?? {})) {
        if (typeof value === 'string' && value.endsWith('---')) {
          errors += 1;
          console.error(`\n✖ ${file}: field "${key}" ends with glued ---`);
        }
      }
    } catch (error) {
      errors += 1;
      console.error(`\n✖ ${file}: ${error instanceof Error ? error.message : error}`);
    }
  }
}

if (checked === 0) {
  console.error('No catalog MDX files found under content/*');
  process.exit(1);
}

if (errors > 0) {
  console.error(`\nFrontmatter validation failed: ${errors} error(s) in ${checked} file(s).`);
  process.exit(1);
}

console.log(`Frontmatter OK — validated ${checked} catalog MDX file(s).`);

// Keep import side-effect free for bundlers; silence unused lint if any.
void pathToFileURL;
