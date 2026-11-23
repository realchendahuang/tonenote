# DESIGN.md — Astro UXDS Aerospace Ground-Control Design System

> Unofficial clean-room study inspired by the open-source **Astro Space UX Design System** (`astrouxds.com` & `github.com/RocketCommunicationsInc/astro`). All satellite identifiers, ground stations, and mission branding belong to the fictional clean-room entity **Orbital Telemetry Network (OTN)** with zero military or US Space Force insignia.

---

## 1. Philosophy: Zero-Ambiguity Space Operations Under Fatigue

Satellite ground-control teams operate 24/7 across darkened operations floors and sunlit transportable ground terminals. Every pixel in Astro UXDS exists to reduce cognitive load, prevent alarm fatigue, and separate **interactive controls** from **mission status semantics**:

1. **Three-Step Deep Telemetry Ladder**: Dark operations rest on `#101923` (`--ast-bg-canvas`), lift structured instruments onto `#172635` (`--ast-bg-surface`), and stage active drawers or inspectable decks on `#1b2d3e` (`--ast-bg-elevated`). Daylight operations invert cleanly to `#eef3f8` (`--ast-bg-canvas`) and `#ffffff` (`--ast-bg-surface`) without losing structural hierarchy.
2. **Strict Separation of Blue Controls vs. 6-Tier Status Semantics**: Interactive Telemetry Blue (`--ast-accent`: `#4dacff` in `.dark`, `#005a8f` in `:root`) is reserved exclusively for clickable actions, active tab bars, and keyboard focus. Mission health NEVER uses interactive blue; instead it speaks exclusively through the canonical **6-tier geometric status symbol palette**.
3. **Tactical 3px Precision & Stationary Numerals**: Controls terminate in sharp `3px` corners (`--ast-radius-md`), hairline steel-blue dividers (`--ast-border`), and fixed-width tabular telemetry readouts (`--ast-font-mono` + `.ast-tabular`) so rapidly ticking UTC clocks and elevation angles never shift horizontally.

---

## 2. Exact Color Architecture (`.dark` Default + `:root` Daylight)

| Semantic Role            | Token (`tokens.css`)                   | Dark Operations (`.dark`) | Daylight Operations (`:root`) | Contrast & Operational Role                                          |
| :----------------------- | :------------------------------------- | :------------------------ | :---------------------------- | :------------------------------------------------------------------- |
| **Base Canvas**          | `--ast-bg-canvas` / `--ast-bg`         | `#101923`                 | `#eef3f8`                     | Deep operations floor backdrop / daylight workspace ground           |
| **Instrument Panel**     | `--ast-bg-surface`                     | `#172635`                 | `#ffffff`                     | Pass tables, antenna panels, command queues                          |
| **Elevated Deck**        | `--ast-bg-elevated`                    | `#1b2d3e`                 | `#f7fafc`                     | Active detail inspectors, telemetry metric tiles                     |
| **Global Status Bar**    | `--ast-bg-header`                      | `#14212e`                 | `#e2ebf4`                     | Top mission banner anchoring UTC clock & system health               |
| **Subtle Data Well**     | `--ast-bg-subtle`                      | `#1e3246`                 | `#e6eef6`                     | Nested readout strips, skeleton placeholders, hover tracks           |
| **Primary Ink**          | `--ast-ink`                            | `#ffffff`                 | `#101923`                     | Primary telemetry values & headings (`16.7:1` Dark / `15.5:1` Light) |
| **Secondary Ink**        | `--ast-ink-secondary`                  | `#d4e1ed`                 | `#2e4256`                     | Table cells, subsystem descriptions (`11.2:1` Dark / `9.4:1` Light)  |
| **Muted Metadata**       | `--ast-ink-muted`                      | `#93acc4`                 | `#50657a`                     | Column headers, DOY captions, units (`6.4:1` Dark / `5.5:1` Light)   |
| **Interactive Blue**     | `--ast-accent` / `--ast-ink-on-accent` | `#4dacff` / `#08121c`     | `#005a8f` / `#ffffff`         | Primary CTAs, active tabs (`8.1:1` Dark / `7.3:1` Light)             |
| **Structural Hairlines** | `--ast-border` / `--ast-border-strong` | `#2a4259` / `#3d5d7a`     | `#c8d6e4` / `#93acc4`         | 1px instrument dividers & interactive control edges                  |

### Canonical 6-Tier Mission Status Symbol System

Astro UXDS replaces vague red/green dots with six ranked severity levels, each pairing an exact chromatic fill with a distinct geometric shape and AA-calibrated text ink:

| Tier            | Fill Token              | Canonical Hex | Geometric Symbol                  | Dark Ink (`--ast-status-*-ink`)         | Light Ink (`--ast-status-*-ink`) | Soft Surface Token           |
| :-------------- | :---------------------- | :------------ | :-------------------------------- | :-------------------------------------- | :------------------------------- | :--------------------------- |
| **1. Critical** | `--ast-status-critical` | `#ff3838`     | Solid diamond with exclamation    | `--ast-status-critical-ink` (`#ff7a7a`) | `#b81414`                        | `--ast-status-critical-soft` |
| **2. Serious**  | `--ast-status-serious`  | `#ffb302`     | Solid rounded square with bar     | `--ast-status-serious-ink` (`#ffc94d`)  | `#8a5600`                        | `--ast-status-serious-soft`  |
| **3. Caution**  | `--ast-status-caution`  | `#fce83a`     | Upward warning triangle           | `--ast-status-caution-ink` (`#fdf072`)  | `#6e5c00`                        | `--ast-status-caution-soft`  |
| **4. Normal**   | `--ast-status-normal`   | `#56f000`     | Solid circle with check           | `--ast-status-normal-ink` (`#82f542`)   | `#1f6b00`                        | `--ast-status-normal-soft`   |
| **5. Standby**  | `--ast-status-standby`  | `#2dccff`     | Framed square with center dot     | `--ast-status-standby-ink` (`#72dcff`)  | `#005c7a`                        | `--ast-status-standby-soft`  |
| **6. Off**      | `--ast-status-off`      | `#9ea7b0`     | Hollow ring with horizontal slash | `--ast-status-off-ink` (`#b9c2ca`)      | `#4b5661`                        | `--ast-status-off-soft`      |

> **WCAG AA Law**: Always render text labels using `--ast-status-*-ink` (minimum `4.8:1` in Light Mode and `6.5:1` in Dark Mode) while displaying the crisp geometric `<AstroStatusSymbol>` glyph in the canonical fill token.

---

## 3. Typography & Orbital Tabular Precision

- **UI Sans (`--ast-font-sans` & `--ast-font-display`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Compact headings use `600–700` weight, tight tracking (`-0.015em`), and uppercase micro-labels (`11px`, `tracking-[0.08em]`) for panel headers.
- **Telemetry Monospace (`--ast-font-mono`)**: `"Roboto Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mandatory for UTC mission time (`2026-327 14:22:09 UTC`), NORAD-style vehicle IDs (`OTN-402`), azimuth/elevation pairs (`AZ 142.4° / EL 48.2°`), and S-band carrier frequencies (`2247.50 MHz`).
- **Tabular Locking (`.ast-tabular`)**: Applied to every live timer, pass table row, and subsystem metric to eliminate horizontal digit jitter.

---

## 4. Geometry, Elevation & Tactical Motion

- **Radii Scale**: `--ast-radius-sm` (`2px`, compact badges & keycaps), `--ast-radius-md` (`3px`, buttons, inputs, telemetry cards), `--ast-radius-lg` (`4px`, elevated inspector drawers), `--ast-radius-pill` (`9999px`, switches only).
- **Elevation Discipline**: Flat hairline separation via `--ast-border` dominates resting layouts; `--ast-shadow-panel` and `--ast-shadow-elevated` provide subtle depth without fuzzy neon drop-glows.
- **Restrained Motion**: `--ast-dur-snap` (`120ms`) and `--ast-dur-state` (`180ms`) with `--ast-ease-tactical` (`cubic-bezier(0.2, 0, 0, 1)`). Only active uplink indicators (`.ast-uplink-pulse` at `--ast-dur-sweep` `2400ms`), spinners (`.ast-spinner`), and skeletons (`.ast-skeleton`) animate continuously, and all collapse cleanly under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Clean-Room Governance

- **7-State Coverage**: All interactive primitives implement default, hover (`--ast-bg-hover` / `--ast-accent-hover`), active (`--ast-accent-active`), keyboard focus (`--ast-border-focus` + `--ast-shadow-focus`), disabled (`opacity-50`), loading (`<AstroSpinner>` / `<AstroSkeleton>`), and error (`.ast-input-error` + `--ast-border-critical` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** use decorative purple/magenta sci-fi gradients or blurry glassmorphism — real aerospace consoles prioritize contrast, crisp 1px edges, and visual quiet.
  - **NEVER** place raw white ink on `#4dacff` in dark mode or `#fce83a` / `#56f000` text directly on white daylight cards.
  - **NEVER** omit geometric shape differentiation when presenting 6-tier status badges.
  - **NEVER** include real military or US Space Force emblems; keep all mission identities clean-room (`Orbital Telemetry Network · OTN`).
