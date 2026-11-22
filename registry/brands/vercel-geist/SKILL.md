# Vercel Geist Monochrome Geometry — AI Coding Skill (`vercel-geist`)

Use this skill when building developer platforms, cloud dashboards, MDX/CLI documentation, or precision technical interfaces grounded in **Vercel's Geist Design System**: pure `#000000` / `#0a0a0a` dark-first monochrome geometry, structural `1px` **Crosshair Hairline Grids** (`+` corner vertices), the **10-step `--gst-gray-100..1000` scale**, zero blurry shadows in dark mode, and ultra-snappy `150ms` motion.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Dark-first monochrome architecture, live-measured 10-step neutral gray scale (`vercel.com/geist/colors`), semantic pill palette, `-0.05em` Geist typography, `150ms` motion specs, and anti-slop redlines.
2. `tokens.css` — All `--gst-*` light (`:root`) and dark (`.dark`) tokens, `.gst-hairline-card`, `.gst-grid-surface`, `.gst-dashed-frame`, `.gst-btn-snap`, and `@keyframes gst-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 10-step neutral scale, crosshair grid builder, status pills, 1.5px icons, 150ms motion lab | `primitives.tsx` | `<GeistCrosshairFrame>`, `<GeistButton>`, `<GeistStatusPill>`, `<GeistIcon>`, interactive 10-step gray contrast inspector, live crosshair grid builder, and 4-track 150ms motion lab |
| Developer cloud hero, crosshair grid architecture, live deployment preview | `examples/landing.tsx` | Full architectural `1px` hairline grid with `+` corner crosshairs, live interactive branch Deployment Previewer (triggers simulated edge deploy), and monochrome CLI install strip |
| Cloud deployment dashboard, build logs, edge telemetry & domain table | `examples/workspace.tsx` | Edge telemetry KPI strip (`1h/24h/7d`), branch deployment list with `Ready / Building / Error` pills, live clickable build log viewer, and SSL/DNS domain routing table |
| MDX developer docs, interactive CLI copy bar, multi-SDK tabs & edge header tester | `examples/content-or-chat.tsx` | Docs tree + crisp prose, `pnpm/npm/yarn/bun` CLI copy widget, Edge Middleware / Route / Config SDK tabs, and live geo-region HTTP response header simulator |
| Scoped environment variables manager & Passkey / Git SSO authentication | `examples/auth-and-settings.tsx` | Encrypted `.env` table with `Production/Preview/Dev` scopes, secret reveal toggle, inline Add Variable form, paired with monochrome Passkey & Git SSO sign-in |

---

## Step 3: Non-Negotiable Geist Execution Rules

1. **Zero Blurry Shadows in Dark Mode**: Separate dark surfaces strictly via `#000000` (`--gst-bg-200`) -> `#0a0a0a` (`--gst-bg-100`) -> `#1a1a1a` (`--gst-gray-100`) and `1px` hairline rings (`--gst-shadow-card`).
2. **Use Structural Crosshair Grids Intentionally**: Anchor hero sections and feature bands with `1px` solid/dashed guide borders (`--gst-guide-color`) and corner `+` crosshairs (`--gst-cross-color`).
3. **Keep Chrome 95% Monochrome**: Use `--gst-gray-1000` inverted primary buttons (`#ededed` on `#0a0a0a` dark; `#171717` on `#ffffff` light) and restrict `#0070f3` / Emerald / Amber / Crimson strictly to semantic status pills, status dots, and syntax highlights.
4. **Enforce `150ms` Snappy Timing & `1.5px` Icons**: Pair `cubic-bezier(0.4, 0, 0.2, 1)` (`150ms`) transitions with calibrated `1.5px` `GeistIcon` strokes and `Geist` + `Geist Mono` + `Noto Sans SC` typography.
5. **Keep All Assets Clean-Room**: Use `ApexApertureMark` and fictional cloud names (`Apex Edge`, `Strata Cloud`) — never copy Vercel's triangle logo.
