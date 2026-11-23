# DESIGN.md — Ant Design 5 (Dynamic Seed Token Enterprise Standard)

> Unofficial clean-room study grounded in official **Ant Design v5** (`antd/es/theme` `defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`): `#f5f5f5` layout canvas, `#ffffff` `8px` cards, `#141414`/`#1f1f1f`/`#262626` dark hierarchy, `#1677ff` Daybreak Blue (`hover #4096ff`, `active #0958d9`; Dark `#1668dc` / `#3c89e8` / `#1554ad`), official `32px/14px` Default vs `28px/12px` Compact density, `6px` control radius, and `cubic-bezier(0.645, 0.045, 0.355, 1)` motion grammar.

---

## 1. Seed → Map → Alias: The Ant Design 5 Token Architecture

Ant Design 5 replaced static Less stylesheets with a three-tier algorithmic token pipeline:

1. **Seed Tokens (Intent Layer)**: Atomic inputs—`colorPrimary` (`#1677ff`), `borderRadius` (`6px` controls / `8px` cards), `fontSize` (`14px`)—express brand intent cleanly.
2. **Map Tokens (Algorithmic Derivation)**: Theme algorithms (`defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`) expand each Seed into 10-step ramps where **hover lightens toward step 5** (`#1677ff → #4096ff` in Light; `#1668dc → #3c89e8` in Dark) and **active deepens toward step 7** (`#0958d9` in Light; `#1554ad` in Dark).
3. **Density Tokens (Official Compact Algorithm)**: Switching between **Default** and **Compact** scales `--ant-control-h` (`32px → 28px`), `--ant-control-h-lg` (`40px → 36px`), `--ant-font-base` (`14px → 12px`), `--ant-card-pad` (`20px → 12px`), and `--ant-cell-py` (`12px → 8px`) simultaneously.

---

## 2. Official Seed Presets & Surface Hierarchy

Four official Ant Design v5 preset palettes drive `<AntThemeScope>` (`[data-ant-seed="blue|purple|green|volcano"]`):

| Seed Preset | Official Seed Hex (`color-6`) | Light Action / Hover / Active | Dark Action / Hover / Active | Soft Surface (Light / Dark) |
| :--- | :--- | :--- | :--- | :--- |
| **拂晓蓝 · Daybreak Blue** (`blue-6`) | `#1677ff` | `#1677ff` / `#4096ff` / `#0958d9` | `#1668dc` / `#3c89e8` / `#1554ad` | `#e6f4ff` / `#111a2c` |
| **酱紫 · Golden Purple** (`purple-6`) | `#722ed1` | `#722ed1` / `#9254de` / `#531dab` | `#642ab5` / `#854eca` / `#51258f` | `#f9f0ff` / `#1a1325` |
| **极光绿 · Polar Green** (`green-6`) | `#52c41a` | `#389e0d` / `#52c41a` / `#237804` | `#3c8618` / `#49aa19` / `#274916` | `#f6ffed` / `#162312` |
| **火山红 · Volcano** (`volcano-6`) | `#fa541c` | `#d4380d` / `#fa541c` / `#ad2102` | `#d84a1b` / `#e87040` / `#aa3e19` | `#fff2e8` / `#2b1611` |

> **Palette Naming Precision**: In Ant Design v5 `seed.ts`, `#fa541c` is officially **Volcano (`火山红`, `volcano-6`)**, whereas **Sunset Orange (`日暮橙`, `orange-6`)** is `#fa8c16`. Never mislabel `#fa541c` as Sunset Orange.

### Neutral Surface Ladder
- **Light Mode (`defaultAlgorithm`)**: Layout Canvas `#f5f5f5` (`--ant-bg-layout`) → Container Card `#ffffff` (`--ant-bg-container`, `8px` radius, `1px solid #f0f0f0`) → Elevated Drawer/Popup `#ffffff` (`--ant-bg-elevated`) → Spotlight `#fafafa` (`--ant-bg-spotlight`).
- **Dark Mode (`darkAlgorithm`)**: Layout Canvas `#141414` → Container Card `#1f1f1f` (`1px solid #303030`) → Elevated Drawer/Popup `#262626`.

---

## 3. Canonical Middle-Platform Patterns & Boundary States

1. **ProTable Operations Console**: Multi-field query filter bar, built-in table density toggle (`Default 32px` / `Compact 28px`), batch-selection info alert, animated `Processing` / semantic Status Dots, pagination, and a **right-docked Slide-over Drawer** (`300ms motionEaseOutCirc`).
2. **Steps Release Wizard**: Circular step indicators transitioning cleanly from `wait` → `process` → `finish`.
3. **Boundary States (`loading`, `error`, `focus-visible`)**:
   - **Loading**: `<AntButton loading>` embeds `<AntSpinner>` and sets `aria-busy="true"`; `<AntSkeleton>` renders `4px` pulse placeholders during async table/card hydration.
   - **Validation (`success | warning | error`)**: `<AntInputField>` combines semantic border color, trailing icon, `aria-invalid`, and helper feedback text.
   - **Focus Ring (`.ant-focus`)**: Crisp `2px solid var(--ant-primary-border)` + `3px var(--ant-primary-ring)` halo on keyboard focus.

---

## 4. Typography & Live-Measured Motion Curves

- **System Enterprise Sans**: `-apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif` (`14px/22px` Default; `12px` Compact).
- **Monospace Telemetry**: `JetBrains Mono` with `tabular-nums` for IDs, versions, quotas, and timestamps.

| Motion Token | Curve | Duration | Usage |
| :--- | :--- | :--- | :--- |
| `--ant-ease-in-out` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | `200ms` | Buttons, inputs, tabs, density transitions |
| `--ant-ease-out-circ` | `cubic-bezier(0.08, 0.82, 0.17, 1)` | `300ms` | Right-docked Drawers, Modals |
| `--ant-ease-out-back` | `cubic-bezier(0.12, 0.4, 0.29, 1.46)` | `200ms` | Floating Notifications & Popovers |
| `--ant-ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)` | `200ms` | Dropdowns & Select menus |

---

## 5. Anti-Slop Redlines

- **DO NOT** use Dark Mode `#1668dc` as Light Mode primary blue, and **DO NOT** darken AntD v5 primary buttons on hover—Light hover MUST brighten (`#1677ff → #4096ff`) and Dark hover MUST brighten (`#1668dc → #3c89e8`).
- **DO NOT** invent custom Compact heights (`24px` or `26px`)—official Ant Design v5 Compact height is **`28px`** (`12px` base font).
- **DO NOT** place floating theme-switcher bars at the top of end-user business pages; reserve Seed/Density experimentation for component labs or tenant settings forms.
- **DO NOT** embed Ant Group trademarks; use the clean-room geometric `<AntPrismMark>`.
