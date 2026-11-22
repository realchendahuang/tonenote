# DESIGN.md — IBM Carbon Design System & Carbon for AI (Enterprise Precision Spec)

> Unofficial clean-room study grounded in live inspection of **`carbondesignsystem.com`** (measured `#f4f4f4` / `#ffffff` / `#161616` / `#0f62fe` surfaces, strict `0px` border-radius discipline across interactive elements, and live `70ms` / `110ms` / `150ms` `cubic-bezier(0.2, 0, 0.38, 0.9)` transitions), **`@carbon/themes` v11**, **`@carbon/motion`**, and **Carbon for AI**.

---

## 1. Enterprise Precision Philosophy: 0px Geometry & The 2x Grid

IBM Carbon rejects decorative softness in favor of architectural legibility built for high-stakes enterprise consoles, cloud infrastructure, financial ledgers, and AI governance platforms:

1. **Strict `0px` Sharp Corners (`--cbn-radius: 0px`)**: Buttons, inputs, search bars, data tables, modals, notifications, tiles, and AI explainability popovers maintain uncompromising `0px` corners. Only operational status tags (`CarbonTag`) and horizontal toggle switches (`CarbonToggle`) use pill radii so status indicators separate instantly from structural chrome.
2. **2x Grid Cadence (`8px` Mini-Unit / `16px` Base Module)**: Every layout aligns to an 8px baseline and a 16-column responsive 2x Grid (`16px` narrow / `32px` standard / `1px` condensed gutters). Adjacent feature tiles lock edge-to-edge along `1px` structural hairlines rather than floating as detached rounded bubbles.
3. **Asymmetric Action Buttons**: Primary and secondary Carbon buttons align copy to the left and anchor directional icons (`ArrowRight`, `Add`, `Download`) to the right edge—creating immediate visual scanning vectors across dense enterprise toolbars.
4. **Persistent 48px Dark UI Shell (`#161616`)**: Even in Light Theme applications, the global enterprise navigation header stays anchored in Carbon Gray 100 (`#161616`) with `#393939` dividers, giving operators an unmistakable spatial ceiling above high-density content.

---

## 2. Four-Layer Surface System (Shadowless Hierarchy)

Instead of soft drop shadows, Carbon expresses depth through calibrated neutral steps that invert polarity between Light and Dark themes:

| Layer Token | Light Mode (White / g10) | Dark Mode (Gray 100) | Operational Usage |
| :--- | :--- | :--- | :--- |
| **`--cbn-bg`** (Canvas) | `#ffffff` (White) | `#161616` (Gray 100) | Primary page canvas and top-level workspace backdrop |
| **`--cbn-layer-01`** | `#f4f4f4` (Gray 10) | `#262626` (Gray 90) | First-level cards, KPI tiles, data table containers, side panels |
| **`--cbn-layer-02`** | `#ffffff` (White) | `#393939` (Gray 80) | Nested drawers, expanded data-table detail rows, embedded tabs |
| **`--cbn-layer-03`** | `#e0e0e0` (Gray 20) | `#525252` (Gray 70) | Third-level code blocks, recessed wells, nested sub-headers |
| **`--cbn-blue-60`** | `#0f62fe` (`hover #0353e9`) | `#0f62fe` (`hover #0353e9`) | Primary CTA, batch action bar, active tab underline, rail indicator |
| **`--cbn-focus`** | `#0f62fe` + `#ffffff` inset | `#ffffff` + `#161616` inset | 2px high-visibility keyboard focus ring on every interactive control |

### Operational Semantic Colors
- **Error / Critical**: Red 60 `#da1e28` (light) / Red 50 `#fa4d56` (dark)
- **Success / Healthy**: Green 50 `#24a148` (light) / Green 40 `#42be65` (dark)
- **Warning / Degraded**: Yellow 30 `#f1c21b` (paired with dark `#483700` / `#8e6a00` ink on light surfaces for WCAG AA+ readability)
- **Informational**: Blue 70 `#0043ce` (light) / Blue 50 `#4589ff` (dark)

---

## 3. Carbon for AI: Transparent & Explainable Intelligence

Rather than spraying whimsical purple gradients or anonymous sparkles onto enterprise interfaces, **Carbon for AI** establishes a sober, auditable visual grammar whenever generative or predictive AI touches a surface:

1. **Gradient Shimmer Border & Blue Aura Wash (`.cbn-ai-surface`)**: AI-powered containers combine a `1.5px` linear gradient border (`--cbn-ai-border-start: rgba(166,200,255,0.72)` → `--cbn-ai-border-end: #78a9ff`) with a subtle bottom-up inner aura shadow (`--cbn-ai-inner-shadow`) anchored in IBM Blue 50 (`#4589ff`).
2. **Interactive `AI` Slug Badge (`CarbonAiSlug`)**: Every AI-assisted forecast, runbook summary, or anomaly diagnosis carries a sharp `0px` `AI` badge at its top-right perimeter.
3. **In-Context Explainability Popover**: Clicking the `AI` slug opens a structured explainability sheet detailing **Model Name & Version**, **Grounded Confidence Score**, **Cited Source Chunks**, and a deterministic **Revert / Inspect Audit** action—turning black-box output into accountable enterprise software.

---

## 4. Typography: IBM Plex Sans + IBM Plex Mono + Modern CJK

- **Latin Sans & Display**: `"IBM Plex Sans"` — pairs expressive Light (`300`) large display headlines (`42px–56px`, tight `1.12` leading) with compact `14px` Regular (`400`) and Semibold (`600`) enterprise UI labels.
- **Monospace Telemetry**: `"IBM Plex Mono"` with `font-variant-numeric: tabular-nums` across latencies, cluster IDs, audit SHAs, API keys, and CLI documentation tabs.
- **CJK Safety Rule**: Append `"PingFang SC", "Noto Sans SC", "Microsoft YaHei"` to `--cbn-font-sans` so Chinese enterprise copy stays razor-sharp alongside IBM Plex Sans—never falling back to jagged legacy Songti.

---

## 5. Dual-Track Deterministic Motion (`@carbon/motion`)

Carbon classifies motion into **Productive** (efficient task work) and **Expressive** (high-importance structural shifts), with **zero spring bounce**:

| Token | Duration | Curve | Enterprise Usage |
| :--- | :--- | :--- | :--- |
| `--cbn-dur-fast-01` | `70ms` | Productive Standard `cubic-bezier(0.2, 0, 0.38, 0.9)` | Buttons, checkboxes, toggle switches, AI slug hover |
| `--cbn-dur-fast-02` | `110ms` | Productive Standard `cubic-bezier(0.2, 0, 0.38, 0.9)` | Table row hover washes, focus states, tab selection |
| `--cbn-dur-moderate-01` | `150ms` | Productive Entrance `cubic-bezier(0, 0, 0.38, 0.9)` | Accordion/table row expansion, AI explainability popover |
| `--cbn-dur-moderate-02` | `240ms` | Expressive Entrance `cubic-bezier(0, 0, 0.3, 1)` | Documentation drawers, notification toast arrival |
| `--cbn-dur-slow-01` | `400ms` | Expressive Standard `cubic-bezier(0.4, 0.14, 0.3, 1)` | Large panel transitions, batch toolbar swaps |

---

## 6. 1.5px Geometric Iconography & Anti-Slop Redlines

- **Icon Grid**: Calibrated `1.5px` stroke width (`CarbonIcon` over `lucide-react`) across `16px` (buttons/tables), `20px` (48px UI shell/rails), `24px` (section headers), and `32px` (capability tiles).
- **DO NOT** round Carbon buttons, inputs, tables, cards, or modals (`border-radius > 0px` breaks authentic Carbon discipline outside tags and toggle pills).
- **DO NOT** float enterprise cards with thick soft blur shadows—step surfaces cleanly across Layer 00 → 01 → 02 → 03 with `1px` `--cbn-border-subtle` borders.
- **DO NOT** mark AI outputs with generic purple/pink SaaS sparkles—use Carbon for AI's calibrated Blue 40/50 border gradient + clickable `AI` slug explainability popover.
- **DO NOT** add spring overshoot or hover-lift bounce to tables, buttons, or tiles.
