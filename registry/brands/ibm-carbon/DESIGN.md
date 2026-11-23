# DESIGN.md — IBM Carbon Design System & Carbon for AI (Enterprise Precision Spec)

> Unofficial clean-room study grounded in **`@carbon/themes` v11** (official `white`, `g10`, `g90`, and `g100` themes), **`@carbon/motion`**, live **`carbondesignsystem.com`** inspection (strict `0px` border-radius discipline and `70ms` / `110ms` / `150ms` `cubic-bezier(0.2, 0, 0.38, 0.9)` transitions), and **Carbon for AI (`AILabel`)**.

---

## 1. Enterprise Precision Philosophy: 0px Geometry & The 2x Grid

IBM Carbon rejects decorative softness in favor of architectural legibility built for high-stakes enterprise consoles, cloud infrastructure, financial ledgers, and AI governance platforms:

1. **Strict `0px` Sharp Corners (`--cbn-radius: 0px`)**: Buttons, inputs, search bars, data tables, modals, notifications, tiles, skeletons, and AI explainability popovers maintain uncompromising `0px` corners. Only operational status tags (`CarbonTag`) and horizontal toggle switches (`CarbonToggle`) use pill radii so status indicators separate instantly from structural chrome.
2. **2x Grid Cadence (`8px` Mini-Unit / `16px` Base Module)**: Every layout aligns to an 8px baseline and a 16-column responsive 2x Grid (`16px` narrow / `32px` standard / `1px` condensed gutters). Adjacent feature tiles lock edge-to-edge along `1px` structural hairlines rather than floating as detached rounded bubbles.
3. **Asymmetric Action Buttons**: Primary and secondary Carbon buttons align copy to the left and anchor directional icons (`ArrowRight`, `Add`, `Download`) to the right edge—creating immediate visual scanning vectors across dense enterprise toolbars.
4. **Persistent 48px Dark UI Shell (`#161616`)**: Even in Light Theme applications, the global enterprise navigation header stays anchored in Carbon Gray 100 (`#161616`, `--cbn-shell-bg`) with `#393939` (`--cbn-shell-border`) dividers, giving operators an unmistakable spatial ceiling above high-density content.

---

## 2. Four Official Themes & Shadowless Surface Ladder (`@carbon/themes` v11)

Instead of soft drop shadows, Carbon ships **four official themes** (`White`, `Gray 10`, `Gray 90`, `Gray 100`) that express depth via calibrated neutral steps. In Light themes (`White` & `Gray 10`), nested layers alternate between `#ffffff` and `#f4f4f4` while table headers and progress tracks sit on `--cbn-layer-accent-01` (`#e0e0e0`). In Dark themes (`Gray 90` & `Gray 100`), layers step monotonically brighter as depth increases.

| Layer / Semantic Token | White (`:root`) | Gray 10 (`.cbn-theme-g10`) | Gray 90 (`.cbn-theme-g90`) | Gray 100 (`.dark` / `.cbn-theme-g100`) | Operational Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`--cbn-bg`** | `#ffffff` | `#f4f4f4` | `#262626` | `#161616` | Primary page canvas and console root |
| **`--cbn-layer-01`** | `#f4f4f4` | `#ffffff` | `#393939` | `#262626` | First-level cards, KPI tiles, DataTable body, side rail |
| **`--cbn-layer-02`** | `#ffffff` | `#f4f4f4` | `#525252` | `#393939` | Expanded detail rows, drawers, contained tab panels |
| **`--cbn-layer-03`** | `#f4f4f4` | `#ffffff` | `#6f6f6f` | `#525252` | Third-level nested containers (alternates in Light) |
| **`--cbn-layer-hover-01` / `02`** | `#e8e8e8` | `#e8e8e8` | `#474747` / `#636363` | `#333333` / `#474747` | Table row and clickable tile hover washes |
| **`--cbn-layer-accent-01`** | `#e0e0e0` | `#e0e0e0` | `#525252` | `#393939` | DataTable header bands, skeleton fills, gauge tracks |
| **`--cbn-blue-60`** | `#0f62fe` | `#0f62fe` | `#0f62fe` | `#0f62fe` | Primary CTA, batch bar, active tab & rail indicator |
| **`--cbn-focus`** | `#0f62fe` + `#ffffff` | `#0f62fe` + `#ffffff` | `#ffffff` + `#161616` | `#ffffff` + `#161616` | 2px high-visibility inset keyboard focus ring |

### Operational Semantic Colors
- **Error / Critical**: `--cbn-support-error` — `#da1e28` (White / Gray 10), `#ff8389` (Gray 90), `#fa4d56` (Gray 100)
- **Success / Healthy**: `--cbn-support-success` — `#24a148` (White / Gray 10), `#42be65` (Gray 90 / Gray 100)
- **Warning / Degraded**: `--cbn-support-warning` — `#f1c21b` (paired with dark `#483700` / `#8e6a00` ink on light surfaces)
- **Informational**: `--cbn-support-info` — `#0043ce` (White / Gray 10), `#4589ff` (Gray 90 / Gray 100)

---

## 3. Carbon for AI: `AILabel` & Explainable Intelligence

> Note: Carbon v11 deprecated the legacy `AISlug` name and standardized the official component as **`AILabel`** (`CarbonAiLabel` / `--cbn-ai-label-*` / `.cbn-ai-label-btn`).

1. **Gradient Shimmer Border & Blue Aura Wash (`.cbn-ai-surface`)**: AI-powered containers combine a `1.5px` linear gradient border (`--cbn-ai-border-start: rgba(166,200,255,0.72)` → `--cbn-ai-border-end: #78a9ff`) with a subtle bottom-up inner aura shadow (`--cbn-ai-inner-shadow`) anchored in IBM Blue 50 (`#4589ff`).
2. **Interactive `AILabel` Badge (`CarbonAiLabel`)**: Every AI-assisted forecast, runbook summary, or anomaly diagnosis carries a sharp `0px` `AI` badge at its top-right perimeter.
3. **In-Context Explainability Popover**: Clicking the `AILabel` opens a structured explainability sheet detailing **Model Name & Version**, **Grounded Confidence Score**, **Cited Source Chunks**, and a deterministic **Revert to manual** action—turning probabilistic output into accountable enterprise software.

---

## 4. Typography: IBM Plex Sans + IBM Plex Mono + Modern CJK

- **Latin Sans & Display**: `"IBM Plex Sans"` — pairs expressive Light (`300`) large display headlines (`36px–48px`, tight `1.14` leading) with compact `14px` Regular (`400`) and Semibold (`600`) enterprise UI labels.
- **Monospace Telemetry**: `"IBM Plex Mono"` with `font-variant-numeric: tabular-nums` across latencies, cluster IDs, audit SHAs, API keys, and CLI documentation tabs.
- **CJK Safety Rule**: Append `"PingFang SC", "Noto Sans SC", "Microsoft YaHei"` to `--cbn-font-sans` so Chinese enterprise copy stays razor-sharp alongside IBM Plex Sans—never falling back to jagged legacy Songti.

---

## 5. Dual-Track Deterministic Motion & Boundary States (`@carbon/motion`)

Carbon classifies motion into **Productive** (efficient task work) and **Expressive** (high-importance structural shifts), with **zero spring bounce**:

| Token | Duration | Curve | Enterprise Usage |
| :--- | :--- | :--- | :--- |
| `--cbn-dur-fast-01` | `70ms` | Productive Standard `cubic-bezier(0.2, 0, 0.38, 0.9)` | Buttons, checkboxes, toggle switches, AILabel hover |
| `--cbn-dur-fast-02` | `110ms` | Productive Standard `cubic-bezier(0.2, 0, 0.38, 0.9)` | Table row hover washes, focus states, tab selection |
| `--cbn-dur-moderate-01` | `150ms` | Productive Entrance `cubic-bezier(0, 0, 0.38, 0.9)` | Accordion/table row expansion, AI explainability popover |
| `--cbn-dur-moderate-02` | `240ms` | Expressive Entrance `cubic-bezier(0, 0, 0.3, 1)` | Documentation drawers, notification toast arrival |
| `--cbn-dur-slow-01` | `400ms` | Expressive Standard `cubic-bezier(0.4, 0.14, 0.3, 1)` | Large panel transitions, batch toolbar swaps |

### Boundary States Contract
- **Focus (`focus-visible`)**: `.cbn-focus` applies `2px solid var(--cbn-focus)` with `-2px` offset and a `3px` `--cbn-focus-inset` inner halo.
- **Loading**: `CarbonSpinner` (`.cbn-spinner`, `690ms linear infinite` Blue 60 arc), `CarbonButton` `loading` prop (`aria-busy="true"`), and sharp `0px` `CarbonSkeleton` (`.cbn-skeleton`) bars.
- **Validation Error**: `CarbonInput` sets `aria-invalid="true"`, swaps the bottom rule to `2px solid var(--cbn-support-error)`, and renders an inline `role="alert"` error message.

---

## 6. 1.5px Geometric Iconography & Anti-Slop Redlines

- **Icon Grid**: Calibrated `1.5px` stroke width (`CarbonIcon` over `lucide-react`) across `16px` (buttons/tables), `20px` (48px UI shell/rails), `24px` (section headers), and `32px` (capability tiles).
- **DO NOT** round Carbon buttons, inputs, tables, cards, skeletons, or modals (`border-radius > 0px` breaks authentic Carbon discipline outside tags and toggle pills).
- **DO NOT** float enterprise cards with thick soft blur shadows—step surfaces cleanly across Layer 00 → 01 → 02 → 03 with `1px` `--cbn-border-subtle` borders.
- **DO NOT** mark AI outputs with generic purple/pink SaaS sparkles—use Carbon for AI's calibrated Blue 40/50 border gradient + clickable `AILabel` explainability popover.
- **DO NOT** add spring overshoot or hover-lift bounce to tables, buttons, or tiles.
