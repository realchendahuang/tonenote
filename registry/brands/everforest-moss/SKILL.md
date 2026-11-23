# Everforest Moss — AI Coding Skill (`everforest-moss`)

Use this skill to craft **eye-comfort knowledge bases, botanical research notebooks, Markdown vaults, and low-glare developer consoles** grounded in Everforest warm charcoal-pine dark surfaces, soft parchment light mode, and AA-calibrated forest-floor accents.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces and botanical semantics resolve cleanly through `.dark` (Charcoal-Pine — default) and `:root` (Soft Parchment):

| Token               | `.dark` (Charcoal-Pine) | `:root` (Parchment) | Role                                         |
| :------------------ | :---------------------- | :------------------ | :------------------------------------------- |
| `--evf-bg`          | `#2d353b`               | `#fdf6e3`           | Primary canvas (`.evf-root`)                 |
| `--evf-bg-deep`     | `#232a2e`               | `#eae4cb`           | Recessed YAML & log well (`.evf-panel-deep`) |
| `--evf-bg-surface`  | `#343f44`               | `#fffdf2`           | Organic `8px` card (`.evf-card`)             |
| `--evf-bg-elevated` | `#3d484d`               | `#f4f0d9`           | Table header, tab track, pill bg             |
| `--evf-ink`         | `#d3c6aa`               | `#374248`           | Primary headings & focal text                |
| `--evf-ink-sub`     | `#cabfa6`               | `#48555c`           | Long-form prose & abstracts                  |
| `--evf-ink-muted`   | `#b1bbb1`               | `#515f66`           | Accession IDs, line numbers & dates          |
| `--evf-rule`        | `#475258`               | `#ded8be`           | Standard `1px` hairline border               |
| `--evf-sage`        | `#a7c080`               | `#8da101`           | Focus outline & active border accent         |
| `--evf-sage-text`   | `#acc487`               | `#485e16`           | AA Sage label, active tab & string           |
| `--evf-sage-fill`   | `#a7c080`               | `#4e6619`           | Primary Sage CTA fill (`--evf-on-sage`)      |
| `--evf-aqua-text`   | `#8dc79b`               | `#1d654b`           | AA Aqua link & YAML key                      |
| `--evf-blue-text`   | `#8ac3bb`               | `#236070`           | AA Stream Blue identifier                    |
| `--evf-yellow-text` | `#dbbc7f`               | `#755100`           | AA Amber Leaf caution & metric               |
| `--evf-orange-text` | `#f2ae8d`               | `#8e4418`           | AA Bark Orange numeric token                 |
| `--evf-red-text`    | `#f7a4a6`               | `#a33330`           | AA Terracotta alert & validation error       |
| `--evf-purple-text` | `#dda5bf`               | `#7f3c5c`           | AA Berry Purple taxonomy tag                 |
| `--evf-radius-card` | `8px`                   | `8px`               | Organic herbarium card radius                |
| `--evf-dur-glide`   | `230ms`                 | `230ms`             | Surface glide (`--evf-ease-canopy`)          |

Typography: `--evf-font-display` (`Newsreader`), `--evf-font-ui` (`Source Sans 3` + CJK sans), `--evf-font-mono` (`IBM Plex Mono`). Utilities: `.evf-root`, `.evf-card`, `.evf-panel-deep`, `.evf-display`, `.evf-mono`, `.evf-transition`, `.evf-canopy-settle`, `.evf-spore-pulse`, `.evf-dew-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported components: `<EvfHerbariumMark>`, `<EvfIcon>`, `<EvfLoader>`, `<EvfButton>`, `<EvfBadge>`, `<EvfInput>`, `<EvfToggle>`, `<EvfTabs>`, `<EvfYamlWindow>`.

1. **Focus & Loading**: Every interactive control displays `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]`; `<EvfButton loading />` sets `aria-busy="true"` with `<EvfLoader />`.
2. **Error & Empty**: `<EvfInput error="..." />` marks `aria-invalid={true}`, borders in `--evf-red`, and renders `role="alert"` in `--evf-red-text`. Filterable specimen ledgers always include a one-click reset action.

---

## 3. Do / Don't Examples

```tsx
// DO: Pair warm charcoal-pine / soft parchment surfaces with AA-calibrated moss tokens
<div className="evf-root min-h-full w-full overflow-x-hidden">
  <div className="evf-card p-5">
    <span className="evf-mono text-xs text-[var(--evf-sage-text)]">BRY-104 · CLOUD FOREST</span>
    <EvfButton variant="sage">Archive Specimen</EvfButton>
  </div>
</div>

// DON'T: Put raw bright #8da101 moss or #dfa000 ochre text on #fdf6e3 parchment
<div className="bg-[#fdf6e3] text-[#8da101]">Fails WCAG AA contrast in light mode</div>
```

---

## 4. Host Integration & 390px Checklist

- Mount `.evf-root` on the root container and load `Newsreader`, `Source Sans 3`, `IBM Plex Mono`, and `Noto Sans SC` from `brand.json`.
- Keep `min-w-0` on every flex/grid child and wrap tables and `<EvfYamlWindow>` strictly in `overflow-x-auto` for clean `390px` rendering.
