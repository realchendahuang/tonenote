# DESIGN.md — Vercel Geist Monochrome Developer Geometry (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`vercel.com/geist/introduction`**, **`vercel.com/geist/colors`**, and **`vercel.com/`** (upstream CSS custom properties ref: `--ds-gray-100..1000`, `--ds-blue/green/amber/red/purple-100..900`, `--gst-guide-color`, `--gst-cross-size: 19px`, and `150ms` transitions). All platform names (`Apex Edge`) and deployment data are fictional clean-room assets. Both Light and Dark modes are **official** Geist themes.

---

## 1. Philosophy: Razor-Sharp Monochrome Engineering

Vercel's Geist Design System strips away decorative fluff in favor of **architectural clarity**. Every pixel serves spatial hierarchy, code legibility, or real-time infrastructure status:

1. **Dark-First Monochrome Polarity (`defaultMode: "dark"`)**: Pure black (`#000000`, `--gst-bg-200`) and near-black (`#0a0a0a`, `--gst-bg-100`) anchor the workspace, contrasted with `#ededed` (`--gst-gray-1000`) primary ink and crisp `#171717` ink on `#ffffff` / `#fafafa` in Light Mode.
2. **Zero Blurry Drop Shadows in Dark Mode**: Elevation never relies on glowing halos or murky blurs. Instead, Geist separates planes via **10 discrete neutral gray steps** and razor-sharp **`1px` hairline rings** (`--gst-shadow-ring` / `--gst-shadow-card`).
3. **Structural Crosshair Hairline Grid**: Pages sit inside a visible `1px` solid and dashed architectural grid (`--gst-guide-color`), punctuated at major cell intersections by precision **`+` corner crosshairs** (`--gst-cross-color`).

---

## 2. Geist 10-Step Neutral Gray Scale (`--gst-gray-100` to `1000`)

Aligned verbatim to live `vercel.com/geist/colors` (upstream `ref: --ds-gray-*`):

| Token             | Dark Mode (`.dark`) | Light Mode (`:root`) | Functional Assignment                               |
| :---------------- | :------------------ | :------------------- | :-------------------------------------------------- |
| `--gst-bg-200`    | `#000000`           | `#fafafa`            | Primary page canvas / recessed frame                |
| `--gst-bg-100`    | `#0a0a0a`           | `#ffffff`            | Elevated cards, inputs, panels, drawers             |
| `--gst-gray-100`  | `#1a1a1a`           | `#f2f2f2`            | Subtle component fills, code pill backgrounds       |
| `--gst-gray-200`  | `#1f1f1f`           | `#ebebeb`            | Hover backgrounds, segmented tab wells              |
| `--gst-gray-300`  | `#292929`           | `#e6e6e6`            | Active pressed fills, muted dividers                |
| `--gst-gray-400`  | `#2e2e2e`           | `#ebebeb`            | Default `1px` hairline borders & grid guides        |
| `--gst-gray-500`  | `#454545`           | `#c9c9c9`            | Focused / hovered interactive borders               |
| `--gst-gray-600`  | `#878787`           | `#a8a8a8`            | Architectural `+` crosshairs & disabled labels      |
| `--gst-gray-700`  | `#8f8f8f`           | `#8f8f8f`            | Secondary icons & muted timestamps                  |
| `--gst-gray-800`  | `#7d7d7d`           | `#7d7d7d`            | High-contrast border/icon slot & keyboard hints     |
| `--gst-gray-900`  | `#a1a1a1`           | `#4d4d4d`            | Secondary body paragraphs & descriptions (WCAG AA+) |
| `--gst-gray-1000` | `#ededed`           | `#171717`            | Primary headlines, body ink, inverted CTA fill      |

### Official 10-Step Semantic Accents (100 Surface / 700 Dot / 900 Ink)

| Semantic Role                       | Light (`bg` / `dot` / `ink`)      | Dark (`bg` / `dot` / `ink`)       | Functional Assignment                               |
| :---------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------- |
| **Geist Blue** (`--gst-blue-*`)     | `#f0f7ff` / `#0072f5` / `#0068d6` | `#0f1c2e` / `#0072f5` / `#52a8ff` | Focus rings, preview links, active docs             |
| **Geist Green** (`--gst-green-*`)   | `#effbef` / `#45a557` / `#297a3a` | `#0b2212` / `#45a557` / `#62c073` | `Ready` deployments, `200 OK`, TLS verified         |
| **Geist Amber** (`--gst-amber-*`)   | `#fff6e5` / `#ffb224` / `#a35200` | `#291800` / `#ffb224` / `#f2a20d` | `Building` / `Queued` builds, warnings              |
| **Geist Red** (`--gst-red-*`)       | `#fff0f0` / `#e5484d` / `#cb2a2f` | `#2a1314` / `#e5484d` / `#ff6166` | `Error` builds, validation errors, destructive CTAs |
| **Geist Purple** (`--gst-purple-*`) | `#f9f0ff` / `#8e4ec6` / `#7820bc` | `#231528` / `#8e4ec6` / `#bf7af0` | Syntax keywords, edge function badges               |

---

## 3. Typography & Tight Negative Tracking

- **Primary Sans (`--gst-font-sans`)**: `"Geist", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` (loads official open-source `Geist` directly from Google Fonts, with `Noto Sans SC` preventing Songti fallback on CJK).
- **Monospace (`--gst-font-mono`)**: `"Geist Mono", "JetBrains Mono", ui-monospace, monospace` for Git SHAs, CLI commands, region codes (`iad1`, `hnd1`, `fra1`), and `.env` keys.
- **Display & Technical Scale**:
  - Hero Display: `48px–64px`, `line-height: 1.0`, `letter-spacing: -0.05em` to `-0.06em`, weight `600`.
  - Section Heading: `24px–40px`, `line-height: 1.2`, `letter-spacing: -0.04em`.
  - Technical UI & Logs: `12px–14px` with strict `font-variant-numeric: tabular-nums` (`.gst-tabular`).

---

## 4. Ultra-Snappy 150ms Motion Grammar & Boundary States

| Token             | Value                           | Measured Role                                                              |
| :---------------- | :------------------------------ | :------------------------------------------------------------------------- |
| `--gst-dur-ring`  | `100ms` (`--gst-ease-standard`) | Hairline ring highlight on button/input focus                              |
| `--gst-dur-fast`  | `150ms` (`--gst-ease-standard`) | Universal button, tab & border snap (`cubic-bezier(0.4, 0, 0.2, 1)`)       |
| `--gst-ease-out`  | `cubic-bezier(0, 0, 0.2, 1)`    | Accordion & inline bar transitions                                         |
| `--gst-dur-panel` | `200ms` (`--gst-ease-fn`)       | Drawer, log pane, and command reveal (`cubic-bezier(0.47, 0.09, 0, 0.91)`) |

- **Boundary States**:
  - **Focus (`focus-visible`)**: Crisp `2px solid var(--gst-blue)` with `2px` offset (`.gst-focus`).
  - **Loading**: Minimalist hairline `<GeistSpinner>` (`700ms linear`) inside disabled buttons and monochrome `<GeistSkeleton>` shimmer (`.gst-skeleton`).
  - **Validation Error**: `<GeistInput error="...">` switches ring to `var(--gst-red)` (`aria-invalid="true"`) with high-contrast `var(--gst-red-ink)` inline guidance.
  - Honor `@media (prefers-reduced-motion: reduce)` across beacons, spinners, skeletons, and transitions.

---

## 5. Technical Iconography & Clean-Room Geometry

- **Calibrated `1.5px` Stroke (`GeistIcon` over `lucide-react`)**: Ultra-clean `1.5px` outline icons harmonizing with `1px` grid hairlines (`14px/1.6`, `16px/1.5`, `18px/1.5`, `20px/1.45`).
- **Clean-Room Mark (`ApexApertureMark`)**: Precision hollow geometric diamond-crosshair mark — zero proprietary Vercel triangle logos.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** add blurry purple/blue neon drop shadows or glassmorphism gradients onto dark cards — use `#000000` / `#0a0a0a` stepping and `1px` hairline rings (`--gst-shadow-card`).
- **DO NOT** paint large sections with saturated brand colors — keep 95% of every viewport strictly monochrome neutral and reserve Geist Blue (`#0072f5`) / Green / Amber / Red exclusively for status pills, dots, syntax, and focus/error states.
- **DO NOT** omit `min-w-0` or `overflow-x-auto` around CLI snippets and deployment log lines.
- **DO NOT** use bouncy spring animations — Geist is tuned to `150ms` deterministic responsiveness.
