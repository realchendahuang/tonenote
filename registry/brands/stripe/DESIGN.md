# DESIGN.md — Stripe Financial Optics & Dual-Register System (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`stripe.com`** (724 measured HDS CSS custom properties, purple-navy shadow ladder, and cubic-bezier timing curves) and **`docs.stripe.com`**. All product entities (`Meridian Pay`) and payment records are fictional clean-room assets.

---

## 1. Dual-Register Financial Craft (Why Stripe Feels Unmistakable)

Stripe's visual identity operates on a calibrated tension between **chromatic kinetic energy** and **bank-grade structural composure**:

1. **Kinetic Diagonal Light-Field (`stripe.com` Marketing & Hero)**: An iconic animated diagonal **Mesh Gradient** (`#635bff` Blurple, `#00d4ff` Electric Cyan, `#ff7a59` Coral, `#ffcb57` Warm Gold) sliced cleanly at an oblique plane (`clip-path: polygon(0 0, 100% 0, 100% 72%, 0 100%)`). Interactive product mockups (Checkout widgets, live payment cards) float right across the diagonal seam, creating spatial depth without clutter.
2. **Crisp Financial Canvas (`#ffffff` + `#f6f9fc`)**: Immediately beneath the chromatic hero, the workspace cools down into ultra-crisp alabaster blue-gray (`#f6f9fc`), pure white elevated surfaces (`#ffffff`), authoritative Deep Navy ink (`#0a2540` / live `#061b31`), and Slate secondary prose (`#425466`).
3. **Midnight Developer Register (`#0a2540` / `#0a1929` / `#112236`)**: API code consoles, live webhook payloads, and Dark Mode surfaces drop into rich midnight fintech navy (`#0a1929` canvas, `#112236` cards, live HDS `#0d1738` bands) with `#f2f7fe` primary ink, `#c0cee6` secondary copy, and luminous `#7a73ff` / `#00d4ff` accents.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role | Light Mode (`:root`) | Dark Mode (`.dark`) | Measured Role |
| :--- | :--- | :--- | :--- |
| **Primary Surface** | `#ffffff` (`--str-bg`) | `#0a1929` | Primary workspace & page base |
| **Alabaster / Midnight Canvas** | `#f6f9fc` (`--str-bg-canvas`) | `#0d1738` | Dashboard backdrop & live HDS dark band |
| **Elevated Card** | `#ffffff` (`--str-bg-card`) | `#112236` | Checkout cards, KPI tiles, ledger tables |
| **Primary Ink** | `#0a2540` / `#061b31` | `#f2f7fe` / `#ffffff` | Headlines, KPIs, currency amounts |
| **Secondary Slate Ink** | `#425466` (`--str-ink-secondary`) | `#c0cee6` | Body paragraphs, table metadata |
| **Blurple CTA** | `#635bff` / `#533afd` (live HDS) | `#7a73ff` / `#635bff` | Primary actions, active tabs, focus rings |
| **Electric Cyan Accent** | `#00d4ff` (`ink #0073a8`) | `#00d4ff` (`ink #5ce4ff`) | Developer links, webhooks, telemetry bars |
| **Mesh Warm Accents** | `#ff7a59` Coral / `#ffcb57` Gold | Tinted nocturnal glow | Strictly reserved for Mesh Gradient light-field |
| **Settlement Semantics** | Green `#00a67d` · Amber `#d97706` · Red `#df1b41` | `#2dd4bf` · `#fbbf24` · `#fb7185` | Succeeded, Pending, Disputed/Blocked badges |

---

## 3. Multi-Layer Physical Shadow Ladder (Live-Measured)

Unlike flat SaaS wireframes or murky gray drop shadows, Stripe builds depth using **two stacked shadows tinted with deep purple-navy (`rgba(50, 50, 93, ...)`)** plus a tight dark contact shadow:

- **`--str-shadow-xs`**: `0 2px 5px -1px rgba(50, 50, 93, 0.14), 0 1px 3px -1px rgba(0, 0, 0, 0.12)` — inputs, inline pills, subtle badges.
- **`--str-shadow-sm`**: `0 6px 12px -2px rgba(50, 50, 93, 0.18), 0 3px 7px -3px rgba(0, 0, 0, 0.14)` — standard cards, secondary popovers.
- **`--str-shadow-md`**: `0 13px 27px -5px rgba(50, 50, 93, 0.22), 0 8px 16px -8px rgba(0, 0, 0, 0.16)` — hovered feature cards, dropdowns.
- **`--str-shadow-lg`**: `0 30px 60px -10px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.18)` — floating Checkout widgets and hero product previews crossing the diagonal cut.
- **Dark Mode Adaptation**: Because shadows vanish on midnight navy, `.dark` pairs deeper ambient falloff (`rgba(2, 8, 23, 0.65)`) with a crisp `1px` inset-like specular hairline (`0 0 0 1px rgba(168, 195, 222, 0.16)`).

---

## 4. Typography & CJK Financial Precision Rules

- **Display Stack (`--str-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — clean-room equivalent to Stripe's live `sohne-var`, matching tight display tracking (`-0.025em`) and `1.06–1.15` heading leading.
- **UI & Body Stack (`--str-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — crisp `14px–16px` legibility. **Zero Songti serif fallback on CJK**.
- **Monospace Stack (`--str-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` — used for API endpoints, `pi_3Qx...` IDs, HTTP status codes, and webhook JSON.
- **Tabular Currency Mandate**: Every monetary value, exchange rate, risk score, and ledger timestamp MUST apply `font-variant-numeric: tabular-nums` (`.str-tabular`) so decimal columns align vertically during currency switching or live updates.

---

## 5. Motion Choreography (Live-Measured `stripe.com` Curves)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--str-dur-arrow` | `180ms cubic-bezier(0.25, 1, 0.5, 1)` | Signature hover arrow: chevron `>` reveals horizontal stem to form `→` |
| `--str-dur-color` | `240ms cubic-bezier(0.45, 0.05, 0.55, 0.95)` | Live `stripe.com` HDS button & nav color transitions |
| `--str-dur-cta` | `300ms cubic-bezier(0.25, 1, 0.5, 1)` | Live `stripe.com` primary CTA hover & `-2px` physical card lift |
| `--str-dur-panel` | `500ms cubic-bezier(0.33, 1, 0.68, 1)` | Checkout confirmation, ledger detail drawer & webhook event arrival |
| `--str-dur-mesh` | `16s ease-in-out infinite alternate` | Slow, hypnotic ambient Mesh Gradient light-field drift |

- Always honor `@media (prefers-reduced-motion: reduce)` by halting mesh drift and collapsing transitions to instant state changes.

---

## 6. Iconography & Clean-Room Financial Marks

- **Calibrated `1.75px` Stroke (`StripeIcon` over `lucide-react`)**: `14px` (`1.85px` stroke) in table metadata, `16px` (`1.75px`) in controls, `18px` (`1.75px`) in navigation, `22px` (`1.6px`) in feature rails.
- **Signature Hover Arrow (`StripeHoverArrow`)**: Custom `10×10` SVG where the horizontal shaft starts at `opacity: 0` and snaps to `opacity: 1` while the chevron head shifts `+3px` on parent hover.
- **Zero Proprietary Marks**: Use the clean-room geometric `MeridianMark` prism icon and fictional merchant entities (`Meridian Pay`, `Kestrel AI`, `Nori Labs`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** smear the Mesh Gradient across dashboard cards, tables, or settings pages — keep it confined to hero backdrops and marketing light-fields so financial data stays razor-legible.
- **DO NOT** use pure `#000000` black text in Light Mode or muddy neutral `#111111` dark mode — always ground ink and dark surfaces in Stripe's signature **Slate/Midnight Navy** (`#0a2540` / `#0a1929` / `#112236`).
- **DO NOT** render monetary figures without `tabular-nums`, and never bounce or rubber-band financial buttons (`cubic-bezier(0.25, 1, 0.5, 1)` settles cleanly with zero overshoot).
- **DO NOT** fall back Simplified Chinese headings to Songti serif — always keep `PingFang SC` / `Noto Sans SC` sans-serif parity.
