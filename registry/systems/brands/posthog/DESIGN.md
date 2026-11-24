# DESIGN.md — PostHog Lemon UI & Technical Paper System (2026 Full-Spec)

> Unofficial clean-room study aligned with **PostHog 3000 / Lemon UI**, official PostHog Brand Assets (`posthog.com/handbook/brand/assets`), and live `posthog.com` telemetry (`#eeefe9` Lemon UI canvas, `#f3f4ef` warm paper, `#e5e7e0` OS chrome, official primary triad `#1d4aff` PostHog Blue / `#f54e00` PostHog Orange / `#f9bd2b` PostHog Yellow, `8px` card and `6px 6px 0 0` OS tab radii, `150ms cubic-bezier(0.4, 0, 0.2, 1)` transitions). All brand marks (`HogStack`) and telemetry workspaces are clean-room open-source assets.

---

## 1. Philosophy: Lemon UI Warm Paper Against Dark-Mode SaaS Monotony

Almost every modern developer tool defaults to dark obsidian gradients and glowing purple cards. PostHog deliberately breaks that sameness by combining **Lemon UI warm drafting-paper legibility**, **mechanical hardware tactility**, and **playful OS-window ergonomics**:

1. **Official Lemon UI Canvas (`#eeefe9` / `#f3f4ef` / `#e5e7e0` / `#fdfdf8`)**: Light Mode (`official`) anchors product surfaces on Lemon UI warm canvas (`--phg-bg: #eeefe9`), marketing/paper highlights on `--phg-bg-paper: #f3f4ef`, recessed OS desktop chrome on `--phg-bg-chrome: #e5e7e0`, crisp `#fdfdf8` document windows, and dense `#151515` carbon ink. Dark Mode (`official`) shifts cleanly into PostHog 3000 terminal charcoal (`#151515` canvas, `#1d1f27` elevated windows).
2. **Tactile `2px` Bottom-Shadow Technical Buttons**: Every primary and secondary control rests on a crisp `1px` border plus a solid `0 2px 0` mechanical bottom shadow (`#bfbfb8` on paper, `#b88208` on PostHog Yellow, `#8f2b00` on PostHog Orange, `#8c1a1c` on Danger Red). Hovering lifts `-1px`; clicking depresses `translateY(2px)` and flattens the bottom shadow to `0`.
3. **Strict Brand-Triad vs. Error-Red Separation**: PostHog's official primary triad is **PostHog Blue `#1d4aff`**, **PostHog Orange `#f54e00`**, and **PostHog Yellow `#f9bd2b`**. Per official PostHog brand guidelines, **`#f54e00` PostHog Orange is STRICTLY for brand highlights, links, and brand CTAs — NEVER for errors, alerts, or exceptions**. All errors, destructive actions, and `$exception` indicators MUST use dedicated Danger Red (`--phg-red: #d9383a` light / `#ff5c61` dark).

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role             | Token                                                    | Light Mode (`:root`)                                             | Dark Mode (`.dark`)                         | Verified Contrast & Usage                                     |
| :------------------------ | :------------------------------------------------------- | :--------------------------------------------------------------- | :------------------------------------------ | :------------------------------------------------------------ |
| **Lemon UI Canvas**       | `--phg-bg`                                               | `#eeefe9`                                                        | `#151515`                                   | Primary app & workspace backdrop                              |
| **Warm Paper Alt**        | `--phg-bg-paper`                                         | `#f3f4ef`                                                        | `#191b22`                                   | Marketing warm paper / subtle panels                          |
| **OS Chrome / Recessed**  | `--phg-bg-chrome`                                        | `#e5e7e0`                                                        | `#232630`                                   | Window titlebars, inactive tabs, filter rails                 |
| **Elevated Window Card**  | `--phg-bg-card`                                          | `#fdfdf8`                                                        | `#1d1f27`                                   | Active OS window bodies, funnel charts, flag panels           |
| **Primary Carbon Ink**    | `--phg-ink`                                              | `#151515`                                                        | `#f3f4ef`                                   | Headlines, table values, button labels (`16.0:1`)             |
| **Secondary / Muted Ink** | `--phg-ink-secondary` / `--phg-ink-muted`                | `#43453e` / `#585a51`                                            | `#d2d4cc` / `#b5b8ae`                       | Body prose & metadata (`>= 5.5:1` across Light & Dark)        |
| **PostHog Yellow CTA**    | `--phg-yellow`                                           | `#f9bd2b` (`--phg-ink-on-yellow: #151515`)                       | `#f9bd2b` (`#151515`)                       | Primary CTA buttons & highlight tags (**`10.7:1` AAA**)       |
| **PostHog Orange Accent** | `--phg-orange` / `--phg-orange-btn` / `--phg-orange-ink` | `#f54e00` / `#c93f00` (`#ffffff` `5.01:1`) / `#b53800` (`5.2:1`) | `#ff6a26` / `#c93f00` / `#ff844b` (`7.3:1`) | **Brand accent, links & brand CTAs ONLY — NEVER error/alert** |
| **PostHog Blue Primary**  | `--phg-blue` / `--phg-blue-ink`                          | `#1d4aff` (`5.28:1`) / `#163cd6` (`6.3:1`)                       | `#4f72ff` / `#94acff` (`7.5:1`)             | Official triad primary blue & first funnel series             |
| **Dedicated Danger Red**  | `--phg-red` / `--phg-red-btn` / `--phg-red-ink`          | `#d9383a` / `#c4282b` (`5.4:1`) / `#a81e20` (`6.4:1`)            | `#ff5c61` / `#c4282b` / `#ff9497`           | **Form errors, `$exception` badges & destructive actions**    |
| **Tactile Border & Lip**  | `--phg-border` / `--phg-btn-lip`                         | `#bfbfb8` / `#bfbfb8`                                            | `#3a3e4d` / `#0b0c10`                       | `1px` structural rules and `0 2px 0` mechanical shadows       |
| **Additional Data Hues**  | `--phg-green` / `--phg-purple`                           | `#2f9e44` / `#6d4fff`                                            | `#47c861` / `#8b73ff`                       | Ingestion health, feature flags, A/B experiments              |

---

## 3. Signature Tactile `2px` Button Mechanics & Boundary States

```css
/* Resting */
border: 1px solid var(--phg-border);
box-shadow: 0 2px 0 var(--phg-btn-lip);
transform: translateY(0);

/* Hover */
transform: translateY(-1px);

/* Active / Pressed */
transform: translateY(2px);
box-shadow: 0 0 0 transparent;
```

- **Paper Technical Button (`variant="paper"`)**: `var(--phg-bg-card)` fill, `var(--phg-ink)`, `1px solid var(--phg-border)`, `0 2px 0 var(--phg-btn-lip)`.
- **PostHog Yellow Primary CTA (`variant="yellow"`)**: `#f9bd2b` fill, `#151515` ink (`10.7:1`), `1px solid var(--phg-yellow-lip)`, `0 2px 0 var(--phg-yellow-lip)`.
- **PostHog Orange Brand CTA (`variant="orange"`)**: `#c93f00` fill, `#ffffff` ink (`5.01:1` AA), `1px solid var(--phg-orange-lip)`, `0 2px 0 var(--phg-orange-lip)` — strictly for brand/deploy highlights, **never error or deletion**.
- **Danger Red Destructive CTA (`variant="danger"`)**: `#c4282b` fill, `#ffffff` ink (`5.4:1` AA), `1px solid var(--phg-red-lip)`, `0 2px 0 var(--phg-red-lip)` — strictly for destructive actions (key revocation, project deletion).
- **Boundary States**: `<PostHogSpinner />` (`.phg-spinner`), `<PostHogSkeleton />` (`.phg-skeleton`), `<PostHogButton loading>` (`aria-busy` + disabled guard), form validation using `aria-invalid`, `role="alert"` and `--phg-red-ink` / `--phg-red-soft`, and keyboard `focus-visible:ring-2 focus-visible:ring-[var(--phg-blue)]` across all buttons, tabs, switches, and inputs.

---

## 4. Typography & Monospace Engineering Discipline

- **Playful Rounded Display (`--phg-font-display`)**: `"Fredoka", "Nunito", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — captures the soft rounded warmth of PostHog's proprietary `RoundHog` display headings while staying crisp across Latin and Simplified Chinese with zero Songti serif fallback.
- **Lemon UI & Engineering Docs (`--phg-font-sans`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — engineered for dense product analytics tables, candid docs, and long-form engineering handbooks.
- **HogQL & Telemetry Mono (`--phg-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used for SQL queries, `$pageview` event names, flag keys (`new-hogql-autocomplete`), and SDK JSON configs.
- **Tabular Telemetry (`.phg-tabular`)**: Applied on every funnel percentage, rollout slider readout, replay timestamp (`00:14.2`), and pricing calculation.

---

## 5. Motion Choreography (Live-Measured `posthog.com`)

| Token             | Value                                | Role                                                              |
| :---------------- | :----------------------------------- | :---------------------------------------------------------------- |
| `--phg-dur-press` | `90ms cubic-bezier(0.2, 0, 0, 1)`    | Tactile `2px` downward button depression & bottom-shadow collapse |
| `--phg-dur-snap`  | `150ms cubic-bezier(0.4, 0, 0.2, 1)` | Live-measured `posthog.com` button, link & tab color transitions  |
| `--phg-dur-panel` | `220ms cubic-bezier(0.2, 0, 0, 1)`   | OS window tab panel switch & query result reveal                  |
| `--phg-dur-chart` | `300ms cubic-bezier(0.4, 0, 0.2, 1)` | Funnel cohort bar width & rollout percentage bar transitions      |

All animations respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use PostHog Orange (`#f54e00` / `#c93f00`) for errors, validation failures, alerts, or `$exception` badges — official PostHog brand guidelines strictly reserve orange for brand accent/links/CTAs; errors MUST use Danger Red (`--phg-red`).
- **DO NOT** substitute cyan/sky blue (`#1490e8`) for official **PostHog Blue (`#1d4aff`)**.
- **DO NOT** use glossy SaaS blur gradients, purple neon glows, or sterile `#ffffff` backgrounds — Light Mode rests on Lemon UI `#eeefe9` / `#f3f4ef` warm paper with crisp `1px` lines and solid `2px` bottom shadows.
- **DO NOT** put white text on PostHog Yellow (`#f9bd2b`) — always pair with `#151515` (`10.7:1`).
- **DO NOT** leak CSS pixel/hex/token meta-copy into end-user example UI or fall back Simplified Chinese to Songti serif.
