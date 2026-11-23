# DESIGN.md — Stripe Financial Optics: Marketing HDS & Dashboard Sail

> Unofficial clean-room study grounded in live inspection of **`stripe.com`** (**HDS** token layer: `#533afd` emphasis purple, `#665efd`, `#f8fafd`, `#273951`, `#061b31`, light `300`-weight display headings with `ss01`, and navy-tinted shadow ladders) alongside **`docs.stripe.com`** and Stripe Dashboard's internal **`Sail`** design system (`#f6f9fc` / `#ffffff` / `#0a2540` / `#635bff`). All product entities (`Meridian Pay`) and payment records are fictional clean-room assets.

---

## 1. Dual-System Financial Craft: Marketing HDS vs Dashboard Sail

Stripe operates two cohesive yet purposefully distinct design layers:

1. **Marketing HDS (`stripe.com`)**: Combines an animated diagonal **Mesh Gradient** (`#635bff` Blurple, `#00d4ff` Electric Cyan, `#ff7a59` Coral, `#ffcb57` Warm Gold) with modern HDS tokens (`--str-hds-brand: #533afd`, `--str-hds-brand-500: #665efd`, `--str-hds-surface-subdued: #f8fafd`, `--str-hds-neutral-50: #e5edf5`, `--str-hds-neutral-800: #273951`, `--str-hds-neutral-990: #061b31`) and crisp **light-weight (`300`) Söhne display headings** with tight negative tracking (`-0.03em`) and OpenType `ss01` alternates (`.str-display-hds`).
2. **Dashboard `Sail` Design System**: Inside Stripe's operational Dashboard, chromatic gradients step aside for bank-grade composure—alabaster blue-gray canvases (`#f6f9fc`), pure white cards (`#ffffff`), authoritative Deep Navy ink (`#0a2540` / `#061b31`), Slate secondary prose (`#425466`), and classic `#635bff` Blurple interactive accents.
3. **Midnight Developer Code Console (`#0a2540` / `#061b31`)**: Even inside Light documentation, SDK snippets and live Webhook payloads sit inside deep navy developer consoles (`--str-code-bg`, `--str-code-header`, `--str-code-surface`) paired with luminous `--str-code-cyan` (`#00d4ff`) and `--str-code-green-ink` (`#5eead4`) syntax accents.

---

## 2. Exact Color Architecture & Dark Mode Provenance

> **Mode Provenance (`light: "official"`, `dark: "extrapolated"`)**: Stripe's marketing site (`HDS`) and merchant Dashboard (`Sail`) are canonical Light Mode experiences (with dark Midnight bands on `stripe.com` and dark API consoles). The global `.dark` palette below (`#0a1929` canvas / `#112236` cards / `#0d1738` backdrop) is explicitly **extrapolated** from Stripe's Midnight navy marketing sections (`#0a2540` / `#061b31`) and the Stripe Elements `night` theme.

| Semantic Role | Official Light (`:root`) | Extrapolated Dark (`.dark`) | Measured Role |
| :--- | :--- | :--- | :--- |
| **Primary Surface (`--str-bg`)** | `#ffffff` | `#0a1929` | Primary workspace & page base |
| **Canvas (`--str-bg-canvas`)** | `#f6f9fc` | `#0d1738` | Sail Dashboard backdrop & Midnight band |
| **Elevated Card (`--str-bg-card`)** | `#ffffff` | `#112236` | Checkout cards, KPI tiles, ledger tables |
| **HDS Emphasis Purple (`--str-hds-brand` / `--str-accent-strong`)** | `#533afd` | `#7a73ff` / `#635bff` | Live `stripe.com` HDS primary CTA & accent |
| **Classic Blurple (`--str-accent`)** | `#635bff` | `#7a73ff` | Sail Dashboard active states, switches, focus |
| **Primary Ink (`--str-ink` / `--str-ink-strong`)** | `#0a2540` / `#061b31` | `#f2f7fe` / `#ffffff` | Headlines, KPIs, currency amounts |
| **Secondary Slate Ink (`--str-ink-secondary`)** | `#425466` | `#c0cee6` | Body paragraphs, table metadata |
| **Electric Cyan (`--str-cyan`)** | `#00d4ff` (`ink #0073a8`) | `#00d4ff` (`ink #5ce4ff`) | Developer links, webhooks, telemetry bars |
| **Settlement Semantics** | Green `#00a67d` · Amber `#d97706` · Red `#df1b41` | `#2dd4bf` · `#fbbf24` · `#fb7185` | Succeeded, Pending, Disputed/Blocked badges |

---

## 3. Multi-Layer Physical Shadow Ladder (Live-Measured)

Unlike flat wireframes or murky gray shadows, Stripe builds depth using **two stacked shadows tinted with deep purple-navy (`rgba(50, 50, 93, ...)`)** plus a tight contact shadow:

- **`--str-shadow-xs`**: `0 2px 5px -1px rgba(50, 50, 93, 0.14), 0 1px 3px -1px rgba(0, 0, 0, 0.12)` — inputs, segmented controls, compact buttons.
- **`--str-shadow-sm`**: `0 6px 12px -2px rgba(50, 50, 93, 0.18), 0 3px 7px -3px rgba(0, 0, 0, 0.14)` — Sail Dashboard cards and ledger panels.
- **`--str-shadow-md`**: `0 13px 27px -5px rgba(50, 50, 93, 0.22), 0 8px 16px -8px rgba(0, 0, 0, 0.16)` — hovered feature cards, dropdowns, code consoles.
- **`--str-shadow-lg`**: `0 30px 60px -10px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.18)` — floating Checkout widgets crossing the diagonal seam.
- **Dark Mode Adaptation**: `.dark` pairs deep ambient falloff (`rgba(2, 8, 23, 0.65)`) with a crisp `1px` cool hairline rim (`0 0 0 1px rgba(168, 195, 222, 0.16)`).

---

## 4. Typography (`300` Light Display + `ss01`) & Boundary States

- **Display Stack (`--str-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif`. Apply `.str-display-hds` (`font-weight: 300`, `letter-spacing: -0.03em`, `font-feature-settings: "ss01" 1`) for editorial HDS headlines mirroring `sohne-var`.
- **UI & Body Stack (`--str-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` (zero Songti on CJK).
- **Monospace & Tabular Mandate (`--str-font-mono` + `.str-tabular`)**: Every monetary value, exchange rate, risk score, and ledger timestamp enforces `font-variant-numeric: tabular-nums`.
- **Boundary States**:
  - **Focus-Visible**: `.str-focus` applies `--str-shadow-focus` (`3px` Blurple halo in Light, `3px` Cyan halo in Dark).
  - **Loading**: `StripeSpinner` (`.str-spinner`), `StripeButton` `loading` prop (`aria-busy="true"`), and `StripeSkeleton` (`.str-skeleton`).
  - **Validation Error**: `StripeInput` sets `aria-invalid="true"`, highlights the border in `var(--str-red)`, and renders an inline `role="alert"` message.

---

## 5. Motion Choreography (Live-Measured `stripe.com` Curves)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--str-dur-arrow` | `180ms cubic-bezier(0.25, 1, 0.5, 1)` | Signature hover arrow: chevron `>` reveals horizontal stem to form `→` |
| `--str-dur-color` | `240ms cubic-bezier(0.45, 0.05, 0.55, 0.95)` | Live `stripe.com` HDS button & nav color transitions |
| `--str-dur-cta` | `300ms cubic-bezier(0.25, 1, 0.5, 1)` | Primary CTA hover & `-2px` physical card lift |
| `--str-dur-panel` | `500ms cubic-bezier(0.33, 1, 0.68, 1)` | Checkout confirmation, ledger detail drawer & webhook event arrival |
| `--str-dur-mesh` | `16s ease-in-out infinite alternate` | Slow ambient Mesh Gradient light-field drift |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** smear the Mesh Gradient across dashboard cards, tables, or settings pages — keep it confined to hero light-fields while Sail dashboards stay calm on `#f6f9fc` / `#ffffff`.
- **DO NOT** hardcode raw hex values or `bg-white` inside components — always route dark code consoles, slider pins, and switch thumbs through `--str-code-*` and `--str-on-color` tokens.
- **DO NOT** render monetary figures without `.str-tabular`, and never bounce financial buttons (`cubic-bezier(0.25, 1, 0.5, 1)` settles cleanly with zero overshoot).
- **DO NOT** use proprietary Stripe wordmarks or Söhne binaries — use the clean-room `MeridianMark` prism icon and open-source Google Fonts stack.
