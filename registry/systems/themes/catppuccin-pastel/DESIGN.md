# DESIGN.md — Catppuccin Pastel Café Studio (`catppuccin-pastel`)

> Soothing four-flavour pastel developer design system grounded in the **official Catppuccin palette** — supporting live switching across **Latte (`#eff1f5`)**, **Frappé (`#303446`)**, **Macchiato (`#24273a`)**, and **Mocha (`#1e1e2e`)**, all **14 canonical pastel accents** (including Mocha Pink `#f5c2e7` and Mocha Blue `#89b4fa`), soft `10px` rounded dev cards, and Whiskers-ready multi-target config export.

---

## 1. Visual Thesis: Warm Pastel Harmony Without Glare

Rather than forcing developers into stark `#000000` dark modes or sterile gray light modes, **Catppuccin Pastel** anchors every workspace in four carefully calibrated roast depths:

- **Latte (`:root` Light — `#eff1f5` Base / `#e6e9ef` Mantle / `#dce0e8` Crust)**: Overcast daylight paper paired with `#4c4f69` slate-violet text and saturated daylight pastels.
- **Frappé (`.ctp-flavour-frappe` — `#303446` Base / `#292c3c` Mantle / `#232634` Crust)**: Muted, airy medium-dark pastel slate for daytime studio sessions.
- **Macchiato (`.ctp-flavour-macchiato` — `#24273a` Base / `#1e2030` Mantle / `#181926` Crust)**: Rich dusk violet-blue balancing warmth and depth.
- **Mocha (`.dark` Default Dark — `#1e1e2e` Base / `#181825` Mantle / `#11111b` Crust)**: Deep velvety midnight canvas paired with `#cdd6f4` lavender-white ink and luminous low-glare pastels.

---

## 2. Four-Flavour & 14-Accent Token Architecture (`tokens.css`)

All tokens live under `--ctp-*` in `tokens.css`. `:root` declares **Latte** (`color-scheme: light`) plus explicit 4-flavour reference tokens, `.dark` declares **Mocha** (`color-scheme: dark`), `.ctp-flavour-{latte,frappe,macchiato,mocha}` power live 4-flavour switching, and `.ctp-accent-{mauve,pink,blue,peach,sapphire,green,teal,lavender}` live-tint the entire UI.

| Token                          | `.dark` (Mocha Default) | `:root` (Latte Light)   | Studio Role                                    |
| :----------------------------- | :---------------------- | :---------------------- | :--------------------------------------------- |
| `--ctp-bg`                     | `#1e1e2e`               | `#eff1f5`               | Primary Base canvas (`.ctp-root`)              |
| `--ctp-bg-mantle`              | `#181825`               | `#e6e9ef`               | Mantle recessed header, gutter & input wells   |
| `--ctp-bg-crust`               | `#11111b`               | `#dce0e8`               | Crust terminal chrome & code titlebars         |
| `--ctp-bg-surface`             | `#262638`               | `#ffffff`               | Soft `10px` rounded `.ctp-card` containers     |
| `--ctp-bg-surface1`            | `#313244`               | `#e6e9ef`               | Interactive chips, Surface0 panels & badges    |
| `--ctp-bg-surface2`            | `#45475a`               | `#ccd0da`               | Elevated dividers & secondary pills            |
| `--ctp-ink`                    | `#cdd6f4`               | `#4c4f69`               | Primary headings & code buffer foreground      |
| `--ctp-ink-sub`                | `#bac2de`               | `#5c5f77`               | Secondary descriptions & Markdown body copy    |
| `--ctp-ink-muted`              | `#a6adc8`               | `#61657e`               | Comments, line numbers & metadata labels       |
| `--ctp-flavour-latte-base`     | `#eff1f5`               | `#eff1f5`               | Canonical Latte Base swatch reference          |
| `--ctp-flavour-frappe-base`    | `#303446`               | `#303446`               | Canonical Frappé Base swatch reference         |
| `--ctp-flavour-macchiato-base` | `#24273a`               | `#24273a`               | Canonical Macchiato Base swatch reference      |
| `--ctp-flavour-mocha-base`     | `#1e1e2e`               | `#1e1e2e`               | Canonical Mocha Base swatch reference          |
| `--ctp-rosewater`              | `#f5e0dc`               | `#dc8a78`               | 01 · Rosewater pastel accent                   |
| `--ctp-flamingo`               | `#f2cdcd`               | `#dd7878`               | 02 · Flamingo pastel accent                    |
| `--ctp-pink`                   | `#f5c2e7`               | `#ea76cb`               | 03 · Pink pastel accent (`--ctp-pink-text`)    |
| `--ctp-mauve`                  | `#cba6f7`               | `#8839ef`               | 04 · Mauve default accent (`--ctp-mauve-text`) |
| `--ctp-red`                    | `#f38ba8`               | `#d20f39`               | 05 · Red validation alert (`--ctp-red-text`)   |
| `--ctp-maroon`                 | `#eba0ac`               | `#e64553`               | 06 · Maroon pastel accent                      |
| `--ctp-peach`                  | `#fab387`               | `#fe640b`               | 07 · Peach warm accent (`--ctp-peach-text`)    |
| `--ctp-yellow`                 | `#f9e2af`               | `#df8e1d`               | 08 · Yellow highlight (`--ctp-yellow-text`)    |
| `--ctp-green`                  | `#a6e3a1`               | `#40a02b`               | 09 · Green strings/synced (`--ctp-green-text`) |
| `--ctp-teal`                   | `#94e2d5`               | `#179299`               | 10 · Teal accents (`--ctp-teal-text`)          |
| `--ctp-sky`                    | `#89dceb`               | `#04a5e5`               | 11 · Sky operator accent                       |
| `--ctp-sapphire`               | `#74c7ec`               | `#209fb5`               | 12 · Sapphire callouts (`--ctp-sapphire-text`) |
| `--ctp-blue`                   | `#89b4fa`               | `#1e66f5`               | 13 · Blue functions/links (`--ctp-blue-text`)  |
| `--ctp-lavender`               | `#b4befe`               | `#7287fd`               | 14 · Lavender symbols (`--ctp-lavender-text`)  |
| `--ctp-accent-fill`            | `var(--ctp-mauve-fill)` | `var(--ctp-mauve-fill)` | Live active CTA fill (`--ctp-on-accent`)       |

---

## 3. Typography & 1.7px Developer Iconography

- **Display & UI Sans (`--ctp-font-display` / `--ctp-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- **Coding & Config Monospace (`--ctp-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`tabular-nums`)
- **Icon Strategy (`CtpIcon`)**: `lucide-react` calibrated to `1.7px` stroke (`--ctp-icon-stroke`) to harmonize with `10px` card radii (`--ctp-radius-card`) and `8px` controls (`--ctp-radius-ctrl`).

---

## 4. WCAG 2.1 AA Contrast & Polarity Verification

All default Latte (`:root`) and Mocha (`.dark`) surfaces and interactive accent text/fill pairings are mathematically calibrated to exceed WCAG 2.1 AA contrast (`>= 4.5:1` body/muted text, `>= 3.0:1` primary actions, `>= 0.20` light/dark luminance delta):

- **Mocha Dark (`.dark`, `#1e1e2e` Base / `#262638` Card)**:
  - `--ctp-ink` (`#cdd6f4`) on `#1e1e2e`: `11.55:1`; on `#262638`: `10.10:1`.
  - `--ctp-ink-muted` (`#a6adc8`) on `#1e1e2e`: `7.79:1`.
  - All bright Mocha pastels (`#cba6f7` Mauve `8.72:1`, `#f5c2e7` Pink `10.97:1`, `#89b4fa` Blue `8.16:1`, `#fab387` Peach `9.99:1`, `#a6e3a1` Green `11.83:1`, `#74c7ec` Sapphire `9.55:1`, `#94e2d5` Teal `11.73:1`) clear AA effortlessly on `#1e1e2e` and pair with `--ctp-bg-crust` (`#11111b`) button ink (`>= 8.5:1`).
- **Latte Light (`:root`, `#eff1f5` Base / `#ffffff` Card)**:
  - `--ctp-ink` (`#4c4f69`) on `#eff1f5`: `7.27:1`; on `#ffffff`: `8.25:1`.
  - `--ctp-ink-muted` (`#61657e`) on `#eff1f5`: `5.18:1`.
  - Deepened Latte `-text` / `-fill` variants (`--ctp-mauve-text: #7228d6`, `--ctp-pink-text: #a82086`, `--ctp-blue-text: #1551c8`, `--ctp-peach-text: #9c3800`, `--ctp-green-text: #276e18`, `--ctp-sapphire-text: #126d7d`, `--ctp-teal-text: #0f686d`) guarantee `>= 5.3:1` readability over `#eff1f5` and `#ffffff`.
- **Light/Dark Luminance Separation**: `#eff1f5` (`L = 0.876`) vs `#1e1e2e` (`L = 0.015`) = `0.861` delta.

---

## 5. Velvety Cushion Motion & Anti-Slop Redlines

| Token               | Value                            | Purpose                                    |
| :------------------ | :------------------------------- | :----------------------------------------- |
| `--ctp-dur-tap`     | `130ms`                          | Keycap tap & switch detent                 |
| `--ctp-dur-glide`   | `220ms`                          | 4-flavour & 14-accent live cross-fade      |
| `--ctp-dur-bloom`   | `340ms`                          | Sync banner & toast settle                 |
| `--ctp-ease-velvet` | `cubic-bezier(0.22, 1, 0.36, 1)` | Cushion ease-out with zero harsh overshoot |

- **Anti-Slop Redlines**:
  1. Never drop pure `#000000` panels or harsh neon cyberpunk shadows into Catppuccin Mocha, Macchiato, or Frappé surfaces.
  2. Never place bright raw Latte pastels (`#ea76cb` Pink or `#fe640b` Peach) as small body copy directly on `#eff1f5` — always consume `--ctp-pink-text`, `--ctp-peach-text`, `--ctp-blue-text`, and `--ctp-mauve-text`.
  3. Never hardcode a fixed flavour override without respecting host Light/Dark mode switching via `useCtpFlavourState()`.
  4. Never omit `min-w-0` on grid children or `overflow-x-auto` inside `<CtpCodeWindow>` code blocks.
