# ToneNote / Tone UI — Project Agent Instructions

This repository hosts **Tone UI (`TN-BRAND-111`, v1.3)** and its 100% pure-static documentation, registry, and AI Skill distribution site (`tonenote.chendahuang.com`, zero Cloudflare Worker runtime, zero SSR).

## 1. Source-of-Truth Boundaries (Zero-Drift Architecture)

- **Design Token & Motion Schema (sole token/physics source)**: `packages/tokens/src/schema/` (`palettes.ts`, `elevation.ts`, `glass.ts`, `geometry.ts`, `motion.ts`, `validate.ts`). Never hand-edit hexes, elevation steps, spring constants, or bevel values inside `tokens.css`, `theme-engine.ts`, or `export-native/*`.
- **Coding-Agent Host Registry (sole host source)**: `packages/core/src/hosts.ts` (shared by `install.sh` & `tone.mjs init`, with 1:1 parity enforced against `packages/cli/src/hosts.mjs` and its `packages/cli/src/cli.mjs` re-export in `scripts/validate-registry.ts`).
- **Modular CSS Source**: `registry/systems/brands/tone/styles/00-layers.css` through `07-a11y-print.css` (Light + Dark overrides kept side-by-side inside each module, assembled into `tokens.css` by `pnpm run build:registry`).
- **Component source**: `registry/systems/brands/tone/modules/` (`ui/*.tsx`, `motion-tokens.ts`, `glass.tsx`, `shells.tsx`, etc.) and `packages/css/src/components/*.css` / `packages/vue/src/components/*.vue`.
- **Generated artifacts (never hand-edit)**: `registry/systems/brands/tone/tokens.css`, `registry/systems/brands/tone/styles/01-tokens.generated.css`, `packages/core/src/generated/*`, `registry/systems/brands/tone/primitives.tsx`, `extensions.tsx`, `skills/tone-ui/*`, `apps/web/public/r/*`, `apps/web/public/packs/*`, `apps/web/public/.well-known/*`, `apps/web/public/skill/*`, `apps/web/public/llms*.txt`, `apps/web/public/sitemap.xml`, `apps/web/public/_redirects`, and `apps/web/dist/client/*`. Always regenerate via `pnpm run build:registry` / `pnpm run build`.
- **Polarity discipline**: Never pair inverting `--tone-ink-on-primary` or `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`); use `--tone-ink-on-accent` / `--tone-bevel-solid`.
- **AI delivery source of truth**:
  - `registry/systems/brands/tone/SKILL.md` & `DESIGN.md`: **invariant design constitution & workflow only** (no hardcoded component lists or counts — never needs edits when adding components).
  - `apps/web/public/r/tone/llms.txt`, `manifest.json` (`items` with `docUrl` & `githubUrl`), `docs/*.md`, `audit-rules.json`, and offline `tone.mjs`: **100% auto-generated at build time** by `pnpm run build:registry` and enforced by `pnpm run validate:registry`.

## 2. Mandatory Sync Checklists

### When adding or changing a Tone UI component
1. Implement in `registry/systems/brands/tone/modules/ui/<name>.tsx` (or slice module) and register in `scripts/tone-bundler.ts`.
2. Add interactive docs & thumbnail in `apps/web/src/components/docs/catalog/`.
3. Add render/behavior assertions in `apps/web/src/__tests__/tone-components.test.tsx`.
4. Run `pnpm run build:registry && pnpm run validate:registry` so `/r/tone/<name>.json`, `/r/tone/docs/<name>.md`, `/r/tone/llms.txt`, and `manifest.json` (including GitHub source URLs) stay 100% synced and verified.
5. Only update `registry/systems/brands/tone/SKILL.md` or `DESIGN.md` if core architectural rules or design redlines change (never hand-list components in `SKILL.md`).

### When adding or changing a `/system/$topic` specification
Update all of these together — missing `scripts/site-meta.ts` prevents SSG prerendering and causes **404** in production:
1. `apps/web/src/components/system/system-topics.ts` (topic metadata, ordering, unique `iconName`, `related` cross-links; zero cross-group `extraSections`), `system-shell.tsx` (icon map if needed), and `system-thumbnails.tsx` (1:1 thumbnail).
2. The owning same-group `apps/web/src/components/system/group-*.tsx` chunk (`group-brand`, `group-foundations-{core,craft}`, `group-interaction`, `group-guidelines-{core,flow}`, `group-resilience`, `group-architecture`).
3. `scripts/site-meta.ts` (`SYSTEM_TOPIC_SEO` whitelist & `/system` description count), `scripts/site-meta-i18n.ts`, `apps/web/src/lib/taxonomy.ts`, and `scripts/__tests__/static-site.test.ts` + `apps/web/src/__tests__/system-catalog-reorg.test.tsx`.
4. `apps/web/src/lib/i18n/content/locales/*/*.ts` (run `pnpm exec tsx scripts/i18n-extract.ts --out .tone/i18n-catalog` and `pnpm exec tsx scripts/i18n-verify.ts --section system-meta,system-brand,system-foundations,system-interaction,system-guidelines,system-resilience,system-architecture --all`).
5. Only update `registry/systems/brands/tone/SKILL.md` or `DESIGN.md` if core architectural rules or design redlines change (never hand-list components or counts).

## 3. Non-Negotiable UI, Motion & Page Transition Rules

- **Semantic tokens only**: Consume `--tone-*` tokens exclusively. Never hardcode `#hex` / `rgb()`, use `transition-all`, or put glass blur on ordinary layout cards.
- **Page & route transitions (Spatial Navigation)**:
  - Keep navigation chrome anchored (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`) and transition only the main content well (`.tone-vt-main`), scoped to `:root[data-tone-nav-dir]` so resting layouts incur zero extra stacking contexts and light/dark theme switching stays atomic.
  - Follow strict spatial budgets:
    - `sibling` (peer tabs / top-level routes): `180ms` enter / `120ms` exit, `0px` travel.
    - `forward` / `back` (hierarchical drill-in / pop): `180ms` enter / `120ms` exit, `14px` travel (`--tone-page-travel`).
    - `none` (filter, sort, search, same-route query/hash updates): `0ms` instant.
  - Use `TonePageTransition`, `useToneViewTransition`, `startToneViewTransition`, and `resolveToneNavDirection` (or TanStack Router `defaultViewTransition` in `apps/web/src/router.tsx`).
  - Never animate 400ms+ 100vw full-viewport desktop page slides or fade persistent headers/sidebars. Always honor `prefers-reduced-motion: reduce` and `data-tone-motion="instant"`.

## 4. Verification & Deployment (Mandatory Real-Browser Gate)

- Format, typecheck, and lint: `pnpm fmt && pnpm typecheck && pnpm lint`
- Unit & compliance tests: `pnpm test`
- **Real-browser verification — use built-in runners only (NEVER write throwaway Playwright scripts)**:
  - Quick smoke check (desktop 1440×900 + mobile 390×844, zero console/page errors, zero overflow): `node scripts/smoke-preview.mjs` (instead of hand-rolling a scratch `.mjs` script).
  - Combined parallel gate (52-rule three-layer system · Light + Dark × Desktop + Mobile): `pnpm run build && pnpm run verify:gate` (runs both `verify:visual` 16 `TONE-VIS-*` and `verify:motion` 12 `TONE-MOT-*` suites in parallel on one shared preview server).
  - Individual suites: `pnpm run verify:visual` / `pnpm run verify:motion` / `pnpm run test:e2e`.
  - **Anti-hang rule**: Never write ad-hoc scripts that `spawn("pnpm", ...)` a preview server and call bare `server.kill("SIGTERM")` — killing the `pnpm` wrapper leaves the child `vite preview` holding stdout/stderr open and hangs the agent indefinitely. Always reuse Playwright's managed `webServer` (`playwright*.config.ts`) or `scripts/smoke-preview.mjs`; if a command must wait in background, always set `NotificationTimeoutSeconds`.
- Golden visual screenshot regression: `pnpm run verify:snapshots` (refresh intentional UI diffs with `pnpm run verify:snapshots:update`)
- **Agile tiered Cloudflare deployment (anti-slowdown rules — mandatory)**:
  1. **Auto-ship directly via `git push origin main` (no confirmation prompt — Cloudflare Workers Builds is LIVE)**: After changes pass verification and land on `main`, **push `origin/main` immediately to deploy; never pause to ask whether to push or deploy.** `realchendahuang/tonenote` (`main`, root `/`) is connected to Cloudflare Workers Builds (Paid plan, `4 vCPU / 8 GB`, build cache ON, token `tonenote-workers-build`, build `pnpm run build`, deploy `pnpm --filter @tonenote/web exec wrangler deploy` — never bare `pnpm --filter ... deploy`, which breaks on `pnpm@9`). Runs independently and in parallel with GitHub Actions `ci.yml` (non-blocking), builds hybrid static SSR by default (full SSR on all `en`/`zh` routes + all 10-locale hub pages + complete SEO `<head>`/JSON-LD meta shells on the remaining 8-locale detail pages; opt into full 10-locale SSR via `TONE_FULL_ALL_LOCALES=1`) with locale-sharded `worker_threads` in `scripts/prerender-static.ts` (override via `TONE_PRERENDER_WORKERS`), cutting `dist/client/` HTML volume dramatically. Build watch paths exclude `README*.md`, `AGENTS.md`, `CHANGELOG.md`, `LICENSE`, `docs/assets/**`, `apps/web/e2e/**`, `scripts/__tests__/**`, `apps/web/src/__tests__/**`, `packages/*/__tests__/**`, and `.github/**` — **never exclude `docs/comparisons/**`**, which is read at build time. Prefer committing & pushing verified changes to `main` instead of running slow local full `wrangler deploy`.
  2. **Local HMR first**: During iterative UI/copy/style polish, run `pnpm --filter @tonenote/web dev` (`<200ms` HMR) instead of deploying or pushing after every micro-edit.
  3. **Quick local edge preview (`pnpm run deploy:fast`, `~19.6s`)**: Use only when you want an immediate temporary live check before committing/pushing. Runs `@tonenote/web typecheck + oxlint + build:fast + wrangler deploy`; `build:fast` skips redundant `build:registry` (run `pnpm run build:registry` manually when editing `packages/tokens`, `registry/`, `SKILL.md`, or route metadata), minifies HTML, renders full SSR on 20 core `en`/`zh` routes + byte-stable `<head>` meta-complete SPA shells on the remaining 2,282 routes (HTTP `200` on every URL), and skips disk writes for unchanged HTML files when run standalone. Pair with targeted single-file Vitest runs rather than the full 59-file suite on small edits.
  4. **Never ping-pong between `build` (full ~229 MB) and `build:fast` (~20 MB) locally**: Switching modes rewrites all 2,282 non-core HTML files and forces local Wrangler to re-upload them (`+40–350s`). Leave full 10-locale SSR builds to Cloudflare Workers Builds (or CI).
  5. **Never run `verify:gate` separately right before `pnpm run deploy`**: `pnpm run deploy` already embeds `verify:gate` (avoids duplicating the ~72s browser gate). Reserve local `pnpm run deploy` for offline emergency releases or manual pre-release sign-off when not deploying via `git push`.
  6. **Preserve stable asset entrypoints**: Keep `modulePreload: false` and non-hashed `/app/index.js` + `/app/style.css` in `apps/web/vite.config.ts`; never inject volatile per-chunk `<link rel="modulepreload">` tags into prerendered HTML (doing so invalidates all 2,302 static HTML pages on every edit).
- After deploying, verify HTTP `200` on newly added routes, `/r/tone/*.json`, `/r/tone/docs/*.md`, and `/packs/tone/SKILL.md`.
- **Versioning & Release Scope**: Only design-system deliverable changes (tokens, CSS/components, SDK/json-render, native exports, `SKILL.md`/`DESIGN.md`, `tone.mjs` audit rules) bump SemVer (`TONE_UI_VERSION`) and cut a GitHub Release (`v1.x.y`, marked `Latest`). Documentation-site-only updates deploy continuously without bumping version. Offline binary font packs use independent `fonts-v*` tags (`--latest=false`).
