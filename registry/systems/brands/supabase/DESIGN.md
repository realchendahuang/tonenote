# DESIGN.md — Supabase Postgres Studio Design System (Full-Spec)

> Unofficial clean-room study aligned with official **Supabase Brand Guidelines** (`supabase.com/brand-assets`) and **Supabase Studio**: `#121212` / `#171717` / `#1f1f1f` obsidian developer planes, `#2e2e2e` `1px` crisp structural borders, dual-register `#3ecf8e` Supabase Emerald (`#091911` dark ink = `9.92:1` AAA; Studio `#006239`/`#047857` + `#ffffff` = `>= 5.48:1` AA+), official `Circular` + `Inter` + `Source Code Pro` typographic lineage (mapped open-source to `Manrope` + `Inter` + `JetBrains Mono`), and `200ms cubic-bezier(0.22, 1, 0.36, 1)` console motion.

---

## 1. Design Philosophy: Engineered Obsidian Clarity

Supabase bridges the calm focus of a local code editor with the operational authority of a managed Postgres platform:

1. **Three-Tier Obsidian Canvas (`#121212` → `#171717` → `#1f1f1f`)**: Avoids harsh pure `#000000` void and muddy drop shadows. Instead, the Studio icon/schema rail sits on `#121212`, the primary Table Editor & SQL workspace sits on `#171717`, and elevated cards, inputs, and table headers step up to `#1f1f1f` — every boundary drawn with a razor-sharp `1px solid #2e2e2e` hairline. Both Dark Mode (default Studio) and Light Mode (`#fcfcfc` / `#ffffff`) are officially supported.
2. **Dual-Register Supabase Emerald (`#3ecf8e` & `#006239` / `#047857`)**: Bright `#3ecf8e` acts as the signature Postgres signal across dark obsidian surfaces (focus rings, active Realtime pulses, primary marketing actions with `#091911` forest ink), while deeper studio emerald (`#006239` Dark / `#047857` Light) delivers crisp white-text CTAs inside dense Studio toolbars.
3. **Database-First Information Density**: Schema explorers, Postgres column type badges (`uuid`, `text`, `jsonb`, `timestamptz`, `vector`), Row Level Security (`RLS`) lock pills, SQL execution timings (`1.42 ms`), and Realtime JSON streams are first-class UI primitives—never decorative placeholders.

---

## 2. Exact Surface, Border & Verified WCAG Contrast Ladder

| Role Token                                 | Dark Mode (Default · Official)                                                                      | Light Mode (Official)                                                                               | Usage & Verified Contrast                                   |
| :----------------------------------------- | :-------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- | :---------------------------------------------------------- |
| `--sup-bg`                                 | `#121212`                                                                                           | `#fcfcfc`                                                                                           | Deepest sidebar rail, outer workspace frame                 |
| `--sup-bg-surface`                         | `#171717`                                                                                           | `#ffffff`                                                                                           | Main Studio canvas, Bento cards, Table body                 |
| `--sup-bg-panel`                           | `#1f1f1f`                                                                                           | `#f4f4f5`                                                                                           | Elevated headers, SQL toolbar, nested cards                 |
| `--sup-bg-hover`                           | `#262626`                                                                                           | `#ececee`                                                                                           | Table row hover, sidebar hover highlight, `.sup-skeleton`   |
| `--sup-border`                             | `#2e2e2e`                                                                                           | `#e4e4e7`                                                                                           | Signature `1px` crisp Studio structural border              |
| `--sup-ink`                                | `#fafafa`                                                                                           | `#171717`                                                                                           | Primary headings, table cell values (`17.2:1+` AAA)         |
| `--sup-ink-secondary`                      | `#d4d4d4`                                                                                           | `#3b3b42`                                                                                           | Body descriptions, SQL explanations (`10.4:1+` AAA)         |
| `--sup-ink-muted`                          | `#a1a1a1`                                                                                           | `#52525b`                                                                                           | Schema metadata, timestamps, tabs (`>= 7.0:1` AAA)          |
| `--sup-brand` / `--sup-on-brand`           | `#3ecf8e` / `#091911`                                                                               | `#3ecf8e` / `#091911`                                                                               | High-impact Emerald CTA (`9.92:1` WCAG AAA)                 |
| `--sup-brand-deep` / `--sup-on-brand-deep` | `#006239` / `#ffffff`                                                                               | `#047857` / `#ffffff`                                                                               | Studio primary action button (`>= 5.48:1` AA+)              |
| `--sup-brand-text`                         | `#3ecf8e`                                                                                           | `#036347`                                                                                           | Emerald badges, active RLS lock text (`>= 5.50:1` AA+)      |
| **Semantic Hues**                          | `--sup-blue` `#60a5fa` · `--sup-amber` `#fbbf24` · `--sup-red` `#f87171` · `--sup-purple` `#c084fc` | `--sup-blue` `#1d4ed8` · `--sup-amber` `#9a5b00` · `--sup-red` `#b91c1c` · `--sup-purple` `#6d28d9` | HTTP methods (`GET/POST/DELETE`), RLS warnings, form errors |

---

## 3. Typography (`Circular` + `Inter` + `Source Code Pro` Lineage)

Supabase's official design system pairs a friendly geometric brand display face with crisp engineering legibility:

- **Brand Display (`--sup-font-display` / `.sup-display`)**: Official Supabase brand guidelines specify **`Circular`** (Lineto, proprietary) for flagship headings and brand communications. Our clean-room open-source stack maps this to `"Manrope", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` (`500–600` weight, `-0.025em` tracking), matching geometric circular poise without proprietary binaries.
- **Studio UI & Tables (`--sup-font-sans` / `.sup-root`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — neutral `13px–14px` clarity for spreadsheet grids, sidebar navigation, and security settings.
- **SQL, Keys & Telemetry (`--sup-font-mono` / `.sup-mono`)**: Official Supabase Studio and documentation specify **`Source Code Pro`**; our clean-room stack maps this to `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` across SQL statements, Postgres types (`uuid`, `timestamptz`), API keys, HTTP status codes (`200`, `401`), and millisecond latencies.
- **CJK Legibility**: Strictly modern geometric sans (`PingFang SC` / `Noto Sans SC`), zero Songti.

---

## 4. Studio Radii, Badges & Technical 1.5px Iconography

- **Structural Radii**: Compact Studio controls (`<SupabaseInput>`, table toolbars, segmented tabs) use `6px` (`--sup-radius-sm`); marketing primary buttons and architecture cards use `8px` (`--sup-radius-md`); HTTP/SQL type chips use `4px` (`--sup-radius-xs`); `9999px` pill radii are reserved for RLS status badges and live indicators.
- **RLS Policy Badges (`<SupabaseRlsBadge>`)**: Always combine a `1.5px` shield/lock glyph + text inside `inline-flex items-center gap-1.5` so icon and label align cleanly on one horizontal baseline.
- **Code & Formula Blocks (`<SupabaseCodeBlock>`)**: Framed with `1px solid var(--sup-border)` on `--sup-bg-code` (`#141414` Dark / `#f6f7f8` Light) and formatted with `whitespace-pre-wrap break-words` so long SQL policies or Postgres URIs never trigger horizontal scrollbars.

---

## 5. Studio Micro-Motion & Interactive Edge States

| Token / Class        | Value                                      | Role                                                                              |
| :------------------- | :----------------------------------------- | :-------------------------------------------------------------------------------- |
| `--sup-dur-fast`     | `120ms cubic-bezier(0.22, 1, 0.36, 1)`     | Spreadsheet cell & table row hover highlight (`.sup-row-hover`)                   |
| `--sup-dur-ui`       | `160ms cubic-bezier(0.22, 1, 0.36, 1)`     | Switch thumb slide, RLS badge toggle, filter pill swap                            |
| `--sup-dur-btn`      | `200ms cubic-bezier(0.22, 1, 0.36, 1)`     | Live-measured `supabase.com` button background & border ease (`.sup-interactive`) |
| `--sup-dur-nav`      | `300ms cubic-bezier(0.4, 0, 0.2, 1)`       | Top navigation & drawer reveal                                                    |
| `.sup-realtime-ring` | `2.2s cubic-bezier(0, 0, 0.2, 1) infinite` | Calm emerald heartbeat strictly for active Realtime channels                      |
| `.sup-skeleton`      | `1.6s` pulse on `--sup-bg-hover`           | Query/table loading placeholder rendered via `<SupabaseSkeleton>`                 |

### Core Edge States

- **`loading`**: `<SupabaseButton loading>` locks interaction (`aria-busy="true"`, `disabled`) and renders a crisp inline `Loader2` spinner without shifting height; pending query grids display `<SupabaseSkeleton>`.
- **`error`**: `<SupabaseInput error="...">` switches border to `var(--sup-red)`, sets `aria-invalid="true"`, and renders an accessible `role="alert"` message in `var(--sup-red)`.
- **`focus-visible`**: All interactive controls apply a `2px` `var(--sup-brand)` outline (`outline-offset: 2px`) on keyboard focus.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables `.sup-realtime-ring` and collapses transitions and `.sup-skeleton` animations to `0.01ms`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** place `#ffffff` white text on `#3ecf8e` bright emerald (`1.97:1` fails WCAG AA) — use `#091911` (`--sup-on-brand`, `9.92:1` AAA) on `#3ecf8e`, or use `#006239`/`#047857` (`--sup-brand-deep`) with `#ffffff`.
- **DO NOT** use `#3ecf8e` directly as text on Light Mode `#ffffff`/`#fcfcfc` canvases — use `--sup-brand-text` (`#036347`, `>= 5.50:1` AA+).
- **DO NOT** add neon outer glow box-shadows to every card — Supabase Studio relies on crisp `1px solid #2e2e2e` hairlines and quiet obsidian stepping.
- **DO NOT** render horizontal scrollbars inside `<pre>` SQL or connection-string boxes — apply `whitespace-pre-wrap break-words` and `min-w-0` on every grid child.
- **DO NOT** include proprietary Supabase lightning logos, binary `Circular` font files, or Songti CJK fonts.
