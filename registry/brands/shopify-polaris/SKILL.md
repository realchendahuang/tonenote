# Shopify Polaris Modern Commerce Admin — AI Coding Skill (`shopify-polaris`)

Use this skill when building merchant admin dashboards, order fulfillment workspaces, SKU inventory editors, payout/tax settings, or tactile commerce interfaces in the visual language of **Shopify Polaris v13**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Calm stone canvas (`#f1f1f1` / `#1a1a1a`), Polaris micro-bevel shadow optics, tactile `#303030` Charcoal primary buttons with top specular highlight, 5-tone semantic system, and Anti-Slop redlines.
2. `tokens.css` — All `--pol-*` surface, ink, semantic tone, bevel shadow (`--pol-shadow-bevel`, `--pol-shadow-btn-primary`, `--pol-shadow-btn-secondary`), and live `@shopify/polaris-tokens` motion tokens (`cubic-bezier(0.19, 0.91, 0.38, 1)`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Micro-bevel cards, tactile charcoal buttons, 5-tone badges, banners, icons, motion lab | `primitives.tsx` | `<PolarisCard>`, `<PolarisButton variant="primary/secondary/critical">`, `<PolarisBadge tone="success/info/attention/warning/critical">`, `<PolarisBanner>`, `<PolarisIcon>`, bevel & sheen inspector |
| Commerce platform hero, storefront-to-admin live sync, capability showcase | `examples/landing.tsx` | Calm stone hero with live Storefront card wired directly to a real-time Polaris Admin order & GMV card |
| Orders & fulfillment IndexTable, KPI bar, batch actions, order inspector | `examples/workspace.tsx` | Filterable tabs (`All / Unfulfilled / Unpaid / Open`), row multi-select with animated Batch Fulfill bar, tabular GMV metrics, instant status updates |
| Product merchandising editor, SKU variant matrix, low-stock warnings | `examples/content-or-chat.tsx` | Rich product form, editable variant price/stock matrix, bulk inventory adjustment, dynamic Warning/Critical Banners |
| Payouts, regional tax rules, staff permissions, merchant sign-in | `examples/auth-and-settings.tsx` | Instant payout toggle, regional VAT/GST rules table, interactive staff permission matrix, tactile store authentication card |

---

## Step 3: Non-Negotiable Polaris Execution Rules

1. **Calm Stone + Micro-Bevel Cards**: Anchor pages on `--pol-bg` (`#f1f1f1` light / `#1a1a1a` dark) and elevate content inside `.pol-card` (`#ffffff` / `#242424`, `12px` radius, `--pol-shadow-bevel`).
2. **Tactile Charcoal Primary CTAs**: Use `.pol-btn-primary` (`#303030` + specular sheen in Light, inverted `#f1f1f1` in Dark) for the single primary action per view; keep secondary actions crisp white/charcoal beveled (`.pol-btn-secondary`).
3. **5-Tone Semantic Discipline**: Communicate fulfillment, payment, and inventory states strictly through `<PolarisBadge>` and `<PolarisBanner>` (`success`, `info`, `attention`, `warning`, `critical`) with WCAG-verified Light and Dark inks.
4. **Tabular Commerce Numerals & Mobile Safety**: Apply `.pol-tabular` on all money/quantity fields, put `min-w-0` on every grid child, and wrap IndexTables in `overflow-x-auto` so `390px` viewports remain strictly `0px` overflow.
5. **Clean-Room Only**: Use `PolarisBagMark` and fictional merchant names (`Kestrel Goods`); zero proprietary Shopify logos or Songti CJK fonts.
