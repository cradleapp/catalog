# Contributing to Cradle Catalog

Thanks for helping grow the Cradle ecosystem.

## Local setup

```bash
pnpm install
pnpm dev
```

- Site: http://localhost:3000
- Plugin API: http://localhost:3000/api/catalog/plugins

## Add a catalog entry

1. Create an MDX file under the matching `content/<kind>/` directory
2. Fill frontmatter using the schemas in `lib/catalog/schemas.ts`
3. Write a short body (overview, install / usage notes)
4. Run `pnpm test && pnpm build`
5. Open a PR

See `/docs/contributing` on the site for the full guide.

## Design notes

- Humans browse Market UI; machines consume `/api/catalog/*`
- `/api/catalog/plugins` must remain drop-in compatible with Cradle Desktop `marketplace.json`
- Prefer deleting wrong abstractions over adding lifecycle complexity
