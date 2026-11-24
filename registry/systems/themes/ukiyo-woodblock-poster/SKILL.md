# Ukiyo Woodblock Poster — AI Coding Skill (`ukiyo-woodblock-poster`)

Use this skill to build **East Asian print museums, exhibition poster showcases, cultural bookshops, artisan printmaking publishers, and poetic editorial interfaces** rooted in Edo-period Hiroshige & Kuniyoshi polychrome _nishiki-e_ woodblock posters — distinct from dark developer themes like `kanagawa-wave`, leading with aged mulberry washi paper, Prussian Berlin blue, persimmon vermilion, vertical red cartouche title seals, and _bokashi_ graded horizon bands.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All mulberry washi sheets, indigo night lacquer planes, and Edo woodblock pigments resolve cleanly across `:root` (Aged Mulberry Washi — default Light) and `.dark` (Indigo Night Lacquer):

| Token                                       | `:root` (Mulberry Washi) | `.dark` (Night Lacquer) | Role                                                                  |
| :------------------------------------------ | :----------------------- | :---------------------- | :-------------------------------------------------------------------- |
| `--uky-bg`                                  | `#f4ebd7`                | `#181a20`               | Aged mulberry washi paper / indigo night lacquer canvas (`.uky-root`) |
| `--uky-bg-surface`                          | `#ebe0c7`                | `#20242d`               | Secondary tray surfaces, catalog headers, and block strips            |
| `--uky-bg-elevated`                         | `#faf4e6`                | `#292e3a`               | Mounted `.uky-sheet-frame` print cards, plaques, and inputs           |
| `--uky-bg-recess`                           | `#e0d2b4`                | `#111318`               | Recessed empty drawers, switch channels, and baren loader wells       |
| `--uky-bg-band`                             | `#e6ecf4`                | `#1e283b`               | Prussian-tinted bokashi header band                                   |
| `--uky-ink`                                 | `#1b1d24`                | `#f4ebd7`               | Carved sumi keyblock ink / warm washi chalk (`14.19:1` / `14.67:1`)   |
| `--uky-ink-secondary`                       | `#2f333e`                | `#d8d0be`               | Curatorial essays, block provenance notes, and form copy              |
| `--uky-ink-muted`                           | `#4e525f`                | `#a9a69d`               | Kento registry codes, dimensions, captions (`>= 5.21:1` / `5.58:1`)   |
| `--uky-on-ink`                              | `#faf4e6`                | `#181a20`               | Inverse foreground strictly inside solid `--uky-ink` slabs            |
| `--uky-border` / `--uky-border-strong`      | `#c5b699` / `#1b1d24`    | `#3d4454` / `#f4ebd7`   | Inner ledger seams & carved `2px` sumi keyblock perimeters            |
| `--uky-prussian` / `--uky-on-prussian`      | `#1b3f6e` / `#faf4e6`    | `#82b4f5` / `#111318`   | Prussian Berlin Blue primary CTA (`9.66:1` / `8.67:1` AAA)            |
| `--uky-prussian-text`                       | `#1b3f6e`                | `#97c1f8`               | AAA-verified Prussian blue links, series codes, and active labels     |
| `--uky-vermilion` / `--uky-on-vermilion`    | `#b03118` / `#faf4e6`    | `#ff876b` / `#111318`   | Persimmon Vermilion seal fill & alert border (`5.80:1` / `7.90:1`)    |
| `--uky-vermilion-text`                      | `#a12b14`                | `#ff9b85`               | AA-verified vermilion alerts (`role="alert"`) and seal inscriptions   |
| `--uky-pine` / `--uky-on-pine`              | `#205a40` / `#faf4e6`    | `#72d6a4` / `#111318`   | Botanical Pine verified impression fill (`7.37:1` / `10.50:1` AAA)    |
| `--uky-ochre` / `--uky-on-ochre`            | `#7d5308` / `#faf4e6`    | `#f0c465` / `#111318`   | Ki-hada Ochre edition accent (`6.15:1` / `11.32:1`)                   |
| `--uky-border-width` / `--uky-radius-sheet` | `2px` / `2px`            | `2px` / `2px`           | Crisp oban woodblock sheet & carved double-border geometry            |
| `--uky-dur-stamp`                           | `130ms`                  | `130ms`                 | Tactile baren stamp press (`--uky-ease-baren`)                        |

Typography: `--uky-font-display` (`Shippori Mincho` + `Noto Serif SC` + CJK), `--uky-font-sans` (`Plus Jakarta Sans` + CJK), `--uky-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.uky-root`, `.uky-display`, `.uky-mono`, `.uky-bokashi-sky`, `.uky-bokashi-dawn`, `.uky-washi-grain`, `.uky-vertical-seal`, `.uky-sheet-frame`, `.uky-recess`, `.uky-transition`, `.uky-print-settle`, `.uky-baren-pass`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<UkyHanmotoMark>`, `<UkyIcon>`, `<UkyCartoucheSeal>`, `<UkyKentoBar>`, `<UkyWoodblockPrint>`, `<UkySheetFrame>`, `<UkyButton>`, `<UkyInput>`, `<UkyBadge>`, `<UkyLoader>`, `<UkyTabs>`, `<UkySwitch>`.

1. **Vertical Cartouche & Bokashi Craft**: Pair mounted woodblock sheets (`<UkySheetFrame>`) with vertical red title seals (`<UkyCartoucheSeal>` using `.uky-vertical-seal`), kento L-notch bars (`<UkyKentoBar>`), and atmospheric pure-CSS _bokashi_ horizon washes (`.uky-bokashi-sky`).
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uky-prussian)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<UkyButton loading>` announces `aria-busy="true"` with a crisp spinner; standalone baren rubbing renders `<UkyLoader />` (`.uky-baren-pass`).
5. **Error**: `<UkyInput error="..." />` marks `aria-invalid={true}`, highlights in `var(--uky-vermilion)`, and announces `role="alert"` copy in `var(--uky-vermilion-text)`.
6. **Empty**: Render a `.uky-recess` washi-grained drawer with a seal emblem and one-click reset button to restore filtered woodblock editions.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Mulberry washi sheet, Prussian Berlin blue CTA, vertical persimmon cartouche title seal
<UkySheetFrame code="ANH-1856-01" blocks="12-BLOCK · OBAN" title="Sumida Bridge Evening Rain" band="band">
  <UkyCartoucheSeal title="隅田川夕立" subtitle="名所江戸" />
  <UkyButton variant="prussian">Pull Baren Proof</UkyButton>
</UkySheetFrame>

// DON'T: Dark Neovim code-editor chrome, blurred neon glass cards, or low-contrast beige-on-cream text
<div className="rounded-3xl bg-[#1f1f28] text-[#727169] backdrop-blur-md">
  <span>Confuses Edo nishiki-e exhibition posters with dark IDE colorschemes</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="uky-root min-h-full w-full overflow-x-hidden">` so `4px` registration shadows never trigger horizontal scroll.
- Route every washi paper tier, Prussian blue wash, persimmon seal, and sumi border strictly through `--uky-*` tokens so Mulberry Washi (`:root`) and Indigo Night Lacquer (`.dark`) invert cleanly with zero contrast regressions.
- Apply `min-w-0` on every flex/grid column and wrap edition catalog tables inside `overflow-x-auto` (`min-w-[600px]`) for `390px` mobile safety.
