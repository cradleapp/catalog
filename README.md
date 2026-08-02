# Cradle Catalog

Cradle 生态聚合市场：插件、Skill、教程、MCP、模板、Agent Profiles、工作流与 Showcase。

Built with **Next.js + Fumadocs**.

## Features

- Multi-kind market UI with shared catalog components
- Tutorial docs powered by Fumadocs
- Cradle-compatible plugin feed: `GET /api/catalog/plugins`
- PR-curated MDX content as the source of truth

## Develop

```bash
pnpm install
pnpm dev
```

```bash
pnpm test
pnpm build
```

## Desktop integration

Point Cradle at this catalog:

```bash
CRADLE_PLUGIN_MARKETPLACE_URL=https://<host>/api/catalog/plugins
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

## License

See repository license / Cradle project terms.
