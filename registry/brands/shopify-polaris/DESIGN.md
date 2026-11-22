# DESIGN.md — Shopify Polaris Modern Commerce Admin System (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`shopify.dev/docs/api/polaris`** and **`@shopify/polaris-tokens` v13** (official bevel shadows, charcoal brand fills, 5-tone semantic surfaces, and motion easing). All merchant entities (`Kestrel Goods`), product SKUs, and order records are fictional clean-room assets.

---

## 1. Merchant Commerce Philosophy (Why Modern Polaris Feels Tactile & Calm)

Since the Polaris v12/v13 redesign, Shopify Admin moved away from teal-heavy chrome into an ultra-calm, tactile, near-monochrome workspace built for merchants who process hundreds of orders a day:

1. **Calm Stone Canvas (`#f1f1f1` Light / `#1a1a1a` Dark)**: A soft neutral stone backdrop immediately quiets visual noise so product photography, fulfillment badges, and currency totals naturally float to the foreground.
2. **Pure Elevated Cards with Micro-Bevel Shadows**: Cards sit at `#ffffff` (`#242424` Dark) with `12px` radii (`--pol-radius-lg`) and Polaris's unmistakable **micro-bevel shadow** (`0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.06)`). Instead of heavy SaaS drop shadows, cards feel like finely milled matte cardstock resting on a desk.
3. **Tactile Charcoal Primary Button (`#303030`)**: Primary actions use rich `#303030` Dark Charcoal (`#f1f1f1` with `#1a1a1a` ink in Dark Admin) layered with a subtle top-down specular highlight gradient (`rgba(255,255,255,0.14)`) and crisp `inset 0 1px 0 rgba(255,255,255,0.22)` bevel — giving every "Fulfill items" or "Save product" click satisfying physical weight.
4. **Strict Semantic Color Discipline**: Color is earned, not decorative. Chrome remains neutral stone/charcoal while Status Tone Badges and Banners carry immediate operational meaning (`Success`, `Info`, `Attention`, `Warning`, `Critical`), with Commerce Emerald (`#008060`) reserved for storefront vitality and profit deltas.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role | Light Mode (`:root`) | Dark Mode (`.dark`) | Operational Usage |
| :--- | :--- | :--- | :--- |
| **Admin Canvas** | `#f1f1f1` (`--pol-bg`) | `#1a1a1a` | Page backdrop behind cards & tables |
| **Card Surface** | `#ffffff` (`--pol-surface`) | `#242424` | Cards, IndexTables, forms, drawers |
| **Secondary Surface** | `#f7f7f7` (`--pol-surface-secondary`) | `#2b2b2b` | Table headers, grouped rows, filter wells |
| **Primary Ink** | `#303030` / `#1a1a1a` | `#e3e3e3` / `#f7f7f7` | Headings, order numbers, currency figures |
| **Secondary Ink** | `#616161` (`--pol-ink-secondary`) | `#b5b5b5` | Metadata, SKU subtitles, helper copy |
| **Primary Brand Fill** | `#303030` (`ink #ffffff`) | `#f1f1f1` (`ink #1a1a1a`) | Tactile primary CTAs with specular sheen |
| **Admin Link & Focus** | `#005bd3` (`hover #004299`) | `#66aaff` (`hover #91c2ff`) | Links, active focus rings, order links |
| **Success Tone** | `#cdfed4` bg / `#014b40` ink | `rgba(4,123,93,0.24)` / `#8ef5cb` | Paid, Fulfilled, Active payout status |
| **Info Tone** | `#eaf4ff` bg / `#003a5a` ink | `rgba(0,124,180,0.24)` / `#9ed5ff` | Synced, In transit, Scheduled notices |
| **Attention Tone** | `#fff8db` bg / `#4f4700` ink | `rgba(184,138,0,0.22)` / `#ffe588` | Unfulfilled, Draft, Pending capture |
| **Warning Tone** | `#fff1e3` bg / `#5e4200` ink | `rgba(201,119,0,0.24)` / `#ffd494` | Low stock, Partial fulfillment, Tax review |
| **Critical Tone** | `#fee8eb` bg / `#8e0b21` ink | `rgba(199,10,36,0.26)` / `#ffb8c2` | Failed payment, Chargeback, Out of stock |

---

## 3. Polaris Micro-Bevel Shadow & Button Optics

Measured directly from `@shopify/polaris-tokens`:

- **Card Micro-Bevel (`--pol-shadow-bevel`)**: `0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.06)` — creates crisp top catch-light and subtle 1px bottom seating.
- **Primary Charcoal Button (`--pol-shadow-btn-primary`)**: Combines a top specular sheen gradient (`linear-gradient(180deg, rgba(255,255,255,0.14), transparent)`), inner top highlight (`inset 0 1px 0 rgba(255,255,255,0.22)`), and deep lower anchor (`inset 0 -1px 0 1px rgba(0,0,0,0.72)`).
- **Secondary White Button (`--pol-shadow-btn-secondary`)**: Crisp `#ffffff` fill with `inset 0 -1px 0 0 #b5b5b5` bottom edge and `inset 0 0 0 1px rgba(0,0,0,0.1)` perimeter; on `:active` it depresses into `--pol-shadow-btn-secondary-active` (`inset 0 2px 1px rgba(26,26,26,0.16)`).
- **Radii Discipline**: `6px` for compact badges and controls, `8px` for buttons, inputs, and inner tiles, `12px` for primary cards and IndexTables, `9999px` for Status Tone Pills.

---

## 4. Typography & Tabular Currency Precision

- **UI & Display (`--pol-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Compact, highly legible hierarchy (`20px–24px` page headings, `14px` card headings, `13px` IndexTable rows, `12px` metadata). **Zero Songti serif fallback on CJK**.
- **Commerce Monospace (`--pol-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` for SKU identifiers (`KST-DRIP-01`), order numbers (`#1048`), bank routing masks, and tax registration codes.
- **Mandatory `tabular-nums` (`.pol-tabular`)**: Every GMV KPI, order total, inventory unit count, tax rate, and conversion percentage enforces tabular numerals so columns align down to the cent.

---

## 5. Motion Choreography (Live `@shopify/polaris-tokens`)

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--pol-dur-50` | `50ms` | Immediate button press depression (`translateY(0.5px)` + inset shadow) |
| `--pol-dur-100` | `100ms` | Table row hover, button background/bevel transitions |
| `--pol-dur-150` | `150ms` | Filter tab switches, checkbox selection, toggle switches |
| `--pol-dur-200` | `200ms cubic-bezier(0.19, 0.91, 0.38, 1)` | Floating Batch Action bar entrance, Banner reveal, Inspector panels |
| `--pol-dur-300` | `300ms cubic-bezier(0.25, 0.1, 0.25, 1)` | Dismissing callout banners and collapsible sections |

Always respect `@media (prefers-reduced-motion: reduce)` by collapsing animations and transitions to `0.01ms`.

---

## 6. Iconography & Clean-Room Assets

- **Calibrated `1.75px` Stroke (`PolarisIcon` over `lucide-react`)**: Matches Polaris Icons' friendly `20px` optical grid (`14px` in badges, `16px` in buttons/tables, `18px` in navigation, `20px` in banners and card headers).
- **Clean-Room Commerce Mark (`PolarisBagMark`)**: Original geometric parcel-tag emblem using `#303030` charcoal and `#008060` emerald stitch; zero Shopify bag logos or trademarked imagery.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** flood admin surfaces with bright emerald primary buttons everywhere — modern Polaris reserves `#303030` Charcoal for primary admin actions (`#f1f1f1` inverted in Dark Mode) and uses `#008060` Emerald sparingly for storefront/growth emphasis.
- **DO NOT** use blurry, oversized drop shadows on cards — stick to Polaris's tight micro-bevel shadows (`--pol-shadow-bevel`) and crisp `1px` structural dividers.
- **DO NOT** render order totals, inventory quantities, or tax breakdowns without `.pol-tabular` (`tabular-nums`).
- **DO NOT** allow `<pre>` blocks, IndexTables, or sidebar columns to expand past `390px` mobile viewports — always pair `min-w-0` on grid children with `overflow-x-auto` table wrappers.
