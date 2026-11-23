# DESIGN.md — Fantasy RPG Scroll (`fantasy-rpg`)

> Clean-room CRPG and tabletop parchment design system rooted in **obsidian tavern oak, aged illuminated vellum, pure-CSS double-bevel tarnished gold framing, jewel-toned HP/MP/XP vitality meters, and interactive d20 encounter chronicles** — crafted for bilingual (`zh` / `en`) game companions, character folios, lore codices, and narrative tools.

---

## 1. Aesthetic Doctrine: Illuminated Manuscript Meets Tavern Oak

Fantasy RPG Scroll treats the viewport as an **open leather-bound campaign folio resting on a candlelit tavern table**. Unlike flat dark-mode dashboards or plastic neon game launchers, every container earns tactile weight through **double-bevel tarnished gold framing (`.rpg-frame`)**, **recessed carved inventory wells (`.rpg-frame-inset`)**, **pure-CSS parchment grain (`.rpg-parchment`)**, and **jewel-toned vitality meters**.

### Non-Negotiable Realm Craft Laws

1. **Pure-CSS Double-Bevel Tarnished Gold Frames (`.rpg-frame`)**: Every primary sheet, quest log, and encounter card uses multi-layered inset/outset bevel shadows (`--rpg-gold`, `--rpg-border-strong`, `--rpg-bevel-light`, `--rpg-bevel-dark`) paired with four SVG/CSS corner filigree diamonds via `<RpgFrame ornate />`. Zero brittle nine-slice PNGs or external textures are required.
2. **Dual-Realm Surface Fidelity (`:root` Vellum & `.dark` Oak)**: Default `.dark` mode evokes deep hearth-lit tavern oak (`#17120e` / `#241c15` / `#2f241b`) with parchment ivory ink (`#f3e7ce`). Switching to `:root` light mode unfurls an aged illuminated vellum scroll (`#f4ead5` / `#e8d8b7` / `#fbf5e6`) inked in dark iron-gall (`#24190f`) and weathered sepia (`#5c4936`).
3. **Jewel-Toned HP / MP / XP Bars With Calibrated AA Readouts**: Ruby vitality (`--rpg-hp`: `#c92a2a`), sapphire arcana (`--rpg-mp`: `#2b5ea8`), and emerald chronicle progress (`--rpg-xp`: `#2b8a4e`) fill recessed dark meter troughs (`--rpg-meter-track`) with notched quarter ticks. Numeric labels always sit outside the liquid fill using dedicated AA text tokens (`--rpg-hp-text`, `--rpg-mp-text`, `--rpg-xp-text`) so ratios stay legible at every fill percentage.
4. **Clean-Room Worldbuilding (_Chronicle of Ashvale_)**: Every scene stays grounded in an original high-craft fantasy setting — lantern wardens, cinder-glass relics, the Sunken Belltower, and `ASH-*` guild crests — with zero copyrighted RPG franchise trademarks or binary font files.

---

## 2. Dual-Mode Color Architecture & WCAG AA Calibration

Every foreground/background pairing meets or exceeds **4.5:1 WCAG AA contrast** across both Obsidian Tavern Oak dark mode and Aged Illuminated Vellum light mode.

| Token                        | Dark Mode (`.dark` — Default Oak)     | Light Mode (`:root` — Vellum)         | Tabletop & UI Role                 |
| :--------------------------- | :------------------------------------ | :------------------------------------ | :--------------------------------- |
| `--rpg-bg`                   | `#17120e` (Obsidian Tavern Oak)       | `#f4ead5` (Aged Illuminated Vellum)   | Primary table / parchment canvas   |
| `--rpg-bg-surface`           | `#241c15` (Aged Oak Panel)            | `#e8d8b7` (Tanned Parchment)          | Quest logs, codex cards, sidebars  |
| `--rpg-bg-elevated`          | `#2f241b` (Carved Timber Card)        | `#fbf5e6` (Illuminated Folio)         | Active relic inspector & modals    |
| `--rpg-bg-inset`             | `#120d0a` (Carved Obsidian Well)      | `#dfcca5` (Recessed Vellum Slot)      | 4x4 inventory cells & input wells  |
| `--rpg-ink`                  | `#f3e7ce` (Parchment Ivory, >12.1:1)  | `#24190f` (Iron-Gall Ink, >12.1:1)    | Primary headlines & narrative copy |
| `--rpg-ink-secondary`        | `#d7c6a5` (Vellum Warm, >8.9:1)       | `#3f2f20` (Aged Quill Brown, >8.9:1)  | Dialogue text & item lore notes    |
| `--rpg-ink-muted`            | `#b7a482` (Muted Gold-Ash, >6.2:1)    | `#5c4936` (Weathered Sepia, >5.2:1)   | Secondary metadata & stat labels   |
| `--rpg-gold`                 | `#c9a24b` (Tarnished Gold)            | `#b5892a` (Antique Brass)             | Double-bevel borders & focus rings |
| `--rpg-gold-text`            | `#e0ba63` (Burnished Gold, >7.9:1)    | `#76520c` (Deep Ochre Gold, >5.1:1)   | AA gold captions, seals & badges   |
| `--rpg-gold-fill`            | `#c9a24b` (`--rpg-on-gold` `#17120e`) | `#8f6716` (`--rpg-on-gold` `#fbf5e6`) | Primary gilded action buttons      |
| `--rpg-hp` / `--rpg-hp-text` | `#c92a2a` / `#ff8787` (>5.9:1)        | `#c92a2a` / `#9b1c1c` (>5.8:1)        | Vitality meter fill & error alerts |
| `--rpg-mp` / `--rpg-mp-text` | `#2b5ea8` / `#7db4ff` (>6.8:1)        | `#2b5ea8` / `#1d4682` (>6.6:1)        | Arcana meter fill & spell badges   |
| `--rpg-xp` / `--rpg-xp-text` | `#2b8a4e` / `#66d98c` (>8.4:1)        | `#2b8a4e` / `#1a6134` (>5.3:1)        | Experience bar fill & quest reward |

Dark crest plaques (`--rpg-plate-bg`, `--rpg-plate-surface`, `--rpg-plate-ink`, `--rpg-plate-ink-muted`, `--rpg-plate-border`) remain dark oak with gilded borders even in light mode, mirroring wax-sealed leather guild charters laid atop pale vellum.

---

## 3. Typography Hierarchy: Chiseled Serif × Literary Folio × Tabular Dice

- **Display (`--rpg-font-display`)**: `"Cinzel", "Crimson Pro", "Noto Sans SC", "PingFang SC", Georgia, serif` — carved classical capitals for realm banners, character names, and chapter dividers.
- **Literary Body (`--rpg-font-body`)**: `"Crimson Pro", "Noto Sans SC", "PingFang SC", Georgia, serif` — generous literary serif proportions (`1.6` line-height) for quest lore, codex manuscripts, and tavern encounters.
- **Bilingual UI (`--rpg-font-ui`)**: `"Noto Sans SC", "PingFang SC", "Crimson Pro", system-ui, sans-serif` — keeps compact Chinese and English labels balanced inside 4x4 inventory grids and form controls.
- **Tabular Dice & Ledgers (`--rpg-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — aligns `d20` roll outcomes, `STR/DEX/INT/WIS/CHA` modifiers (`+3`), `HP 84/100` fractions, and `ASH-*` guild crest numbers without jitter.

---

## 4. `1.65px` Forged-Brass Iconography & Signature Components

- **Icon Calibration (`RpgIcon`)**: Wraps `lucide-react` at calibrated stroke weights (`1.75px` at `14px`, `1.65px` at `16px`, `1.6px` at `18px`, `1.55px` at `22px`) to echo engraved brass clasps and swordsmith maker's marks.
- **Heraldic Emblem (`RpgCrestMark`)**: Clean-room geometric Ashvale guild crest rendered in crisp SVG strokes using `currentColor` and `--rpg-gold`.
- **4x4 Inventory Matrix (`RpgSlotTile`)**: Square recessed wells (`.rpg-frame-inset`) displaying rarity corner gems (`common`, `uncommon`, `rare`, `relic`), item count badges, equipped gold seals, and keyboard focus outlines.
- **Vitality & Arcana Gauges (`RpgMeter`)**: Carved meter trough (`--rpg-meter-track`) with jeweled bar gradient, 25%/50%/75% engraved brass tick lines, and smooth width transitions.

---

## 5. Motion Signature & Anti-Slop Redlines

| Token / Class      | Value                          | Purpose                                                                                 |
| :----------------- | :----------------------------- | :-------------------------------------------------------------------------------------- |
| `--rpg-dur-latch`  | `120ms` (`--rpg-ease-tome`)    | Carved button press, toggle clasp, and inventory slot selection                         |
| `--rpg-dur-page`   | `240ms` (`--rpg-ease-tome`)    | Chapter tab transitions and HP/MP/XP gauge bar updates                                  |
| `--rpg-dur-unfurl` | `380ms` (`.rpg-scroll-unfurl`) | Newly appended tavern chronicle entries and verified charter panels                     |
| `.rpg-dice-tumble` | `420ms` (`--rpg-ease-tome`)    | Grounded tabletop settle when rolling `d20` or `2d6` skill checks                       |
| `.rpg-rune-spin`   | `1.1s linear infinite`         | Compass astrolabe spinner inside `<RpgLoader>` (reduced under `prefers-reduced-motion`) |

- **Anti-Slop Redlines**: Never place low-contrast bright gold text (`#c9a24b`) on light vellum (always use `--rpg-gold-text`), never render unreadable text directly over emerald or ruby fills (render numeric readouts in `--rpg-hp-text` / `--rpg-mp-text` / `--rpg-xp-text` above the trough), never use cyan/magenta neon cyber glows, and always apply `min-w-0` + `overflow-x-hidden` so 4x4 grids and encounter logs hold zero horizontal overflow at `390px`.
