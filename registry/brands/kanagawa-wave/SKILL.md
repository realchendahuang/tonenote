# Kanagawa Wave — AI Coding Skill (`kanagawa-wave`)

Use this skill to craft **Ukiyo-e inspired creative-dev studios, Neovim/Lua config portals, mineral-pigment archives, and calm editorial readers** anchored in Sumi Ink dark strata, Lotus Washi light paper, Crystal Blue focus, Carp Yellow gold, and Autumn Red hanko seals.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All pigments adapt seamlessly between `.dark` (Sumi Ink Wave — default) and `:root` (Lotus Washi):

| Token                    | `.dark` (Sumi Ink) | `:root` (Lotus Washi) | Role                                        |
| :----------------------- | :----------------- | :-------------------- | :------------------------------------------ |
| `--knw-bg`               | `#1f1f28`          | `#f2ecbc`             | Primary canvas (`.knw-root`)                |
| `--knw-bg-deep`          | `#16161d`          | `#e5dca4`             | Recessed Lua & log well (`.knw-panel-deep`) |
| `--knw-bg-surface`       | `#2a2a37`          | `#fbf7df`             | Crisp `4px` woodblock card (`.knw-card`)    |
| `--knw-bg-elevated`      | `#363646`          | `#ebe3b2`             | Table header, tab track, chip bg            |
| `--knw-ink`              | `#dcd7ba`          | `#1f1f28`             | Primary headings & focal text               |
| `--knw-ink-sub`          | `#c8c093`          | `#363646`             | Long-form prose & summaries                 |
| `--knw-ink-muted`        | `#aca8a0`          | `#4c4a52`             | Line numbers, comments & metadata           |
| `--knw-rule`             | `#363646`          | `#d5cc99`             | Standard `1px` registration rule            |
| `--knw-wave`             | `#7e9cd8`          | `#4d699b`             | Focus outline & active border accent        |
| `--knw-wave-text`        | `#94b1ea`          | `#2e4b7d`             | AA Crystal Blue label & Lua function        |
| `--knw-wave-fill`        | `#7e9cd8`          | `#355387`             | Primary Wave CTA fill (`--knw-on-wave`)     |
| `--knw-spring-blue-text` | `#8cc0d6`          | `#275469`             | AA Spring Blue identifier & tag             |
| `--knw-carp-text`        | `#e6c384`          | `#694e0c`             | AA Carp Yellow highlight & constant         |
| `--knw-red-text`         | `#f28e99`          | `#9c2838`             | AA Autumn Red alert & validation error      |
| `--knw-red-fill`         | `#b3383b`          | `#a82d3e`             | Hanko vermilion CTA fill (`--knw-on-red`)   |
| `--knw-green-text`       | `#a8ca7f`          | `#3f5920`             | AA Spring Green status & Lua string         |
| `--knw-violet-text`      | `#b8a2da`          | `#5d437d`             | AA Oni Violet Lua keyword                   |
| `--knw-radius-card`      | `4px`              | `4px`                 | Crisp woodblock card corner                 |
| `--knw-dur-glide`        | `230ms`            | `230ms`               | Polarity transition (`--knw-ease-wave`)     |

Typography: `--knw-font-display` (`Spectral`), `--knw-font-ui` (`Plus Jakarta Sans` + CJK sans), `--knw-font-mono` (`JetBrains Mono`). Utilities: `.knw-root`, `.knw-card`, `.knw-panel-deep`, `.knw-display`, `.knw-mono`, `.knw-transition`, `.knw-ink-settle`, `.knw-wave-crest`, `.knw-seal-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported components: `<KnwWaveMark>`, `<KnwIcon>`, `<KnwLoader>`, `<KnwButton>`, `<KnwBadge>`, `<KnwInput>`, `<KnwToggle>`, `<KnwTabs>`, `<KnwLuaWindow>`.

1. **Focus & Loading**: Every interactive element exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]`; `<KnwButton loading />` sets `aria-busy="true"`.
2. **Error & Empty**: `<KnwInput error="..." />` sets `aria-invalid={true}`, borders in `--knw-red`, and renders `role="alert"` in `--knw-red-text`. Filterable pigment tables always provide one-click reset recovery.

---

## 3. Do / Don't Examples

```tsx
// DO: Pair Sumi Ink / Lotus Washi surfaces with AA-calibrated mineral pigment tokens
<div className="knw-root min-h-full w-full overflow-x-hidden">
  <div className="knw-card p-5">
    <span className="knw-mono text-xs text-[var(--knw-carp-text)]">PLATE 04 · CRYSTAL BLUE</span>
    <KnwButton variant="wave">Register Print</KnwButton>
  </div>
</div>

// DON'T: Place raw #c34043 red text directly on #1f1f28 Sumi Ink or inflate card radii
<div className="rounded-3xl bg-black text-[#c34043]">Violates contrast & woodblock craft</div>
```

---

## 4. Host Integration & 390px Checklist

- Apply `.knw-root` on the root container and load `Spectral`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json`.
- Keep `min-w-0` on every grid/flex child and `overflow-x-auto` around tables and `<KnwLuaWindow>` blocks so `390px` viewports stay overflow-free.
