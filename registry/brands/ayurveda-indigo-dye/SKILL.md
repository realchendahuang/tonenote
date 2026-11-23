# Ayurveda Indigo Dye — AI Coding Skill (`ayurveda-indigo-dye`)

Use this skill to craft **botanical indigo dyehouse storefronts, handloom khadi textile ledgers, interactive shibori resist-pattern studios, and tactile slow-craft portals** governed by unbleached khadi cotton light (`:root` default: `#f7f3ea` / `#fdfbf5` / `#f0eade`), midnight fermented indigo vat dark (`.dark`: `#121720` / `#1a212e` / `#222b3b`), natural indigo (`#1a3461` Light / `#8bb3f5` Dark), madder-root brick (`#9b3222` Light / `#f28575` Dark), and hand-stitched selvedge seams.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All khadi cotton cloths, fermented vat depths, botanical indigos, and madder-root mordants resolve via `:root` (Unbleached Khadi Cotton Light — default), `.dark` (Midnight Vat Dark), and live dyehouse modifiers (`.idg-dye-indigo`, `.idg-dye-madder`):

| Token                 | `:root` (Khadi Cotton)   | `.dark` (Midnight Vat)   | Role                                                            |
| :-------------------- | :----------------------- | :----------------------- | :-------------------------------------------------------------- |
| `--idg-bg`            | `#f7f3ea`                | `#121720`                | Unbleached khadi cotton / midnight vat canvas (`.idg-root`)     |
| `--idg-bg-deep`       | `#ece5d6`                | `#0b0f16`                | Recessed dye trough, form inputs & recipe excerpts (`.idg-vat`) |
| `--idg-bg-card`       | `#fdfbf5`                | `#1a212e`                | Hand-loomed textile swatch card container (`.idg-cloth`)        |
| `--idg-bg-surface`    | `#f0eade`                | `#222b3b`                | Wooden loom bench, tab rails & sample tiles (`.idg-loom`)       |
| `--idg-bg-active`     | `#e5dccb`                | `#283346`                | Selected cloth batch row & active recipe selection              |
| `--idg-ink`           | `#121720`                | `#f7f3ea`                | Primary Lora display headings & textile titles                  |
| `--idg-ink-sub`       | `#2f394a`                | `#d9deea`                | Botanical mordant essays, cloth specs & table body              |
| `--idg-ink-muted`     | `#4b5669`                | `#b3bdd0`                | Vat pH readouts, dip labels & helper captions (`>= 5.44:1`)     |
| `--idg-border`        | `#cfc7b5`                | `#334057`                | Standard cotton warp & ledger row rules                         |
| `--idg-border-strong` | `#92949c`                | `#516382`                | Emphasized input frames, outlined triggers & cloth bezels       |
| `--idg-indigo-text`   | `#1a3461`                | `#99bef7`                | AA Botanical Indigo readable ink & vat badges (`>= 5.33:1`)     |
| `--idg-indigo-fill`   | `#1a3461`                | `#8bb3f5`                | Primary indigo CTA fill paired with `--idg-on-indigo`           |
| `--idg-madder-text`   | `#86281a`                | `#f99c8e`                | AA Madder-Root Brick readable ink & alert errors (`>= 5.11:1`)  |
| `--idg-madder-fill`   | `#9b3222`                | `#f28575`                | Secondary madder-root CTA fill paired with `--idg-on-madder`    |
| `--idg-turmeric-text` | `#69470b`                | `#ebc678`                | AA myrobalan-turmeric mordant metadata (`>= 5.44:1`)            |
| `--idg-neem-text`     | `#245036`                | `#92d1a6`                | AA neem-leaf botanical bath status indicators (`>= 5.62:1`)     |
| `--idg-dye`           | `var(--idg-indigo)`      | `var(--idg-indigo)`      | Live-switchable focus outline & active cloth rim                |
| `--idg-dye-text`      | `var(--idg-indigo-text)` | `var(--idg-indigo-text)` | Live-switchable AA dye foreground ink                           |
| `--idg-dye-fill`      | `var(--idg-indigo-fill)` | `var(--idg-indigo-fill)` | Live-switchable primary fill (`--idg-on-dye`)                   |
| `--idg-radius-cloth`  | `10px`                   | `10px`                   | Crisp folded khadi swatch card corner radius                    |
| `--idg-dur-steep`     | `380ms`                  | `380ms`                  | Calm dye-bath oxidation transition time                         |

Typography: `--idg-font-display` (`Lora` + `Noto Serif SC`), `--idg-font-ui` (`Source Sans 3` + CJK sans), `--idg-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.idg-root`, `.idg-cloth`, `.idg-cloth-active`, `.idg-selvedge-rule`, `.idg-loom`, `.idg-vat`, `.idg-display`, `.idg-mono`, `.idg-transition`, `.idg-vat-ripple`.

---

## 2. Core Primitives & Stitched Selvedge Craft (`primitives.tsx`)

Exported primitives: `<IdgLoomMark>`, `<IdgDyeVatSwatch>`, `<IdgShiboriSwatch>`, `<IdgSelvedgeCard>`, `<IdgDyeSwitcher>`, `<IdgButton>`, `<IdgBadge>`, `<IdgInput>`, `<IdgToggle>`, `<IdgTabs>`, `<IdgIcon>`.

1. **Stitched Selvedge Edge Discipline**: Pass `selvedge` to `<IdgSelvedgeCard>` to attach a red-madder dashed running-stitch left selvedge (`.idg-selvedge-rule`) evoking woven shuttle-loom khadi edges without sacrificing mobile width.
2. **Focus-Visible & Keyboard Clarity**: Every interactive button, switch, tab, and input declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)]`.
3. **7-State Safety**: `<IdgButton>` drops to `opacity-45` when disabled and animates a calm `Droplets` indicator with `aria-busy`; `<IdgInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--idg-madder-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .idg-root + live dye modifier and pair khadi cotton / fermented vat semantic tokens
<div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
  <IdgSelvedgeCard active selvedge>
    <IdgButton variant="primary">Dip Khadi Swatch</IdgButton>
  </IdgSelvedgeCard>
</div>

// DON'T: Drop pale #8bb3f5 text onto unbleached khadi cotton or swap vat dark for synthetic neon blue
<div className="bg-blue-950 text-[#8bb3f5]">
  <span className="bg-[#f7f3ea] text-[#8bb3f5]">Fails WCAG AA & botanical cotton craft</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.idg-root` and `.idg-dye-indigo` or `.idg-dye-madder` on every scene root.
- Load `Lora`, `Source Sans 3`, `JetBrains Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — zero `@import url(...)` inside `tokens.css`.
- Wrap handloom tables, recipe slips, and JSON configurations in `overflow-x-auto` inside `min-w-0` wrappers for spotless `390px` viewports.
