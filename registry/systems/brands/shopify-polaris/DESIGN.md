# DESIGN.md — Shopify Polaris Modern Commerce Admin System

> Unofficial clean-room study grounded in **`@shopify/polaris-tokens`** and **`shopify.dev/docs/api/polaris`** (official Light Admin tokens, micro-bevel shadows, charcoal brand fills, 5-tone semantic surfaces, and the architectural evolution toward **Polaris Web Components**). All merchant entities (`Kestrel Goods`), product SKUs, and order records are fictional clean-room assets.

---

## 1. Philosophy & Visual Thesis: Calm Stone & Tactile Merchant Precision

Modern Shopify Polaris retired the legacy v10 emerald-heavy chrome (`#008060`) in favor of an ultra-calm, tactile, near-monochrome workspace built for merchants processing hundreds of orders, fulfillments, and SKU inventories every day:

1. **Calm Stone Canvas (`#f1f1f1` Light)**: A quiet neutral stone backdrop recedes completely so product photography, fulfillment badges, and tabular currency totals float naturally to the foreground without chromatic fatigue.
2. **Pure Elevated Cards with Micro-Bevel Shadows (`.pol-card`)**: Cards rest at `#ffffff` with `12px` radii (`--pol-radius-lg`) and Polaris's signature **micro-bevel shadow** (`--pol-shadow-bevel`: crisp `1px` bottom physical shelf, `inset 0 1px 0` top light catch, and subtle `1px` perimeter).
3. **Tactile Charcoal Primary Button (`#303030`)**: Primary admin actions use deep `#303030` Charcoal layered with a subtle top specular sheen (`--pol-brand-sheen`) and crisp inner bevels (`--pol-shadow-btn-primary`). Current Polaris commerce green (`#047b5d`, `--pol-emerald` / `--pol-success-fill`) is reserved strictly for positive commerce states and storefront checkout emphasis.
4. **Polaris Web Components Alignment**: Shopify is evolving from archived React wrappers toward framework-agnostic **Polaris Web Components** (`<s-page>`, `<s-section>`, `<s-button>`, `<s-badge>`, `<s-banner>`, `<s-text-field>`) sharing `@shopify/polaris-tokens`. Every clean-room React primitive here mirrors those exact semantic tokens, bevel physics, and accessibility contracts.

---

## 2. Color & Surface Hierarchy & Dark Mode Provenance

> **Mode Provenance (`light: "official"`, `dark: "experimental"`)**: Shopify Admin ships Light Mode as its canonical merchant workspace and does not provide a general merchant-facing dark mode. The `.dark` token set below is explicitly marked **experimental**, grounded in `@shopify/polaris-tokens`'s `.p-theme-dark-experimental` scale (`#1a1a1a` canvas, `#303030` cards, `#ffffff` inverted primary CTA, `#e3e3e3` ink).

| Token (`tokens.css`)                                 | Official Light (`:root`) | Experimental Dark (`.dark`)        | Merchant Admin Role                                                |
| :--------------------------------------------------- | :----------------------- | :--------------------------------- | :----------------------------------------------------------------- |
| `--pol-bg`                                           | `#f1f1f1`                | `#1a1a1a`                          | Primary Admin stone backdrop behind cards & tables                 |
| `--pol-topbar-bg` / `--pol-topbar-surface`           | `#1a1a1a` / `#303030`    | `#0f0f0f` / `#222222`              | Signature Shopify Admin dark global top bar & centered `⌘K` search |
| `--pol-topbar-ink` / `--pol-topbar-muted`            | `#f5f5f5` / `#b5b5b5`    | `#f5f5f5` / `#a8a8a8`              | Global top bar store title, search input, and shortcut labels      |
| `--pol-bg-nav` / `--pol-bg-subtle`                   | `#ebebeb` / `#ebebeb`    | `#161616` / `#202020`              | Left navigation rail & `.pol-skeleton` placeholders                |
| `--pol-surface`                                      | `#ffffff`                | `#303030`                          | Elevated cards (`.pol-card`), IndexTables, forms, drawers          |
| `--pol-surface-secondary`                            | `#f7f7f7`                | `#262626`                          | Table header rows, grouped SKU sub-rows, filter wells              |
| `--pol-surface-hover` / `--pol-surface-active`       | `#f7f7f7` / `#f3f3f3`    | `#383838` / `#404040`              | Table row hover (`.pol-row`) and secondary button press            |
| `--pol-ink` / `--pol-ink-strong`                     | `#303030` / `#1a1a1a`    | `#e3e3e3` / `#f7f7f7`              | Primary headings, order IDs, GMV figures                           |
| `--pol-ink-secondary`                                | `#616161`                | `#b5b5b5`                          | Customer metadata, SKU subtitles, shipping captions                |
| `--pol-ink-muted`                                    | `#666666`                | `#999999`                          | Auxiliary timestamps, tax breakdown notes                          |
| `--pol-brand` / `--pol-brand-ink`                    | `#303030` / `#ffffff`    | `#ffffff` / `#1a1a1a`              | Tactile primary CTA fill + inverted label ink                      |
| `--pol-brand-hover` / `--pol-brand-active`           | `#1a1a1a` / `#141414`    | `#f3f3f3` / `#e3e3e3`              | Primary button pointer hover & active depression                   |
| `--pol-emerald` / `--pol-emerald-btn`                | `#047b5d` / `#047b5d`    | `#26b68c` / `#047b5d`              | Storefront checkout CTA, live commerce sync vitality               |
| `--pol-link` / `--pol-link-hover`                    | `#005bd3` / `#004299`    | `#66aaff` / `#91c2ff`              | Order links, inline merchant actions, `--pol-focus` ring           |
| `--pol-border` / `--pol-border-strong`               | `#e3e3e3` / `#cccccc`    | `#424242` / `#5c5c5c`              | Structural card dividers & table rule lines                        |
| `--pol-border-input`                                 | `#8a8a8a`                | `#757575`                          | High-clarity resting text-field outline (`>= 3:1`)                 |
| `--pol-success-bg` / `--pol-success-ink`             | `#cdfed4` / `#014b40`    | `rgba(4,123,93,0.26)` / `#8ef5cb`  | Paid, Fulfilled, Active payout banner & badge tones                |
| `--pol-info-bg` / `--pol-info-ink`                   | `#eaf4ff` / `#003a5a`    | `rgba(0,124,180,0.24)` / `#9ed5ff` | Synced, In transit, Scheduled commerce notices                     |
| `--pol-attention-bg` / `--pol-attention-ink`         | `#fff8db` / `#4f4700`    | `rgba(184,138,0,0.22)` / `#ffe588` | Unfulfilled, Draft, Pending capture tags                           |
| `--pol-warning-bg` / `--pol-warning-ink`             | `#fff1e3` / `#5e4200`    | `rgba(201,119,0,0.24)` / `#ffd494` | Low inventory, Partial fulfillment, Tax alerts                     |
| `--pol-critical-bg` / `--pol-critical-ink`           | `#fee8eb` / `#8e0b21`    | `rgba(199,10,36,0.26)` / `#ffb8c2` | Failed payment, Chargeback, Out of stock alerts                    |
| `--pol-critical-fill` / `--pol-on-color`             | `#c70a24` / `#ffffff`    | `#d61f38` / `#ffffff`              | Destructive `.pol-btn-critical` fill & white ink                   |
| `--pol-neutral-badge-bg` / `--pol-neutral-badge-ink` | `#ebebeb` / `#303030`    | `#3e3e3e` / `#e3e3e3`              | Archived, Default, and Neutral order badges                        |

---

## 3. Typography & Tabular Commerce Hierarchy

- **UI & Display (`--pol-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean open-source Latin typeface paired with modern CJK sans-serif (zero Songti).
- **Commerce Monospace (`--pol-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used for SKU codes (`KST-LINEN-M`), order references (`#1048`), tax IDs, and payout batch keys.

| Role                                    | Token / Utility                    | Size / Leading       | Weight & Tracking     | Commerce Usage                                                   |
| :-------------------------------------- | :--------------------------------- | :------------------- | :-------------------- | :--------------------------------------------------------------- |
| **Page Title (`headingLg`)**            | `--pol-font-sans`                  | `20px–24px` / `1.25` | `600–700`, `-0.02em`  | Admin page header (`Orders`, `Products`, `Payouts`)              |
| **KPI Metric Value**                    | `--pol-font-sans` + `.pol-tabular` | `20px–28px` / `1.2`  | `600–700`, `-0.015em` | Gross sales, net revenue, conversion rate (`PolarisMetricValue`) |
| **Card / Section Header (`headingMd`)** | `--pol-font-sans`                  | `14px–16px` / `1.35` | `600`, `-0.01em`      | Card titles, Banner headlines, SKU variant group headers         |
| **Body & Table Cells (`bodyMd`)**       | `--pol-font-sans`                  | `13px–14px` / `1.45` | `400–500`, `0`        | IndexTable rows, merchandising copy, form field inputs           |
| **Badge & Helper Copy (`bodySm`)**      | `--pol-font-sans`                  | `12px` / `1.35`      | `500`, `0`            | 5-tone Status Pills, inventory counts, helper descriptions       |
| **SKU & Currency Code**                 | `--pol-font-mono` + `.pol-tabular` | `12px–13px` / `1.4`  | `500`, `tabular-nums` | Order numbers, SKUs, tax percentages, settlement amounts         |

---

## 4. Layout Rhythm, Micro-Bevel Optics & Density

### Authentic Polaris Micro-Bevel Shadows (`@shopify/polaris-tokens`)

- **Card Micro-Bevel (`--pol-shadow-bevel`)**: `0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.06)` — gives white cards a razor-sharp tactile card-stock edge against `#f1f1f1`.
- **Primary Charcoal Button (`--pol-shadow-btn-primary`)**: Pairs `--pol-brand-sheen` top specular gradient with top inner light catch (`inset 0 1px 0 rgba(255,255,255,0.22)`) and deep lower physical edge (`inset 0 -1px 0 1px rgba(0,0,0,0.72)`).
- **Secondary White Button (`--pol-shadow-btn-secondary`)**: Crisp `#ffffff` fill with `inset 0 -1px 0 0 #b5b5b5` bottom bevel and `1px` perimeter; on `:active` depresses cleanly into `--pol-shadow-btn-secondary-active` (`translateY(0.5px)`).
- **Elevation Hierarchy**: `--pol-shadow-100` / `--pol-shadow-200` (subtle interactive cards), `--pol-shadow-300` (dropdowns/popovers), `--pol-shadow-400` (modals/sticky batch action bars), `--pol-shadow-inset` (pressed inputs).

### Layout Rhythm & Radius Discipline

- **Admin Workspace Grid**: Pair a `240px` collapsible `--pol-bg-nav` sidebar with a centered `1000px–1180px` primary page container (`16px–20px` card padding, `16px` grid gaps). Use a `2fr + 1fr` two-column detail split for product editing (`Media + Variants` left, `Status + Inventory` right), collapsing cleanly to single column below `lg` (`1024px`). Wrap all IndexTables and SKU variant matrices in `overflow-x-auto` with `min-w-0` grid tracks so `390px` viewports never clip.
- **Radius Ladder**: `--pol-radius-xs` (`4px`), `--pol-radius-sm` (`6px` compact badges & `.pol-skeleton`), `--pol-radius-md` (`8px` buttons & text fields), `--pol-radius-lg` (`12px` `.pol-card` & IndexTables), `--pol-radius-xl` (`16px` modals), `--pol-radius-full` (`9999px` 5-tone Status Pills & switches).

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives & `1.75px` Iconography

- **Primitives**: `PolarisBagMark`, `PolarisIcon`, `PolarisCard`, `PolarisButton`, `PolarisTextField`, `PolarisBadge`, `PolarisBanner`, `PolarisSwitch`, `PolarisTabs`, `PolarisMetricValue`, `PolarisSpinner`, and `PolarisSkeleton`.
- **Icon Grid (`1.75px` Rounded Stroke)**: `PolarisIcon` (`lucide-react`) uses `1.85px` at `14px` inline badges, `1.75px` at `16px–20px` buttons, sidebar rows, and banners. Sidebar icons step from `--pol-ink-secondary` to `--pol-ink-strong` inside an active pill; Banner icons adopt their semantic tone fill (`--pol-success-fill` / `info` / `attention` / `warning` / `critical`).

### Component State & Boundary Matrix

| Component                       | Default                                                          | Hover                                                            | Active / Focus-Visible                                                                             | Disabled / Loading / Error                                                                      |
| :------------------------------ | :--------------------------------------------------------------- | :--------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **`PolarisButton` (Primary)**   | `.pol-btn-primary`: `--pol-brand` + `--pol-brand-sheen` + bevel  | `--pol-brand-hover` + `--pol-shadow-btn-primary-hover` (`100ms`) | `translateY(0.5px)` (`50ms`) + `--pol-shadow-btn-primary-active`; `.pol-focus` `2px` `--pol-focus` | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + `PolarisSpinner`                   |
| **`PolarisButton` (Secondary)** | `.pol-btn-secondary`: `--pol-surface`, bottom bevel `#b5b5b5`    | `--pol-surface-hover` + `--pol-shadow-btn-secondary-hover`       | `translateY(0.5px)` + `--pol-shadow-btn-secondary-active`; `.pol-focus`                            | `disabled`: `opacity: 0.45`                                                                     |
| **`PolarisButton` (Critical)**  | `.pol-btn-critical`: `--pol-critical-fill`, `--pol-on-color` ink | `brightness(0.94)`                                               | `translateY(0.5px)` + `.pol-focus`                                                                 | `loading` spinner / `disabled`                                                                  |
| **`PolarisTextField`**          | `--pol-surface`, `1px` `--pol-border-input`, `8px` radius        | Border darkens slightly                                          | `2px solid var(--pol-focus)` outline                                                               | `aria-invalid="true"`, `--pol-critical-fill` border + `--pol-critical-bg` wash + `role="alert"` |
| **IndexTable Row & Batch Bar**  | `--pol-surface`, `1px` `--pol-border-secondary`                  | `.pol-row`: `--pol-surface-hover` (`100ms`)                      | Selected: `--pol-surface-selected`; sticky Batch Bar animates in via `.pol-appear` (`200ms`)       | Empty state offers clear filter reset CTA                                                       |

### Live `@shopify/polaris-tokens` Motion Ladder

| Token           | Value   | Curve (`tokens.css`)                                   | Purpose                                                                     |
| :-------------- | :------ | :----------------------------------------------------- | :-------------------------------------------------------------------------- |
| `--pol-dur-50`  | `50ms`  | `--pol-ease-out` (`cubic-bezier(0.19, 0.91, 0.38, 1)`) | Immediate button press depression (`translateY(0.5px)`)                     |
| `--pol-dur-100` | `100ms` | `--pol-ease` (`cubic-bezier(0.25, 0.1, 0.25, 1)`)      | Table row hover (`.pol-row`), button bevel & background shifts              |
| `--pol-dur-150` | `150ms` | `--pol-ease`                                           | Filter tabs, checkbox toggles, `PolarisSwitch` slides                       |
| `--pol-dur-200` | `200ms` | `--pol-ease-out`                                       | Batch action bar reveal (`.pol-appear`), Banner entrance, Inspector drawers |
| `--pol-dur-300` | `300ms` | `--pol-ease`                                           | Dismissing callout banners and collapsible sections                         |

All animations and transitions drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every core neutral ink, button bevel, link, and 5-tone status badge is verified mathematically to exceed **WCAG 2.1 AA (`>= 4.5:1` text, `>= 3:1` UI borders & large display)** in both Official Light and Experimental Dark modes:

- **Merchant Workspace Neutral Inks**:
  - Light (`:root`): `--pol-ink` (`#303030`) on `--pol-surface` (`#ffffff`) = **`13.20:1`** and on `--pol-bg` (`#f1f1f1`) = **`11.69:1`**; `--pol-ink-secondary` (`#616161`) on `#ffffff` = **`6.19:1`**; `--pol-ink-muted` (`#666666`) on `#ffffff` = **`5.74:1`**.
  - Dark (`.dark`): `--pol-ink` (`#e3e3e3`) on `--pol-surface` (`#303030`) = **`10.28:1`** and on `--pol-bg` (`#1a1a1a`) = **`13.56:1`**; `--pol-ink-secondary` (`#b5b5b5`) on `#303030` = **`6.44:1`**; `--pol-ink-muted` (`#999999`) on `#303030` = **`4.63:1`**.
- **Primary Actions, Commerce Green & Links**:
  - Primary CTA `--pol-brand-ink` on `--pol-brand`: **`13.20:1`** Light (`#ffffff` on `#303030`) and **`17.40:1`** Dark (`#1a1a1a` on `#ffffff` — mandatory full polarity inversion!).
  - Commerce Green button `--pol-on-color` (`#ffffff`) on `--pol-emerald-btn` (`#047b5d`) = **`5.25:1`**; Critical CTA `#ffffff` on `--pol-critical-fill` (`#c70a24`) = **`6.00:1`**; Admin Links `--pol-link`: **`6.11:1`** Light (`#005bd3` on `#ffffff`) and **`5.50:1`** Dark (`#66aaff` on `#303030`).
- **Five-Tone Semantic Badge & Banner Matrix**:
  - Light mode pairs rich deep inks over soft pastel surfaces — all exceeding `8.0:1`: Success `#014b40` on `#cdfed4` (**`8.99:1`**), Info `#003a5a` on `#eaf4ff` (**`10.77:1`**), Attention `#4f4700` on `#fff8db` (**`8.82:1`**), Warning `#5e4200` on `#fff1e3` (**`8.40:1`**), Critical `#8e0b21` on `#fee8eb` (**`8.09:1`**).
  - Dark mode shifts `-ink` tokens to luminous pastels (`#8ef5cb`, `#9ed5ff`, `#ffe588`, `#ffd494`, `#ffb8c2` — `8.1:1–10.1:1` on `#303030`) over translucent tinted fills. Never use Light `-fill` colors (`#b88a00`, `#c97700`) directly as text on Light `#ffffff` surfaces — always pair `-ink` with `-bg` or `-badge-bg`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** resurrect retired v10 green `#008060` for headers or primary admin buttons — always use `#303030` Charcoal (`#ffffff` in Dark) for primary actions and `#047b5d` (`--pol-emerald`) strictly for commerce vitality and checkout emphasis.
2. **DO NOT** float Polaris cards with oversized blurry SaaS drop shadows — rely exclusively on `--pol-shadow-bevel` and crisp `1px` `--pol-border` rules.
3. **DO NOT** strip the specular top sheen (`--pol-brand-sheen`) and inner micro-bevels (`--pol-shadow-btn-primary` / `secondary`) off primary and secondary buttons — tactile micro-bevel craft is the signature of modern Polaris.
4. **DO NOT** render GMV metrics, SKU inventory counts, order totals, or regional tax rates without `.pol-tabular` (`tabular-nums`).
5. **DO NOT** place `#ffffff` text on `--pol-attention-fill` (`#b88a00`) or `--pol-warning-fill` (`#c97700`), or place `#ffffff` text on Dark Mode's inverted `#ffffff` `--pol-brand` button — always consume `--pol-brand-ink` and the 5-tone `-ink` / `-bg` pairs.
6. **DO NOT** add spring overshoot or hover-lift bounce to order rows or KPI cards; keep IndexTables rock-steady with `50ms–200ms` deceleration.
7. **DO NOT** use proprietary Shopify shopping-bag trademarks — use the clean-room `PolarisBagMark` parcel-tag emblem.
