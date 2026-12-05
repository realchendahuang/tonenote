# DESIGN.md — Signal Noir Editorial (`signal-noir-editorial`)

> A dark-first Neo-Swiss editorial and creator-network design system built around warm carbon matte surfaces, crisp `1px` architectural hairlines, monumental grotesque typographic scale contrast, and disciplined Signal Orange (`#ff6a00`) focal punctuation. Showcased through the clean-room fictional collective **KINETA LAB**.

---

## 1. Aesthetic Philosophy: Darkroom Swiss Print Meets Industrial Signal

**Signal Noir Editorial** fuses the mathematical grid clarity of mid-century Swiss editorial manuals with the tactile restraint of matte carbon studio hardware. Rather than chasing glossy glassmorphism or rainbow neon accents, visual authority comes from four non-negotiable pillars:

1. **Warm Carbon Matte Depth**: Surfaces ascend smoothly through four calibrated carbon steps (`#0a0a0a` → `#111111` → `#141413` → `#1c1c1e`) in Dark Mode, avoiding sterile pure-black voids and blue-tinted midnight clichés.
2. **Extreme Typographic Scale Contrast**: Razor-small `10–11px` monospace kickers (`0.08em` tracking, uppercase) sit directly beside `48–88px` tight-tracked (`-0.03em`) neo-grotesque headlines, anchored by a square Signal Orange period (`■`).
3. **Hairline Architecture Over Shadows**: Panels, directory listings, chapter rails, and telemetry matrices are structured by exposed `1px` borders (`--sn-border`) rather than heavy drop shadows.
4. **Signal Scarcity**: Signal Orange (`#ff6a00`) behaves like an industrial indicator lamp or Swiss poster focal point—never wallpaper. Ordinary primary actions use high-contrast monochromatic pills (`#ffffff` in dark, `#111110` in light), leaving Signal Orange for high-conviction editorial peaks.

---

## 2. Complete Dual-Mode Color System

Signal Noir Editorial defaults to **Dark Mode** (`.dark` / `[data-tn-mode="dark"]`) and provides a fully calibrated **Architectural Daylight Paper** Light Mode (`:root`) for sunlit reading and print-like clarity.

| Token | Dark Mode (`.dark` Default) | Light Mode (`:root`) | Architectural Role |
| :--- | :--- | :--- | :--- |
| `--sn-bg` | `#0a0a0a` | `#f6f5f2` | Primary page canvas (Warm Carbon / Daylight Paper) |
| `--sn-bg-soft` | `#111111` | `#efede7` | Soft tonal section bands, marquee tracks & footers |
| `--sn-bg-card` | `#141413` | `#ffffff` | Primary card wells, telemetry panels & stage containers |
| `--sn-bg-elevated` | `#1c1c1e` | `#eae7e0` | Recessed/elevated controls, inputs & active tab wells |
| `--sn-bg-hover` | `#232326` | `#e2ded5` | Interactive hover wash on hairline directory rows |
| `--sn-ink` | `#f7f7f5` | `#111110` | Primary display ink, headings & tabular KPI numerals |
| `--sn-ink-body` | `#b6b6b2` | `#383632` | Editorial body prose, descriptions & dispatch copy |
| `--sn-ink-muted` | `#9a9a9f` | `#57534e` | Metadata timestamps, table labels & subtle indices |
| `--sn-border` | `#2a2a2e` | `#d8d3c9` | Primary `1px` structural hairlines & card outlines |
| `--sn-border-strong` | `#424248` | `#9b958a` | Emphasized input boundaries & secondary button strokes |
| `--sn-border-faint` | `#1e1e21` | `#e6e2da` | Subtle internal ledger row dividers |
| `--sn-signal` | `#ff6a00` | `#ff6a00` | Focal punctuation: square period, full-bleed CTA tile, chart stroke |
| `--sn-signal-deep` | `#ff3d00` | `#e05a00` | Hover state for full-bleed Signal CTA tile & chart peak |
| `--sn-signal-warm` | `#ffb347` | `#e87a1e` | Warm amber accent for secondary data segments & spark highlights |
| `--sn-signal-text` | `#ff8229` | `#a63d00` | Readable orange links, active labels & inline highlights |
| `--sn-signal-badge-ink` | `#ff984d` | `#993700` | High-contrast orange text inside recessed wells, hover rows & soft badges |
| `--sn-on-signal` | `#0a0a0a` | `#0a0a0a` | Primary carbon ink rendered on `--sn-signal` CTA blocks |
| `--sn-copper` | `#d59155` | `#7f4514` | Section numerals (`01`, `02`, `03`) & editorial kickers |
| `--sn-action-bg` | `#ffffff` | `#111110` | Standard monochromatic primary action pill background |
| `--sn-action-hover` | `#e8e8e4` | `#2b2a28` | Standard primary action pill hover surface |
| `--sn-action-ink` | `#0a0a0a` | `#ffffff` | Standard primary action pill foreground text |
| `--sn-success` | `#34d399` | `#0b6647` | Positive telemetry delta & verified network status |
| `--sn-danger` | `#ff6b6b` | `#a81818` | Form validation alerts & critical status indicator |
| `--sn-accent` | `#ff6a00` | `#c24900` | Canonical accent token bridge |
| `--sn-on-accent` | `#0a0a0a` | `#ffffff` | Canonical foreground paired with `--sn-accent` |

---

## 3. WCAG 2.1 AA Contrast Verification Matrix

Every foreground/background combination across both Dark and Light modes is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text, `>= 3.0:1` for large text and UI chrome):

| Mode | Foreground | Background | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- |
| Dark | `--sn-ink` (`#f7f7f5`) | `--sn-bg` (`#0a0a0a`) | `18.46:1` | AAA Pass |
| Dark | `--sn-ink-body` (`#b6b6b2`) | `--sn-bg-card` (`#141413`) | `9.06:1` | AAA Pass |
| Dark | `--sn-ink-muted` (`#9a9a9f`) | `--sn-bg-elevated` (`#1c1c1e`) | `6.07:1` | AA Pass |
| Dark | `--sn-copper` (`#d59155`) | `--sn-bg-card` (`#141413`) | `7.03:1` | AAA Pass |
| Dark | `--sn-signal-text` (`#ff8229`) | `--sn-bg-elevated` (`#1c1c1e`) | `6.87:1` | AA Pass |
| Dark | `--sn-signal-badge-ink` (`#ff984d`) | Warm card + `--sn-signal-soft` | `5.06:1` | AA Pass |
| Dark | `--sn-on-signal` (`#0a0a0a`) | `--sn-signal` (`#ff6a00`) | `6.90:1` | AA Pass |
| Dark | `--sn-on-signal` (`#0a0a0a`) | `--sn-signal-deep` (`#ff3d00`) | `5.58:1` | AA Pass |
| Dark | `--sn-action-ink` (`#0a0a0a`) | `--sn-action-bg` (`#ffffff`) | `19.80:1` | AAA Pass |
| Light | `--sn-ink` (`#111110`) | `--sn-bg` (`#f6f5f2`) | `17.33:1` | AAA Pass |
| Light | `--sn-ink-body` (`#383632`) | `--sn-bg` (`#f6f5f2`) | `11.06:1` | AAA Pass |
| Light | `--sn-ink-muted` (`#57534e`) | `--sn-bg-elevated` (`#eae7e0`) | `6.18:1` | AA Pass |
| Light | `--sn-copper` (`#7f4514`) | `--sn-bg-elevated` + `--sn-copper-soft` | `5.32:1` | AA Pass |
| Light | `--sn-signal-text` (`#a63d00`) | `--sn-bg` (`#f6f5f2`) | `5.86:1` | AA Pass |
| Light | `--sn-signal-text` (`#a63d00`) | Warm card (`--sn-signal-glow`) | `5.55:1` | AA Pass |
| Light | `--sn-signal-badge-ink` (`#993700`) | `--sn-bg-hover` (`#e2ded5`) | `5.39:1` | AA Pass |
| Light | `--sn-signal-badge-ink` (`#993700`) | `--sn-bg-elevated` + `--sn-signal-soft` | `5.15:1` | AA Pass |
| Light | `--sn-on-signal` (`#0a0a0a`) | `--sn-signal` (`#ff6a00`) | `6.90:1` | AA Pass |
| Light | `--sn-on-accent` (`#ffffff`) | `--sn-accent` (`#c24900`) | `4.94:1` | AA Pass |

> **Polarity Rule**: Light and Dark background relative luminance separation is `0.910`, guaranteeing crisp visual polarity switching without washed-out grays.

---

## 4. Typography & 170px Swiss Rail Architecture

- **Display & UI Grotesque (`--sn-font-display`, `--sn-font-sans`)**: `"Helvetica Neue", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
  - **Sculptural Hero**: `clamp(2.75rem, 6.8vw, 5.5rem)` (`44px–88px`), weight `700–800`, letter-spacing `-0.03em`, line-height `0.96` (Latin) / `1.04` (CJK). Ends with a crisp square Signal Orange period (`--sn-signal`) sized to `0.18em`.
  - **Section Display**: `clamp(1.85rem, 3.6vw, 3rem)` (`30px–48px`), letter-spacing `-0.03em`, line-height `1.04`.
  - **Editorial Body**: `14px–16px`, line-height `1.62` (`1.72` for Chinese prose), set in `--sn-ink-body` for relaxed long-form reading.
- **Technical Monospace (`--sn-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace`
  - **Kickers & Indices (`.sn-kicker`)**: `10px–11px`, uppercase, `0.08em` tracking, `font-variant-numeric: tabular-nums`.
  - **KPI Numerals**: Always enable `tabular-nums` so counters, growth deltas, and ledger columns never jitter during filter updates.
- **170px Left Rail (`--sn-rail-width: 170px`)**:
  - Desktop (`>= 1024px`): Editorial sections open with a top `1px` `--sn-border` hairline followed by a `grid-template-columns: 170px minmax(0, 1fr)` split. The left rail locks the copper numeral (`01`, `02`, `03`) and uppercase kicker; the right column carries primary content.
  - Mobile (`< 1024px`): Collapses smoothly into a single column with the index numeral and kicker displayed horizontally above the heading.

---

## 5. Surface Grammar & Atmospheric Restraint

- **Card Geometry**: Subtle architectural rounding (`--sn-radius-sm: 4px` for inputs/wells, `--sn-radius-md: 8px` for cards, `--sn-radius-lg: 12px` for feature stages, `--sn-radius-pill: 999px` for pills and filter chips). Never exaggerate blobs or excessive `28px+` pillows.
- **Warm Radial Glow (`.sn-card-warm`, `--sn-signal-glow`, `--sn-hero-glow`)**: Restricted strictly to hero backdrops and one primary impact card per dashboard (e.g., 30-day growth metric). Opacity stays subtle (`<= 22%` dark / `<= 13%` light) so foreground numbers remain razor sharp.
- **Full-Bleed Signal CTA Tile (`<SnSignalCtaTile>`)**: Uses solid `--sn-signal` (`#ff6a00`) with `--sn-on-signal` (`#0a0a0a`) typography, shifting cleanly to `--sn-signal-deep` on hover. Maximum one full-bleed Signal block per viewport fold.

---

## 6. Motion Signature: Precision Without Bounce

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--sn-dur-snap` | `90ms` | Instant hairline state & micro indicator toggles |
| `--sn-dur-fast` | `150ms` | Button, filter pill, directory row & arrow shifts |
| `--sn-dur-base` | `240ms` | Theme polarity shift, stage cross-slide (`.sn-stage-enter`), rule draw |
| `--sn-dur-marquee` | `28s` | Continuous editorial marquee strip (pauses on hover) |
| `--sn-ease-swiss` | `cubic-bezier(0.2, 0, 0, 1)` | Decisive architectural deceleration with zero overshoot |

- All animations honor `@media (prefers-reduced-motion: reduce)`.
- **Strict Transition Contract**: Never write `transition-all`. Enumerate exact animatable properties (`color`, `background-color`, `border-color`, `opacity`, `transform`).

---

## 7. Anti-Slop Redlines

1. **No Orange Wallpaper**: Never flood navigation bars, sidebar rails, or every card border with `#ff6a00`. Signal Orange loses its focal authority if it exceeds ~8% of the screen.
2. **No Low-Contrast Orange-on-White or White-on-Orange**: Never set `#ff6a00` as small body text on light paper (`2.93:1` fails AA) and never set `#ffffff` text over `#ff6a00`. Always use `--sn-signal-text` (`#a63d00` light) / `--sn-signal-badge-ink` (`#993700` light) for light-mode orange text and `--sn-on-signal` (`#0a0a0a`) over `#ff6a00` fills.
3. **No Generic SaaS Gradient Slop**: Ban purple/cyan mesh backgrounds, frosted rainbow borders, floating 3D mockups, and bouncy hover card lifts.
4. **No Unscoped `transition-all`**: Every interactive element uses explicit transitions (`.sn-transition`) with `--sn-ease-swiss`.
5. **No Center-Aligned Walls of Text**: Anchor editorial headings, 170px index rails, and directory rows firmly to the left axis so the Swiss vertical spine stays unbroken across viewports.
