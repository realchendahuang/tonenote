# Japanese Kissa Vinyl — AI Coding Skill (`japanese-kissa-vinyl`)

Use this skill to craft **Showa-era Tokyo Jazz Kissa listening bars, vinyl pressing catalogs, analog tube-amplifier & VU-meter studios, and tactile editorial audio players** governed by warm roasted-walnut dark (`.dark` default: `#1c1511` / `#261d17` / `#33271f`), cream liner-note rag-paper light (`:root`: `#f6efe2` / `#ece1ce`), vacuum-tube amber glow (`#f59e42` Dark / `#b34f0b` Light), deep aizome indigo vertical Obi-strip bands (`#203b66` Light / `#8db4e8` Dark), rotary `33⅓ / 45 RPM` turntables, and damped twin-needle VU meters.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All listening-room surfaces, paper sleeves, vacuum-tube ambers, and aizome indigo Obi bands resolve via `.dark` (Warm Roasted-Walnut Dark — default), `:root` (Cream Liner-Note Rag Paper Light), and live Obi modifiers (`.ksa-obi-amber`, `.ksa-obi-indigo`):

| Token                  | `.dark` (Roasted Walnut) | `:root` (Rag Paper Light) | Role                                                               |
| :--------------------- | :----------------------- | :------------------------ | :----------------------------------------------------------------- |
| `--ksa-bg`             | `#1c1511`                | `#f6efe2`                 | Primary walnut listening-room / rag-paper canvas (`.ksa-root`)     |
| `--ksa-bg-deep`        | `#140f0c`                | `#ece1ce`                 | Recessed turntable well, inputs & liner-note trays (`.ksa-recess`) |
| `--ksa-bg-card`        | `#261d17`                | `#fcf8f0`                 | Vinyl record sleeve container (`.ksa-sleeve`)                      |
| `--ksa-bg-surface`     | `#33271f`                | `#efe5d4`                 | Turntable plinth, tab tracks & metric chips (`.ksa-plinth`)        |
| `--ksa-bg-active`      | `#3d2f25`                | `#e5d7c0`                 | Selected catalog row & focused pressing entry                      |
| `--ksa-ink`            | `#f6efe2`                | `#1c1511`                 | Primary Mincho display headings, LP titles & VU needles            |
| `--ksa-ink-sub`        | `#e2d3bf`                | `#3c2f25`                 | Liner-note essays, track descriptions & table body                 |
| `--ksa-ink-muted`      | `#c4b099`                | `#58473a`                 | Catalog captions, RPM ticks & helper copy (`>= 6.14:1`)            |
| `--ksa-border`         | `#4a392d`                | `#cfbfa6`                 | Standard walnut grain & sleeve fold rules                          |
| `--ksa-border-strong`  | `#6d5543`                | `#9c8669`                 | Emphasized control rims, VU bezels & inputs                        |
| `--ksa-amber-text`     | `#f59e42`                | `#853805`                 | AA Vacuum-Tube Amber readable text & badges                        |
| `--ksa-amber-fill`     | `#f59e42`                | `#b34f0b`                 | Primary amber CTA fill paired with `--ksa-on-amber`                |
| `--ksa-indigo-text`    | `#8db4e8`                | `#203b66`                 | AA Aizome Indigo readable text & catalog tags                      |
| `--ksa-indigo-fill`    | `#8db4e8`                | `#203b66`                 | Vertical Obi-strip & secondary CTA fill (`--ksa-on-indigo`)        |
| `--ksa-moss-text`      | `#96d492`                | `#2b5733`                 | AA strobe-lock & tube warmup nominal indicator                     |
| `--ksa-vermilion-text` | `#ff9c91`                | `#9a231b`                 | AA `+3 dB` VU peak alert & validation errors                       |
| `--ksa-obi`            | `var(--ksa-amber)`       | `var(--ksa-amber)`        | Live-switchable Obi border & focus ring                            |
| `--ksa-obi-text`       | `var(--ksa-amber-text)`  | `var(--ksa-amber-text)`   | Live-switchable AA Obi label ink                                   |
| `--ksa-obi-fill`       | `var(--ksa-amber-fill)`  | `var(--ksa-amber-fill)`   | Live-switchable primary fill (`--ksa-on-obi`)                      |
| `--ksa-radius-sleeve`  | `10px`                   | `10px`                    | Crisp bookbound LP sleeve corners                                  |
| `--ksa-dur-vu`         | `320ms`                  | `320ms`                   | Analog VU needle ballistic damping time                            |

Typography: `--ksa-font-display` (`Shippori Mincho` + `Noto Serif SC`), `--ksa-font-ui` (`DM Sans` + CJK sans), `--ksa-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.ksa-root`, `.ksa-sleeve`, `.ksa-sleeve-active`, `.ksa-plinth`, `.ksa-recess`, `.ksa-vertical-obi`, `.ksa-display`, `.ksa-mono`, `.ksa-transition`, `.ksa-spin-33`, `.ksa-spin-45`, `.ksa-tube-breathe`.

---

## 2. Core Primitives & Vertical Obi-Strip Craft (`primitives.tsx`)

Exported primitives: `<KsaVinylMark>`, `<KsaObiStrip>`, `<KsaTurntableDeck>`, `<KsaVuMeter>`, `<KsaSleeveCard>`, `<KsaObiSwitcher>`, `<KsaButton>`, `<KsaBadge>`, `<KsaInput>`, `<KsaToggle>`, `<KsaTabs>`, `<KsaIcon>`.

1. **Vertical Bilingual Obi-Strip Discipline**: Mount `<KsaSleeveCard obiLabel="昭和四九年 · 初版帯" obiCode="KSA-7401" obiTone="indigo">` to attach a vertical `writing-mode: vertical-rl` spine band alongside horizontal bilingual liner notes. Keep vertical Obi strips crisp and short (`6–14` characters) so they frame the card cleanly on both desktop and `390px` viewports.
2. **Focus-Visible & Keyboard Safety**: Every interactive control renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)]`.
3. **Disabled / Loading / Error**: `<KsaButton>` drops to `opacity-45` when disabled and spins a miniature `Disc3` icon + `aria-busy` while loading; `<KsaInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--ksa-vermilion-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .ksa-root + live Obi modifier and pair warm wood/rag-paper semantic tokens
<div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
  <KsaSleeveCard active obiLabel="昭和四九年 · 帯" obiCode="KSA-7401" obiTone="indigo">
    <KsaButton variant="primary">Drop Needle</KsaButton>
  </KsaSleeveCard>
</div>

// DON'T: Drop sterile #ffffff/#000000 cool-gray cards or bright neon #f59e42 text onto cream paper
<div className="bg-slate-950 text-[#f59e42]">
  <span className="bg-white text-[#f59e42]">Violates walnut warmth & WCAG AA</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.ksa-root` and `.ksa-obi-amber` or `.ksa-obi-indigo` on every scene root.
- Load `Shippori Mincho`, `DM Sans`, `IBM Plex Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — zero `@import url(...)` inside `tokens.css`.
- Wrap pressing matrices, request slips, and acoustic JSON profiles in `overflow-x-auto` inside `min-w-0` containers for clean `390px` layouts.
