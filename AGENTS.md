# ToneNote / Tone UI — Project Agent Instructions

This repository hosts **Tone UI (`TN-BRAND-111`, v12.0)** and its official documentation / registry / MCP site (`tonenote.chendahuang.com`).

## 1. Source-of-Truth Boundaries

- **Component source**: `registry/systems/brands/tone/modules/` (`ui/*.tsx`, `tokens.css`, `motion-tokens.ts`, `glass.tsx`, `shells.tsx`, etc.).
- **Generated artifacts (never hand-edit)**: `registry/systems/brands/tone/primitives.tsx`, `extensions.tsx`, `apps/web/public/_r/tone/*`, and `apps/web/public/_packs/*`. Always regenerate via `pnpm run build:registry`.
- **AI delivery source of truth**:
  - `registry/systems/brands/tone/SKILL.md` & `DESIGN.md`: **invariant design constitution & workflow only** (no hardcoded component lists or counts — never needs edits when adding components).
  - `apps/web/public/_r/tone/llms.txt`, `manifest.json` (`items` with `docUrl` & `githubUrl`), and `docs/*.md`: **100% auto-generated from source AST** by `pnpm run build:registry` and enforced by `pnpm run validate:registry`.

## 2. Mandatory Sync Checklists

### When adding or changing a Tone UI component
1. Implement in `registry/systems/brands/tone/modules/ui/<name>.tsx` (or slice module) and register in `scripts/tone-bundler.ts`.
2. Add interactive docs & thumbnail in `apps/web/src/components/docs/catalog/`.
3. Add render/behavior assertions in `apps/web/src/__tests__/tone-components.test.tsx`.
4. Run `pnpm run build:registry && pnpm run validate:registry` so `/r/tone/<name>.json`, `/r/tone/docs/<name>.md`, `/r/tone/llms.txt`, and `manifest.json` (including GitHub source URLs) stay 100% synced and verified.
5. Only update `registry/systems/brands/tone/SKILL.md` or `DESIGN.md` if core architectural rules or design redlines change (never hand-list components in `SKILL.md`).

### When adding or changing a `/system/$topic` specification
Update all four places together — missing `seo.ts` causes the Cloudflare Worker to return **404** in production:
1. `apps/web/src/components/system/system-topics.ts` (topic metadata & ordering) and `system-shell.tsx` (icon map if needed).
2. `apps/web/src/components/system/group-*.tsx` (interactive spec stage).
3. `apps/web/worker/routes/seo.ts` (`SYSTEM_TOPIC_SEO` whitelist & `/system` description count) and `apps/web/worker/index.test.ts`.
4. `registry/systems/brands/tone/SKILL.md` and `DESIGN.md` so downstream AI agents immediately inherit the new specification.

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

## 4. Verification & Deployment

- Format, typecheck, and lint: `pnpm fmt && pnpm typecheck && pnpm lint`
- Targeted tests: `pnpm vitest run apps/web/src/__tests__/tone-components.test.tsx apps/web/worker/index.test.ts`
- Build & deploy to Cloudflare: `pnpm deploy`
- After deploying, verify HTTP `200` on newly added routes, `/r/tone/*.json`, `/r/tone/docs/*.md`, and `/packs/tone/SKILL.md`.
