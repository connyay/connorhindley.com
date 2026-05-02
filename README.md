# connorhindley.com

My personal site. Built on [Astro](https://astro.build) and deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/).

## Stack

- Astro 6, with content collections for `blog` and `projects`
- `@astrojs/cloudflare` adapter, deployed via Wrangler
- `@astrojs/rss` for the feed, `@astrojs/sitemap` for the sitemap

## Layout

```
src/
  components/   # Astro components
  content/      # blog posts and project entries (markdown)
  layouts/      # page layouts
  pages/        # routes
  scripts/      # client-side TS
  site.ts       # site metadata (title, menu, links)
  utils.ts      # date + string helpers
public/         # static assets (css, etc.)
```

## Scripts

```sh
pnpm dev          # local dev server
pnpm build        # build to dist/
pnpm preview      # build + run wrangler dev
pnpm deploy       # build + wrangler deploy
```

## Content

Blog posts live in `src/content/blog/*.md`, projects in `src/content/projects/*.md`. Schemas are in `src/content.config.ts`.
