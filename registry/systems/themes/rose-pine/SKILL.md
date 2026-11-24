# Rosé Pine — AI Coding Skill (`rose-pine`)

Use this skill to craft **Soho independent literary presses, poetic poetry-and-code broadsheets, tri-edition theme exporters, and low-glare reading salons** anchored in the three official Rosé Pine palettes — **Main** (`#191724`), **Moon** (`#232136`), and **Dawn** (`#faf4ed`) — with live-switchable Love, Pine, Foam, Gold, and Iris silk-ribbon accents.

---

## 1. Verified Token Quick Reference (`tokens.css`)

Host surfaces resolve via `.dark` (Rosé Pine Main — default) and `:root` (Rosé Pine Dawn), live edition proofs flip via `.rpn-edition-main`, `.rpn-edition-moon`, and `.rpn-edition-dawn`, and active accents shift via `.rpn-mood-love`, `.rpn-mood-pine`, `.rpn-mood-foam`, `.rpn-mood-iris`, and `.rpn-mood-gold`:

| Token               | `.dark` (Main)         | `:root` (Dawn)         | Role                                          |
| :------------------ | :--------------------- | :--------------------- | :-------------------------------------------- |
| `--rpn-bg`          | `#191724`              | `#faf4ed`              | Primary Base canvas (`.rpn-root`)             |
| `--rpn-bg-deep`     | `#13111c`              | `#ede3d8`              | Recessed code well & tray (`.rpn-panel-deep`) |
| `--rpn-bg-surface`  | `#1f1d2e`              | `#fffdf9`              | Plush `12px` card & folio sheet (`.rpn-card`) |
| `--rpn-bg-elevated` | `#26233a`              | `#f2e9e1`              | Overlay track, table header, pill surface     |
| `--rpn-ink`         | `#e0def4`              | `#3d3857`              | Primary headings & focal verses               |
| `--rpn-ink-sub`     | `#c4c1de`              | `#575279`              | Long-form bilingual essays & prose            |
| `--rpn-ink-muted`   | `#a39ec2`              | `#605a7e`              | Line numbers, stamps & subtle comments        |
| `--rpn-rule`        | `#2e2a45`              | `#dfdad9`              | Standard `1px` card border                    |
| `--rpn-love-text`   | `#f188a6`              | `#933c56`              | AA Love rubric, validation alerts             |
| `--rpn-pine-text`   | `#7eb8cf`              | `#215a70`              | AA Pine links & syntax keywords               |
| `--rpn-foam-text`   | `#9ccfd8`              | `#266470`              | AA Foam properties & proofed badges           |
| `--rpn-gold-text`   | `#f6c177`              | `#7d4f08`              | AA Gold strings, dates & footnotes            |
| `--rpn-iris-text`   | `#c4a7e7`              | `#624d7d`              | AA Iris selectors & chapter kickers           |
| `--rpn-rose-text`   | `#ebbcba`              | `#8f4340`              | AA dusty Rose epigraph tint                   |
| `--rpn-accent-fill` | `var(--rpn-love-fill)` | `var(--rpn-love-fill)` | Active silk CTA fill (`--rpn-on-accent`)      |
| `--rpn-accent-text` | `var(--rpn-love-text)` | `var(--rpn-love-text)` | Active silk AA text token                     |
| `--rpn-radius-card` | `12px`                 | `12px`                 | Plush literary card radius                    |
| `--rpn-dur-glide`   | `240ms`                | `240ms`                | Edition & mood cross-fade (`--rpn-ease-soho`) |

Canonical tri-edition reference tokens on `:root`:

- **Main**: `--rpn-main-base` (`#191724`), `--rpn-main-surface` (`#1f1d2e`), `--rpn-main-overlay` (`#26233a`), `--rpn-main-text` (`#e0def4`), `--rpn-main-love` (`#eb6f92`), `--rpn-main-pine` (`#31748f`), `--rpn-main-foam` (`#9ccfd8`), `--rpn-main-gold` (`#f6c177`), `--rpn-main-iris` (`#c4a7e7`), `--rpn-main-rose` (`#ebbcba`).
- **Moon**: `--rpn-moon-base` (`#232136`), `--rpn-moon-surface` (`#2a273f`), `--rpn-moon-overlay` (`#393552`), `--rpn-moon-text` (`#e0def4`), `--rpn-moon-pine` (`#3e8fb0`), `--rpn-moon-rose` (`#ea9a97`).
- **Dawn**: `--rpn-dawn-base` (`#faf4ed`), `--rpn-dawn-surface` (`#fffaf3`), `--rpn-dawn-overlay` (`#f2e9e1`), `--rpn-dawn-text-raw` (`#575279`).

Live galley-proof tokens inside `.rpn-edition-main`, `.rpn-edition-moon`, and `.rpn-edition-dawn`: `--rpn-ed-bg`, `--rpn-ed-surface`, `--rpn-ed-overlay`, `--rpn-ed-ink`, `--rpn-ed-ink-sub`, `--rpn-ed-ink-muted`, `--rpn-ed-rule`, plus `--rpn-ed-love` / `--rpn-ed-pine` / `--rpn-ed-foam` / `--rpn-ed-gold` / `--rpn-ed-iris` / `--rpn-ed-rose` and their AA `-text` counterparts.

Typography: `--rpn-font-display` (`Fraunces`), `--rpn-font-ui` (`DM Sans` + CJK sans), `--rpn-font-mono` (`JetBrains Mono`). Utilities: `.rpn-root`, `.rpn-card`, `.rpn-panel-deep`, `.rpn-folio-frame`, `.rpn-edition-canvas`, `.rpn-silk-ribbon`, `.rpn-drop-cap`, `.rpn-display`, `.rpn-mono`, `.rpn-transition`, `.rpn-velvet-rise`, `.rpn-ink-breathe`, `.rpn-quill-spin`, `.rpn-ribbon-sway`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported components & helpers: `<RpnAtelierMark>`, `<RpnEditionRibbon>`, `<RpnFolioFrame>`, `<RpnSilkBookmark>`, `<RpnMoodPicker>`, `<RpnIcon>`, `<RpnLoader>`, `<RpnButton>`, `<RpnBadge>`, `<RpnInput>`, `<RpnToggle>`, `<RpnTabs>`, `<RpnCssWindow>`, `rpnMoodClass`, `rpnEditionClass`, `RPN_EDITION_SPECS`, `RPN_PIGMENT_SPECS`.

1. **Live Edition Flipping**: Wrap galley proofs in `<RpnFolioFrame edition={edition}>` and `<RpnCssWindow edition={edition}>` so switching Main / Moon / Dawn flips the actual preview surface between `#191724`, `#232136`, and `#faf4ed`.
2. **Silk-Ribbon Mood Cascade**: Attach `.rpn-mood-${mood}` alongside `.rpn-root` so buttons, tabs, silk bookmarks, and focus rings re-tint cohesively.
3. **Accessible States**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]`; `<RpnButton loading />` sets `aria-busy="true"`; `<RpnInput error="..." />` marks `aria-invalid={true}` and renders `role="alert"` in `--rpn-love-text`.

---

## 3. Do / Don't Examples

```tsx
// DO: Frame broadsheet galleys with live Main/Moon/Dawn edition proofs and silk bookmarks
<div className={`rpn-root rpn-mood-${mood} min-h-full w-full overflow-x-hidden`}>
  <RpnEditionRibbon value={edition} onChange={setEdition} locale="en" />
  <RpnFolioFrame edition={edition} folioStamp="GALLEY PROOF" ribbonMood={mood}>
    <RpnSilkBookmark mood={mood} roman="I" label="Love" active inEditionCanvas />
  </RpnFolioFrame>
</div>

// DON'T: Use raw Dawn Gold (#ea9d34) text on parchment, stark #000000 dark canvas, or generic CLI hero boxes
<div className="bg-black text-[#ea9d34]">Violates Soho literary warmth and contrast</div>
```

---

## 4. Integration & Mobile Safety Checklist

- Load `Fraunces`, `DM Sans`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json`.
- Keep `min-w-0` on every grid/flex child and `overflow-x-auto` strictly around tables and `<RpnCssWindow>` blocks so `390px` viewports never overflow horizontally.
