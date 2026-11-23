# Rosé Pine — AI Coding Skill (`rose-pine`)

Use this skill to design **poetic developer journals, markdown manuscript studios, CSS-variable theme labs, and low-glare reading workbenches** anchored in Rosé Pine Main velvet twilight, Dawn warm parchment, and live-switchable Love/Pine/Foam/Iris/Gold accents.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All colors resolve through `.dark` (Rosé Pine Main — default) and `:root` (Rosé Pine Dawn), plus live mood classes (`.rpn-mood-love`, `.rpn-mood-pine`, `.rpn-mood-foam`, `.rpn-mood-iris`, `.rpn-mood-gold`):

| Token               | `.dark` (Main)         | `:root` (Dawn)         | Role                                         |
| :------------------ | :--------------------- | :--------------------- | :------------------------------------------- |
| `--rpn-bg`          | `#191724`              | `#faf4ed`              | Primary Base canvas (`.rpn-root`)            |
| `--rpn-bg-deep`     | `#13111c`              | `#ede3d8`              | Recessed CSS well & tray (`.rpn-panel-deep`) |
| `--rpn-bg-surface`  | `#1f1d2e`              | `#fffdf9`              | Plush `12px` card (`.rpn-card`)              |
| `--rpn-bg-elevated` | `#26233a`              | `#f2e9e1`              | Overlay track, table header, pill bg         |
| `--rpn-ink`         | `#e0def4`              | `#3d3857`              | Primary headings & focal text                |
| `--rpn-ink-sub`     | `#c4c1de`              | `#575279`              | Long-form prose & summaries                  |
| `--rpn-ink-muted`   | `#a39ec2`              | `#605a7e`              | Line numbers, dates & comments               |
| `--rpn-rule`        | `#2e2a45`              | `#dfdad9`              | Standard `1px` card border                   |
| `--rpn-love-text`   | `#f188a6`              | `#933c56`              | AA Love label, error & CSS property          |
| `--rpn-pine-text`   | `#7eb8cf`              | `#215a70`              | AA Pine link & semantic tag                  |
| `--rpn-foam-text`   | `#9ccfd8`              | `#266470`              | AA Foam highlight & value string             |
| `--rpn-gold-text`   | `#f6c177`              | `#7d4f08`              | AA Gold annotation & warm string             |
| `--rpn-iris-text`   | `#c4a7e7`              | `#624d7d`              | AA Iris kicker & CSS selector                |
| `--rpn-rose-text`   | `#ebbcba`              | `#8f4340`              | AA dusty Rose inline tint                    |
| `--rpn-accent-fill` | `var(--rpn-love-fill)` | `var(--rpn-love-fill)` | Active mood CTA fill (`--rpn-on-accent`)     |
| `--rpn-accent-text` | `var(--rpn-love-text)` | `var(--rpn-love-text)` | Active mood AA text token                    |
| `--rpn-radius-card` | `12px`                 | `12px`                 | Plush literary card radius                   |
| `--rpn-dur-glide`   | `240ms`                | `240ms`                | Mood transition (`--rpn-ease-soho`)          |

Typography: `--rpn-font-display` (`Fraunces`), `--rpn-font-ui` (`DM Sans` + CJK sans), `--rpn-font-mono` (`JetBrains Mono`). Utilities: `.rpn-root`, `.rpn-card`, `.rpn-panel-deep`, `.rpn-display`, `.rpn-mono`, `.rpn-transition`, `.rpn-velvet-rise`, `.rpn-ink-breathe`, `.rpn-quill-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported components: `<RpnAtelierMark>`, `<RpnIcon>`, `<RpnLoader>`, `<RpnButton>`, `<RpnBadge>`, `<RpnInput>`, `<RpnToggle>`, `<RpnTabs>`, `<RpnMoodPicker>`, `<RpnCssWindow>`.

1. **Live Mood Cascade**: Attach `.rpn-mood-${mood}` alongside `.rpn-root` so every active button, tab, and focus ring re-tints cohesively.
2. **Focus & Loading**: Every interactive control exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]`; `<RpnButton loading />` sets `aria-busy="true"`.
3. **Error & Empty**: `<RpnInput error="..." />` marks `aria-invalid={true}`, borders in `--rpn-love`, and announces `role="alert"` in `--rpn-love-text`. Empty tables always expose one-click reset recovery.

---

## 3. Do / Don't Examples

```tsx
// DO: Cascade poetic mood tokens on .rpn-root using AA-verified text/fill tokens
<div className={`rpn-root rpn-mood-${mood} min-h-full w-full overflow-x-hidden`}>
  <RpnMoodPicker value={mood} onChange={setMood} locale="en" />
  <RpnButton variant="accent">Publish Folio</RpnButton>
</div>

// DON'T: Put raw Dawn Gold (#ea9d34) text on #faf4ed parchment or cold #000000 in dark mode
<div className="bg-black text-[#ea9d34]">Violates Soho warmth and WCAG AA contrast</div>
```

---

## 4. Host Integration & 390px Checklist

- Load `Fraunces`, `DM Sans`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json`.
- Keep `min-w-0` on every grid/flex child and `overflow-x-auto` strictly around tables and `<RpnCssWindow>` blocks so `390px` viewports stay clean.
