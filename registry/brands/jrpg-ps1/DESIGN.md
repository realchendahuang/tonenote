# DESIGN.md — PS1 JRPG Menu & Cobalt Dialogue Architecture (`jrpg-ps1`)

> Clean-room 32-bit console JRPG design system inspired by **1990s PlayStation-era vertical cobalt-gradient menu windows, beveled silver-white double frames, bouncing gloved-hand pointer cursors, Active Time Battle (ATB) gauges, and printed strategy-guide layouts** — built for the original fictional saga _Aether Crystal VII_ (以太水晶 VII) across bilingual (`zh` / `en`) dark and light modes.

---

## 1. Aesthetic Doctrine: Beveled Cobalt Depth & Tactical Clarity

Late-1990s 32-bit console RPGs solved an extraordinary information-design challenge: presenting party HP/MP telemetry, live ticking Active Time Battle gauges, linked weapon orb matrices, and dramatic dialogue simultaneously over rich midnight scenes on standard-definition CRT displays. Every surface earned clarity through **beveled double borders**, **vertical cobalt gradients**, **tabular numerals**, and **unmistakable pointer affordance**.

### Non-Negotiable 32-Bit Menu Laws

1. **Vertical Cobalt Gradient Windows (`.ps1-window`)**: Iconic RPG command and dialogue panels flow vertically from royal cobalt (`--ps1-window-top`, `#003399` dark / `#003ca8` light) through deep indigo (`--ps1-window-mid`, `#00144d`) into abyssal navy (`--ps1-window-bottom`, `#000824`), wrapped in a crisp `2px` beveled silver-white frame (`--ps1-window-border`), `1px` dark inner recess (`--ps1-window-recess`), and hard drop shadow (`--ps1-window-shadow`).
2. **Animated White Gloved-Hand Pointer (`Ps1PointerCursor`)**: Selection is never ambiguous. Active commands summon a crisp SVG white gloved hand pointing right with horizontal D-pad hover cadence (`@keyframes ps1-pointer-bob`, `--ps1-dur-bob`), reserving fixed horizontal width so inactive rows stay aligned with zero layout jitter.
3. **Customizable Console Window Tints**: Honoring classic 32-bit RPG Config menus, `<Ps1Window>` supports three calibrated gradient palettes — **Cobalt** (`--ps1-window-bg`), **Emerald** (`--ps1-window-bg-emerald`), and **Crimson** (`--ps1-window-bg-crimson`) — each dark enough at its top stop to keep `--ps1-win-ink` and `--ps1-win-gold` comfortably above WCAG AA.
4. **Dual-Heritage Dark & Light Modes**: Dark Mode (default) renders a **Deep Midnight Battle Stage** (`#060913` / `#0b1224`) where cobalt windows float over faint astral grid points. Light Mode (`:root`) evokes **1990s Printed Strategy-Guide Paper** (`#eef3fb` / `#dfe9f8`) ruled with royal cobalt ink (`#0039a6`) and crisp cobalt menu screenshot plates.

---

## 2. Dual-Mode Color & Contrast Calibration (WCAG AA >= 4.5:1)

Every text-to-surface pairing across both modes — including text positioned over the brightest top stop (`#003399` / `#003ca8`) of `.ps1-window` — maintains **>= 4.5:1 WCAG AA contrast**.

| Token                 | Dark Mode (Default — Midnight Stage) | Light Mode (Strategy-Guide Paper) | Tactical Role                                                 |
| :-------------------- | :----------------------------------- | :-------------------------------- | :------------------------------------------------------------ |
| `--ps1-bg`            | `#060913` (Midnight Stage)           | `#eef3fb` (Sky-Cobalt Paper)      | Primary battle canvas / manual spread                         |
| `--ps1-bg-surface`    | `#0b1224` (Stage Deck)               | `#dfe9f8` (Guide Inset)           | Roster strips, orb vaults, secondary tables                   |
| `--ps1-bg-elevated`   | `#111c38` (Command Deck)             | `#ffffff` (Plate Card)            | Elevated `<Ps1Window variant="panel">` boxes                  |
| `--ps1-ink`           | `#f4f7ff` (Luminous White)           | `#0b1736` (Deep Guide Navy)       | Primary headings & body copy (> 14:1)                         |
| `--ps1-ink-secondary` | `#cfe0ff` (Frost Blue)               | `#1e315c` (Manual Indigo)         | Descriptions & character bios (> 10:1)                        |
| `--ps1-ink-muted`     | `#a3bce8` (Mist Cobalt)              | `#3d517c` (Slate Cobalt)          | Metadata, EX/LV captions (> 6.4:1)                            |
| `--ps1-window-top`    | `#003399` (Cobalt Top)               | `#003ca8` (Guide Plate Top)       | Upper vertical cobalt window stop                             |
| `--ps1-win-ink`       | `#f4f7ff` (Crisp White)              | `#f4f7ff` (Crisp White)           | Dialogue & command text inside cobalt boxes (> 9.5:1)         |
| `--ps1-win-cyan`      | `#6ee0ff` (ATB Cyan)                 | `#6be0ff` (ATB Cyan)              | Ready telemetry & MP highlights inside cobalt boxes (> 6.8:1) |
| `--ps1-win-gold`      | `#ffe078` (Limit Gold)               | `#ffe078` (Limit Gold)            | Active command & Gil readouts inside cobalt boxes (> 8.0:1)   |
| `--ps1-accent-fill`   | `#56d4ff` (Luminous Cyan)            | `#0039a6` (Royal Cobalt)          | Primary CTA fill paired with `--ps1-on-accent` (> 9.9:1)      |
| `--ps1-cyan-text`     | `#6ee0ff` (Luminous Cyan)            | `#005288` (Deep Cerulean)         | AA-calibrated cyan text on page canvas (> 6.2:1)              |
| `--ps1-gold-text`     | `#ffe078` (Limit Gold)               | `#855200` (Ochre Gold)            | AA-calibrated gold labels on page canvas (> 5.3:1)            |
| `--ps1-hp-text`       | `#6ee7a0` (Emerald Cure)             | `#0f6a38` (Forest Cure)           | Healthy HP counters on page canvas (> 5.0:1)                  |
| `--ps1-danger-text`   | `#ff9aa6` (Rose Alert)               | `#b01430` (Crimson Alert)         | Critical HP & form validation errors (> 5.3:1)                |

### Elemental Aether Orb Pigment Tokens

Crystal orb sockets (`<Ps1OrbSocket>`) color-code tactical roles with six high-clarity gemstone pigments: `--ps1-orb-fire` (`#ef4444`), `--ps1-orb-ice` (`#38bdf8`), `--ps1-orb-thunder` (`#facc15`), `--ps1-orb-cure` (`#22c55e`), `--ps1-orb-aether` (`#a855f7`), and `--ps1-orb-support` (`#60a5fa`). Paired slots connect via a horizontal metallic link bar to signal elemental combos.

---

## 3. Typography Stack: 32-Bit Pixel Authority × Bilingual Legibility

- **Console Menu Display (`--ps1-font-display`)**: `"Silkscreen", "Press Start 2P", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — gives title lockups, battle banners, and menu ribbon headers unmistakable 32-bit crispness without corrupting Chinese glyph clarity.
- **Pixel Micro-Counters (`--ps1-font-pixel`)**: `"Press Start 2P", "Silkscreen", "IBM Plex Mono", monospace` — reserved for compact uppercase indicators (`LV 42`, `READY`, `SLOT 1`, `DISC 1`). Never set long prose paragraphs in pixel display fonts.
- **Bilingual Dialogue Sans (`--ps1-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — powers typewriter dialogue boxes, orb lore, and strategy-guide instructions at `14px–15px` with generous `1.65` line height.
- **Battle Telemetry Monospace (`--ps1-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — locks `HP 3420/3850`, `ATB 100%`, `PLAY 42:18:09`, and `MC1-AETH-007` columns strictly aligned during live combat ticks.

---

## 4. `1.75px` Tactical Iconography & Bespoke Console Marks

- **Calibrated Icon Wrapper (`Ps1Icon`)**: Wraps `lucide-react` at `--ps1-icon-stroke` (`1.75px` default; `1.85px` at `14px`, `1.75px` at `16px–18px`, `1.65px` at `22px`) so tactical icons hold crisp silhouette edges inside cobalt windows and on sky-cobalt paper.
- **Bespoke Clean-Room SVGs**:
  - `Ps1CrystalMark`: Multi-faceted Aether Crystal emblem representing the _Aether Crystal VII_ saga.
  - `Ps1PointerCursor`: Iconic white gloved-hand menu cursor with dark comic-style outline and cyan cuff band.
  - `Ps1AtbBar`: Recessed console gauge with subtle vertical notch segments and luminous shimmer when reaching `100% READY`.
  - `Ps1OrbSocket`: Tactile orb socket with radial specular highlight and optional linked-pair gold bridge bar.

---

## 5. D-Pad Motion Language & Anti-Slop Redlines

| Token               | Value                                   | Purpose                                                              |
| :------------------ | :-------------------------------------- | :------------------------------------------------------------------- |
| `--ps1-dur-cursor`  | `90ms cubic-bezier(0.2, 0.9, 0.25, 1)`  | D-pad cursor selection focus, hover highlight, tab snaps             |
| `--ps1-dur-window`  | `140ms cubic-bezier(0.2, 0.9, 0.25, 1)` | Vertical cobalt window unfold (`scaleY(0.9 → 1)`) & sub-menu reveals |
| `--ps1-dur-confirm` | `240ms cubic-bezier(0.2, 0.9, 0.25, 1)` | Command confirmation flash & Memory Card save writes                 |
| `--ps1-dur-bob`     | `900ms ease-in-out infinite`            | Gloved-hand pointer horizontal hover cadence (`translateX(0 → 5px)`) |

- **Reduced Motion Compliance**: `@media (prefers-reduced-motion: reduce)` collapses all `.ps1-transition` durations and freezes `.ps1-pointer-bob`, `.ps1-cursor-blink`, `.ps1-atb-ready`, `.ps1-window-open`, `.ps1-crystal-spin`, and `.ps1-crystal-float`.
- **Anti-Slop Redlines**:
  1. Never drop raw `#56d4ff` or `#ffd452` text onto light paper (`#eef3fb`); always route page-level text through `--ps1-cyan-text` / `--ps1-gold-text` and cobalt-window text through `--ps1-win-cyan` / `--ps1-win-gold`.
  2. Never use copyrighted console trademarks, proprietary franchise character names, or raster sprite rips — keep every asset 100% clean-room _Aether Crystal VII_.
  3. Always apply `min-w-0` on grid/flex children and `overflow-x-hidden` on `.ps1-root` so party ATB rows and orb socket grids never break `390px` mobile layouts.
