# Kyoto Matcha Tea — AI Coding Skill (`kyoto-matcha-tea`)

Use this skill to craft **Kyoto Uji tea pavilions, stone-milled cultivar archives, bamboo chasen whisking studios, and serene asymmetric chashitsu interfaces** governed by woven tatami straw daylight (`:root` default: `#efead8` / `#f8f5ea` / `#e9e3cd`), raku kiln black-glaze dark (`.dark`: `#171a16` / `#20241e` / `#292e26`), Uji stone-milled matcha green (`#2f592c` Light / `#8cd186` Dark), roasted hojicha amber (`#7f4e1a` Light / `#dfad72` Dark), and woven tatami border hems.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All tatami mats, black-raku kiln depths, stone-milled matcha greens, and hojicha accents resolve via `:root` (Woven Tatami Straw Light — default), `.dark` (Raku Kiln Black-Glaze Dark), and live tea modifiers (`.mtc-tea-matcha`, `.mtc-tea-hojicha`):

| Token                 | `:root` (Tatami Straw)   | `.dark` (Raku Kiln Dark) | Role                                                            |
| :-------------------- | :----------------------- | :----------------------- | :-------------------------------------------------------------- |
| `--mtc-bg`            | `#efead8`                | `#171a16`                | Woven tatami straw / raku kiln canvas (`.mtc-root`)             |
| `--mtc-bg-deep`       | `#e4dec7`                | `#10120f`                | Sunken ro hearth, inputs & tea-scroll excerpts (`.mtc-hearth`)  |
| `--mtc-bg-card`       | `#f8f5ea`                | `#20241e`                | Shoji paper & tokonoma alcove card container (`.mtc-alcove`)    |
| `--mtc-bg-surface`    | `#e9e3cd`                | `#292e26`                | Cedar tea tray, tab tracks & harvest chips (`.mtc-tray`)        |
| `--mtc-bg-active`     | `#ddd5ba`                | `#31372e`                | Highlighted cultivar row & selected tea entry                   |
| `--mtc-ink`           | `#171a16`                | `#efead8`                | Primary Shippori Mincho headings, tea names & scroll phrases    |
| `--mtc-ink-sub`       | `#32382f`                | `#d7d1be`                | Tea notes, harvest descriptions & archive prose                 |
| `--mtc-ink-muted`     | `#4c5448`                | `#b6b09c`                | Lot codes, temperature ticks & helper captions (`>= 5.36:1`)    |
| `--mtc-border`        | `#cbc2a4`                | `#3a4236`                | Shoji mullion & tatami mat dividers                             |
| `--mtc-border-strong` | `#968d70`                | `#586353`                | Emphasized utensil rims, input borders & kettle gauge frames    |
| `--mtc-matcha-text`   | `#284d25`                | `#8cd186`                | AA Uji Matcha readable ink & cultivar badges (`>= 5.25:1`)      |
| `--mtc-matcha-fill`   | `#2f592c`                | `#8cd186`                | Primary matcha CTA & tokonoma scroll fill (`--mtc-on-matcha`)   |
| `--mtc-hojicha-text`  | `#6e4214`                | `#e5b57c`                | AA Roasted Hojicha readable ink & stem-tea badges (`>= 5.15:1`) |
| `--mtc-hojicha-fill`  | `#7f4e1a`                | `#dfad72`                | Secondary hojicha CTA fill paired with `--mtc-on-hojicha`       |
| `--mtc-celadon-text`  | `#24524a`                | `#84cfc1`                | AA celadon tea-caddy metadata & harvest status                  |
| `--mtc-hanko-text`    | `#91261e`                | `#fca29a`                | AA vermilion hanko validation errors & scald-temp warnings      |
| `--mtc-tea`           | `var(--mtc-matcha)`      | `var(--mtc-matcha)`      | Live-switchable focus outline & active alcove border            |
| `--mtc-tea-text`      | `var(--mtc-matcha-text)` | `var(--mtc-matcha-text)` | Live-switchable AA tea foreground ink                           |
| `--mtc-tea-fill`      | `var(--mtc-matcha-fill)` | `var(--mtc-matcha-fill)` | Live-switchable primary fill (`--mtc-on-tea`)                   |
| `--mtc-radius-alcove` | `8px`                    | `8px`                    | Crisp shoji-frame tea alcove corners                            |
| `--mtc-dur-swirl`     | `8.5s`                   | `8.5s`                   | Meditative slow matcha microfoam swirl cycle                    |

Typography: `--mtc-font-display` (`Shippori Mincho` + `Noto Serif SC`), `--mtc-font-ui` (`Zen Kaku Gothic New` + CJK sans), `--mtc-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.mtc-root`, `.mtc-alcove`, `.mtc-alcove-active`, `.mtc-tatami-edge`, `.mtc-tokonoma-scroll`, `.mtc-tray`, `.mtc-hearth`, `.mtc-display`, `.mtc-mono`, `.mtc-transition`, `.mtc-foam-swirl`, `.mtc-kettle-mist`.

---

## 2. Core Primitives & Chashitsu Spatial Craft (`primitives.tsx`)

Exported primitives: `<MtcTeaSealMark>`, `<MtcTokonomaScroll>`, `<MtcChawanBowl>`, `<MtcBrewGauge>`, `<MtcAlcoveCard>`, `<MtcTeaSwitcher>`, `<MtcButton>`, `<MtcBadge>`, `<MtcInput>`, `<MtcToggle>`, `<MtcTabs>`, `<MtcIcon>`.

1. **Asymmetric Tokonoma & Tatami Hem Discipline**: Mount `<MtcAlcoveCard scrollPhrase="一期一会" scrollCode="MTC-08" tatamiEdge>` to anchor an authentic vertical hanging scroll alongside horizontal bilingual prose with a calm woven tatami border hem. Keep scroll phrases concise (`4–10` characters) so `390px` viewports stay generous.
2. **Focus-Visible & Keyboard Safety**: Every interactive element declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)]`.
3. **Disabled / Loading / Error**: `<MtcButton>` dims cleanly to `opacity-45` when disabled and animates a serene loading indicator with `aria-busy`; `<MtcInput error="..." />` applies `aria-invalid` and renders `role="alert"` in `--mtc-hanko-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .mtc-root + live tea accent and pair woven tatami & raku kiln semantic tokens
<div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
  <MtcAlcoveCard active tatamiEdge scrollPhrase="和敬清寂" scrollCode="MTC-08">
    <MtcButton variant="primary">Whisk Bowl</MtcButton>
  </MtcAlcoveCard>
</div>

// DON'T: Drop bright neon #8cd186 text onto tatami straw or swap raku dark for cool slate
<div className="bg-slate-950 text-[#8cd186]">
  <span className="bg-[#efead8] text-[#8cd186]">Fails WCAG AA & chashitsu calm</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.mtc-root` and `.mtc-tea-matcha` or `.mtc-tea-hojicha` on every scene root.
- Load `Shippori Mincho`, `Zen Kaku Gothic New`, `IBM Plex Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — zero `@import url(...)` inside `tokens.css`.
- Wrap harvest matrices, tea-gathering slips, and JSON configurations in `overflow-x-auto` inside `min-w-0` wrappers for spotless `390px` rendering.
