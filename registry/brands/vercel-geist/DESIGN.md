# DESIGN.md — Vercel Geist Monochrome Developer Geometry (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`vercel.com/geist/introduction`**, **`vercel.com/geist/colors`**, and **`vercel.com/`** (626–866 measured CSS custom properties including `--ds-gray-100..1000`, `--guide-color`, `--cross-size: 21px`, `--kerning-percent: -.06`, and `150ms` transition timings). All platform names (`Apex Edge`) and deployment data are fictional clean-room assets.

---

## 1. Philosophy: Razor-Sharp Monochrome Engineering

Vercel's Geist Design System strips away decorative fluff in favor of **architectural clarity**. Every pixel on screen serves spatial hierarchy, code legibility, or real-time infrastructure status:

1. **Dark-First Monochrome Polarity (`defaultMode: "dark"`)**: Pure black (`#000000`, `--gst-bg-200`) and near-black (`#0a0a0a`, `--gst-bg-100`) anchor the workspace, contrasted with `#ededed` (`--gst-gray-1000`) primary ink and crisp `#171717` ink on `#ffffff` / `#fafafa` in Light Mode.
2. **Zero Blurry Drop Shadows in Dark Mode**: Elevation never relies on glowing halos or murky blurs. Instead, Geist separates planes via **10 discrete neutral gray steps** and razor-sharp **`1px` hairline rings** (`box-shadow: 0 0 0 1px #2e2e2e` / `rgba(255, 255, 255, 0.145)`).
3. **Structural Crosshair Hairline Grid**: Pages are laid out inside a visible `1px` solid and dashed architectural grid (`--gst-guide-color`), punctuated at major cell intersections by precision **`+` corner crosshairs** (`--gst-cross-color`).

---

## 2. Geist 10-Step Neutral Gray Scale (`--gst-gray-100` to `1000`)

Measured verbatim from live `vercel.com/geist/colors`:

| Step | Dark Mode (`.dark`) | Light Mode (`:root`) | Functional Assignment |
| :--- | :--- | :--- | :--- |
| **`bg-200`** | `#000000` | `#fafafa` | Primary page canvas / recessed frame |
| **`bg-100`** | `#0a0a0a` | `#ffffff` | Elevated cards, inputs, panels, drawers |
| **`gray-100`** | `#1a1a1a` | `#f2f2f2` | Subtle component fills, code pill backgrounds |
| **`gray-200`** | `#1f1f1f` | `#ebebeb` | Hover backgrounds, tab wells |
| **`gray-300`** | `#292929` | `#e6e6e6` | Active pressed fills, muted dividers |
| **`gray-400`** | `#2e2e2e` | `#dcdcdc` | Default `1px` hairline borders & grid guides |
| **`gray-500`** | `#454545` | `#c9c9c9` | Focused / hovered interactive borders |
| **`gray-600`** | `#878787` | `#a8a8a8` | Architectural `+` crosshairs & disabled labels |
| **`gray-700`** | `#8f8f8f` | `#8f8f8f` | Secondary icons & muted timestamps |
| **`gray-800`** | `#7d7d7d` | `#7d7d7d` | Tertiary metadata & keyboard hints |
| **`gray-900`** | `#a1a1a1` | `#666666` | Secondary body paragraphs & descriptions |
| **`gray-1000`** | `#ededed` | `#171717` | Primary headlines, body ink, inverted CTA fill |

### Semantic Pill Colors (Strictly Functional)
- **Vercel Blue (`#0070f3` / `#52a8ff` dark)**: Preview links, active docs sections, focus rings, syntax constants.
- **Emerald (`#1b9e5a` / `#62c073` dark)**: `Ready` deployments, `200 OK`, DNS/SSL verified, string literals.
- **Amber (`#f5a623` / `#ff990a` dark)**: `Building` / `Queued` builds, cache warnings, CLI flags.
- **Crimson (`#e5484d` / `#ff6166` dark)**: `Error` builds, revoked tokens, destructive confirmations.

---

## 3. Typography & Tight Negative Tracking

- **Primary Sans (`--gst-font-sans`)**: `"Geist", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` (loaded live via Google Fonts `Geist`, with `Noto Sans SC` preventing Songti fallback on CJK).
- **Monospace (`--gst-font-mono`)**: `"Geist Mono", "JetBrains Mono", ui-monospace, monospace` for Git SHAs, CLI commands, region codes (`iad1`, `hnd1`, `fra1`), and `.env` keys.
- **Live-Measured Display Scale**:
  - Hero Display (`vercel.com`): `48px–64px`, `line-height: 1.0`, `letter-spacing: -0.05em` to `-0.06em` (`--kerning-percent: -.06`), weight `600`.
  - Section Heading (`text-heading-24` / `40`): `24px–40px`, `line-height: 1.2`, `letter-spacing: -0.04em`.
  - Technical UI & Logs: `12px–14px` with strict `font-variant-numeric: tabular-nums` (`.gst-tabular`).

---

## 4. Ultra-Snappy 150ms Motion Grammar

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--gst-dur-ring` | `100ms cubic-bezier(0.4, 0, 0.2, 1)` | Hairline ring highlight on button/input focus |
| `--gst-dur-fast` | `150ms cubic-bezier(0.4, 0, 0.2, 1)` | Live `vercel.com/geist` universal button, tab & border snap |
| `--gst-ease-out` | `150ms cubic-bezier(0, 0, 0.2, 1)` | Accordion & inline bar width/height transitions |
| `--gst-dur-panel` | `200ms cubic-bezier(0.47, 0.09, 0, 0.91)` | Live `--fn` drawer, log pane, and command menu entrance |

- Honor `@media (prefers-reduced-motion: reduce)` by disabling status pulse beacons and collapsing transitions.

---

## 5. Technical Iconography & Clean-Room Geometry

- **Calibrated `1.5px` Stroke (`GeistIcon` over `lucide-react`)**: Ultra-clean `1.5px` outline icons that harmonize with `1px` grid hairlines (`14px/1.6`, `16px/1.5`, `18px/1.5`, `20px/1.45`).
- **Clean-Room Mark (`ApexApertureMark`)**: Precision hollow geometric diamond-crosshair mark representing edge routing — zero Vercel solid triangle logos.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** add blurry purple/blue neon drop shadows or heavy glassmorphism gradients onto dark cards — use crisp `#000000` / `#0a0a0a` stepping and `1px` hairline rings (`--gst-shadow-card`).
- **DO NOT** paint large sections with saturated brand colors — keep 95% of every viewport strictly monochrome neutral and reserve `#0070f3` / Emerald / Amber / Crimson exclusively for pills, dots, syntax tokens, and telemetry readouts.
- **DO NOT** omit `min-w-0` or `overflow-x-auto` around CLI snippets and deployment log lines — guarantee `0px` horizontal overflow down to `390px` mobile viewports.
- **DO NOT** use slow bouncy spring animations — Geist is a developer precision tool tuned to `150ms` instant responsiveness.
