# Kinetic Swiss Poster — AI Coding Skill (`kinetic-swiss-poster`)

Use this skill to build **concert season microsites, experimental music archives, kinetic festival schedules, bold cultural exhibition platforms, and expressive typographic art-pop interfaces** rooted in 1960s Zurich & Basel Swiss concert posters (Josef Müller-Brockmann, Armin Hofmann, Kunsthalle Basel) — uniting monumental edge-cropped grotesk display numerals, mathematically-stepped diagonal/vertical typographic bars, stark chalk white and stage obsidian polarity, electric concert cobalt, and signal vermilion.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All chalk-white poster stock surfaces, stage-obsidian nocturnal chambers, electric concert cobalt accents, and signal vermilion bars resolve cleanly across `:root` (Stark Chalk White — default Light) and `.dark` (Stage Obsidian):

| Token                                    | `:root` (Stark Chalk White) | `.dark` (Stage Obsidian) | Role                                                                  |
| :--------------------------------------- | :-------------------------- | :----------------------- | :-------------------------------------------------------------------- |
| `--knt-bg`                               | `#f8f8f6`                   | `#0d0d0d`                | Primary chalk-white poster canvas / obsidian concert stage            |
| `--knt-bg-surface`                       | `#eeeeea`                   | `#171717`                | Secondary filter strips, schedule table headers, and index panels     |
| `--knt-bg-elevated`                      | `#ffffff`                   | `#212121`                | Crisp cut `.knt-poster-sheet` cards, composer canvases, and inputs    |
| `--knt-bg-recess`                        | `#e2e2dc`                   | `#060606`                | Recessed empty states, tempo loader tracks, and switch wells          |
| `--knt-bg-stage` / `--knt-on-stage`      | `#0d0d0d` / `#f8f8f6`       | `#141414` / `#f8f8f6`    | High-tension concert stage ribbon band (`.knt-stage-band`)            |
| `--knt-ink`                              | `#0d0d0d`                   | `#f8f8f6`                | Primary display ink (`18.28:1` in both Light & Dark!)                 |
| `--knt-ink-secondary`                    | `#2c2c2a`                   | `#d4d4ce`                | Concert program notes, essay columns, and composer metadata           |
| `--knt-ink-muted`                        | `#52524e`                   | `#a6a69e`                | Tempo indices, dates, and table footnotes (`>= 6.03:1` / `6.57:1`)    |
| `--knt-on-ink`                           | `#f8f8f6`                   | `#0d0d0d`                | High-contrast inverse ink strictly inside `--knt-ink` solid blocks    |
| `--knt-border` / `--knt-border-strong`   | `#c9c9c2` / `#0d0d0d`       | `#333330` / `#f8f8f6`    | Hairline table divisions & bold `2px` poster cut lines                |
| `--knt-cobalt` / `--knt-on-cobalt`       | `#0d47a1` / `#f8f8f6`       | `#6ea8ff` / `#060606`    | Electric concert cobalt primary CTA & focus (`8.12:1` / `8.40:1`)     |
| `--knt-cobalt-text`                      | `#0b3d8c`                   | `#85b7ff`                | AA-verified concert cobalt headings, active tabs, and links           |
| `--knt-vermilion` / `--knt-on-vermilion` | `#c81d11` / `#f8f8f6`       | `#ff766b` / `#0d0d0d`    | Signal vermilion kinetic bar, CTA & error alert (`5.43:1`/`7.46:1`)   |
| `--knt-vermilion-text`                   | `#a8170d`                   | `#ff9087`                | AA-verified concert alerts, solo highlights, and `role="alert"`       |
| `--knt-ochre` / `--knt-on-ochre`         | `#824c00` / `#f8f8f6`       | `#f2b749` / `#0d0d0d`    | Acoustic ochre-gold badge & brass section accent (`6.62:1`/`10.78:1`) |
| `--knt-teal` / `--knt-on-teal`           | `#0b6355` / `#f8f8f6`       | `#5fd6be` / `#060606`    | Kinetic teal acoustic status & open seating tag (`6.74:1`/`11.43:1`)  |
| `--knt-radius-poster`                    | `0px`                       | `0px`                    | Uncompromising razor-cut Swiss poster corner                          |
| `--knt-dur-step`                         | `180ms`                     | `180ms`                  | Metronomic stepped cadence transition (`--knt-ease-tempo`)            |

Typography: `--knt-font-display` (`Archivo` 900 + CJK), `--knt-font-numeral` (`Space Grotesk` + `Archivo` + CJK), `--knt-font-sans` (`Archivo` + CJK), `--knt-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.knt-root`, `.knt-display`, `.knt-numeral`, `.knt-mono`, `.knt-poster-grid`, `.knt-poster-sheet`, `.knt-stage-band`, `.knt-transition`, `.knt-bar-step`, `.knt-tempo-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<KntHallMark>`, `<KntIcon>`, `<KntCroppedNumeral>`, `<KntKineticBars>`, `<KntPosterStage>`, `<KntPosterCard>`, `<KntButton>`, `<KntInput>`, `<KntBadge>`, `<KntLoader>`, `<KntTabs>`, `<KntSwitch>`.

1. **Poster Expressiveness Over Calm Minimalism**: Anchor every primary fold with monumental edge-cropped numerals (`<KntCroppedNumeral value="64" />`), mathematically-stepped progression bars (`<KntKineticBars ratio="sqrt2" />`), and crisp `2px` `--knt-border-strong` cut frames with graphic offset slabs (`--knt-shadow-poster`).
2. **Focus-Visible**: Every interactive button, input, tab, and switch declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knt-cobalt)]`.
3. **Disabled & Loading**: `disabled:cursor-not-allowed disabled:opacity-45`; `<KntButton loading>` sets `aria-busy="true"` with a crisp geometric spinner, while standalone tempo loading uses `<KntLoader />` (`.knt-tempo-sweep`).
4. **Error & Empty**: `<KntInput error="..." />` marks `aria-invalid={true}`, outlines in `var(--knt-vermilion)`, and announces `role="alert"` in `var(--knt-vermilion-text)`. Empty filter states display a stark `--knt-bg-recess` chamber with oversized cropped `00` numeral and instant reset.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Edge-cropped oversized numeral, √2 stepped diagonal bars, stark 0px frame & electric cobalt CTA
<KntPosterCard index="01" tag="MUSICA VIVA · -30°" title="BEETHOVEN / WEBERN">
  <KntKineticBars orientation="horizontal" accent="cobalt" />
  <KntCroppedNumeral value="64" tone="vermilion" />
  <KntButton variant="cobalt">Reserve Concert Seat</KntButton>
</KntPosterCard>

// DON'T: Soft rounded-2xl SaaS cards, blurry pastel shadows, or timid calm editorial whitespace
<div className="rounded-2xl bg-gradient-to-tr from-sky-400/20 to-rose-400/20 shadow-xl backdrop-blur">
  <span>Destroys 1960s kinetic Swiss concert poster tension</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="knt-root min-h-full w-full overflow-x-hidden">`.
- Keep every edge-cropped display numeral (`<KntCroppedNumeral />`) strictly inside an `overflow-hidden` poster chamber so monumental bleed type NEVER triggers horizontal page scrollbars at `390px` or `540px`.
- Route every poster fill, stepped bar, rotated SVG wedge, and stage band through `--knt-*` tokens so Stark Chalk White (`:root`) and Stage Obsidian (`.dark`) preserve `>= 4.5:1` contrast everywhere.
- Apply `min-w-0` on every flex/grid column and wrap multi-column concert schedules inside `overflow-x-auto` (`min-w-[640px]`).
