# Desert Adobe Santa Fe — AI Coding Skill (`desert-adobe-santa-fe`)

Use this skill to craft **Santa Fe Pueblo Revival architecture journals, Southwestern earthen plaster & silversmith ledgers, high-desert sunlight pigment studios, and calm organic craft portals** anchored in sun-baked adobe clay daylight (`:root` default: `#f4e6d8` / `#fbf4ec` / `#eedccb`), canyon dusk dark (`.dark`: `#1e1713` / `#28201a` / `#322720`), canyon sienna (`#9e3e1c` Light / `#f28a63` Dark), turquoise silver inlay (`#12656e` Light / `#6bd6df` Dark), and carved viga timber beams.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All adobe walls, canyon dusk shadows, burnt sienna earth tones, and turquoise inlays resolve via `:root` (Sun-Baked Adobe Clay Light — default), `.dark` (Canyon Dusk Dark), and live inlay modifiers (`.adb-inlay-sienna`, `.adb-inlay-turquoise`):

| Token                  | `:root` (Adobe Clay)     | `.dark` (Canyon Dusk)    | Role                                                             |
| :--------------------- | :----------------------- | :----------------------- | :--------------------------------------------------------------- |
| `--adb-bg`             | `#f4e6d8`                | `#1e1713`                | Sun-baked adobe clay / canyon dusk canvas (`.adb-root`)          |
| `--adb-bg-deep`        | `#e9d6c3`                | `#150f0c`                | Recessed kiva niche, form inputs & journal quotes (`.adb-niche`) |
| `--adb-bg-card`        | `#fbf4ec`                | `#28201a`                | Hand-troweled adobe plaster card container (`.adb-plaster`)      |
| `--adb-bg-surface`     | `#eedccb`                | `#322720`                | Carved timber bench, tab rails & craft swatches (`.adb-bench`)   |
| `--adb-bg-active`      | `#e2cbb5`                | `#3b2e26`                | Highlighted workshop row & selected architectural study          |
| `--adb-ink`            | `#1e1713`                | `#f4e6d8`                | Primary Newsreader serif headings & architectural titles         |
| `--adb-ink-sub`        | `#3d2f27`                | `#dfcdbd`                | Field essays, clay specifications & ledger prose                 |
| `--adb-ink-muted`      | `#5a473c`                | `#c2ae9d`                | Elevation angles, parcel codes & helper captions (`>= 5.60:1`)   |
| `--adb-border`         | `#d4bca4`                | `#4e3e33`                | Standard adobe wall seams & table borders                        |
| `--adb-border-strong`  | `#9f846a`                | `#715b4b`                | Emphasized input frames, outlined triggers & bezel rims          |
| `--adb-sienna-text`    | `#833114`                | `#f79c7b`                | AA Canyon Sienna readable ink & earth badges (`>= 4.90:1`)       |
| `--adb-sienna-fill`    | `#9e3e1c`                | `#f28a63`                | Primary sienna CTA fill paired with `--adb-on-sienna`            |
| `--adb-turquoise-text` | `#0d535b`                | `#6bd6df`                | AA Turquoise Silver readable ink & mineral badges (`>= 4.92:1`)  |
| `--adb-turquoise-fill` | `#12656e`                | `#6bd6df`                | Secondary turquoise CTA fill paired with `--adb-on-turquoise`    |
| `--adb-ochre-text`     | `#6a450b`                | `#ebc071`                | AA desert gold ochre sunlight metadata (`>= 4.83:1`)             |
| `--adb-sage-text`      | `#2e5235`                | `#94cf9b`                | AA high-desert sagebrush status indicators                       |
| `--adb-chili-text`     | `#941f1c`                | `#ffa29a`                | AA Chimayó chili validation errors & `role="alert"` banners      |
| `--adb-inlay`          | `var(--adb-sienna)`      | `var(--adb-sienna)`      | Live-switchable focus outline & active plaster rim               |
| `--adb-inlay-text`     | `var(--adb-sienna-text)` | `var(--adb-sienna-text)` | Live-switchable AA inlay foreground ink                          |
| `--adb-inlay-fill`     | `var(--adb-sienna-fill)` | `var(--adb-sienna-fill)` | Live-switchable primary fill (`--adb-on-inlay`)                  |
| `--adb-radius-plaster` | `12px`                   | `12px`                   | Softened hand-troweled adobe parapet card radius                 |
| `--adb-dur-sun`        | `420ms`                  | `420ms`                  | Unhurried desert solar shadow transition                         |

Typography: `--adb-font-display` (`Newsreader` + `Noto Serif SC`), `--adb-font-ui` (`Work Sans` + CJK sans), `--adb-font-mono` (`Space Mono`, `tabular-nums`). Utilities: `.adb-root`, `.adb-plaster`, `.adb-plaster-active`, `.adb-viga-rule`, `.adb-bench`, `.adb-niche`, `.adb-display`, `.adb-mono`, `.adb-transition`, `.adb-silver-sheen`.

---

## 2. Core Primitives & Southwestern Craft (`primitives.tsx`)

Exported primitives: `<AdbPuebloMark>`, `<AdbMesaHorizon>`, `<AdbTurquoiseInlay>`, `<AdbPlasterCard>`, `<AdbInlaySwitcher>`, `<AdbButton>`, `<AdbBadge>`, `<AdbInput>`, `<AdbToggle>`, `<AdbTabs>`, `<AdbIcon>`.

1. **Carved Viga Timber Framing**: Pass `vigaTrim` to `<AdbPlasterCard>` to cap containers with a grounded cedar beam border (`.adb-viga-rule`) referencing Santa Fe protruding ceiling joists without crowding mobile margins.
2. **Focus-Visible & Keyboard Safety**: Every interactive trigger carries `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)]`.
3. **7-State Integrity**: `<AdbButton>` drops to `opacity-45` when disabled and animates a serene `Sun` indicator with `aria-busy`; `<AdbInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--adb-chili-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .adb-root + live inlay modifier and pair warm earthen adobe semantic tokens
<div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
  <AdbPlasterCard active vigaTrim>
    <AdbButton variant="primary">Mix Lime Plaster</AdbButton>
  </AdbPlasterCard>
</div>

// DON'T: Drop pale #6bd6df turquoise text onto light adobe clay or swap dusk earth for cool black
<div className="bg-zinc-950 text-[#f28a63]">
  <span className="bg-[#f4e6d8] text-[#6bd6df]">Fails WCAG AA & desert earthiness</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.adb-root` and `.adb-inlay-sienna` or `.adb-inlay-turquoise` on every scene root.
- Load `Newsreader`, `Work Sans`, `Space Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — zero `@import url(...)` inside `tokens.css`.
- Wrap commission tables, studio slips, and live JSON profiles in `overflow-x-auto` inside `min-w-0` wrappers for spotless `390px` viewports.
