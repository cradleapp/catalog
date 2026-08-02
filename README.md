# Cradle Catalog

Cradle 生态聚合市场：插件、Skill、教程、MCP、模板、Agent Profiles、工作流与 Showcase。

Built with **Next.js + Fumadocs**.

## Features

- Multi-kind market UI with shared catalog components
- Tutorial docs powered by Fumadocs
- Global search across markets + docs (`/search`)
- Cradle-compatible plugin feed: `GET /api/catalog/plugins`
- Static mirror: `/marketplace.json`
- PR-curated MDX content as the source of truth

## Develop

```bash
pnpm install
pnpm dev
```

```bash
pnpm validate:content
pnpm test
pnpm build
```

- Site: http://localhost:3000
- Plugin API: http://localhost:3000/api/catalog/plugins

## Desktop integration

Point Cradle at this catalog:

```bash
CRADLE_PLUGIN_MARKETPLACE_URL=https://<host>/api/catalog/plugins
# or
CRADLE_PLUGIN_MARKETPLACE_URL=https://<host>/marketplace.json
```

## Deploy (Vercel)

1. Import `cradleapp/catalog` into [Vercel](https://vercel.com/new)
2. Framework Preset: **Next.js**
3. Install command: `pnpm install`
4. Build command: `pnpm build`
5. Output: Next.js default
6. Optional env:
   - `NEXT_PUBLIC_SITE_URL=https://your-catalog-domain`（用于 sitemap / metadata）

After deploy, set Desktop:

```bash
CRADLE_PLUGIN_MARKETPLACE_URL=https://your-catalog-domain/api/catalog/plugins
```

## Content layout

| Path | Kind |
|------|------|
| `content/plugins` | Plugin market |
| `content/skills` | Skill market |
| `content/tutorials` | Tutorials |
| `content/mcp` | MCP servers |
| `content/templates` | Templates |
| `content/profiles` | Agent profiles |
| `content/workflows` | Workflows |
| `content/showcase` | Showcase |
| `content/docs` | Project docs |

Propose entries via GitHub Issue template **提交 Catalog 条目**, then open a PR with MDX under `content/<kind>/`.

## License

See repository license / Cradle project terms.
