# Shopify Polaris Modern Commerce Admin — Executable Design Skill (`shopify-polaris`)

Build merchant admin consoles, order fulfillment IndexTables, SKU inventory matrices, and payout/tax portals aligned with **`@shopify/polaris-tokens`** and the **Polaris Web Components** semantic surface architecture.

> **Mode Provenance**: Light Mode (`:root`) is official Shopify Admin; Dark Mode (`.dark`) is **experimental** (extrapolated from `@shopify/polaris-tokens` `.p-theme-dark-experimental`).

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                    | CSS Variable                                              | Official Light (`:root`)                                      | Experimental Dark (`.dark`)              |
| :---------------------- | :-------------------------------------------------------- | :------------------------------------------------------------ | :--------------------------------------- |
| Stone Canvas            | `--pol-bg`                                                | `#f1f1f1`                                                     | `#1a1a1a`                                |
| Admin Global Top Bar    | `--pol-topbar-bg` / `--pol-topbar-surface`                | `#1a1a1a` / `#303030`                                         | `#0f0f0f` / `#222222`                    |
| Card Surface            | `--pol-surface`                                           | `#ffffff`                                                     | `#303030`                                |
| Secondary Well          | `--pol-surface-secondary`                                 | `#f7f7f7`                                                     | `#262626`                                |
| Primary / Secondary Ink | `--pol-ink` / `--pol-ink-secondary`                       | `#303030` / `#616161`                                         | `#e3e3e3` / `#b5b5b5`                    |
| Primary Action CTA      | `--pol-brand` / `--pol-brand-ink`                         | `#303030` / `#ffffff`                                         | `#ffffff` / `#1a1a1a`                    |
| Commerce Green          | `--pol-emerald` / `--pol-success-fill`                    | `#047b5d`                                                     | `#26b68c` (`--pol-emerald-btn: #047b5d`) |
| Link & Focus            | `--pol-link` / `--pol-focus`                              | `#005bd3`                                                     | `#66aaff`                                |
| Critical / Warning      | `--pol-critical-fill` / `--pol-warning-fill`              | `#c70a24` / `#c97700`                                         | `#d61f38` / `#f09d2c`                    |
| Micro-Bevel Shadow      | `--pol-shadow-bevel`                                      | `0 1px 0 rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.6)` | inverted rim bevel                       |
| Geometry & Fonts        | `--pol-radius-md` / `--pol-radius-lg` / `--pol-font-sans` | `8px` / `12px` / `Inter`                                      | same                                     |

## 2. Core Primitives & 7-State Contract (`primitives.tsx`)

Exported components: `<PolarisAdminFrame>`, `<PolarisProductThumb>`, `<PolarisSalesChart>`, `<PolarisBagMark>`, `<PolarisIcon>`, `<PolarisButton>`, `<PolarisCard>`, `<PolarisBadge>`, `<PolarisBanner>`, `<PolarisSwitch>`, `<PolarisTabs>`, `<PolarisMetricValue>`, `<PolarisTextField>`, `<PolarisSpinner>`, `<PolarisSkeleton>`.

| State                | Required Implementation                                                                                                 |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **Default**          | `--pol-surface` card with `--pol-shadow-bevel` & `12px` radius; `#303030` charcoal primary CTA with `--pol-brand-sheen` |
| **Hover**            | `100ms` (`--pol-dur-100`) surface/bevel elevation (`--pol-brand-hover`, `--pol-surface-hover`)                          |
| **Active / Pressed** | `50ms` (`--pol-dur-50`) physical inset press (`translateY(0.5px)` + `--pol-shadow-btn-primary-active`)                  |
| **Focus-Visible**    | `.pol-focus` / `.pol-btn:focus-visible` renders `2px solid var(--pol-focus)` (`outline-offset: 2px`)                    |
| **Loading**          | `<PolarisButton loading>` (`aria-busy="true"` + `<PolarisSpinner size="sm" />`) and `<PolarisSkeleton>`                 |
| **Error**            | `<PolarisTextField error="...">` sets `aria-invalid="true"`, `--pol-critical-fill` border, `role="alert"` copy          |
| **Disabled**         | `disabled:opacity-50 disabled:cursor-not-allowed`, zero press translation                                               |

## 3. Do / Don't Patterns

```tsx
// DO: Tactile charcoal primary CTA + tabular currency + validated PolarisTextField
<PolarisCard className="space-y-4 p-5">
  <PolarisTextField id="store-domain" label="Store domain" suffix=".myshop.io" value={domain} onChange={...} error={domainError} />
  <PolarisButton variant="primary" loading={saving}>Fulfill items</PolarisButton>
</PolarisCard>

// DO NOT: Never use retired v10 #008060 green for primary admin buttons or heavy blurry drop shadows
// BAD: <div className="rounded-3xl shadow-2xl"><button className="bg-[#008060]">Save</button></div>
```

- **DO** apply `.pol-tabular` (`tabular-nums`) to every GMV figure, price, stock quantity, and tax percentage.
- **DO** use `<PolarisBadge tone="success|info|attention|warning|critical" progress="...">` for order/payment/inventory semantics.
- **DO NOT** omit `min-w-0` on grid children or `overflow-x-auto` around IndexTables.
- **DO NOT** map arbitrary bright accent colors onto admin chrome—keep chrome calm neutral stone/charcoal.

## 4. Reference Scenes & Host Adoption Checklist

- `examples/landing.tsx` — Commerce platform overview with interactive Storefront-to-Admin live order sync.
- `examples/workspace.tsx` — Orders & Fulfillment console: GMV KPI bar, filter tabs, multi-select batch fulfill bar, order inspector.
- `examples/content-or-chat.tsx` — Product merchandising editor with multi-variant SKU matrix and dynamic low-stock/critical banners.
- `examples/auth-and-settings.tsx` — Payouts schedule, regional tax rules, staff permissions matrix, and validated Passkey/SSO merchant sign-in.

**Host Integration Checklist**:

1. Import `tokens.css` and load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls`.
2. Default merchant admin workspaces to Light Mode (`:root`); enable `.dark` only when opting into experimental dark mode.
3. Verify keyboard focus rings (`.pol-focus`), `aria-invalid` validation errors, and `prefers-reduced-motion: reduce`.
