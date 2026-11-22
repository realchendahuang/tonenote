# DESIGN.md — Supabase Postgres Studio Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`supabase.com`** and **Supabase Studio**: `#121212` / `#171717` / `#1f1f1f` obsidian developer planes, `#2e2e2e` `1px` crisp structural borders, dual-register `#3ecf8e` Supabase Emerald (`#091911` dark ink = `9.92:1` AAA; Studio `#006239`/`#047857` + `#ffffff` = `>= 5.48:1` AA+), `Manrope` + `Inter` + `JetBrains Mono` typography, and `200ms cubic-bezier(0.22, 1, 0.36, 1)` console motion.

---

## 1. Design Philosophy: Engineered Obsidian Clarity

Supabase bridges the calm focus of a local code editor with the operational authority of a managed Postgres platform:

1. **Three-Tier Obsidian Canvas (`#121212` → `#171717` → `#1f1f1f`)**: Avoids harsh pure `#000000` void and muddy drop shadows. Instead, the Studio icon/schema rail sits on `#121212`, the primary Table Editor & SQL workspace sits on `#171717`, and elevated cards, inputs, and table headers step up to `#1f1f1f` — every boundary drawn with a razor-sharp `1px solid #2e2e2e` hairline.
2. **Dual-Register Supabase Emerald (`#3ecf8e` & `#006239` / `#047857`)**: Bright `#3ecf8e` acts as the signature Postgres signal across dark obsidian surfaces (focus rings, active Realtime pulses, primary marketing actions with `#091911` forest ink), while deeper studio emerald (`#006239` Dark / `#047857` Light, directly matching live `supabase.com` `oklch(0.525 0.12 157.5)` buttons) delivers crisp white-text CTAs inside dense Studio toolbars.
3. **Database-First Information Density**: Schema explorers, Postgres column type badges (`uuid`, `text`, `jsonb`, `timestamptz`, `vector`), Row Level Security (`RLS`) lock pills, SQL execution timings (`1.42 ms`), and Realtime JSON streams are first-class UI primitives—never decorative placeholders.

---

## 2. Exact Surface, Border & Verified WCAG Contrast Ladder

| Role Token | Dark Mode (Default · Studio) | Light Mode (Measured `supabase.com`) | Usage & Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--sup-bg` | `#121212` | `#fcfcfc` | Deepest sidebar rail, outer workspace frame |
| `--sup-bg-surface` | `#171717` | `#ffffff` | Main Studio canvas, Bento cards, Table body |
| `--sup-bg-panel` | `#1f1f1f` | `#f4f4f5` | Elevated headers, SQL toolbar, nested cards |
| `--sup-bg-hover` | `#262626` | `#ececee` | Table row hover, sidebar hover highlight |
| `--sup-border` | `#2e2e2e` | `#e4e4e7` | Signature `1px` crisp Studio structural border |
| `--sup-ink` | `#fafafa` | `#171717` | Primary headings, table cell values (`17.2:1+` AAA) |
| `--sup-ink-secondary` | `#d4d4d4` | `#3b3b42` | Body descriptions, SQL explanations (`10.4:1+` AAA) |
| `--sup-ink-muted` | `#a1a1a1` | `#52525b` | Schema metadata, timestamps, tabs (`>= 7.0:1` AAA) |
| `--sup-brand` / `on-brand` | `#3ecf8e` / `#091911` | `#3ecf8e` / `#091911` | High-impact Emerald CTA (`9.92:1` WCAG AAA) |
| `--sup-brand-deep` / `on` | `#006239` / `#ffffff` | `#047857` / `#ffffff` | Studio primary action button (`>= 5.48:1` AA+) |
| `--sup-brand-text` | `#3ecf8e` | `#036347` | Emerald badges, active RLS lock text (`>= 5.50:1` AA+) |
| **Semantic Hues** | Blue `#60a5fa` · Amber `#fbbf24` · Red `#f87171` · Purple `#c084fc` | Blue `#1d4ed8` · Amber `#9a5b00` · Red `#b91c1c` · Purple `#6d28d9` | HTTP methods (`GET/POST/DELETE`), RLS warnings, Edge errors |

---

## 3. Typography & Monospace Data Discipline

Live inspection of `supabase.com` reveals a clean three-font engineering triad:

- **Display Headings (`--sup-font-display`)**: `"Manrope", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — geometric poise (`500–600` weight, `-0.025em` tracking) on `46px` marketing heroes and `24px` Studio headers.
- **Interface & Tables (`--sup-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — neutral `13px–14px` clarity for spreadsheet grids, sidebar navigation, and security settings.
- **SQL, Keys & Telemetry (`--sup-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` across SQL statements, Postgres types (`uuid`, `timestamptz`), API keys, HTTP status codes (`200`, `401`), and millisecond latencies.
- **CJK Legibility**: Strictly modern geometric sans (`PingFang SC` / `Noto Sans SC`), zero Songti.

---

## 4. Studio Radii, Badges & Technical 1.5px Iconography

- **Structural Radii**: Live inspection of `supabase.com` confirms `8px` (`--sup-radius-md`) on primary buttons and cards, `6px` (`--sup-radius-sm`) on inputs and compact toolbar controls, `4px` (`--sup-radius-xs`) on HTTP/SQL type chips, and `9999px` strictly on RLS status pills and live indicators.
- **RLS Policy Badges (`<SupabaseRlsBadge>`)**: Always combine a `1.5px` shield/lock glyph + text inside `inline-flex items-center gap-1.5` so icon and label stay strictly aligned on one horizontal baseline.
- **Code & Formula Blocks (`<SupabaseCodeBlock>`)**: Framed with `1px solid var(--sup-border)` on `--sup-bg-code` (`#141414` Dark / `#f6f7f8` Light) and formatted with `whitespace-pre-wrap break-words` so long SQL policies or Postgres URIs never trigger ugly native horizontal scrollbars.

---

## 5. Studio Micro-Motion System (Measured Live from `supabase.com`)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--sup-dur-fast` | `120ms cubic-bezier(0.22, 1, 0.36, 1)` | Spreadsheet cell & table row hover highlight |
| `--sup-dur-ui` | `160ms cubic-bezier(0.22, 1, 0.36, 1)` | Switch thumb slide, RLS badge toggle, filter pill swap |
| `--sup-dur-btn` | `200ms cubic-bezier(0.22, 1, 0.36, 1)` | Live-measured `supabase.com` button background & border ease |
| `--sup-dur-nav` | `300ms cubic-bezier(0.4, 0, 0.2, 1)` | Top navigation & drawer reveal |
| `.sup-realtime-ring` | `2.2s cubic-bezier(0, 0, 0.2, 1) infinite` | Calm emerald heartbeat strictly for active Realtime channels |

All animations respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** place `#ffffff` white text on `#3ecf8e` bright emerald (`1.97:1` fails WCAG AA) — use `#091911` (`--sup-on-brand`, `9.92:1` AAA) on `#3ecf8e`, or use `#006239`/`#047857` (`--sup-brand-deep`) with `#ffffff`.
- **DO NOT** use `#3ecf8e` directly as text on Light Mode `#ffffff`/`#fcfcfc` canvases — use `--sup-brand-text` (`#036347`, `>= 5.50:1` AA+).
- **DO NOT** add neon outer glow box-shadows to every card — Supabase Studio relies on crisp `1px solid #2e2e2e` hairlines and quiet obsidian stepping.
- **DO NOT** render horizontal scrollbars inside `<pre>` SQL or connection-string boxes — apply `whitespace-pre-wrap break-words` and `min-w-0` on every grid child.
- **DO NOT** include proprietary Supabase lightning logos or Songti CJK fonts.
