# Psychedelic 60s Poster — AI Coding Skill (`psychedelic-60s-poster`)

Use this skill to build **independent music festivals, concert ticket archives, vinyl reissue shops, lithograph print studios, and expressive cultural event interfaces** rooted in 1967 San Francisco Fillmore & Avalon Ballroom posters — uniting swirling art-nouveau-meets-60s organic curves, WCAG-calibrated Saturated Plum, Marigold, and Peacock Teal ink duotones, and vintage perforated concert ticket-stub cards.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All concert poster rag surfaces, velvet midnight ballroom dark layers, and 1967 Fillmore ink duotones resolve cleanly across `:root` (Warm Cream Poster Rag — default Light) and `.dark` (Velvet Midnight Ballroom):

| Token                                      | `:root` (Poster Cream) | `.dark` (Velvet Ballroom) | Role                                                                |
| :----------------------------------------- | :--------------------- | :------------------------ | :------------------------------------------------------------------ |
| `--psy-bg`                                 | `#fcf6e8`              | `#140d1e`                 | Warm cream litho rag / velvet ballroom dark canvas (`.psy-root`)    |
| `--psy-bg-surface`                         | `#f3e9d2`              | `#1d132b`                 | Secondary filter trays, concert bill headers, and stub strips       |
| `--psy-bg-elevated`                        | `#fffbf0`              | `#271a38`                 | Framed `.psy-poster-frame` panels, `.psy-ticket-stub`, and inputs   |
| `--psy-bg-recess`                          | `#e7dac0`              | `#0c0713`                 | Recessed empty vaults, switch wells, and ink-flow loader tracks     |
| `--psy-bg-band`                            | `#f4e6f7`              | `#2d1b44`                 | Plum-tinted arch band for featured poster frames                    |
| `--psy-ink`                                | `#24112e`              | `#fdf6e7`                 | Deep aubergine litho ink / warm stage cream (`16.31:1` / `17.64:1`) |
| `--psy-ink-secondary`                      | `#3d224a`              | `#e2d4ec`                 | Concert essays, venue billing notes, and form instructions          |
| `--psy-ink-muted`                          | `#5a3d66`              | `#bca8cc`                 | Admission serials, litho run specs (`>= 6.62:1` / `7.44:1`)         |
| `--psy-on-ink`                             | `#fffbf0`              | `#140d1e`                 | Inverse ink strictly inside solid `--psy-ink` slabs                 |
| `--psy-border` / `--psy-border-strong`     | `#cbbca0` / `#24112e`  | `#4d3566` / `#e48fff`     | Inner ledger seams & bold `2.5px` organic arch frames               |
| `--psy-plum` / `--psy-on-plum`             | `#681a78` / `#fffbf0`  | `#e48fff` / `#140d1e`     | Primary Saturated Plum duotone CTA (`10.12:1` / `8.74:1` AAA)       |
| `--psy-plum-text`                          | `#681a78`              | `#eaa6ff`                 | AAA-verified plum billing headers, links, and active tags           |
| `--psy-marigold` / `--psy-on-marigold`     | `#945600` / `#fffbf0`  | `#ffc845` / `#140d1e`     | Fillmore Marigold duotone fill (`5.66:1` / `12.30:1`)               |
| `--psy-marigold-text`                      | `#854d00`              | `#ffd15c`                 | AA/AAA-verified marigold ink on cream and midnight surfaces         |
| `--psy-teal` / `--psy-on-teal`             | `#0b686e` / `#fffbf0`  | `#5ae5eb` / `#140d1e`     | Peacock Teal duotone fill & confirmed badge (`6.31:1` / `12.51:1`)  |
| `--psy-teal-text`                          | `#0a5e63`              | `#72eaf0`                 | AA/AAA-verified peacock teal text and stub perforations             |
| `--psy-rose` / `--psy-on-rose`             | `#a81d4f` / `#fffbf0`  | `#ff85b3` / `#140d1e`     | Electric Rose validation border & alert stamp (`6.88:1` / `8.37:1`) |
| `--psy-rose-text`                          | `#961946`              | `#ff99bf`                 | AA/AAA-verified rose alerts (`role="alert"`) and sold-out tags      |
| `--psy-radius-card` / `--psy-border-width` | `18px` / `2.5px`       | `18px` / `2.5px`          | Expressive curved poster card silhouette with bold litho outlines   |
| `--psy-dur-press`                          | `140ms`                | `140ms`                   | Tactile stub press & ink transition (`--psy-ease-swirl`)            |

Typography: `--psy-font-display` (`Fraunces` + `Noto Serif SC` + CJK), `--psy-font-sans` (`DM Sans` + CJK), `--psy-font-mono` (`Space Mono`, `tabular-nums`). Utilities: `.psy-root`, `.psy-display`, `.psy-mono`, `.psy-sunburst-wash`, `.psy-ripple-rings`, `.psy-poster-frame`, `.psy-ticket-stub`, `.psy-recess`, `.psy-transition`, `.psy-poster-bloom`, `.psy-ink-flow`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<PsyBallroomMark>`, `<PsyIcon>`, `<PsyWaveDivider>`, `<PsyTicketStub>`, `<PsyPosterPlate>`, `<PsyPosterFrame>`, `<PsyButton>`, `<PsyInput>`, `<PsyBadge>`, `<PsyLoader>`, `<PsyTabs>`, `<PsySwitch>`.

1. **Organic Arch & Ticket-Stub Craft**: Primary poster containers use `<PsyPosterFrame>` (`18px` arch radius, `2.5px` `--psy-border-strong` border, `--psy-shadow-card`), while concert admissions and proof summaries use `<PsyTicketStub>` with semicircular punched side notches and dashed tear-off perforations.
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psy-teal)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<PsyButton loading>` marks `aria-busy="true"` with an inline ink spinner; standalone litho proofing renders `<PsyLoader />` (`.psy-ink-flow`).
5. **Error**: `<PsyInput error="..." />` marks `aria-invalid={true}`, borders in `var(--psy-rose)`, and announces `role="alert"` copy in `var(--psy-rose-text)`.
6. **Empty**: Render a `.psy-recess` wave-bordered ticket vault with a sunburst emblem and one-click reset button to restore filtered 1967 concert bills.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Warm cream rag card, 2.5px plum-offset arch frame, AA-calibrated Plum/Marigold/Peacock duotone
<PsyPosterFrame billNo="SBP-67-04" duotone="PLUM × MARIGOLD" title="Fillmore Sunburst Night" band="band">
  <p className="psy-mono text-xs text-[var(--psy-teal-text)]">ADMIT ONE · SAN FRANCISCO · 1967</p>
  <PsyButton variant="plum">Reserve Stub</PsyButton>
</PsyPosterFrame>

// DON'T: Raw vibrating neon orange on hot pink that fails WCAG contrast, or cold sterile gray SaaS tables
<div className="bg-[#ff00ff] text-[#ff6600] shadow-sm">
  <span>Fails WCAG AA contrast and sacrifices readable 1967 duotone lithograph discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="psy-root min-h-full w-full overflow-x-hidden">` so `5px` duotone offset shadows never trigger horizontal scroll.
- Route every plum, marigold, peacock teal, and rose accent strictly through `--psy-*` tokens so Warm Cream Rag (`:root`) and Velvet Midnight Ballroom (`.dark`) swap seamlessly with zero WCAG regressions.
- Apply `min-w-0` on every flex/grid column and wrap concert bill ledger tables in `overflow-x-auto` (`min-w-[600px]`) for `390px` mobile safety.
