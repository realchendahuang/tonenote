# DESIGN.md — Stripe Financial Optics: Marketing HDS & Dashboard Sail

> Unofficial clean-room study grounded in live inspection of **`stripe.com`** (**HDS** token layer: `#533afd` emphasis purple, `#665efd`, `#f8fafd`, `#273951`, `#061b31`, light `300`-weight display headings with `ss01`, and navy-tinted shadow ladders) alongside **`docs.stripe.com`** and Stripe Dashboard's internal **`Sail`** design system (`#f6f9fc` / `#ffffff` / `#0a2540` / `#635bff`). All product entities (`Meridian Pay`) and payment records are fictional clean-room assets.

---

## 1. Philosophy & Visual Thesis: Dual-System Financial Craft

Stripe succeeds by refusing to flatten marketing storytelling and operational finance into a single visual register. It operates **two cohesive yet purposefully separated layers** sharing one crisp optical DNA:

1. **Marketing HDS (`stripe.com`)**: Combines an animated diagonal **Mesh Gradient** (`.str-mesh-field` + `.str-diagonal-cut`: `#635bff` Blurple, `#00d4ff` Electric Cyan, `#ff7a59` Coral, `#ffcb57` Warm Gold) with modern HDS tokens (`--str-hds-brand: #533afd`, `--str-hds-brand-500: #665efd`, `--str-hds-surface-subdued: #f8fafd`, `--str-hds-neutral-50: #e5edf5`, `--str-hds-neutral-800: #273951`, `--str-hds-neutral-990: #061b31`) and airy **`300`-weight display headlines** with tight negative tracking (`-0.03em`) and OpenType `ss01` alternates (`.str-display-hds`).
2. **Dashboard `Sail` Design System**: Inside Stripe's operational Dashboard, chromatic gradients step aside completely for bank-grade composure — alabaster blue-gray canvases (`#f6f9fc`), pure white settlement cards (`#ffffff`), authoritative Deep Navy ink (`#0a2540` / `#061b31`), cool Slate secondary prose (`#425466`), and classic `#635bff` Blurple interactive accents.
3. **Midnight Developer Code Console (`#0a2540` / `#061b31`)**: Even inside Light documentation, SDK snippets, cURL requests, and live Webhook JSON payloads sit inside deep navy developer consoles (`--str-code-bg`, `--str-code-header`, `--str-code-surface`) paired with luminous `--str-code-cyan` (`#00d4ff`) and `--str-code-green-ink` (`#5eead4`) syntax accents.

---

## 2. Color & Surface Hierarchy & Dark Mode Provenance

> **Mode Provenance (`light: "official"`, `dark: "extrapolated"`)**: Stripe's marketing site (`HDS`) and merchant Dashboard (`Sail`) are canonical Light Mode experiences (supplemented by Midnight navy marketing bands and dark API consoles). The global `.dark` palette below (`#0a1929` canvas / `#112236` cards / `#0d1738` backdrop) is explicitly **extrapolated** from Stripe's Midnight navy bands (`#0a2540` / `#061b31`) and the Stripe Elements `night` theme.

| Token (`tokens.css`)                   | Official Light (`:root`)         | Extrapolated Dark (`.dark`)          | Architectural Role                                            |
| :------------------------------------- | :------------------------------- | :----------------------------------- | :------------------------------------------------------------ |
| `--str-bg`                             | `#ffffff`                        | `#0a1929`                            | Primary page base & documentation surface                     |
| `--str-bg-canvas`                      | `#f6f9fc`                        | `#0d1738`                            | Sail Dashboard alabaster backdrop & Midnight section band     |
| `--str-bg-subtle`                      | `#edf2f7`                        | `#112236`                            | Segmented tracks, table headers, `.str-skeleton` fills        |
| `--str-bg-card`                        | `#ffffff`                        | `#112236`                            | Checkout widgets, KPI cards, ledger containers                |
| `--str-bg-elevated`                    | `#ffffff`                        | `#172d47`                            | Popovers, floating overlays, dropdown menus                   |
| `--str-hds-brand`                      | `#533afd`                        | `#7a73ff`                            | Live `stripe.com` HDS emphasis purple                         |
| `--str-hds-surface-subdued`            | `#f8fafd`                        | `#112236`                            | HDS subdued marketing band surface                            |
| `--str-accent`                         | `#635bff`                        | `#7a73ff`                            | Classic Blurple accents, switches, focus rings                |
| `--str-accent-strong`                  | `#533afd`                        | `#635bff`                            | High-contrast solid Blurple primary button fill               |
| `--str-accent-hover`                   | `#4b31d0`                        | `#8d87ff`                            | Primary CTA hover fill                                        |
| `--str-accent-ink`                     | `#533afd`                        | `#b5b2ff`                            | Inline Blurple text links & soft badge text                   |
| `--str-ink` / `--str-ink-strong`       | `#0a2540` / `#061b31`            | `#f2f7fe` / `#ffffff`                | Primary headlines, KPIs, monetary amounts                     |
| `--str-ink-secondary`                  | `#425466`                        | `#c0cee6`                            | Body paragraphs, table descriptions, form labels              |
| `--str-ink-muted`                      | `#697386`                        | `#839bc8`                            | Secondary captions, timestamps, helper copy                   |
| `--str-on-color` / `--str-on-cyan`     | `#ffffff` / `#061b31`            | `#ffffff` / `#061b31`                | Foreground ink on solid Blurple vs bright Electric Cyan fills |
| `--str-border` / `--str-border-strong` | `rgba(10, 37, 64, 0.1)` / `0.18` | `rgba(168, 195, 222, 0.16)` / `0.28` | Crisp hairline card rules and input resting strokes           |
| `--str-cyan` / `--str-cyan-ink`        | `#00d4ff` / `#0073a8`            | `#00d4ff` / `#5ce4ff`                | Developer accents, live charts & AA cyan text ink             |
| `--str-green` / `--str-green-ink`      | `#00a67d` / `#007458`            | `#2dd4bf` / `#5eead4`                | Succeeded settlement status dot/bar & AA badge ink            |
| `--str-amber` / `--str-amber-ink`      | `#d97706` / `#924e00`            | `#fbbf24` / `#fde047`                | Pending / review status indicator & AA badge ink              |
| `--str-red` / `--str-red-ink`          | `#df1b41` / `#b01231`            | `#fb7185` / `#fda4af`                | Disputed, blocked & form validation error ink                 |
| `--str-code-bg` / `--str-code-header`  | `#0a2540` / `#061b31`            | `#06101f` / `#09172b`                | Permanently dark developer SDK & Webhook console              |
| `--str-code-ink` / `--str-code-muted`  | `#e3ecf7` / `#839bc8`            | `#eaf2ff` / `#839bc8`                | Code console foreground & JSON comments                       |

---

## 3. Typography & Hierarchy (`300` Light Display + `ss01` + Tabular Currency)

- **Display Stack (`--str-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Apply `.str-display-hds` (`font-weight: 300`, `letter-spacing: -0.03em`, `font-feature-settings: "ss01" 1`) on marketing hero headlines to capture Söhne Variable's refined optical openness.
- **UI & Sail Body Stack (`--str-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — keeps bilingual Simplified Chinese and English dense financial tables crisp with zero Songti fallback.
- **Code & Ledger Monospace (`--str-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — mandatory for API keys, webhook payloads, HTTP verbs, and ISO currency amounts.

| Role                     | Token / Utility                           | Size / Leading       | Weight & Tracking        | Usage                                                              |
| :----------------------- | :---------------------------------------- | :------------------- | :----------------------- | :----------------------------------------------------------------- |
| **HDS Hero Display**     | `--str-font-display` (`.str-display-hds`) | `44px–68px` / `1.06` | `300`, `-0.03em`, `ss01` | Marketing hero headlines crossing diagonal mesh seam               |
| **Section Heading**      | `--str-font-display`                      | `28px–38px` / `1.16` | `600`, `-0.025em`        | Product feature bands, API reference section headers               |
| **Sail Dashboard KPI**   | `--str-font-sans` + `.str-tabular`        | `24px–32px` / `1.2`  | `600`, `-0.02em`         | MRR totals, gross settlement volume, authorization rates           |
| **Card / Form Title**    | `--str-font-sans`                         | `15px–18px` / `1.35` | `600`, `-0.01em`         | Checkout card headers, Radar rule titles                           |
| **Ledger & Body Copy**   | `--str-font-sans`                         | `13px–15px` / `1.55` | `400–500`, `0`           | Table rows, documentation prose, billing instructions              |
| **Currency & Telemetry** | `--str-font-mono` + `.str-tabular`        | `12px–14px` / `1.45` | `500`, `tabular-nums`    | `$148,920.40 USD`, risk scores (`18 / 100`), event IDs (`evt_...`) |

---

## 4. Layout Rhythm, Geometry & Physical Shadow Ladder

### Multi-Layer Physical Shadow Ladder (Live-Measured Navy Optics)

Instead of murky black drop shadows, Stripe builds elevation from **two stacked layers tinted with deep purple-navy (`rgba(50, 50, 93, ...)`)** plus a tight contact shadow:

- `--str-shadow-xs`: `0 2px 5px -1px rgba(50, 50, 93, 0.14), 0 1px 3px -1px rgba(0, 0, 0, 0.12)` — inputs, segmented controls, compact buttons.
- `--str-shadow-sm`: `0 6px 12px -2px rgba(50, 50, 93, 0.18), 0 3px 7px -3px rgba(0, 0, 0, 0.14)` — Sail Dashboard cards and ledger panels.
- `--str-shadow-md`: `0 13px 27px -5px rgba(50, 50, 93, 0.22), 0 8px 16px -8px rgba(0, 0, 0, 0.16)` — hovered `.str-card-lift` cards, dropdowns, code consoles.
- `--str-shadow-lg`: `0 30px 60px -10px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.18)` — floating Checkout widgets straddling `.str-diagonal-cut`.
- **Dark Mode Rim Rule**: `.dark` replaces light bounce with deeper midnight shadows (`rgba(2, 8, 23, 0.45–0.78)`) paired with a crisp `1px` cool hairline rim (`0 0 0 1px rgba(168, 195, 222, 0.12–0.20)`).

### Radius Ladder & Responsive Grid Density

- **Radius Scale**: `--str-radius-xs` (`4px` compact badges/chips), `--str-radius-sm` (`6px` inputs, Sail buttons, `.str-skeleton`), `--str-radius-md` (`10px` standard dashboard cards), `--str-radius-lg` (`14px` elevated checkout modals & code consoles), `--str-radius-xl` (`18px` showcase stages).
- **Layout Cadence**: Use spacious `1120px–1200px` centered marketing grids with asymmetric 2-column hero overlaps, and crisp `16px–20px` Sail dashboard grids with `overflow-x-auto` settlement tables and `min-w-0` flex/grid items for zero horizontal bleed at `390px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives & `1.75px` Iconography

- **Primitives**: `MeridianMark`, `StripeHoverArrow`, `StripeIcon`, `StripeRailGlyph`, `StripeButton`, `StripeInput`, `StripeBadge`, `StripeElevationCard`, `StripeCurrencyFigure`, `StripeSegmentedControl`, `StripeSwitch`, `StripeMeshHeroBackdrop`, `StripeSpinner`, and `StripeSkeleton`.
- **Icon Calibration**: `StripeIcon` (`lucide-react`) uses `1.85px` at `14px` table icons, `1.75px` at `16px–18px` buttons/nav, and `1.6px` at `22px` feature rails. Active states shift cleanly from `--str-ink-secondary` to `--str-accent` or `--str-cyan` (inside Midnight code consoles).
- **Signature Hover Arrow (`StripeHoverArrow`)**: Wrapping a CTA in `.str-arrow-trigger` reveals `.str-arrow-stem` (`opacity: 0 → 1`) and advances `.str-arrow-head` (`translateX(3px)`) in `180ms` (`--str-dur-arrow`), turning `>` smoothly into `→`.

### Component State Matrix

| Component                         | Default                                                                       | Hover                                                    | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                   |
| :-------------------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **`StripeButton` (Primary)**      | `--str-accent-strong` bg, `--str-on-color` ink, `6px` radius                  | `--str-accent-hover` (`300ms`, `.str-btn-motion`)        | `translateY(0.5px) scale(0.988)`; `.str-focus` applies `--str-shadow-focus` | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + `StripeSpinner` |
| **`StripeElevationCard`**         | `--str-bg-card` + `--str-shadow-sm` + `1px` `--str-border`                    | `.str-card-lift`: `translateY(-2px)` + `--str-shadow-md` | Interactive cards show `.str-focus` halo                                    | Static ledger tables stay stationary (no lift)                               |
| **`StripeInput`**                 | `--str-bg` + `1px` `--str-border-strong` + `--str-shadow-xs`                  | Border tightens smoothly (`240ms`)                       | `.str-focus`: `3px` Blurple (Light) / Cyan (Dark) halo                      | `aria-invalid="true"`, `--str-red` border, inline `role="alert"` copy        |
| **`StripeBadge`**                 | Soft semantic fill (`--str-green-soft` / `amber` / `red` / `cyan` / `accent`) | —                                                        | Paired strictly with calibrated `-ink` text token                           | Never uses raw saturated fill + white text on low-contrast hues              |
| **`StripeSwitch` / Radar Slider** | Track `--str-bg-subtle`, thumb `--str-slider-pin-bg`                          | Border lifts to `--str-accent`                           | Active track `--str-accent`, focus ring `--str-shadow-focus`                | `role="switch"` / `role="slider"`, full keyboard support                     |

### Live-Measured `stripe.com` Motion Curves

| Token             | Value                                                                    | Measured Role                                                             |
| :---------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| `--str-dur-snap`  | `150ms` (`--str-ease-out-quart`: `cubic-bezier(0.25, 1, 0.5, 1)`)        | Button press detent (`scale(0.988)`) and segmented tabs                   |
| `--str-dur-arrow` | `180ms` (`--str-ease-out-quart`)                                         | Signature `>` → `→` hover arrow stem morph & `.str-tab-indicator`         |
| `--str-dur-color` | `240ms` (`--str-ease-hds-color`: `cubic-bezier(0.45, 0.05, 0.55, 0.95)`) | Live `stripe.com` HDS button border & color transitions                   |
| `--str-dur-cta`   | `300ms` (`--str-ease-out-quart`)                                         | Primary CTA hover & `-2px` physical card lift (`.str-card-lift`)          |
| `--str-dur-panel` | `500ms` (`--str-ease-panel`: `cubic-bezier(0.33, 1, 0.68, 1)`)           | Checkout confirmation, ledger detail drawer (`.str-panel-enter`)          |
| `--str-dur-mesh`  | `16s ease-in-out infinite alternate`                                     | Slow ambient diagonal Mesh Gradient light-field drift (`.str-mesh-field`) |

All animations and transitions drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Financial UI demands unambiguous legibility across every balance, settlement badge, and button — minimum **WCAG 2.1 AA (`>= 4.5:1` body/labels, `>= 3:1` UI borders & large display)**:

- **Sail Light & Extrapolated Dark Text Hierarchy**:
  - Light (`:root`): `--str-ink` (`#0a2540`) on `#ffffff` = **`15.54:1`** and on `--str-bg-canvas` (`#f6f9fc`) = **`14.70:1`**; `--str-ink-secondary` (`#425466`) on `#f6f9fc` = **`7.38:1`**; `--str-ink-muted` (`#697386`) on `#ffffff` = **`4.78:1`** and on `#f6f9fc` = **`4.52:1`**.
  - Dark (`.dark`): `--str-ink` (`#f2f7fe`) on `--str-bg` (`#0a1929`) = **`16.48:1`**; `--str-ink-secondary` (`#c0cee6`) on `--str-bg-card` (`#112236`) = **`10.12:1`**; `--str-ink-muted` (`#839bc8`) on `#112236` = **`5.73:1`**.
  - Midnight Code Console: `--str-code-ink` (`#e3ecf7`) on `--str-code-bg` (`#0a2540`) = **`13.03:1`**; `--str-code-muted` (`#839bc8`) on `#0a2540` = **`5.54:1`**.
- **Button & Accent Contrast Guardrails (Critical Trap Avoidance)**:
  - **Primary Blurple CTAs**: Always fill white-label (`--str-on-color: #ffffff`) primary buttons with `--str-accent-strong` (`#533afd` Light = **`6.19:1`**; `#635bff` Dark = **`4.70:1`**). Never put `#ffffff` text directly on dark-mode `--str-accent` (`#7a73ff`, only `3.67:1` — fails AA!) — reserve `#7a73ff` for borders, icons, focus rings, or dark-ink surfaces.
  - **Bright Green & Cyan Fills**: Never place `#ffffff` text on `--str-green` (`#00a67d` Light is `3.11:1`, `#2dd4bf` Dark is `1.86:1` — severe AA failure!) or on `--str-cyan` (`#00d4ff`). Always pair `--str-cyan` fills with deep navy `--str-on-cyan` (`#061b31`, **`9.81:1`**), and render green/amber/red status badges using their calibrated soft + ink tokens:
    - Light on `#ffffff`: `--str-green-ink` (`#007458`, **`5.77:1`**), `--str-amber-ink` (`#924e00`, **`6.34:1`**), `--str-red-ink` (`#b01231`, **`7.05:1`**), `--str-cyan-ink` (`#0073a8`, **`5.23:1`**).
    - Dark on `#112236`: `--str-green-ink` (`#5eead4`, **`10.87:1`**), `--str-amber-ink` (`#fde047`, **`12.20:1`**), `--str-red-ink` (`#fda4af`, **`8.50:1`**), `--str-accent-ink` (`#b5b2ff`, **`8.25:1`**).
- **Zero Polarity Bleed**: Route permanently dark code consoles strictly through `--str-code-*` tokens and interactive controls through `--str-bg-card` / `--str-slider-pin-bg` — never hardcode Tailwind `bg-white` or `text-slate-900` inside Stripe components.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** smear the diagonal `.str-mesh-field` gradient across Sail Dashboard cards, settlement tables, or Radar settings pages — keep Mesh light-fields confined to hero canvases while operational surfaces stay calm on `--str-bg-canvas` / `--str-bg-card`.
2. **DO NOT** place `#ffffff` text on `--str-green` (`#00a67d` / `#2dd4bf`), `--str-cyan` (`#00d4ff`), or dark-mode `--str-accent` (`#7a73ff`) — always use `--str-accent-strong` for white-label CTAs, `--str-on-cyan` on cyan, and `-ink` tokens over `-soft` washes for status badges.
3. **DO NOT** replace Stripe's navy-tinted shadow ladder (`--str-shadow-xs`..`lg`) with generic flat black shadows or glowing purple neon blurs.
4. **DO NOT** render monetary figures, authorization percentages, or Radar risk scores without `.str-tabular` (`font-variant-numeric: tabular-nums`), and never attach bouncy springs to checkout buttons.
5. **DO NOT** hardcode raw hex values or `bg-white` inside dual-mode components — route every dark code console, slider handle, and hero pill through `--str-code-bg`, `--str-slider-pin-bg`, and `--str-hero-pill-bg`.
6. **DO NOT** use proprietary Stripe wordmarks, card network trademarks, or Söhne font binaries — use the clean-room `MeridianMark` prism icon and open-source Plus Jakarta Sans / Inter / JetBrains Mono stack.
