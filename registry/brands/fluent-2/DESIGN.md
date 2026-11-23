# DESIGN.md — Microsoft Fluent 2 Cross-Platform Design System (Official Alignment Spec)

> Unofficial clean-room study aligned to **`fluent2.microsoft.design`** and **Fluent UI v9 (`@fluentui/tokens`)**: `Segoe UI Variable` type scale, `100ms cubic-bezier(0.33, 0, 0.67, 1)` standard transitions, Mica & Acrylic dual materials, crisp Fluent 2 **Stroke** borders with calm neutral hover (zero deprecated Fluent 1 Reveal Highlight), monotonic Dark Mode neutral surface progression (`#1f1f1f → #292929 → #333333 → #3d3d3d`), official **`TabList`** (`FluentTabList`), Communication Blue (`#0f6cbd` / `#479ef5`), and `Shadow2`–`Shadow64` dual-layer elevation.

---

## 1. Design Philosophy: Calm Atmospheric Materials & Stroke Hierarchy

Microsoft Fluent 2 replaced Fluent 1's flashy pointer-tracking spotlight effects with calm, disciplined **Mica**, **Acrylic**, and **Stroke** layering:

1. **Mica vs. Acrylic — Strict Material Roles**:
   - **Mica (`.fl2-mica-canvas`)**: An opaque, low-contrast ambient window canvas (`#f3f3f3` Light / `#1f1f1f` Dark) subtly infused with low-saturation sky-slate tint. Mica belongs strictly to long-lived window canvases and navigation backdrops.
   - **Acrylic (`.fl2-acrylic`)**: A frosted translucent surface (`blur(28px) saturate(1.55)` over `rgba(252,252,252,0.78)` Light / `rgba(44,44,44,0.76)` Dark) sealed with a crisp inner highlight rim. Reserve Acrylic strictly for transient overlays—command flyouts, Copilot side panes, and dialogs.
   - **Stroke-Layered Solid Cards (`.fl2-card` / `.fl2-card-interactive`)**: Primary documents, settings groups, and interactive tiles rest on elevated neutral surfaces (`--fl2-surface-2`: `#ffffff` Light / `#292929` Dark) framed by `--fl2-stroke-2` hairlines. On hover, interactive cards transition calmly to `--fl2-surface-hover` + `--fl2-stroke-1` + `Shadow8`—never Fluent 1 radial light sweeps.
2. **Monotonic Dark Mode Elevation (`@fluentui/tokens`)**:
   - In Dark Mode, neutral surfaces **lighten monotonically with elevation** so layered chrome stays unmistakable without harsh white borders:
     `--fl2-surface-1 (#1f1f1f)` → `--fl2-surface-2 (#292929)` → `--fl2-surface-3 (#333333)` → `--fl2-surface-4 (#3d3d3d)`.
3. **Communication Blue Restraint (`#0f6cbd` / `#115ea3` / `#479ef5`)**:
   - Light Mode uses `#0f6cbd` for primary buttons, active `TabList` bars, `3px` vertical nav pills, and focused `2px` input underlines.
   - Dark Mode pairs `#115ea3` (`--fl2-brand`) filled buttons (`#ffffff` ink) with luminous `#479ef5` (`--fl2-brand-fg`) foreground accents for links, selected nav icons, and active `TabList` indicators.

---

## 2. Exact Surface, Stroke, Brand & Presence Token Reference

| Role Token | Light Mode (`:root`) | Dark Mode (`.dark`, Monotonic) | Usage |
| :--- | :--- | :--- | :--- |
| **`--fl2-mica-base`** | `#f3f3f3` | `#1f1f1f` | Root Mica window & workspace canvas |
| **`--fl2-surface-1`** | `#f5f5f5` | **`#1f1f1f`** | Level 1 recessed / base neutral surface |
| **`--fl2-surface-2`** | `#ffffff` | **`#292929`** | Level 2 primary cards, controls, document sheets |
| **`--fl2-surface-3`** | `#fafafa` | **`#333333`** | Level 3 secondary raised trays, card headers, hover |
| **`--fl2-surface-4`** | `#f0f0f0` | **`#3d3d3d`** | Level 4 topmost nested chips, badges, skeletons |
| **`--fl2-stroke-1` / `2`** | `#d1d1d1` / `#e0e0e0` | `#666666` / `#3d3d3d` | Control/hover stroke vs. resting card divider |
| **`--fl2-ink-1` / `2` / `3`** | `#242424` / `#424242` / `#616161` | `#ffffff` / `#d6d6d6` / `#adadad` | Primary, secondary, and caption ink |
| **`--fl2-brand` / `fg`** | `#0f6cbd` / `#0f6cbd` | `#115ea3` / `#479ef5` | Primary CTA fill vs. text/icon brand foreground |
| **Presence Tokens** | Available `#107c10` · Busy `#c50f1f` · Away `#eaa300` · DND `#c50f1f` · Offline `#616161` | Available `#54b054` · Busy `#dc626d` · Away `#f2c661` · DND `#dc626d` · Offline `#adadad` | Live status indicators on avatars |

---

## 3. Elevation (`Shadow2`–`Shadow64`), Boundary States & Motion

- **Dual-Layer Elevation Ladder**: `Shadow2` (resting cards/ribbon), `Shadow4` (interactive cards), `Shadow8` (hovered cards), `Shadow16` (menus & Acrylic panes), `Shadow28` (dialogs), `Shadow64` (top-level modals).
- **Official Fluent 2 Components**: Use `<FluentTabList>` (replaced legacy Fluent UI v8 `Pivot`), `<FluentCard>`, `<FluentCompoundButton>`, `<FluentRibbonBar>`, `<FluentPersona>`, and `<FluentPresenceBadge>`.
- **Boundary States**:
  - **Loading**: `<FluentButton loading>` renders `<FluentSpinner>` (`aria-busy="true"`); `<FluentSkeleton>` renders `4px`-radius pulsing placeholders (`--fl2-surface-4`).
  - **Validation Error**: `<FluentInput error="..." />` activates `.fl2-input-error` (`2px` `--fl2-danger-fg` bottom underline + border), `aria-invalid`, and accessible inline error copy.
  - **Focus Ring**: `.fl2-focus:focus-visible` renders a crisp `2px solid var(--fl2-stroke-focus)` ring.
- **Fast-Out / Slow-In Motion**: `50ms` check (`--fl2-dur-ultrafast`), `100ms cubic-bezier(0.33, 0, 0.67, 1)` controls (`--fl2-dur-fast`), `200ms cubic-bezier(0.1, 0.9, 0.2, 1)` `TabList`/panels (`--fl2-dur-normal`), `300ms` Acrylic flyouts (`--fl2-dur-slow`).

---

## 4. Anti-Slop Redlines

- **DO NOT** revive deprecated Fluent 1 `Reveal Highlight` cursor spotlights on Fluent 2 cards—use clean Stroke upgrades (`--fl2-stroke-2 → --fl2-stroke-1`) and calm neutral hover fills.
- **DO NOT** make higher Dark Mode surface tiers darker than lower tiers—strictly preserve `#1f1f1f → #292929 → #333333 → #3d3d3d`.
- **DO NOT** use legacy Fluent UI v8 `Pivot` naming—use Fluent 2's official `TabList` (`<FluentTabList>`).
- **DO NOT** flood primary document surfaces with heavy Acrylic blur or use `#479ef5` as a filled button background with white text in Dark Mode.
- **DO NOT** embed proprietary Microsoft, Windows, or Office logos, and never apply Songti fonts to Chinese copy.
