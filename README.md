# dannrodd-portfolio

Bilingual (ES/EN) personal portfolio for Daniel Andrés Rodríguez — Software Development · Architecture · AI led by judgment. Built with Astro (Svelte 5 islands) and deployed as a static site on Netlify.

## Stack

| Layer | Technology |
|---|---|
| Framework | Astro (static output) + Svelte 5 island for the command palette |
| Styling | Tailwind CSS v4 (Vite plugin) · fonts self-hosted via Fontsource |
| i18n | Astro i18n routing — `es` (default, `/`) / `en` (`/en`); strings in `src/i18n/*.json` |
| Content | Astro content collections (glob loader + Zod) — about, cases and ADRs as Markdown in `content/` |
| SEO | Hand-written head in `src/layouts/BaseLayout.astro` · `@astrojs/sitemap` |
| Icons | `@lucide/astro` + inline brand SVGs |
| Linter / formatter | Biome |
| Git hooks | lefthook (`pre-commit` → Biome, `pre-push` → typecheck, `commit-msg` → Conventional Commits) |
| Package manager | pnpm |
| Deployment | Netlify — `astro build` → `dist` |

## Setup

```bash
pnpm install
```

This also installs the lefthook git hooks automatically.

## Development

```bash
pnpm dev        # http://localhost:4321
```

## Build

```bash
pnpm build      # static output → dist  (used by Netlify)
pnpm preview    # preview the built output locally
pnpm test       # smoke test over dist
```

## Lint & format

```bash
pnpm check      # biome check --write (lint + format, auto-fixes)
pnpm lint       # biome lint only
pnpm format     # biome format --write only
pnpm typecheck  # astro check
```

## Git hooks (lefthook)

| Hook | What it does |
|---|---|
| `pre-commit` | Runs Biome on staged files only; auto-fixes and re-stages. |
| `pre-push` | Full `astro check` — fails the push if types are broken. |
| `commit-msg` | Validates the message follows [Conventional Commits](https://www.conventionalcommits.org/). |

## Deploy

Netlify reads `netlify.toml`. The build command is `pnpm build` and the publish directory is `dist`. `NODE_VERSION` is pinned to 22.

Canonical domain: **danrodd.dev**

## i18n

Default locale is Spanish (`/`). English lives under `/en`. Locale files are in `src/i18n/es.json` and `src/i18n/en.json` — both files must have identical key sets.
