# DESIGN.md — Ant Design 5 (Dynamic Seed Token Enterprise Standard)

> Unofficial clean-room study grounded in live inspection of **`ant.design`** and **Ant Design v5 Design Token Architecture** (measured `#f5f5f5` layout canvas, `#ffffff` `8px` cards, `#141414`/`#1f1f1f` dark theme, `#1677ff` Daybreak Blue seed, `14px/22px` enterprise sans-serif hierarchy, `0 2px 0 rgba(5, 145, 255, 0.1)` primary button bevel shadow, and `cubic-bezier(0.645, 0.045, 0.355, 1)` motion curve).

---

## 1. Seed → Map → Alias: The Ant Design 5 Token Architecture

Ant Design 5 broke away from static Less variables by introducing a three-tier computational token pipeline powered by **Seed Tokens** and **Theme Algorithms**:

1. **Seed Tokens (Intent Layer)**: A handful of atomic inputs—`colorPrimary` (`#1677ff`), `borderRadius` (`6px` controls / `8px` cards), `fontSize` (`14px`)—capture brand intent without hand-tuning hundreds of component colors.
2. **Map Tokens (Algorithmic Derivation)**: Theme algorithms (`defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`) expand each Seed into balanced hover, active, soft-tinted background (`--ant-primary-bg`), border (`--ant-primary-border`), and accessible text (`--ant-primary-text`) ramps.
3. **Alias & Density Tokens (Layout Rhythm)**: Switching between **Default** and **Compact** density scales `--ant-control-h` (`32px → 26px`), `--ant-card-pad` (`20px → 12px`), `--ant-cell-py` (`12px → 6px`), and `--ant-section-gap` (`16px → 10px`) simultaneously across forms, ProTables, and drawers.

---

## 2. Live Seed Color System & WCAG AA Contrast Calibration

Four flagship Ant Design 5 Seed palettes power the interactive theme engine, with every derived button fill and text token verified to exceed **>= 4.5:1 WCAG AA** in both Light and Dark themes:

| Seed Preset | Authentic Seed Hex | Light Action / Text (`>= 5.0:1`) | Dark Derived Text (`>= 6.2:1`) | Soft Tinted Surface (Light / Dark) |
| :--- | :--- | :--- | :--- | :--- |
| **拂晓蓝 · Daybreak Blue** | `#1677ff` | `#1668dc` / `#0958d9` | `#69b1ff` | `#e6f4ff` / `#111a2c` |
| **酱紫 · Golden Purple** | `#722ed1` | `#722ed1` / `#531dab` | `#b37feb` | `#f9f0ff` / `#1a1325` |
| **极光绿 · Polar Green** | `#52c41a` | `#237804` / `#237804` | `#73d13d` | `#f6ffed` / `#162312` |
| **日暮橙 · Sunset Orange** | `#fa541c` | `#c9370b` / `#c9370b` | `#ff9c6e` | `#fff2e8` / `#2b1611` |

### Neutral Surface Ladder
- **Light Mode (`defaultAlgorithm`)**: Layout Canvas `#f5f5f5` → Container Card `#ffffff` (`8px` radius, `1px solid #f0f0f0`) → Elevated Popover/Drawer `#ffffff` → Spotlight `#fafafa`.
- **Dark Mode (`darkAlgorithm`, `color-scheme: dark`)**: Layout Canvas `#141414` → Container Card `#1f1f1f` (`1px solid #303030`) → Elevated Popover/Drawer `#262626`.

---

## 3. Canonical Middle-Platform Patterns

1. **ProTable Operations Console**: Pairs a structured multi-field query filter bar, optional batch-selection info alert (`Selected N items`), AntD **Status Dots** (`Processing` animated pulse ring, `Success`, `Warning`, `Error`), numeric **Pagination**, and a **right-docked Slide-over Drawer** (`300ms motionEaseOutCirc`) for zero-context-loss inline editing.
2. **Steps Release Wizard**: Numbered circular step indicators (`28px–32px`) linked by crisp connecting rules transition cleanly from `wait` → `process` (solid Seed fill) → `finish` (tinted Seed outline + checkmark).
3. **Three-State Form Validation**: Inputs communicate state simultaneously through border tint, semantic trailing icon (`CheckCircle2`, `AlertTriangle`, `XCircle`), and accessible helper copy (`success`, `warning`, `error`)—never relying on color alone.
4. **Alerts & Notifications**: Inline `8px` Alert banners (`1px` tinted border + `4%`–`8%` semantic tint) handle persistent guidance, while floating Notification cards enter with subtle `motionEaseOutBack` energy (`cubic-bezier(0.12, 0.4, 0.29, 1.46)`).

---

## 4. Typography & Live-Measured Motion Curves

- **System Enterprise Sans**: `-apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` at `14px / 22px` baseline (`1.5714` line-height) — razor-sharp across dense Chinese & English enterprise tables with zero Songti fallback.
- **Monospace Telemetry**: `JetBrains Mono` with `tabular-nums` for order codes, Seed hex swatches, and token readouts.

| Motion Token | Curve | Duration | Usage |
| :--- | :--- | :--- | :--- |
| `--ant-ease-in-out` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | `200ms` | Buttons, inputs, tabs, density transitions, checkboxes |
| `--ant-ease-out-circ` | `cubic-bezier(0.08, 0.82, 0.17, 1)` | `300ms` | Right-docked Drawer slides, Modal entrance |
| `--ant-ease-out-back` | `cubic-bezier(0.12, 0.4, 0.29, 1.46)` | `200ms` | Floating Notification & Popover arrival |
| `--ant-ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)` | `200ms` | Dropdown menus & Select panels |

---

## 5. Anti-Slop Redlines

- **DO NOT** hardcode `#1677ff` directly on components—always consume `--ant-primary`, `--ant-primary-text`, `--ant-primary-bg`, and `--ant-primary-border` so Seed switching propagates everywhere.
- **DO NOT** place white text on raw `#52c41a` green or `#fa541c` orange pills (which fail 4.5:1 WCAG AA)—use the derived accessible `--ant-primary` / `--ant-primary-text` tokens while showing raw Seed hexes in swatches and status dots.
- **DO NOT** skip Compact density responsiveness—card padding, table cell vertical padding, and button heights must read from `--ant-card-pad`, `--ant-cell-py`, and `--ant-control-h`.
- **DO NOT** embed trademarked Ant Design / Ant Group logos; use the clean-room geometric `AntPrismMark`.
