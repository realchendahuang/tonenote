# Constructivist Agitprop — AI Coding Skill (`constructivist-agitprop`)

Use this skill to build **avant-garde poster studios, duotone editorial broadsheets, letterpress print archives, bold cultural landing pages, and kinetic typography compositors** driven by diagonal wedge tension, uncoated kraft newsprint (`#efe6d5`), soot carbon black (`#141312`), vermilion red (`#c92a1d`), and thunderous condensed uppercase type.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, carbon ink, vermilion fills, and press textures resolve through `:root` (Kraft Newsprint Paper — default) and `.dark` (Soot Carbon Nocturne):

| Token                                 | `:root` (Kraft Paper) | `.dark` (Soot Carbon) | Role                                                 |
| :------------------------------------ | :-------------------- | :-------------------- | :--------------------------------------------------- |
| `--cnv-bg`                            | `#efe6d5`             | `#141312`             | Primary uncoated newsprint / carbon press canvas     |
| `--cnv-bg-surface`                    | `#e4d8c1`             | `#1e1c1a`             | Secondary broadsheet trays & filter bars             |
| `--cnv-bg-elevated`                   | `#f7f1e5`             | `#282522`             | Elevated proof sheets, forms & inspectors            |
| `--cnv-bg-press`                      | `#d8c8ab`             | `#0d0c0b`             | Recessed switch tracks & stamp wells                 |
| `--cnv-ink`                           | `#141312`             | `#efe6d5`             | Monumental display titles & primary ink              |
| `--cnv-ink-secondary`                 | `#2f2c28`             | `#d5cab6`             | Editorial summaries & ledger cells                   |
| `--cnv-ink-muted`                     | `#575045`             | `#aca18e`             | Plate numbers & print-run metadata                   |
| `--cnv-on-ink`                        | `#efe6d5`             | `#141312`             | Inverse ink inside solid `--cnv-ink` bands           |
| `--cnv-rule`                          | `#141312`             | `#e6dcc8`             | `3px` (`--cnv-rule-width`) structural press rules    |
| `--cnv-rule-subtle`                   | `#bfb299`             | `#433d36`             | Interior hairline dividers inside print tables       |
| `--cnv-red-fill` / `--cnv-on-red`     | `#b82317` / `#faf6ee` | `#c2271b` / `#faf6ee` | AA vermilion CTA & wedge stamp (`5.92:1` / `5.41:1`) |
| `--cnv-red-text`                      | `#9c1e14`             | `#ff7e73`             | AA vermilion kickers, labels & form alerts           |
| `--cnv-ochre-fill` / `--cnv-on-ochre` | `#e0a526` / `#141312` | `#e0a526` / `#141312` | High-impact signal ochre callout (`8.47:1` AAA)      |
| `--cnv-ochre-text`                    | `#6e4c07`             | `#f0be4f`             | AA ochre stamp labels on newsprint / carbon          |
| `--cnv-shadow-press`                  | `5px 5px 0 #141312`   | `5px 5px 0 #c92a1d`   | Zero-blur letterpress offset elevation               |
| `--cnv-radius-cut`                    | `0px`                 | `0px`                 | Guillotine-cut 0px edge discipline                   |
| `--cnv-dur-strike`                    | `90ms`                | `90ms`                | Mechanical press strike (`--cnv-ease-press`)         |

Typography: `--cnv-font-display` (`Anton` + `Barlow Condensed` + CJK sans), `--cnv-font-condensed` (`Barlow Condensed`), `--cnv-font-ui` (`Space Grotesk`), `--cnv-font-mono` (`Space Mono`, `tabular-nums`). Utilities: `.cnv-root`, `.cnv-display`, `.cnv-condensed`, `.cnv-mono`, `.cnv-halftone`, `.cnv-diagonal-band`, `.cnv-wedge-right`, `.cnv-press-frame`, `.cnv-transition`, `.cnv-wedge-thrust`, `.cnv-press-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<CnvWedgeMark>`, `<CnvIcon>`, `<CnvAgitPlate>`, `<CnvBroadsheetPanel>`, `<CnvButton>`, `<CnvInput>`, `<CnvBadge>`, `<CnvLoader>`, `<CnvTabs>`, `<CnvSwitch>`.

1. **Default / Hover / Active**: Every panel and button holds `0px` cut edges (`--cnv-radius-cut`) with `3px` `--cnv-rule` frames and hard `--cnv-shadow-press` offsets that strike flush (`--cnv-shadow-strike`) in `90ms` on press.
2. **Focus-Visible**: All controls enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<CnvButton loading>` sets `aria-busy="true"`, or use `<CnvLoader />` (angled `-18deg` press-roller sweep bar).
5. **Error**: `<CnvInput error="..." />` marks `aria-invalid={true}`, borders in `var(--cnv-red)`, and renders `role="alert"` in `var(--cnv-red-text)`.
6. **Empty**: Display a `.cnv-diagonal-band` empty notice framed in `3px` `--cnv-rule` with an immediate reset CTA.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Diagonal wedge CTA, newsprint halftone ground, AA --cnv-red-text kicker & 0px press frame
<CnvBroadsheetPanel code="PR24-03" title="KINO POSTER EDITION" ribbon="2-INK LITHO">
  <p className="cnv-mono text-xs text-[var(--cnv-red-text)]">AXIS -30° · KRAFT 180GSM</p>
  <CnvButton variant="wedge">Inspect Broadsheet</CnvButton>
</CnvBroadsheetPanel>

// DON'T: Soft rounded pills, pastel blue gradients, blurred shadows, or raw bright red text
<div className="rounded-2xl shadow-xl bg-gradient-to-r from-sky-200 to-rose-200">
  <span className="text-[#e0a526]">Breaks Constructivist duotone discipline & AA contrast</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene in `<div className="cnv-root min-h-full w-full overflow-x-hidden">` so rotated callout strips and `5px` offset shadows never trigger horizontal scrollbars at `390px`.
- Keep all styling inside `--cnv-*` tokens with zero hardcoded hex overrides in TSX.
- Wrap press schedules in `overflow-x-auto` and apply `min-w-0` to every grid/flex item.
- Keep copy clean-room and cultural (printmaking, typography, exhibition kiosks, cinema posters).
