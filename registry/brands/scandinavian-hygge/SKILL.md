# Scandinavian Hygge — AI Coding Skill (`scandinavian-hygge`)

Use this skill to craft **Danish winter-hearth domestic portals, knitwear and stoneware craft ledgers, candlelit evening ritual planners, and unhurried slow-living interfaces** anchored in oatmeal linen daylight (`:root` default: `#f5efe6` / `#fcf9f3` / `#efe7da`), pinewood hearth dark (`.dark`: `#1f1c18` / `#28241e` / `#322c24`), beeswax candlelit amber (`#a65514` Light / `#f0a85b` Dark), sage stoneware ceramics (`#3b5d47` Light / `#8fc49e` Dark), and tactile dashed wool-knit seam borders.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All linen canvases, charred-pine hearth depths, candlelit ambers, and stoneware sage glazes resolve through `:root` (Oatmeal Linen Daylight — default), `.dark` (Pinewood Hearth Dark), and live tone modifiers (`.hyg-tone-amber`, `.hyg-tone-sage`):

| Token                 | `:root` (Oatmeal Linen) | `.dark` (Pinewood Hearth) | Role                                                              |
| :-------------------- | :---------------------- | :------------------------ | :---------------------------------------------------------------- |
| `--hyg-bg`            | `#f5efe6`               | `#1f1c18`                 | Primary oatmeal linen / charred pinewood canvas (`.hyg-root`)     |
| `--hyg-bg-deep`       | `#ebe2d4`               | `#161310`                 | Recessed hearth alcove, inputs & reading excerpts (`.hyg-alcove`) |
| `--hyg-bg-card`       | `#fcf9f3`               | `#28241e`                 | Tactile wool & ceramic container card (`.hyg-card`)               |
| `--hyg-bg-surface`    | `#efe7da`               | `#322c24`                 | Wooden tray, tab tracks & ceramic metric tiles (`.hyg-tray`)      |
| `--hyg-bg-active`     | `#e4d8c6`               | `#3a3329`                 | Highlighted craft ledger row & active ritual selection            |
| `--hyg-ink`           | `#1f1c18`               | `#f5efe6`                 | Primary Fraunces display headings & ritual titles                 |
| `--hyg-ink-sub`       | `#3d362d`               | `#ded4c5`                 | Warm fireside essays, material descriptions & table copy          |
| `--hyg-ink-muted`     | `#595044`               | `#bfb2a0`                 | Kiln lot codes, helper captions & Celsius ticks (`>= 5.62:1`)     |
| `--hyg-border`        | `#d4c6b2`               | `#484035`                 | Standard linen fold & table dividers                              |
| `--hyg-border-strong` | `#a29078`               | `#6b5f4f`                 | Emphasized button rims, stoneware gauge rings & inputs            |
| `--hyg-amber-text`    | `#803d0a`               | `#f4b066`                 | AA Candlelit Amber readable ink & soft badges (`>= 5.14:1`)       |
| `--hyg-amber-fill`    | `#a65514`               | `#f0a85b`                 | Primary beeswax amber CTA fill paired with `--hyg-on-amber`       |
| `--hyg-sage-text`     | `#2f503a`               | `#96cba5`                 | AA Sage Stoneware readable ink & craft status tags (`>= 5.35:1`)  |
| `--hyg-sage-fill`     | `#3b5d47`               | `#8fc49e`                 | Secondary stoneware sage CTA fill paired with `--hyg-on-sage`     |
| `--hyg-birch-text`    | `#6b4714`               | `#e8c27a`                 | AA toasted birch-wood metadata & warmth highlights                |
| `--hyg-berry-text`    | `#942823`               | `#fca19a`                 | AA lingonberry validation errors & high-heat hearth alerts        |
| `--hyg-tone`          | `var(--hyg-amber)`      | `var(--hyg-amber)`        | Live-switchable focus outline & active card border                |
| `--hyg-tone-text`     | `var(--hyg-amber-text)` | `var(--hyg-amber-text)`   | Live-switchable AA accent foreground text                         |
| `--hyg-tone-fill`     | `var(--hyg-amber-fill)` | `var(--hyg-amber-fill)`   | Live-switchable primary fill paired with `--hyg-on-tone`          |
| `--hyg-radius-card`   | `14px`                  | `14px`                    | Cushioned wool & stoneware card corner radius                     |
| `--hyg-dur-flame`     | `3.4s`                  | `3.4s`                    | Calm beeswax flame breath cycle                                   |

Typography: `--hyg-font-display` (`Fraunces` + `Noto Serif SC`), `--hyg-font-ui` (`Plus Jakarta Sans` + CJK sans), `--hyg-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.hyg-root`, `.hyg-card`, `.hyg-card-active`, `.hyg-knit-stitch`, `.hyg-tray`, `.hyg-alcove`, `.hyg-display`, `.hyg-mono`, `.hyg-transition`, `.hyg-candle-sway`, `.hyg-steam-drift`.

---

## 2. Core Primitives & Domestic Tactile Craft (`primitives.tsx`)

Exported primitives: `<HygHearthMark>`, `<HygCandleHearth>`, `<HygStonewareGauge>`, `<HygKnitCard>`, `<HygToneSwitcher>`, `<HygButton>`, `<HygBadge>`, `<HygInput>`, `<HygToggle>`, `<HygTabs>`, `<HygIcon>`.

1. **Knit-Stitched Card Warmth**: Mount `<HygKnitCard stitched>` to apply a subtle dashed wool-seam rule (`.hyg-knit-stitch`) dividing card headers from tactile craft details without cluttering margins.
2. **Focus-Visible & Keyboard Clarity**: Every button, switch, tab, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)]`.
3. **7-State Safety**: `<HygButton>` dims to `opacity-45` when disabled and shows a gentle `Flame` loading indicator with `aria-busy`; `<HygInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--hyg-berry-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .hyg-root + live hearth modifier and pair warm linen/pine semantic tokens
<div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
  <HygKnitCard active stitched>
    <HygButton variant="primary">Light Evening Candle</HygButton>
  </HygKnitCard>
</div>

// DON'T: Drop stark #ffffff/#000000 cool-slate surfaces or low-contrast #f0a85b text onto linen
<div className="bg-slate-900 text-[#f0a85b]">
  <span className="bg-white text-[#f0a85b]">Breaks Danish wool warmth & WCAG AA</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.hyg-root` and `.hyg-tone-amber` or `.hyg-tone-sage` on every scene root.
- Load `Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — zero `@import url(...)` inside `tokens.css`.
- Wrap craft ledgers, ritual slips, and hearth JSON blocks in `overflow-x-auto` inside `min-w-0` containers for spotless `390px` viewports.
