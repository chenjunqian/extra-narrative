# AGENTS.md

## Project Overview

EXTRA NARRATIVE design studio portfolio (`extra-narrative`), built with **Hono** (`hono/jsx` SSR), **Vite 8**, **Tailwind CSS v4**, and **lottie-web**, deployed to **Cloudflare Workers + Workers Static Assets** using the **Cloudflare CLI (`cf`)**.

## Commands & Runtime Rules

- **Package manager (local):** Always use `bun install` (never `npm install`).
- **Cloudflare CLI (`cf`):** Always invoke `cf` directly (`cf dev`, `cf build`, `cf deploy`, `cf deploy --dry-run`) so it executes on Node (`#!/usr/bin/env node`). Never run `bunx cf` or `bun --bun cf` — loading `cloudflare.config.ts` is unsupported on Bun.
- **No Wrangler:** This project uses `cf` and `cloudflare.config.ts` exclusively. Do not add `wrangler`, `wrangler.toml`, or `wrangler.jsonc`.
- **Verification:**
  - `bun run typecheck` (`tsc --noEmit`)
  - `cf build` (outputs `.cloudflare/output/v1/`)
  - `cf deploy --dry-run` (validates build + asset manifest without uploading)
  - `cf dev` (local Workers runtime + Vite HMR)

## Architecture & Key Files

- `cloudflare.config.ts` — Typed `defineConfig` from `cf/config` (`worker.name: "extra-narrative"`, observability logs enabled, `CF_WEB_ANALYTICS_TOKEN` via `bindings.text(...)`).
- `vite.config.ts` — Configures `@cloudflare/vite-plugin`, `@tailwindcss/vite`, client entrypoints (`assets/styles.css`, `assets/lottie.js`), and `projectDataPlugin()` (`virtual:project-data`).
- `src/index.tsx` — Hono router (`/`, `/info`, `/contact`, `/project/detail/:slug`, `notFound`) emitting `<!DOCTYPE html>` via `hono/html` and `Cache-Control: public, max-age=300, s-maxage=3600` on HTML responses.
- `src/components/` — `layout.tsx` (HTML shell, `Noway` font, `CF_WEB_ANALYTICS_TOKEN` beacon), `header.tsx`, `footer.tsx`.
- `src/pages/` — `home.tsx`, `info.tsx`, `contact.tsx`, `project-detail.tsx`.
- `src/client/lottie.ts` — `lottie-web` loader with `IntersectionObserver` lazy initialization for `[data-lottie-src]` containers.
- `src/styles/app.css` — Tailwind CSS v4 (`@import "tailwindcss";`, `@font-face` for `Noway`, `@theme` `--color-extra-red` & `--font-noway`).
- `src/env.d.ts` — Ambient module declarations (`vite/client`, `virtual:project-data`).
- `src/types.ts` — Exported TypeScript interfaces (`WorkerBindings`).
- `public/.assetsignore` — Excludes `.DS_Store` from asset uploads.

## Content Storage & Asset Rules

- **No runtime `fs`:** Cloudflare Workers has no runtime filesystem. `projectDataPlugin()` in `vite.config.ts` reads `public/project/lottiejson/project-resource.json` and `public/project/detail/*/project-detail.json` at build/dev time (watching `public/project/*.json` for live reload in `cf dev`) and exposes `projects`, `projectDetails`, and `buildId` via `virtual:project-data`.
- **Adding a project:**
  1. Create `public/project/detail/<nn>/` with `project-detail.json`, `animationData.json`, and images/videos (`.jpg`, `.gif`, `.mp4`).
  2. Append the entry to `public/project/lottiejson/project-resource.json`.
- **Static asset limits:** All `public/` media is served via Workers Static Assets (`$0` storage and unmetered requests). Keep every individual file **<= 25 MiB** (offload to R2 only if a file exceeds 25 MiB).
- **Preserve existing resources:** Do not delete unused files (`01.jpg`, `02.jpg`, `03.gif`, `animationData.json`, `public/fonts/DreamHanSansE-E6.ttc`, `public/record/`) unless explicitly requested.

## Conventions & Pitfalls

- **ESM + Hono JSX:** `package.json` uses `"type": "module"` and `tsconfig.json` uses `"jsx": "react-jsx"` with `"jsxImportSource": "hono/jsx"`. Use standard HTML attributes (`class`, `autoplay`, `loop`, `muted`, `playsinline`).
- **Client asset bundling:** Do not import client scripts containing npm dependencies with `?url`. Register them under `environments.client.build.rollupOptions.input` in `vite.config.ts` and reference `/src/...` in dev (`import.meta.env.DEV`) vs `/assets/...?v=${buildId}` in production.
- **Type declarations:** Keep `src/env.d.ts` strictly ambient (no top-level `import`/`export`) so `declare module "virtual:project-data"` resolves globally; put exported types in `src/types.ts`.
- **Worker env bindings:** In `cloudflare.config.ts`, define text environment variables under `worker.env` using `bindings.text(...)` (not `vars`).

## Git & CI/CD

- **Branches & auto-deploy:** Cloudflare Workers Builds is connected to `chenjunqian/extra-narrative`. Pushes/merges to `main` build and deploy production (`npx cf build` + `npx cf deploy --prebuilt`); PRs and non-production branches build Preview deployments (`npx cf previews deploy`).
- **Ignored artifacts:** Never commit `.cloudflare/`, `dist/`, `node_modules/`, or `.env*`.
