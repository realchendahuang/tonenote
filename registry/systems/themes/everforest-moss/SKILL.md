# Everforest Moss — AI Coding Skill (`everforest-moss`)

Use this skill to build **eye-comfort knowledge bases, naturalist botanical herbariums, Markdown vaults, and low-glare developer editors** grounded in Everforest Hard / Medium / Soft charcoal-pine dark surfaces, warm parchment light paper, and AA-calibrated forest-floor pigments.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, contrast tiers, and botanical semantics resolve cleanly through `.dark` (Charcoal-Pine — default) and `:root` (Soft Parchment):

| Token                     | `.dark` (Charcoal-Pine)           | `:root` (Parchment)               | Role                                            |
| :------------------------ | :-------------------------------- | :-------------------------------- | :---------------------------------------------- |
| `--evf-bg`                | `#2d353b`                         | `#fdf6e3`                         | Primary canvas (`.evf-root`)                    |
| `--evf-bg-deep`           | `#232a2e`                         | `#eae4cb`                         | Recessed YAML & log tray (`.evf-panel-deep`)    |
| `--evf-bg-surface`        | `#343f44`                         | `#fffdf2`                         | Organic `8px` card (`.evf-card`)                |
| `--evf-bg-elevated`       | `#3d484d`                         | `#f4f0d9`                         | Table header, tab track, pill bg                |
| `--evf-tier-hard-bg`      | `#272e33`                         | `#fffbef`                         | Hard contrast density canvas                    |
| `--evf-tier-medium-bg`    | `#2d353b`                         | `#fdf6e3`                         | Medium contrast density canvas                  |
| `--evf-tier-soft-bg`      | `#333c43`                         | `#f3ead3`                         | Soft contrast density canvas                    |
| `--evf-specimen-bg`       | `var(--evf-tier-medium-bg)`       | `var(--evf-tier-medium-bg)`       | Live canvas driven by `.evf-contrast-*`         |
| `--evf-specimen-surface`  | `var(--evf-tier-medium-surface)`  | `var(--evf-tier-medium-surface)`  | Live sheet inside `.evf-specimen-canvas`        |
| `--evf-specimen-elevated` | `var(--evf-tier-medium-elevated)` | `var(--evf-tier-medium-elevated)` | Live elevated bar inside `.evf-specimen-canvas` |
| `--evf-specimen-rule`     | `var(--evf-tier-medium-rule)`     | `var(--evf-tier-medium-rule)`     | Live border inside `.evf-specimen-canvas`       |
| `--evf-light-fg-raw`      | `#5c6a72`                         | `#5c6a72`                         | Canonical Everforest Light raw fg ref           |
| `--evf-ink`               | `#d3c6aa`                         | `#374248`                         | Primary headings & focal text                   |
| `--evf-ink-sub`           | `#cabfa6`                         | `#48555c`                         | Long-form prose & abstracts                     |
| `--evf-ink-muted`         | `#b1bbb1`                         | `#515f66`                         | Accession IDs, line numbers & dates             |
| `--evf-rule`              | `#475258`                         | `#ded8be`                         | Standard `1px` hairline border                  |
| `--evf-sage`              | `#a7c080`                         | `#8da101`                         | Focus outline & active border accent            |
| `--evf-sage-text`         | `#acc487`                         | `#485e16`                         | AA Sage label, active tab & string              |
| `--evf-sage-fill`         | `#a7c080`                         | `#4e6619`                         | Primary Sage CTA fill (`--evf-on-sage`)         |
| `--evf-aqua-text`         | `#8dc79b`                         | `#1d654b`                         | AA Aqua wiki-link & YAML key                    |
| `--evf-blue-text`         | `#8ac3bb`                         | `#236070`                         | AA Stream Blue identifier                       |
| `--evf-yellow-text`       | `#dbbc7f`                         | `#755100`                         | AA Amber Leaf caution & metric                  |
| `--evf-orange-text`       | `#f2ae8d`                         | `#8e4418`                         | AA Bark Orange numeric token                    |
| `--evf-red-text`          | `#f7a4a6`                         | `#a33330`                         | AA Terracotta alert & validation error          |
| `--evf-purple-text`       | `#dda5bf`                         | `#7f3c5c`                         | AA Berry Purple taxonomy tag                    |
| `--evf-radius-card`       | `8px`                             | `8px`                             | Organic herbarium card radius                   |
| `--evf-dur-glide`         | `230ms`                           | `230ms`                           | Surface glide (`--evf-ease-canopy`)             |

Typography: `--evf-font-display` (`Newsreader`), `--evf-font-ui` (`Source Sans 3` + CJK sans), `--evf-font-mono` (`IBM Plex Mono`).
Utilities: `.evf-root`, `.evf-card`, `.evf-panel-deep`, `.evf-specimen-canvas`, `.evf-specimen-sheet`, `.evf-contrast-hard`, `.evf-contrast-medium`, `.evf-contrast-soft`, `.evf-display`, `.evf-mono`, `.evf-transition`, `.evf-canopy-settle`, `.evf-spore-pulse`, `.evf-dew-spin`, `.evf-frond-sway`.

---

## 2. Core Primitives & Live Contrast Tiers (`primitives.tsx`)

Exported components: `<EvfHerbariumMark>`, `<EvfContrastLadder>`, `<EvfSpecimenFrame>`, `<EvfHumidityGauge>`, `<EvfIcon>`, `<EvfLoader>`, `<EvfButton>`, `<EvfBadge>`, `<EvfInput>`, `<EvfToggle>`, `<EvfTabs>`, `<EvfYamlWindow>`, plus `evfContrastClass`, `EVF_CONTRAST_TIERS`, and `EVF_BOTANICAL_PIGMENTS`.

1. **Live Hard / Medium / Soft Preview**: Apply `evfContrastClass(tier)` alongside `.evf-specimen-canvas` or `.evf-specimen-sheet` so background density updates smoothly in both dark and light modes.
2. **Focus, Loading & Validation**: Every interactive control shows `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]`; `<EvfButton loading />` sets `aria-busy="true"` with `<EvfLoader />`; `<EvfInput error="..." />` marks `aria-invalid={true}`, borders in `--evf-red`, and renders `role="alert"` in `--evf-red-text`.

---

## 3. Do / Don't Examples

```tsx
// DO: Switch live specimen density via .evf-contrast-* and AA-calibrated text tokens
<div className="evf-root min-h-full w-full overflow-x-hidden">
  <div className={`${evfContrastClass(tier)} evf-specimen-canvas p-5`}>
    <span className="evf-mono text-xs text-[var(--evf-sage-text)]">BRY-104 · CLOUD FOREST</span>
    <EvfButton variant="sage">Archive Specimen</EvfButton>
  </div>
</div>

// DON'T: Put raw bright #8da101 moss or #dfa000 ochre text on #fdf6e3 parchment
<div className="bg-[#fdf6e3] text-[#8da101]">Fails WCAG AA contrast in light mode</div>
```

---

## 4. Host Integration Checklist

- Mount `.evf-root` on the root container and load `Newsreader`, `Source Sans 3`, `IBM Plex Mono`, and `Noto Sans SC` from `pack.json`.
- Keep `min-w-0` on every flex/grid child and wrap tables and `<EvfYamlWindow>` in `overflow-x-auto` for narrow mobile screens.
