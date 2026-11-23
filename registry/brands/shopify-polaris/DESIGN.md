# DESIGN.md — Shopify Polaris Modern Commerce Admin System

> Unofficial clean-room study grounded in **`@shopify/polaris-tokens`** and **`shopify.dev/docs/api/polaris`** (official Light Admin tokens, micro-bevel shadows, charcoal brand fills, 5-tone semantic surfaces, and the transition to **Polaris Web Components**). All merchant entities (`Kestrel Goods`), product SKUs, and order records are fictional clean-room assets.

---

## 1. Merchant Commerce Philosophy & Polaris Web Components Evolution

Modern Shopify Polaris replaces the legacy v10 emerald-heavy chrome (`#008060` retired) with an ultra-calm, tactile, near-monochrome workspace built for merchants processing high-density orders and inventory:

1. **Calm Stone Canvas (`#f1f1f1` Light)**: A soft neutral stone backdrop quiets visual noise so product imagery, fulfillment badges, and tabular currency totals naturally float to the foreground.
2. **Pure Elevated Cards with Micro-Bevel Shadows**: Cards sit at `#ffffff` with `12px` radii (`--pol-radius-lg`) and Polaris's unmistakable **micro-bevel shadow** (`--pol-shadow-bevel`: `0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.06)`).
3. **Tactile Charcoal Primary Button (`#303030`)**: Primary admin actions use rich `#303030` Dark Charcoal layered with a subtle top specular sheen (`rgba(255,255,255,0.14)`) and crisp inner bevels. Current Polaris success/brand green (`#047b5d`, `--pol-emerald` / `--pol-success-fill`) is reserved strictly for positive commerce states and storefront checkout emphasis.
4. **Polaris Web Components Architecture**: Shopify is transitioning from the archived `@shopify/polaris` React library toward framework-agnostic **Polaris Web Components** (`<s-page>`, `<s-section>`, `<s-button>`, `<s-badge>`, `<s-banner>`, `<s-text-field>`) backed by the shared `@shopify/polaris-tokens` design-token layer. Our clean-room React primitives mirror those exact semantic surfaces, bevels, and accessibility contracts.

---

## 2. Exact Color Architecture & Dark Mode Provenance

> **Mode Provenance (`light: "official"`, `dark: "experimental"`)**: Shopify Admin ships Light Mode as its canonical merchant experience and does not provide a general merchant-facing dark mode. The `.dark` token set below is explicitly marked **experimental/extrapolated**, grounded in `@shopify/polaris-tokens`'s `.p-theme-dark-experimental` scale (`#1a1a1a` canvas, `#303030` cards, `#ffffff` inverted primary button, `#e3e3e3` ink).

| Semantic Role | Official Light (`:root`) | Experimental Dark (`.dark`) | Operational Usage |
| :--- | :--- | :--- | :--- |
| **Admin Canvas (`--pol-bg`)** | `#f1f1f1` | `#1a1a1a` | Page backdrop behind cards & tables |
| **Card Surface (`--pol-surface`)** | `#ffffff` | `#303030` | Cards, IndexTables, forms, drawers |
| **Secondary Surface (`--pol-surface-secondary`)** | `#f7f7f7` | `#262626` | Table headers, grouped rows, filter wells |
| **Primary Ink (`--pol-ink` / `--pol-ink-strong`)** | `#303030` / `#1a1a1a` | `#e3e3e3` / `#f7f7f7` | Headings, order numbers, currency figures |
| **Secondary Ink (`--pol-ink-secondary`)** | `#616161` | `#b5b5b5` | Metadata, SKU subtitles, helper copy |
| **Primary Brand Fill (`--pol-brand`)** | `#303030` (`ink #ffffff`) | `#ffffff` (`ink #1a1a1a`) | Tactile primary CTAs with specular sheen |
| **Commerce Green (`--pol-emerald` / `--pol-success-fill`)** | `#047b5d` | `#26b68c` (`btn #047b5d`) | Storefront checkout CTA, live webhook vitality |
| **Admin Link & Focus (`--pol-link` / `--pol-focus`)** | `#005bd3` (`hover #004299`) | `#66aaff` (`hover #91c2ff`) | Links, `2px` focus rings, order links |
| **Success Tone** | `#cdfed4` bg / `#014b40` ink | `rgba(4,123,93,0.26)` / `#8ef5cb` | Paid, Fulfilled, Active payout status |
| **Info Tone** | `#eaf4ff` bg / `#003a5a` ink | `rgba(0,124,180,0.24)` / `#9ed5ff` | Synced, In transit, Scheduled notices |
| **Attention Tone** | `#fff8db` bg / `#4f4700` ink | `rgba(184,138,0,0.22)` / `#ffe588` | Unfulfilled, Draft, Pending capture |
| **Warning Tone** | `#fff1e3` bg / `#5e4200` ink | `rgba(201,119,0,0.24)` / `#ffd494` | Low stock, Partial fulfillment, Tax review |
| **Critical Tone** | `#fee8eb` bg / `#8e0b21` ink | `rgba(199,10,36,0.26)` / `#ffb8c2` | Failed payment, Chargeback, Out of stock |

---

## 3. Polaris Micro-Bevel Shadow & Button Optics

Measured directly from `@shopify/polaris-tokens`:

- **Card Micro-Bevel (`--pol-shadow-bevel`)**: `0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.06)`.
- **Primary Charcoal Button (`--pol-shadow-btn-primary`)**: Combines `--pol-brand-sheen` top specular highlight, inner top highlight (`inset 0 1px 0 rgba(255,255,255,0.22)`), and deep lower anchor (`inset 0 -1px 0 1px rgba(0,0,0,0.72)`).
- **Secondary White Button (`--pol-shadow-btn-secondary`)**: Crisp `#ffffff` fill with `inset 0 -1px 0 0 #b5b5b5` bottom edge and `inset 0 0 0 1px rgba(0,0,0,0.1)` perimeter; on `:active` depresses into `--pol-shadow-btn-secondary-active`.
- **Radii Discipline**: `6px` (`--pol-radius-sm`) for compact badges/skeletons, `8px` (`--pol-radius-md`) for buttons/inputs, `12px` (`--pol-radius-lg`) for primary cards and IndexTables, `9999px` (`--pol-radius-full`) for Status Tone Pills.

---

## 4. Typography, Tabular Currency & Boundary States

- **UI & Display (`--pol-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` (zero Songti on CJK).
- **Commerce Monospace (`--pol-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` paired with `.pol-tabular` (`tabular-nums`) on all GMV totals, SKUs, tax rates, and unit counts.
- **Boundary States**:
  - **Focus-Visible**: `.pol-focus` / `.pol-btn:focus-visible` renders `2px solid var(--pol-focus)` (`outline-offset: 2px`).
  - **Loading**: `PolarisSpinner` (`.pol-spinner`), `PolarisButton` `loading` prop (`aria-busy="true"`), and `6px` `PolarisSkeleton` (`.pol-skeleton`).
  - **Validation Error**: `PolarisTextField` applies `aria-invalid="true"`, switches border to `var(--pol-critical-fill)`, and renders a `role="alert"` inline critical error message.

---

## 5. Motion Choreography (Live `@shopify/polaris-tokens`)

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--pol-dur-50` | `50ms` | Immediate button press depression (`translateY(0.5px)` + inset shadow) |
| `--pol-dur-100` | `100ms` | Table row hover, button background/bevel transitions |
| `--pol-dur-150` | `150ms` | Filter tab switches, checkbox selection, toggle switches |
| `--pol-dur-200` | `200ms cubic-bezier(0.19, 0.91, 0.38, 1)` | Batch Action bar entrance, Banner reveal, Inspector panels |
| `--pol-dur-300` | `300ms cubic-bezier(0.25, 0.1, 0.25, 1)` | Dismissing callout banners and collapsible sections |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** resurrect retired v10 green `#008060` — always use `#303030` Charcoal for primary admin actions and `#047b5d` (`--pol-emerald` / `--pol-success-fill`) for commerce green accents.
- **DO NOT** use blurry, oversized drop shadows on cards — stick to Polaris's tight micro-bevel shadows (`--pol-shadow-bevel`) and crisp `1px` structural dividers.
- **DO NOT** render order totals, inventory quantities, or tax breakdowns without `.pol-tabular` (`tabular-nums`).
- **DO NOT** use proprietary Shopify bag logos — use the clean-room `PolarisBagMark` parcel-tag emblem.
