# Nord Arctic — AI Coding Skill (`nord-arctic`)

Use this skill to craft **Scandinavian polar telemetry instruments, Base16 developer workbenches, Neovim/Terminal config tools, and calm northern editorial readers** anchored in the canonical 16-color Nord0–Nord15 palette (Polar Night, Snow Storm, Frost, and muted Aurora).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All 16 official reference tokens (`--nra-nord0`..`--nra-nord15`) live in `:root`, while semantic surface & text tokens switch cleanly between `.dark` (Polar Night — default) and `:root` (Snow Storm light):

| Token                          | `.dark` (Polar Night) | `:root` (Snow Storm) | Role                                           |
| :----------------------------- | :-------------------- | :------------------- | :--------------------------------------------- |
| `--nra-nord0`..`--nra-nord3`   | `#2e3440`..`#4c566a`  | `#2e3440`..`#4c566a` | Canonical Polar Night slate quartet            |
| `--nra-nord4`..`--nra-nord6`   | `#d8dee9`..`#eceff4`  | `#d8dee9`..`#eceff4` | Canonical Snow Storm neutral trio              |
| `--nra-nord7`..`--nra-nord10`  | `#8fbcbb`..`#5e81ac`  | `#8fbcbb`..`#5e81ac` | Canonical Frost quartet (mint to fjord)        |
| `--nra-nord11`..`--nra-nord15` | `#bf616a`..`#b48ead`  | `#bf616a`..`#b48ead` | Canonical Aurora semantic quintet              |
| `--nra-bg`                     | `#2e3440`             | `#eceff4`            | Primary canvas (`.nra-root`)                   |
| `--nra-bg-deep`                | `#242933`             | `#dfe5ee`            | Code well & sparkline tray (`.nra-panel-deep`) |
| `--nra-bg-surface`             | `#3b4252`             | `#f8fafc`            | Primary `6px` card (`.nra-card`)               |
| `--nra-bg-elevated`            | `#434c5e`             | `#e5e9f0`            | Tab track, table header, chip bg               |
| `--nra-ink`                    | `#eceff4`             | `#2e3440`            | Primary headings & focal text                  |
| `--nra-ink-sub`                | `#d8dee9`             | `#3b4252`            | Body paragraphs & descriptions                 |
| `--nra-ink-muted`              | `#bec9dc`             | `#4a5468`            | Coordinates, timestamps & line numbers         |
| `--nra-rule`                   | `#434c5e`             | `#d0d7e3`            | Standard `1px` structural hairline             |
| `--nra-rule-strong`            | `#58647c`             | `#b4c0d2`            | Resting input & toggle stroke                  |
| `--nra-frost`                  | `#88c0d0`             | `#5e81ac`            | Focus outline & active border accent           |
| `--nra-frost-mint-text`        | `#9fd1d0`             | `#235c5b`            | AA-calibrated Nord7 glacier mint text          |
| `--nra-frost-text`             | `#97cfde`             | `#23546b`            | AA-calibrated Frost text & active tab          |
| `--nra-frost-fill`             | `#88c0d0`             | `#295d75`            | Primary CTA fill (`--nra-on-frost`)            |
| `--nra-fjord-fill`             | `#4a6c94`             | `#395b82`            | Secondary filled CTA (`--nra-on-fjord`)        |
| `--nra-aurora-green-text`      | `#b7d3a0`             | `#385b2c`            | Nominal telemetry & 557.7nm metrics            |
| `--nra-aurora-amber-text`      | `#ebcb8b`             | `#6f4e0c`            | Advisory warnings & tephra markers             |
| `--nra-aurora-orange-text`     | `#f0b4a0`             | `#853d24`            | Thermal drift & constant tokens                |
| `--nra-aurora-red-text`        | `#f4aeb5`             | `#962d38`            | Validation errors & storm alerts               |
| `--nra-aurora-purple-text`     | `#d8b8d2`             | `#664060`            | Ionosphere tags & YAML keywords                |
| `--nra-radius-card`            | `6px`                 | `6px`                | Crisp Nordic instrument card corner            |
| `--nra-dur-glide`              | `220ms`               | `220ms`              | Glide timing (`--nra-ease-arctic`)             |

Typography: `--nra-font-display` (`Space Grotesk`), `--nra-font-ui` (`Inter` + CJK sans), `--nra-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.nra-root`, `.nra-card`, `.nra-panel-deep`, `.nra-instrument-grid`, `.nra-specimen-polar`, `.nra-specimen-snow`, `.nra-display`, `.nra-mono`, `.nra-transition`, `.nra-aurora-drift`, `.nra-aurora-wave`, `.nra-frost-settle`, `.nra-beacon-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<NraCompassMark>`, `<NraIcon>`, `<NraLoader>`, `<NraButton>`, `<NraBadge>`, `<NraInput>`, `<NraToggle>`, `<NraTabs>`, `<NraYamlWindow>`, `<NraNordTaxonomyStrip>`, `<NraAuroraSparkline>`, `<NraPolarityComparator>`, and `NRA_NORD_SWATCHES`.

1. **Default / Hover / Active**: Crisp `6px` cards (`--nra-radius-card`), `4px` controls (`--nra-radius-ctrl`), and `140ms–220ms` glides via `.nra-transition`.
2. **Focus-Visible**: Every interactive element uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<NraButton loading />` sets `aria-busy="true"` and renders `<NraLoader size="xs" />`, honoring `prefers-reduced-motion`.
5. **Error & Empty**: `<NraInput error="..." />` marks `aria-invalid={true}`, borders in `--nra-aurora-red`, and renders `role="alert"` in `--nra-aurora-red-text`. Filterable tables always provide a one-click empty-state reset.

---

## 3. Do / Don't Examples

```tsx
// DO: Use AA-calibrated Frost & Aurora text tokens over Polar Night / Snow Storm surfaces
<div className="nra-root min-h-full w-full overflow-x-hidden">
  <div className="nra-card p-5">
    <span className="nra-mono text-xs text-[var(--nra-frost-text)]">78.92°N · NY-ALESUND</span>
    <NraButton variant="frost">Sync Telemetry</NraButton>
  </div>
</div>

// DON'T: Hardcode pure #000000 voids or raw #88c0d0 text on Snow Storm light surfaces
<div className="bg-black text-[#88c0d0]">Breaks dual-mode polarity and light contrast</div>
```

---

## 4. Host Integration & 390px Checklist

- Mount `.nra-root` on the view container so Polar Night (`.dark`) and Snow Storm (`:root`) tokens cascade cleanly.
- Load `Space Grotesk`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Add `min-w-0` to every grid/flex child and `overflow-x-auto` around every telemetry table or `<NraYamlWindow>` so `390px` viewports never overflow horizontally.
