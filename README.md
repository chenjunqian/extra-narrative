# EXTRA NARRATIVE — Cloudflare Workers (Hono + `cf` CLI)

Portfolio website built with **Hono**, **Vite**, **Tailwind CSS v4**, and **lottie-web**, deployed to **Cloudflare Workers + Static Assets** using the **Cloudflare CLI (`cf`)**.

## Local Development

Install dependencies locally with Bun:

```bash
bun install
```

Start the local Cloudflare Workers dev server (note: run `cf` directly so it executes on Node, not `bunx cf`):

```bash
cf dev
```

Typecheck and build:

```bash
bun run typecheck
cf build
```

## Updating Project Content

The content workflow remains unchanged under `public/project/`:

1. Add a new project directory under `public/project/detail/<nn>/` containing `project-detail.json`, `animationData.json`, and your images/videos.
2. Add the project entry to `public/project/lottiejson/project-resource.json`.
3. Rebuild and deploy:

```bash
cf deploy
```

> `vite.config.ts` bundles all `public/project/` JSON files at build time via `virtual:project-data` (with hot reload during `cf dev`), while images, videos, fonts, and `animationData.json` are served from Cloudflare Workers Static Assets at zero storage and request cost.

## Cloudflare Analytics

- **Workers Observability** (logs & invocation metrics) is enabled in `cloudflare.config.ts`.
- **Cloudflare Web Analytics** beacon is integrated into `src/components/layout.tsx`. Set `CF_WEB_ANALYTICS_TOKEN` before deploying (or in a `.env` file / Cloudflare Worker environment variable):

```bash
CF_WEB_ANALYTICS_TOKEN=your-site-token cf deploy
```
