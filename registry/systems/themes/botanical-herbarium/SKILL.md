# Botanical Herbarium — AI Coding Skill (`botanical-herbarium`)

Use this skill to build **natural history digital collections, botanical taxonomy databases, apothecary & ethnobotany monographs, calm archival journals, and conservatory research tools** rooted in 18th-century pressed botanical specimen plates, copperplate engravings, and Kew / Biodiversity Heritage Library mounting standards — uniting aged archival cotton vellum, iron-gall ink, pressed botanical moss, dried rosehip ochre, italic Latin binomial taxonomy cards, and a cabinet-drawer dark conservatory mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All archival cotton-vellum surfaces, copperplate engraving inks, and botanical specimen accents resolve cleanly across `:root` (Archival Cotton Vellum — default Light) and `.dark` (Cabinet-Drawer Dark Conservatory):

| Token                                  | `:root` (Archival Vellum) | `.dark` (Dark Conservatory) | Role                                                                   |
| :------------------------------------- | :------------------------ | :-------------------------- | :--------------------------------------------------------------------- |
| `--hrb-bg`                             | `#f6f1e3`                 | `#141914`                   | Aged archival cotton vellum canvas / deep conservatory cabinet         |
| `--hrb-bg-surface`                     | `#ece4d1`                 | `#1c231b`                   | Secondary folio backing, filter bars, and specimen tray headers        |
| `--hrb-bg-elevated`                    | `#fbf8ee`                 | `#232c22`                   | Elevated specimen plates, taxonomy cards, and accession sheets         |
| `--hrb-bg-recess`                      | `#e4dac3`                 | `#0e120e`                   | Recessed specimen wells, empty drawers, and switch tracks              |
| `--hrb-bg-moss`                        | `#e6ede1`                 | `#192619`                   | Soft botanical herbarium tint for highlight specimen panels            |
| `--hrb-ink`                            | `#1d231b`                 | `#eee9d8`                   | Primary iron-gall copperplate ink (`14.22:1` / `14.66:1`)              |
| `--hrb-ink-secondary`                  | `#333c2f`                 | `#cbc5b2`                   | Field notes, locality provenance, and botanical descriptions           |
| `--hrb-ink-muted`                      | `#4e5848`                 | `#a4a191`                   | Accession dates, scale numerals, and captions (`>= 5.37:1` / `5.56:1`) |
| `--hrb-on-ink`                         | `#fbf8ee`                 | `#141914`                   | Inverse ivory/charcoal ink inside `--hrb-ink` solid stamps             |
| `--hrb-border` / `--hrb-border-strong` | `#cbc0a6` / `#706854`     | `#323f30` / `#5a6a55`       | Inner folio hairlines & outer double-ruled accession frame             |
| `--hrb-linen-tape`                     | `#e7dec6`                 | `#2c3529`                   | Gummed linen specimen mounting strips (`.hrb-linen-strip`)             |
| `--hrb-moss` / `--hrb-on-moss`         | `#345934` / `#fbf8ee`     | `#8bc086` / `#0e120e`       | Pressed botanical moss primary CTA (`7.53:1` / `8.98:1`)               |
| `--hrb-moss-text`                      | `#2a4a2a`                 | `#9ad095`                   | AA-verified moss taxonomy links and verified labels                    |
| `--hrb-rosehip` / `--hrb-on-rosehip`   | `#9c4326` / `#fbf8ee`     | `#ee9472` / `#141914`       | Dried rosehip ochre stamp & error accent (`6.09:1` / `7.73:1`)         |
| `--hrb-rosehip-text`                   | `#8c391e`                 | `#f4a182`                   | AA-verified rosehip taxonomy notices and `role="alert"` copy           |
| `--hrb-woad` / `--hrb-on-woad`         | `#2b4c6f` / `#fbf8ee`     | `#89b7e6` / `#0e120e`       | Archival botanical woad indigo wash (`8.35:1` / `8.98:1`)              |
| `--hrb-ochre` / `--hrb-on-ochre`       | `#78501a` / `#fbf8ee`     | `#ddb468` / `#141914`       | Herbarium gum amber seal & archival caution (`6.67:1` / `9.16:1`)      |
| `--hrb-radius-folio`                   | `2px`                     | `2px`                       | Precision trimmed archival rag-paper sheet corner                      |
| `--hrb-dur-folio`                      | `300ms`                   | `300ms`                     | Calm botanical-press transition (`--hrb-ease-press`)                   |

Typography: `--hrb-font-serif` (`EB Garamond` + `Noto Serif SC` + CJK), `--hrb-font-sans` (`IBM Plex Sans` + CJK), `--hrb-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.hrb-root`, `.hrb-serif`, `.hrb-mono`, `.hrb-vellum-grain`, `.hrb-folio`, `.hrb-recess`, `.hrb-linen-strip`, `.hrb-scale-ticks`, `.hrb-transition`, `.hrb-folio-settle`, `.hrb-catalog-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<HrbCrestMark>`, `<HrbIcon>`, `<HrbAccessionStamp>`, `<HrbScaleBar>`, `<HrbSpecimenPlate>`, `<HrbFolioFrame>`, `<HrbTaxonomyCard>`, `<HrbButton>`, `<HrbInput>`, `<HrbBadge>`, `<HrbLoader>`, `<HrbTabs>`, `<HrbSwitch>`.

1. **Accession Folio Discipline**: Major plates and specimen cards use `<HrbFolioFrame>` with `1px` `--hrb-border-strong` museum borders, inner double-rule hairlines, corner linen mounting strips, and tabular accession numbers (`ARH-1784-042`).
2. **Focus-Visible**: Every interactive button, input, tab, and switch declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hrb-moss)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<HrbButton loading>` sets `aria-busy="true"` with a delicate copperplate spinner; standalone archival indexing uses `<HrbLoader />` (`.hrb-catalog-sweep` inside a recessed `.hrb-recess` track).
5. **Error**: `<HrbInput error="..." />` marks `aria-invalid={true}`, outlines in `var(--hrb-rosehip)`, and announces `role="alert"` in `var(--hrb-rosehip-text)`.
6. **Empty**: Render a recessed `.hrb-recess` specimen drawer box with a botanical crest glyph and a single-click reset button to restore filtered specimens.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Double-ruled accession folio, italic EB Garamond Latin binomial, pressed moss CTA & tabular accession ID
<HrbFolioFrame accession="ARH-1784-042" family="POLYPODIACEAE" title="Common Polypody" binomial="Polypodium vulgare L.">
  <p className="hrb-mono text-xs text-[var(--hrb-moss-text)]">COLLECTED 14 JUN 1792 · 380M LIMESTONE</p>
  <HrbButton variant="moss">Inspect Mounted Plate</HrbButton>
</HrbFolioFrame>

// DON'T: Neon eco-startup gradients, bubbly rounded-3xl cards, or hardcoded dark/light hex literals
<div className="rounded-3xl bg-gradient-to-r from-[#22c55e] to-[#84cc16] shadow-2xl">
  <span>Violates 18th-century pressed botanical plate restraint</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="hrb-root min-h-full w-full overflow-x-hidden">`.
- Route every paper fill, copperplate stroke, linen mounting strip, and badge strictly through `--hrb-*` tokens so Archival Cotton Vellum (`:root`) and Dark Conservatory (`.dark`) invert cleanly with zero contrast regressions.
- Apply `min-w-0` to every flex/grid column and wrap multi-column accession ledgers inside `overflow-x-auto` (`min-w-[580px]`) so `390px` viewports stay completely free of horizontal overflow.
