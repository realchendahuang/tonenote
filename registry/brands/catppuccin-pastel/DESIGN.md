# DESIGN.md — Catppuccin Pastel Developer Workbench (`catppuccin-pastel`)

> Clean-room soothing pastel developer theme design system rooted in the **official Catppuccin Mocha dark palette and Catppuccin Latte light palette, velvety pastel syntax semantics (Mauve, Peach, Sapphire, Green), soft `10px` rounded dev cards, and live flavor accent switching** — engineered for bilingual (`zh` / `en`) dotfile suites, code editors, and terminal workbenches.

---

## 1. Aesthetic Doctrine: Warm Contrast Without Glare

Developer tools often polarize into harsh `#000000` high-glare dark modes or sterile corporate grays. Catppuccin Pastel solves eye strain by anchoring dark surfaces in **warm deep violet-slate Mocha (`#1e1e2e` / `#181825` / `#313244`)** and daylight surfaces in **soft overcast Latte (`#eff1f5` / `#e6e9ef` / `#ffffff`)**, letting muted pastel accents carry clear semantic hierarchy without visual fatigue.

### Non-Negotiable Pastel Workbench Laws

1. **Official Layered Elevation Ladder (Crust → Mantle → Base → Surface)**: Never flatten cards and chrome into a single gray. Use `--ctp-bg-crust` for window titlebars, `--ctp-bg-mantle` for sidebars and line-number gutters, `--ctp-bg` for the primary canvas, and `--ctp-bg-surface` / `--ctp-bg-surface1` for `10px` rounded dev cards and interactive pills.
2. **Live 4-Flavor Accent Switching**: Users personalize their Catppuccin environment around a signature accent — **Mauve** (`--ctp-mauve`), **Peach** (`--ctp-peach`), **Sapphire** (`--ctp-sapphire`), or **Green** (`--ctp-green`). Switching `.ctp-accent-mauve` through `.ctp-accent-green` dynamically updates `--ctp-accent`, `--ctp-accent-fill`, `--ctp-accent-text`, and `--ctp-accent-soft` across the entire UI.
3. **AA-Calibrated Dual-Mode Readability**: Bright Mocha pastels (`#cba6f7`, `#fab387`, `#74c7ec`, `#a6e3a1`) shine effortlessly against `#1e1e2e` (`> 8.6:1`), while Latte text variants (`--ctp-mauve-text`, `--ctp-peach-text`, `--ctp-sapphire-text`, `--ctp-green-text`) step deeper to guarantee **>= 4.8:1 WCAG AA contrast** over `#eff1f5` and `#ffffff`.
4. **Cozy Code & Dotfile Realism**: Every buffer inside `<CtpCodeWindow>` uses realistic Neovim Lua, Starship TOML, Ghostty, and Tmux configurations rendered with pastel syntax coloring, crisp line numbers, and calm blinking cursor cues.

---

## 2. Official Mocha (Default Dark) & Latte (Light) Color Architecture

| Token               | Dark Mode (Default — Mocha) | Light Mode (Latte)           | Workbench Role                                            |
| :------------------ | :-------------------------- | :--------------------------- | :-------------------------------------------------------- |
| `--ctp-bg`          | `#1e1e2e` (Mocha Base)      | `#eff1f5` (Latte Base)       | Primary workspace canvas                                  |
| `--ctp-bg-mantle`   | `#181825` (Mocha Mantle)    | `#e6e9ef` (Latte Mantle)     | Editor gutters, recessed trays, footer strips             |
| `--ctp-bg-crust`    | `#11111b` (Mocha Crust)     | `#dce0e8` (Latte Crust)      | Code window titlebars & terminal chrome                   |
| `--ctp-bg-surface`  | `#262638` (Elevated Card)   | `#ffffff` (Pure Latte Card)  | Soft `10px` rounded cards & form containers               |
| `--ctp-bg-surface1` | `#313244` (Mocha Surface 0) | `#e6e9ef` (Latte Surface 0)  | Tab tracks, code badges, secondary controls               |
| `--ctp-ink`         | `#cdd6f4` (Mocha Text)      | `#4c4f69` (Latte Text)       | Primary headings & buffer text (> 7.2:1)                  |
| `--ctp-ink-sub`     | `#bac2de` (Mocha Subtext 1) | `#5c5f77` (Latte Subtext 1)  | Body paragraphs & port descriptions (> 5.7:1)             |
| `--ctp-ink-muted`   | `#a6adc8` (Mocha Subtext 0) | `#61657e` (Calibrated Sub 0) | Comments, timestamps & line numbers (> 5.0:1)             |
| `--ctp-mauve`       | `#cba6f7` (Mocha Mauve)     | `#8839ef` (Latte Mauve)      | Keywords, active default flavor accent                    |
| `--ctp-peach`       | `#fab387` (Mocha Peach)     | `#fe640b` (Latte Peach)      | Constants, warm accent flavor (`--ctp-peach-text`)        |
| `--ctp-sapphire`    | `#74c7ec` (Mocha Sapphire)  | `#209fb5` (Latte Sapphire)   | Functions, cool accent flavor (`--ctp-sapphire-text`)     |
| `--ctp-green`       | `#a6e3a1` (Mocha Green)     | `#40a02b` (Latte Green)      | Strings, synced status (`--ctp-green-text`)               |
| `--ctp-red`         | `#f38ba8` (Mocha Red)       | `#d20f39` (Latte Red)        | Validation errors & destructive alerts (`--ctp-red-text`) |
| `--ctp-yellow`      | `#f9e2af` (Mocha Yellow)    | `#df8e1d` (Latte Yellow)     | Types, warning pills & window indicators                  |

---

## 3. Typography Stack: Soft Geometric Sans × Cozy Ligature Mono

- **Display & UI Sans (`--ctp-font-display` / `--ctp-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — friendly open counters and soft terminals complement `10px` card geometry across both English and Chinese text.
- **Coding & Config Monospace (`--ctp-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — keeps Lua tables, TOML key-value columns, shell commands, and version tags effortlessly scannable.

---

## 4. `1.7px` Developer Iconography & Soft `10px` Component Anatomy

- **Icon Calibration (`CtpIcon`)**: `lucide-react` calibrated to `1.7px` stroke (`1.8px` at `14px`, `1.7px` at `16px–18px`, `1.6px` at `22px`) for cozy IDE sidebar harmony.
- **Signature Primitives**:
  - `<CtpAccentPicker>` exposes the live Mauve / Peach / Sapphire / Green dot switcher directly in headers and labs.
  - `<CtpCodeWindow>` renders recessed `--ctp-bg-crust` window chrome with pastel red/yellow/green status dots, line numbers in `--ctp-ink-muted`, and semantic pastel tokens (`mauve`, `sapphire`, `green`, `peach`, `yellow`, `lavender`).
  - `<CtpInput>` and `<CtpButton>` enforce all 7 interactive states (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading` with `aria-busy`, and `error` with `aria-invalid` + `role="alert"`).

---

## 5. Velvety Cushion Motion & Anti-Slop Redlines

| Token             | Value                                  | Purpose                                                      |
| :---------------- | :------------------------------------- | :----------------------------------------------------------- |
| `--ctp-dur-tap`   | `130ms cubic-bezier(0.22, 1, 0.36, 1)` | Button presses, switch detents, copy feedback                |
| `--ctp-dur-glide` | `220ms cubic-bezier(0.22, 1, 0.36, 1)` | Live flavor accent re-tinting & tab highlights               |
| `--ctp-dur-bloom` | `340ms cubic-bezier(0.22, 1, 0.36, 1)` | Verified sync banners & toast settle (`translateY(5px → 0)`) |

- **Anti-Slop Redlines**: Never introduce pure `#000000` black surfaces or aggressive cyberpunk neon glows into Mocha, never place bright `#fe640b` peach text directly on Latte `#eff1f5` without `--ctp-peach-text`, never wrap code buffers without `min-w-0` overflow containment, and keep every scene crisp from `390px` mobile to widescreen editors.
