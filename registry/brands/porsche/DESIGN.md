# DESIGN.md — Porsche Design System (German Precision Automotive Study)

> Unofficial clean-room open-source study inspired by **Porsche Design System** (`designsystem.porsche.com` & `github.com/porsche-design-system/porsche-design-system`). All vehicle names, commission codes, and geometric silhouettes belong to the clean-room fictional marque **Stuttgart Dynamics 91** with zero Porsche crest or proprietary Porsche Next font binaries.

---

## 1. Philosophy: Engineering Restraint as Luxury

German industrial luxury strips away ornament until only proportion, contrast, and mechanical feedback remain. Rather than saturating the viewport with loud brand hues, this design language lets sculpted vehicle photography, exterior paint swatches, and bold kinetic metrics breathe inside a razor-sharp monochrome frame:

1. **Stark Monochrome Polarity**: Light Mode alternates effortlessly between gallery pure white (`#ffffff`, `--prs-bg-canvas`) and machined silver-gray (`#eeeff2`, `--prs-bg-surface`), anchored by obsidian `#010205` (`--prs-ink` and `--prs-cta-bg`). Dark Mode shifts to obsidian chassis `#0e0e12` (`--prs-bg-canvas`) and anodized carbon `#212225` (`--prs-bg-surface`), inverting primary controls to crisp ice white `#fbfcff` (`--prs-cta-bg`).
2. **Sharp `4px` Switchgear Corners**: Buttons, inputs, and telemetry badges resolve to taut `4px` corners (`--prs-radius-sm`) — echoing cockpit toggle switches rather than soft consumer pills.
3. **Strict Racing Red (`#d5001c`) Economy**: Racing Red (`--prs-racing-red`) is an instrument of urgency and performance engineering — reserved exclusively for critical brake/telemetry alerts, redline gauges, caliper swatch options, and form validation errors (`--prs-border-error`).

---

## 2. Exact Color Architecture (`:root` Light Default + `.dark` Obsidian)

| Semantic Role             | Token (`tokens.css`)                                          | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Architectural Role                                              |
| :------------------------ | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------- |
| **Primary Canvas**        | `--prs-bg-canvas` / `--prs-bg`                                | `#ffffff`                         | `#0e0e12`                         | Editorial hero & gallery backdrop                               |
| **Machined Surface**      | `--prs-bg-surface`                                            | `#eeeff2`                         | `#212225`                         | Spec bands, configurator trays, summary cards                   |
| **Elevated Surface**      | `--prs-bg-elevated`                                           | `#f7f7f9`                         | `#2b2c31`                         | Active rows, inspector decks                                    |
| **Subtle Well**           | `--prs-bg-subtle`                                             | `#e5e7eb`                         | `#33353b`                         | Skeleton placeholders, gauge rails                              |
| **Primary Ink**           | `--prs-ink`                                                   | `#010205`                         | `#fbfcff`                         | Headlines & kinetic specs (`20.8:1` Light / `19.2:1` Dark)      |
| **Secondary Ink**         | `--prs-ink-secondary`                                         | `#3b3d44`                         | `#cfd1d8`                         | Body prose & trim descriptions (`10.8:1` Light / `12.6:1` Dark) |
| **Muted Metadata**        | `--prs-ink-muted`                                             | `#5e616a`                         | `#989ba6`                         | WLTP footnotes, option codes (`6.2:1` Light / `6.9:1` Dark)     |
| **Primary CTA**           | `--prs-cta-bg` / `--prs-cta-fg`                               | `#010205` / `#fbfcff`             | `#fbfcff` / `#010205`             | Unmistakable high-contrast primary action                       |
| **Racing Red Alert**      | `--prs-racing-red` / `--prs-racing-red-ink`                   | `#d5001c` / `#b80018`             | `#d5001c` / `#ff6b7d`             | Strict error, redline & caliper accent (`>= 5.8:1` AA ink)      |
| **Success / Warn / Info** | `--prs-success-ink` / `--prs-warning-ink` / `--prs-info-ink`  | `#12610b` / `#755800` / `#1d4ec2` | `#7ae072` / `#fbd970` / `#92b4ff` | Delivery status, track advisories, telemetry links              |
| **Focus & Hairline**      | `--prs-border` / `--prs-border-strong` / `--prs-border-focus` | `#d8d9de` / `#6b6d76` / `#1a44ea` | `#34363d` / `#626570` / `#6893ff` | Precision 1px grids & double-offset keyboard ring               |

---

## 3. Typography & Kinetic Telemetry Grids

- **Display Stack (`--prs-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Tight negative tracking (`-0.03em`) on model titles (`GT-91 Touring`) and heroic numeric KPIs (`2.8 s`, `478 kW`, `330 km/h`).
- **UI Body Stack (`--prs-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Generous line-height (`1.6`) with disciplined section spacing.
- **Telemetry & Commission Stack (`--prs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for option codes (`M-450`), factory build numbers (`SD91-2026-0418`), and lap/acceleration figures paired with `.prs-tabular`.

---

## 4. Geometry, Elevation & Damped Motion Scale

- **Precision Radii**: `--prs-radius-sm` (`4px` — buttons, inputs, tags, drive-mode segments), `--prs-radius-md` (`8px` — specification panels, configurator cards), `--prs-radius-lg` (`12px` — flagship vehicle canvas), `--prs-radius-pill` (`9999px` — switch track only).
- **Elevation Restraint**: Surface stepping (`#ffffff` → `#eeeff2` or `#0e0e12` → `#212225`) carries 90% of visual hierarchy. `--prs-shadow-card` and `--prs-shadow-elevated` remain tightly controlled and uncolored.
- **Official Damping Rhythm**:
  - `--prs-dur-short` (`250ms`) with `--prs-ease-base` (`cubic-bezier(0.25, 0.1, 0.25, 1)`): button hover inversion, input focus halo, toggle switch.
  - `--prs-dur-moderate` (`400ms`) with `--prs-ease-out` (`cubic-bezier(0, 0, 0.2, 1)`): `.prs-reveal` spec reveal & exterior paint transition.
  - `--prs-dur-long` (`600ms`) with `--prs-ease-in` / `--prs-ease-out`: torque gauge sweep & acoustic drive-mode telemetry shift.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Readiness**: Every control implements default, hover (`--prs-cta-bg-hover` / `--prs-bg-hover`), active, focus-visible (`--prs-shadow-focus`), disabled, loading (`<PorscheSpinner>` / `<PorscheSkeleton>`), and error (`.prs-input-error` + `--prs-border-error` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** flood primary marketing buttons or navigation bars with `#d5001c` Racing Red — monochrome contrast (`#010205` / `#fbfcff`) is the signature!
  - **NEVER** use soft `24px–32px` rounded buttons or pastel gradients on automotive spec cards.
  - **NEVER** crowd performance metrics without generous whitespace and hairline separation.
  - **NEVER** embed proprietary Porsche crests or Porsche Next font binaries — use clean-room `StuttgartMark` and open-source web fonts.
