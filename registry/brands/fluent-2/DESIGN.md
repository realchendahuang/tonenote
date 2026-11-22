# DESIGN.md — Microsoft Fluent 2 Cross-Platform Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`fluent2.microsoft.design`** and **Fluent UI v9** (`Segoe UI Variable` type scale, `0.1s cubic-bezier(0.33, 0, 0.67, 1)` transitions, Mica & Acrylic dual materials, Communication Blue `#0f6cbd` / `#479ef5`, official `Shadow2`–`Shadow64` dual-layer ramp, directional Reveal borders, and Fast-Out/Slow-In motion).

---

## 1. Design Philosophy: Calm Atmospheric Materials & Productivity Clarity

Microsoft Fluent 2 bridges operating-system warmth with enterprise-grade productivity density. Rather than flooding screens with heavy glassmorphism or flat featureless gray, Fluent 2 layers **subtle atmospheric depth** beneath crisp, high-legibility content:

1. **Mica vs. Acrylic — Strict Material Roles**:
   - **Mica (`.fl2-mica-canvas`)**: An opaque, low-contrast ambient base layer (`#f3f3f3` Light / `#202020` Dark) gently infused with cool sky-slate desktop tint (`6%–8%` radial cloud washes). Mica belongs exclusively to **long-lived window backgrounds, navigation backdrops, and workspace chrome**—establishing subtle warmth without sacrificing contrast or battery efficiency.
   - **Acrylic (`.fl2-acrylic`)**: A frosted translucent material (`backdrop-filter: blur(28px) saturate(1.55)` over `rgba(252,252,252,0.78)` Light / `rgba(44,44,44,0.76)` Dark) sealed with a crisp inner highlight rim. Reserve Acrylic strictly for **transient, light-dismiss surfaces**—command flyouts, AI Copilot side panes, popovers, and modal dialogs.
   - **Solid Card Layers (`.fl2-card`)**: Primary document canvases, settings cards, and data lists sit on opaque elevated neutrals (`#ffffff` / `#fafafa` Light; `#292929` Dark) bordered by `1px` hairlines (`#e0e0e0` Light / `#3d3d3d` Dark).
2. **Communication Blue Restraint (`#0f6cbd` / `#479ef5`)**:
   - Light Mode uses `#0f6cbd` (5.4:1 contrast with white ink) for primary buttons, active Pivot underline bars, vertical `3px` navigation indicators, and focused input underlines.
   - Dark Mode pairs `#115ea3` solid brand fills (6.5:1 contrast with `#ffffff` ink) with luminous `#479ef5` foreground accents for links, selected nav glyphs, and focus indicators—mirroring Fluent UI v9's exact WCAG-calibrated token split.
3. **Tactile Precision & Directional Reveal**:
   - Interactive cards (`.fl2-reveal-card`) track cursor proximity (`--fl2-mx`, `--fl2-my`) to cast a crisp, understated 1px light sweep along card borders, guiding attention without distracting glare.
   - Controls inherit desktop-grade `4px` corner radii (`--fl2-radius-md`) with a subtle darker bottom-bevel stroke (`--fl2-stroke-control-bottom`) and animated `2px` center-out Brand Blue underline on focused text inputs (`.fl2-input-shell`).

---

## 2. Exact Surface, Brand & Presence Token Reference

| Role Token | Light Mode (Default) | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--fl2-mica-base` | `#f3f3f3` | `#202020` | Root Mica window & workspace canvas |
| `--fl2-mica-alt` | `#eceef2` | `#1a1a1a` | Titlebar / command ribbon chrome backdrop |
| `--fl2-surface-1` | `#ffffff` | `#292929` | Primary cards, settings groups, document sheets |
| `--fl2-surface-2` | `#fafafa` | `#242424` | Secondary panes, inset panels, ribbon trays |
| `--fl2-surface-3` | `#f5f5f5` | `#333333` | Resting neutral chips, hover fills, nested tiles |
| `--fl2-acrylic-bg` | `rgba(252,252,252,0.78)` | `rgba(44,44,44,0.76)` | Frosted floating flyouts, Copilot pane, sign-in dialogs |
| `--fl2-ink-1` / `2` / `3` | `#242424` / `#424242` / `#616161` | `#ffffff` / `#d6d6d6` / `#adadad` | Primary, secondary, and caption typography |
| `--fl2-brand` / `fg` | `#0f6cbd` / `#0f6cbd` | `#115ea3` / `#479ef5` | Primary CTA fill vs. text/icon brand foreground |
| `--fl2-stroke-1` / `2` | `#d1d1d1` / `#e0e0e0` | `#525252` / `#3d3d3d` | Control borders vs. card dividers |
| **Presence Tokens** | Available `#107c10` · Busy `#c50f1f` · Away `#eaa300` · DND `#c50f1f` · Offline `#616161` | Available `#54b054` · Busy `#dc626d` · Away `#f2c661` · DND `#dc626d` · Offline `#adadad` | Live status indicators on avatars & headers |

---

## 3. Fluent 2 Official Elevation Ladder (`Shadow2` – `Shadow64`)

Fluent 2 computes depth by pairing a tight **key contact shadow** with a diffused **ambient shadow**:

| Level | Light Mode CSS Value | Intended Surface |
| :--- | :--- | :--- |
| `Shadow2` | `0 0 2px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.14)` | Resting cards, command ribbon trays |
| `Shadow4` | `0 0 2px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.14)` | Interactive cards, toolbar groups |
| `Shadow8` | `0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)` | Hovered cards, raised action buttons |
| `Shadow16` | `0 0 2px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.14)` | Menus, Acrylic popovers, Copilot side pane |
| `Shadow28` | `0 0 8px rgba(0,0,0,0.12), 0 14px 28px rgba(0,0,0,0.14)` | Dialogs, sign-in panels, teaching callouts |
| `Shadow64` | `0 0 8px rgba(0,0,0,0.12), 0 32px 64px rgba(0,0,0,0.14)` | Top-level immersive modals & command overlays |

---

## 4. Typography, Corner Radii & Iconography Calibration

- **Type Stack (`--fl2-font-sans`)**: `"Segoe UI Variable", "Segoe UI", "Segoe UI Web (West European)", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei UI", sans-serif` — matching live `fluent2.microsoft.design` while ensuring crisp, modern sans-serif CJK legibility (zero Songti).
- **Hierarchy Scale**:
  - Display Hero: `40px–52px / 1.18`, weight `600`, tracking `-0.03em` (`-1.6px` measured on `fluent2.microsoft.design`)
  - Section Title (`Title 2`): `24px–28px / 1.3`, weight `600`
  - Subtitle / Card Header: `16px–18px / 1.35`, weight `600`
  - Body / Ribbon / Nav: `14px / 1.45`, weight `400` (`600` active)
  - Caption / Metadata: `12px / 1.35`, tabular numerals on counts and timestamps
- **Corner Radius Grammar**:
  - `2px` (`--fl2-radius-sm`): Active nav vertical pill indicator, micro badges
  - `4px` (`--fl2-radius-md`): Buttons, Compound Buttons, text inputs, Ribbon commands
  - `8px` (`--fl2-radius-lg`): Cards, Settings panels, Nav groups, Pivot trays
  - `12px` (`--fl2-radius-xl`): Acrylic dialogs, Copilot panels, floating popovers
- **Iconography (`1.5px`)**: Calibrated via `<FluentIcon>` (`14px / 16px / 18px / 22px`, `strokeWidth={1.5}`), paired with bespoke SVG `<FluentPresenceBadge>` glyphs (Green checkmark, Red solid, Marigold clock hands, Red DND bar, Neutral hollow ring).

---

## 5. Fast-Out / Slow-In Motion System

| Token | Value | Role |
| :--- | :--- | :--- |
| `--fl2-dur-ultrafast` | `50ms` | Checkbox tick, button press scale (`0.985`) |
| `--fl2-dur-fast` | `100ms cubic-bezier(0.33, 0, 0.67, 1)` | Live-measured `fluent2.microsoft.design` button/hover transitions |
| `--fl2-dur-normal` | `200ms cubic-bezier(0.1, 0.9, 0.2, 1)` | Pivot bar glide, input bottom-border reveal, card elevation lift |
| `--fl2-dur-slow` | `300ms cubic-bezier(0.1, 0.9, 0.2, 1)` | Acrylic flyouts, Copilot side pane reveal, dialog entrance |
| `--fl2-dur-slower` | `500ms cubic-bezier(0.1, 0.9, 0.2, 1)` | Connected cross-view material transitions |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** paint heavy Acrylic blur on every card or full-page body copy — ground primary work surfaces on opaque cards resting over subtle Mica canvas.
- **DO NOT** swap Fluent's crisp `4px` button / `8px` card radii for overly puffy `24px` pill cards — Fluent 2's desktop authority relies on clean `4px / 8px / 12px` structural geometry.
- **DO NOT** use `#479ef5` as a light-text button background in Dark Mode (contrast failure) — use `#115ea3` (`--fl2-brand`) for filled buttons with white text and reserve `#479ef5` (`--fl2-brand-fg`) for links, active icons, and focus accents.
- **DO NOT** add springy overshoot to ribbons, tabs, or dialogs — Fluent 2 motion accelerates quickly and settles smoothly (`cubic-bezier(0.1, 0.9, 0.2, 1)`).
- **DO NOT** include proprietary Microsoft, Windows, or Office logos, and never apply Songti fonts to Chinese copy.
