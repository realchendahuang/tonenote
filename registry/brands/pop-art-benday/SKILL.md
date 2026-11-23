# Pop Art Ben-Day — AI Coding Skill (`pop-art-benday`)

Use this skill to build **contemporary art galleries, silkscreen edition vaults, creative printmaking studios, bold editorial campaigns, and high-impact exhibition interfaces** rooted in 1960s Roy Lichtenstein & Andy Warhol gallery screenprints and Ben-Day halftone dot printing — uniting pure-CSS staggered 45° Ben-Day dot screens, bold `3px` India ink borders, offset halftone shadows, punchy primary colors, and stark gallery white / midnight gallery dark polarity.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All gallery wall surfaces, India ink keyplate borders, Ben-Day dot channels, and Pop Art primaries resolve cleanly across `:root` (Stark 1960s Gallery White — default Light) and `.dark` (Midnight Gallery Exhibition):

| Token                                       | `:root` (Gallery White) | `.dark` (Midnight Gallery) | Role                                                               |
| :------------------------------------------ | :---------------------- | :------------------------- | :----------------------------------------------------------------- |
| `--bdy-bg`                                  | `#ffffff`               | `#111318`                  | Stark exhibition white wall / midnight gallery room                |
| `--bdy-bg-surface`                          | `#f5f3ec`               | `#191d26`                  | Printmaking rag tray, filter headers, and catalog strips           |
| `--bdy-bg-elevated`                         | `#ffffff`               | `#222733`                  | Framed silkscreen panels, caption plaques, and edition cards       |
| `--bdy-bg-recess`                           | `#eae6da`               | `#0a0c10`                  | Recessed empty states, loader tracks, and switch wells             |
| `--bdy-bg-canary`                           | `#fff4bd`               | `#2e2812`                  | Warm canary gallery highlight band                                 |
| `--bdy-ink`                                 | `#111111`               | `#f7f5ee`                  | Primary India ink keyplate copy (`18.88:1` / `17.03:1`)            |
| `--bdy-ink-secondary`                       | `#2a2a2e`               | `#d2d0c8`                  | Gallery wall essays, edition details, and form instructions        |
| `--bdy-ink-muted`                           | `#4d4d54`               | `#a3a6b2`                  | Edition numbers, LPI telemetry, captions (`>= 6.72:1` / `6.16:1`)  |
| `--bdy-on-ink`                              | `#ffffff`               | `#111318`                  | Inverse ink inside solid keyplate CTA slabs                        |
| `--bdy-border` / `--bdy-border-strong`      | `#c9c4b6` / `#111111`   | `#3a4152` / `#f7f5ee`      | Inner ledger seams & bold `3px` India ink keyplate frames          |
| `--bdy-cobalt` / `--bdy-on-cobalt`          | `#144bb8` / `#ffffff`   | `#72a8ff` / `#0a0c10`      | Primary Cobalt silkscreen CTA (`7.70:1` / `8.16:1`)                |
| `--bdy-cobalt-text`                         | `#1242a3`               | `#8cb9ff`                  | AA-verified cobalt links, plate codes, and active highlights       |
| `--bdy-vermilion` / `--bdy-on-vermilion`    | `#c81d1d` / `#ffffff`   | `#ff7a75` / `#0a0c10`      | Pop Vermilion accent & validation error fill (`5.75:1` / `7.73:1`) |
| `--bdy-vermilion-text`                      | `#b31919`               | `#ff948f`                  | AA-verified vermilion alerts (`role="alert"`) and proof stamps     |
| `--bdy-canary` / `--bdy-on-canary`          | `#f6c90e` / `#111111`   | `#f6c90e` / `#111111`      | Canary Yellow callout slab strictly w/ `#111111` (`11.94:1` AAA)   |
| `--bdy-canary-text`                         | `#7a5b00`               | `#f6c90e`                  | AA-verified amber-canary ink on gallery surfaces                   |
| `--bdy-magenta` / `--bdy-on-magenta`        | `#ad1457` / `#ffffff`   | `#ff82ba` / `#0a0c10`      | Warhol-style silkscreen magenta colorway (`6.97:1` / `8.53:1`)     |
| `--bdy-kelly` / `--bdy-on-kelly`            | `#0f6a5e` / `#ffffff`   | `#56dec8` / `#0a0c10`      | Registration kelly-cyan verified badge (`6.47:1` / `11.82:1`)      |
| `--bdy-border-width` / `--bdy-radius-frame` | `3px` / `0px`           | `3px` / `0px`              | Unmistakable 1960s silkscreen sharp-cornered keyplate framing      |
| `--bdy-dur-snap`                            | `110ms`                 | `110ms`                    | Crisp squeegee press-snap (`--bdy-ease-press`)                     |

Typography: `--bdy-font-display` (`Archivo Black` + `Work Sans` + CJK), `--bdy-font-sans` (`Work Sans` + CJK), `--bdy-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.bdy-root`, `.bdy-display`, `.bdy-mono`, `.bdy-benday-ink`, `.bdy-benday-cobalt`, `.bdy-benday-vermilion`, `.bdy-benday-canary`, `.bdy-benday-coarse`, `.bdy-frame`, `.bdy-halftone-plate`, `.bdy-transition`, `.bdy-plate-pop`, `.bdy-squeegee-pass`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BdyGalleryMark>`, `<BdyIcon>`, `<BdyRegistrationBar>`, `<BdyCaptionPlaque>`, `<BdyPrintPlate>`, `<BdyGalleryFrame>`, `<BdyButton>`, `<BdyInput>`, `<BdyBadge>`, `<BdyLoader>`, `<BdyTabs>`, `<BdySwitch>`.

1. **Keyplate & Halftone Discipline**: Major gallery panels use `<BdyGalleryFrame>` with `3px` `--bdy-border-strong` borders, `0px` sharp corners, solid offset shadows (`--bdy-shadow-frame`), and optional pure-CSS Ben-Day dot screens (`.bdy-benday-*`) — distinct from Japanese manga speedlines or 1980s Memphis squiggles.
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bdy-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<BdyButton loading>` sets `aria-busy="true"` with a bold ink spinner; standalone screenproofing renders `<BdyLoader />` (`.bdy-squeegee-pass` animated ink bar).
5. **Error**: `<BdyInput error="..." />` marks `aria-invalid={true}`, borders in `var(--bdy-vermilion)`, and announces `role="alert"` in `var(--bdy-vermilion-text)`.
6. **Empty**: Render a Ben-Day dotted recessed box with a registration crosshair icon and a single-click reset button to restore filtered silkscreen editions.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: 3px India-ink frame, staggered pure-CSS Ben-Day screen, Canary Yellow strictly with #111111 ink
<BdyGalleryFrame edition="ED. 14/50" screen="4-SCREEN · 45°" title="Cobalt Brushstroke No. 4" band="canary">
  <p className="bdy-mono text-xs text-[var(--bdy-cobalt-text)]">MERCER SCREENPRINT GALLERY · 1964</p>
  <BdyButton variant="cobalt">Pull Proof Sheet</BdyButton>
</BdyGalleryFrame>

// DON'T: White text on canary yellow, soft rounded-3xl glass cards, Japanese manga speedlines, or 80s squiggles
<div className="rounded-3xl bg-[#f6c90e] text-white shadow-xl backdrop-blur-md">
  <span>Fails WCAG contrast and violates 1960s Pop Art Ben-Day gallery authenticity</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="bdy-root min-h-full w-full overflow-x-hidden">`.
- Route every ink border, Ben-Day dot channel, button fill, and edition plaque strictly through `--bdy-*` tokens so Gallery White (`:root`) and Midnight Gallery (`.dark`) invert cleanly with zero contrast regressions.
- Place `min-w-0` on every flex/grid column and wrap edition ledger tables in `overflow-x-auto` (`min-w-[600px]`) so `390px` viewports never trigger horizontal page scroll.
