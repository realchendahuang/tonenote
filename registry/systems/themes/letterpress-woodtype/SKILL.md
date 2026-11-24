# Letterpress Woodtype — AI Coding Skill (`letterpress-woodtype`)

Use this skill to build **print-editorial showcases, type-foundry specimen catalogs, cultural poster archives, publishing workbenches, and tactile publishing tools** rooted in 19th-century broadside letterpress and heavy slab woodtype posters — uniting debossed cotton rag paper (`#F5EFE2` Light / `#181512` Dark), carbon press ink, crimson colophon rules (`#A8201A` Light / `#FF7870` Dark), iron-chase framing, and interactive woodcut type specimen trays.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All rag-paper elevations, carbon press inks, and crimson colophon rules resolve cleanly across `:root` (Debossed Cotton Rag — default Light) and `.dark` (Nocturnal Iron Press Bed):

| Token                                    | `:root` (Cotton Rag Light) | `.dark` (Iron Press Dark) | Role                                                              |
| :--------------------------------------- | :------------------------- | :------------------------ | :---------------------------------------------------------------- |
| `--ltp-bg`                               | `#f5efe2`                  | `#181512`                 | Debossed cotton rag broadside sheet / nocturnal iron press bed    |
| `--ltp-bg-surface`                       | `#ebe2d0`                  | `#221e1a`                 | Specimen tray margin, filter shelf, and woodtype galley band      |
| `--ltp-bg-elevated`                      | `#fbf8f0`                  | `#2c2722`                 | Proof sheet cards, iron chase frames, and active specimen trays   |
| `--ltp-bg-recess`                        | `#e2d7c1`                  | `#110e0c`                 | Debossed form chase wells, empty states, and switch tracks        |
| `--ltp-bg-wood`                          | `#efe5cf`                  | `#27211b`                 | End-grain pearwood compartment backdrop                           |
| `--ltp-ink`                              | `#1a1613`                  | `#f3ece0`                 | Primary carbon press ink (`15.69:1` Light / `15.49:1` Dark)       |
| `--ltp-ink-secondary`                    | `#383029`                  | `#d4c8b6`                 | Specimen commentary and lead body copy (`11.29:1` Light)          |
| `--ltp-ink-muted`                        | `#54493e`                  | `#b3a490`                 | Pica gauges, footnote colophons (`>= 6.14:1` L / `>= 6.08:1` D)   |
| `--ltp-on-ink`                           | `#fbf8f0`                  | `#181512`                 | Inverse rag cream / press ink inside `--ltp-ink` slab buttons     |
| `--ltp-border` / `--ltp-border-strong`   | `#cbbda6` / `#6e6050`      | `#443b33` / `#78695b`     | Fine furniture seam & brass column divider                        |
| `--ltp-rule`                             | `#3b322b`                  | `#c4b59f`                 | Heavy `2px` broadside iron-chase outer border                     |
| `--ltp-crimson` / `--ltp-on-crimson`     | `#a8201a` / `#fbf8f0`      | `#ff7870` / `#181512`     | Crimson colophon primary CTA (`6.86:1` Light / `7.08:1` Dark)     |
| `--ltp-crimson-text`                     | `#941b16`                  | `#ff928b`                 | AA-verified rubric links, error alerts, and soft badge labels     |
| `--ltp-ochre` / `--ltp-on-ochre`         | `#7c4f13` / `#fbf8f0`      | `#e6b35c` / `#181512`     | Burnished pearwood badge & block highlight (`6.63:1` / `9.50:1`)  |
| `--ltp-slate` / `--ltp-on-slate`         | `#27485c` / `#fbf8f0`      | `#87bede` / `#181512`     | Prussian proof slate secondary fill (`9.13:1` / `9.05:1`)         |
| `--ltp-verdigris` / `--ltp-on-verdigris` | `#255941` / `#fbf8f0`      | `#78cfa0` / `#181512`     | Pressroom copper green verified lockup fill (`7.66:1` / `9.73:1`) |
| `--ltp-radius-chase`                     | `2px`                      | `2px`                     | Crisp hand-trimmed broadside sheet corner geometry                |
| `--ltp-dur-galley`                       | `260ms`                    | `260ms`                   | Mechanical platen settle curve (`--ltp-ease-platen`)              |

Typography: `--ltp-font-display` (`Alfa Slab One` + `Noto Serif SC` + CJK), `--ltp-font-serif` (`Libre Baskerville` + `Noto Serif SC` + CJK), `--ltp-font-sans` (`IBM Plex Sans` + CJK), `--ltp-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.ltp-root`, `.ltp-display`, `.ltp-serif`, `.ltp-mono`, `.ltp-rag-bg`, `.ltp-chase`, `.ltp-deboss`, `.ltp-colophon-rule`, `.ltp-transition`, `.ltp-proof-strike`, `.ltp-roller-pass`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<LtpFoundryMark>`, `<LtpIcon>`, `<LtpBroadsideRule>`, `<LtpSpecimenPlate>`, `<LtpChaseFrame>`, `<LtpTypeTrayCell>`, `<LtpButton>`, `<LtpInput>`, `<LtpBadge>`, `<LtpLoader>`, `<LtpTabs>`, `<LtpSwitch>`.

1. **Iron Chase Framing**: Wrap primary broadsides and workbenches in `<LtpChaseFrame>` with `2px` `--ltp-rule` borders, registration corner ticks, and `.ltp-colophon-rule` crimson double rules — never translucent blur cards or soft floating bubbles.
2. **Focus-Visible**: Every interactive control enforces `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<LtpButton loading>` sets `aria-busy="true"` with an inline press spinner; standalone proof loads use `<LtpLoader />` (`.ltp-roller-pass` ink-roller sweep inside a `.ltp-deboss` tray slot).
5. **Error**: `<LtpInput error="..." />` attaches `aria-invalid={true}`, outlines in `var(--ltp-crimson)`, and announces `role="alert"` in `var(--ltp-crimson-text)`.
6. **Empty**: Render a recessed `.ltp-deboss` galley compartment with a clear woodtype icon and a one-click reset button to restore filtered founts.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Iron chase frame, Alfa Slab woodtype title, crimson colophon double rule & pica monospace specs
<LtpChaseFrame folio="AWB-1884 · SHEET NO. 14" measure="24 PICAS" title="EGYPTIAN SLAB">
  <LtpBroadsideRule label="12-LINE PICA · END-GRAIN PEARWOOD" />
  <LtpButton variant="crimson">Pull Cotton Rag Proof</LtpButton>
</LtpChaseFrame>

// DON'T: Pill-rounded glass cards, purple SaaS gradients, or hardcoded polarity hexes
<div className="rounded-3xl bg-gradient-to-r from-[#7c3aed] to-[#ec4899] backdrop-blur-xl">
  <span>Violates 19th-century relief letterpress discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="ltp-root min-h-full w-full overflow-x-hidden">`.
- Route every ink, rag surface, woodblock compartment, and rubric rule strictly through `--ltp-*` custom properties so Light Rag (`:root`) and Nocturnal Iron Press (`.dark`) invert cleanly with zero broken contrast.
- Place `min-w-0` on every flex/grid column and wrap pica inventory tables in `overflow-x-auto` (`min-w-[560px]`) so `390px` viewports stay completely free of horizontal page overflow.
