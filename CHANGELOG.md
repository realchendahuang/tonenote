# Changelog

All notable changes to **Tone UI** (`tonenote`) are documented in this file.

## Versioning & Deprecation Policy

- Tone UI follows **Semantic Versioning (SemVer)**:
  - **MAJOR**: Breaking component API changes or removed semantic CSS tokens (always shipped with a migration table).
  - **MINOR**: New components, semantic tokens, density modes, native bridge additions, or MCP audit capabilities.
  - **PATCH**: Visual craft refinements, accessibility fixes, contrast calibrations, and bug fixes.
- **Deprecation Window**: Deprecated tokens or component props remain functional with `@deprecated` compatibility aliases for at least **one full MINOR release cycle** before removal.

---

## [12.0.0] — Brand House Design System Architecture

### Added

- **Master Specification Blueprint**: Added [docs/05-brand-design-system-spec.md](docs/05-brand-design-system-spec.md) covering all 5 layers (Brand Identity, Visual Foundations, Interaction & Sensory, Accessibility & AI-Native UX, Patterns & Governance) with RFC 2119 `MUST` / `SHOULD` / `MAY` compliance levels.
- **Three-Tier Information Density (`[data-tone-density]`)**: Added `compact`, `default`, and `spacious` container-scoped rhythm overrides in `tokens.css`, W3C DTCG 2025.10 (`densityModes`), Figma Variables JSON, SwiftUI (`ToneTokens.Density`), Jetpack Compose (`ToneTokens.Density`), and WeChat Mini Program (`.tone-density-*`).
- **Responsive Breakpoints & Grid Gutter Tokens**: Added `--tone-bp-sm..2xl` (`640px`–`1536px`) and `--tone-grid-gutter` across CSS, DTCG, and native bridges.
- **Scoped Relative Font-Size Support**: Restored `[data-tone-font-size="13"|"14"|"15"|"16"]` recalculation for `--tone-text-*` ladders, plus `[dir="rtl"] .tone-rtl-flip` logical icon mirroring helper.
- **Unified Apple G² Brand House Emblem & Brand Kit**: Unified `ToneMark`, `ToneNoteMark`, `logo.svg`, `logo-dark.svg`, `logo-mono.svg`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`, `og-image.png`, and `site.webmanifest` around the letter-agnostic Apple G² continuous squircle mark.
- **System Specification Hub (5 Groups, 39 Single-Topic Interactive Specs)**: Replaced legacy `/foundations` and `/showcases` pages with `/system/$topic` (`apps/web/src/routes/system-page.tsx`), featuring live Brand Kit downloads, 10 Do / Don't contrast cards, Voice/Tone & `formatToneNumber` specimens, live Density switcher, Z-Index layering diagram, Iconography & 32-icon cross-platform mappings, 3-palette Data Viz showcase, 8-state interactive matrix, spatial page transitions spec (`transitions`), 5-layer accessibility/RTL resilience panel, and interactive Pattern Decision Trees.
- **Spatial Page & Route Transitions (`page-transition.tsx`, 82nd L1 Atomic Primitive)**: Added `TonePageTransition`, `useToneViewTransition`, `startToneViewTransition`, and `resolveToneNavDirection` with persistent navigation chrome anchoring (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`) and strict spatial timing budgets (`180ms` enter / `120ms` exit, `0px` sibling / `14px` hierarchical travel).
- **Global Theme Studio & Rich File Iconography**: Added `GlobalThemeStudio` for real-time canvas/accent switching across all pages and integrated `@react-symbols/icons` file-type iconography into `ToneTreeView`, `ToneFileDropzone`, and AI workbench components.
- **RFC 2119 MCP Compliance Auditor**: Upgraded `audit_ui_compliance` (`packages/core/src/audit.ts`) to inspect banned fonts (`Cal Sans`, Songti/Serif), heavy font weight bloat (`800–900`), primitive `--tone-neutral-*` leakage, unguarded `outline-none`, arbitrary giant z-index (`z-[999]+`), and layout glass spam with machine-actionable rule IDs and severity levels.

### Changed

- **Radix Sand × Flexoki 90/9/1 Palette**: Grounded neutral ground in Radix Sand 14-step (`#fdfdfc` Light / `#111110` Dark) with 6 calibrated Flexoki ink accents + OKLCH custom HEX derivation.
- **Locked Apple G² 5-Step Radii**: Unified all rectangular surfaces to `superellipse(1.75)` and `6 / 10 / 16 / 22 / 9999px` concentric radii, removing redundant radius/tint knobs.
- **Aligned Documentation**: Synchronized `README.md`, `DESIGN.md`, `SKILL.md`, and `pack.json` to the v12.0 Brand House specification.
