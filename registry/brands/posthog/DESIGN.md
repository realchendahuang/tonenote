# DESIGN.md — PostHog Playful Dev Analytics & Technical Paper System (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`posthog.com`** (180+ measured CSS variables including `#f3f4ef` / `#e5e7e0` warm technical paper tokens, `#f54e00` Signal Orange, `#f9bd2b` Blueprint Yellow, `8px` card and `6px 6px 0 0` OS tab radii, `0.15s cubic-bezier(0.4, 0, 0.2, 1)` transitions, and live `--data-color-1..6` chart hues). All brand marks (`HogStack`) and telemetry workspaces are clean-room open-source assets.

---

## 1. Philosophy: Warm Technical Paper Against Dark-Mode SaaS Monotony

Almost every modern developer tool defaults to dark obsidian gradients and glowing purple cards. PostHog deliberately breaks that sameness by combining **warm drafting-paper legibility**, **mechanical hardware tactility**, and **playful OS-window ergonomics**:

1. **Warm Technical Paper (`#f3f4ef` / `#e5e7e0` / `#fdfdf8`)**: Light Mode replaces sterile `#ffffff` glare with warm cream-gray paper (`#f3f4ef`), recessed OS desktop chrome (`#e5e7e0`), crisp `#fdfdf8` document windows, and dense `#151515` carbon ink. Dark Mode shifts cleanly into PostHog 3000 terminal charcoal (`#151515` canvas, `#1d1f27` elevated windows).
2. **Tactile `2px` Bottom-Shadow Technical Buttons**: Every primary and secondary control rests on a crisp `1px` border plus a solid `0 2px 0` mechanical bottom shadow (`#bfbfb8` on paper, `#b88208` on Blueprint Yellow, `#8f2b00` on Signal Orange). Hovering lifts `-1px`; clicking depresses `translateY(2px)` and flattens the bottom shadow to `0`, rewarding every click with physical precision.
3. **Playful OS-Window Framing & Radical Honesty**: Analytics modules live inside tabbed desktop windows (`6px 6px 0 0` tab geometry, traffic window dots, live breadcrumb path `hogstack.os / analytics / funnels`), paired with candid, no-fluff engineering copy.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role | Light Mode (`:root`) | Dark Mode (`.dark`) | Verified Contrast & Usage |
| :--- | :--- | :--- | :--- |
| **Warm Paper Canvas** | `#f3f4ef` (`--phg-bg`) | `#151515` | Primary page & workspace backdrop |
| **OS Chrome / Recessed** | `#e5e7e0` (`--phg-bg-chrome`) | `#232630` | Window titlebars, inactive tabs, filter rails |
| **Elevated Window Card** | `#fdfdf8` (`--phg-bg-card`) | `#1d1f27` | Active OS window bodies, funnel charts, flag panels |
| **Primary Carbon Ink** | `#151515` (`--phg-ink`) | `#f3f4ef` | Headlines, table values, button labels (`16.8:1`!) |
| **Secondary / Muted Ink** | `#43453e` / `#585a51` | `#d2d4cc` / `#b5b8ae` | Body prose & metadata (`>= 5.4:1` across Light & Dark) |
| **Blueprint Yellow CTA** | `#f9bd2b` (`ink #151515`) | `#f9bd2b` (`ink #151515`) | Primary CTA buttons & highlight tags (**`10.7:1` AAA**) |
| **Signal Orange Accent** | `#f54e00` / Button `#c93f00` (`#ffffff` ink `5.01:1`) | `#ff6a26` / Ink `#ff844b` (`7.3:1`) | Hover highlights, active markers, orange AA CTA (`#b53800` text on light paper = `5.3:1`) |
| **Tactile Border & Lip** | `#bfbfb8` (`--phg-border`) | `#3a3e4d` / Lip `#0b0c10` | `1px` structural rules and `0 2px 0` mechanical shadows |
| **Measured Data Spectrum** | Blue `#1490e8` · Green `#2f9e44` · Purple `#6d4fff` · Red `#d9383a` | Calibrated luminous inks (`>= 6:1`) | Funnels, feature flags, session replay console badges |

---

## 3. Signature Tactile `2px` Button Mechanics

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

- **Paper Technical Button**: `#fdfdf8` fill, `#151515` ink, `1px solid #bfbfb8`, `0 2px 0 #bfbfb8`.
- **Blueprint Yellow Primary CTA**: `#f9bd2b` fill, `#151515` ink (`10.7:1`), `1px solid #b88208`, `0 2px 0 #b88208`.
- **Signal Orange Alert/Deploy CTA**: `#c93f00` fill, `#ffffff` ink (`5.01:1` AA), `1px solid #8f2b00`, `0 2px 0 #8f2b00`.

---

## 4. Typography & Monospace Engineering Discipline

- **Display Headings (`--phg-font-display`)**: `"Plus Jakarta Sans", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — bold `700–800` weight, tight `-0.025em` tracking, zero Songti fallback on Simplified Chinese.
- **Technical UI & Docs (`--phg-font-sans`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — engineered for dense product analytics tables, candid docs, and long-form engineering notes.
- **HogQL & Telemetry Mono (`--phg-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used for SQL queries, `$pageview` event names, flag keys (`new-hogql-autocomplete`), and SDK JSON configs.
- **Tabular Telemetry (`.phg-tabular`)**: Applied on every funnel percentage, rollout slider readout, replay timestamp (`00:14.2`), and pricing calculation.

---

## 5. Motion Choreography (Live-Measured `posthog.com`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--phg-dur-press` | `90ms cubic-bezier(0.2, 0, 0, 1)` | Tactile `2px` downward button depression & bottom-shadow collapse |
| `--phg-dur-snap` | `150ms cubic-bezier(0.4, 0, 0.2, 1)` | Live-measured `posthog.com` button, link & tab color transitions |
| `--phg-dur-panel` | `220ms cubic-bezier(0.2, 0, 0, 1)` | OS window tab panel switch & query result reveal |
| `--phg-dur-chart` | `300ms cubic-bezier(0.4, 0, 0.2, 1)` | Funnel cohort bar width & rollout percentage bar transitions |

All animations respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use glossy SaaS blur gradients, purple neon glows, or floating frosted glass cards — PostHog is built from **warm matte paper, crisp `1px` lines, and solid `2px` bottom shadows**.
- **DO NOT** put white text on Blueprint Yellow (`#f9bd2b`) or light gray text on Signal Orange (`#f54e00`) — always use `#151515` on yellow (`10.7:1`) and `#ffffff` on calibrated `#c93f00` (`5.01:1`).
- **DO NOT** write bland corporate marketing fluff — keep UI labels, docs, and callouts direct, witty, and grounded in honest engineering tradeoffs.
- **DO NOT** fall back Simplified Chinese text to Songti serif.
