# Brushed Titanium Watch — AI Coding Skill (`brushed-titanium-watch`)

Use this skill to build **Swiss mechanical horology benches, chronometer telemetry consoles, precision material-optics dashboards, and machined instrument panels** defined by directional brushed Grade-5 titanium (`.dark` default: `#0f1317` / `#181e24` / `#222a32`), `1px` diamond-cut sapphire bezel chamfers, recessed interactive chronograph subdials, knurled crown controls, Super-LumiNova teal indices (`#4ef2c8` dark / `#0b6b58` light), and a crisp **Daylight Bead-Blasted Silver Titanium Light Mode** (`:root`: `#eceff2` / `#f8fafb` / `#e0e5ea`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, isolated metallic grains, sapphire bevels, inks, and horological accents resolve seamlessly between `.dark` (Smoked Brushed Grade-5 Titanium — default) and `:root` (Daylight Bead-Blasted Silver Titanium Light):

| Token                 | `.dark` (Smoked Grade-5 Ti) | `:root` (Bead-Blasted Silver) | Role                                                                        |
| :-------------------- | :-------------------------- | :---------------------------- | :-------------------------------------------------------------------------- |
| `--ttn-bg`            | `#0f1317`                   | `#eceff2`                     | Primary watchmaker bench canvas (`.ttn-root`)                               |
| `--ttn-bg-deep`       | `#090c0f`                   | `#e0e5ea`                     | Recessed chronograph subdial wells, inputs & logs (`.ttn-subdial-well`)     |
| `--ttn-bg-card`       | `#181e24`                   | `#f8fafb`                     | Machined brushed titanium dial plate (`.ttn-case`)                          |
| `--ttn-bg-surface`    | `#222a32`                   | `#e6ebef`                     | Elevated bezel decks, tab channels & knurled barrels (`.ttn-brushed-plate`) |
| `--ttn-bg-active`     | `#2a343e`                   | `#d6dde4`                     | Selected COSC bench row & active inspection slot                            |
| `--ttn-ink`           | `#f2f5f8`                   | `#10161c`                     | Primary headings, dial figures & active calibre titles                      |
| `--ttn-ink-sub`       | `#ccd4dc`                   | `#2a3540`                     | Regulation descriptions, bench specs & body text                            |
| `--ttn-ink-muted`     | `#aeb9c5`                   | `#42505d`                     | Axis labels, helper captions & units (`>= 6.04:1`)                          |
| `--ttn-border`        | `#2c3640`                   | `#c1cbd4`                     | Standard machined case seam & ledger dividers                               |
| `--ttn-border-strong` | `#475666`                   | `#7b8a99`                     | Emphasized bezel frames, inputs & outlined pushers                          |
| `--ttn-chamfer-light` | `rgba(236, 242, 248, 0.22)` | `rgba(255, 255, 255, 0.92)`   | Top-left `1px` diamond-cut chamfer rim highlight                            |
| `--ttn-lume`          | `#4ef2c8`                   | `#0b6b58`                     | Super-LumiNova subdial hands, active border & focus ring                    |
| `--ttn-lume-text`     | `#4ef2c8`                   | `#085949`                     | AA readable Super-LumiNova / Mineral Teal ink (`>= 5.37:1`)                 |
| `--ttn-lume-fill`     | `#4ef2c8`                   | `#0b6b58`                     | Primary pusher & active tab fill paired with `--ttn-on-lume`                |
| `--ttn-sapphire-text` | `#94c9ff`                   | `#154875`                     | AA sapphire AR & blued-steel readable telemetry ink                         |
| `--ttn-sapphire-fill` | `#7cbcff`                   | `#1b568a`                     | Secondary sapphire pusher paired with `--ttn-on-sapphire`                   |
| `--ttn-gold-text`     | `#f5cb80`                   | `#734208`                     | AA balance-wheel caution & regulation advisory ink                          |
| `--ttn-ruby-text`     | `#ff99a6`                   | `#94182a`                     | AA synthetic ruby alert & `role="alert"` validation copy                    |
| `--ttn-accent`        | `var(--ttn-lume-fill)`      | `var(--ttn-lume-fill)`        | Canonical primary accent bridge paired with `--ttn-on-accent`               |
| `--ttn-radius-case`   | `18px`                      | `18px`                        | Machined watch-case outer radius                                            |
| `--ttn-radius-bezel`  | `14px`                      | `14px`                        | Recessed chronograph subdial well radius                                    |
| `--ttn-dur-detent`    | `120ms`                     | `120ms`                       | Mechanical escapement click & hover detent timing                           |

Typography: `--ttn-font-display` (`Space Grotesk` + CJK sans), `--ttn-font-ui` (`Inter` + CJK sans), `--ttn-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.ttn-root`, `.ttn-case`, `.ttn-case-active`, `.ttn-brushed-plate`, `.ttn-subdial-well`, `.ttn-sapphire-ring`, `.ttn-knurled`, `.ttn-display`, `.ttn-mono`, `.ttn-transition`, `.ttn-lume-breath`, `.ttn-balance-spin`, `.ttn-sweep-tick`.

---

## 2. Core Primitives & 7-State Mechanical Rules (`primitives.tsx`)

Exported primitives: `<TtnCalibreMark>`, `<TtnWatchCase>`, `<TtnChronoSubdial>`, `<TtnKnurledDial>`, `<TtnButton>`, `<TtnBadge>`, `<TtnInput>`, `<TtnToggle>`, `<TtnTabs>`, `<TtnIcon>`, `<TtnSpinner>`.

1. **Isolated Brushed Grain & Sapphire Rim**: Wrap modules in `<TtnWatchCase>` (`.ttn-case` / `.ttn-case-active`) where directional metallic grain (`--ttn-brush-grain`), knurled ribs (`--ttn-knurl-pattern`), and sapphire glint (`--ttn-sapphire-glint`) sit strictly behind content via `isolation: isolate`, `z-index: -1`, and `pointer-events: none`.
2. **Focus-Visible & Tactile Detent**: Every interactive pusher, tab, toggle, input, and knurled stepper exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)]` and uses damped `120ms` mechanical feedback (`--ttn-ease-escapement`) with zero elastic bounce.
3. **Disabled / Loading / Error**: `<TtnButton>` drops to `opacity-45` when disabled and mounts `<TtnSpinner>` + `aria-busy` while loading; `<TtnInput error="..." />` borders the recessed well in `--ttn-ruby`, sets `aria-invalid`, and announces `role="alert"` in `--ttn-ruby-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .ttn-root, isolate metallic grain behind content, and bind AA dual-polarity tokens
<div className="ttn-root min-h-full w-full overflow-x-hidden">
  <TtnWatchCase active calibreCode="CV-01-TI5 · GRADE-5 TITANIUM" showScrews>
    <TtnBadge tone="lume">28,800 VPH</TtnBadge>
    <TtnButton variant="primary">Verify COSC Bench</TtnButton>
  </TtnWatchCase>
</div>

// DON'T: Paint nocturnal #4ef2c8 text on light silver, dim text with opacity-80, or overlay un-isolated grain
<div className="bg-white text-[#4ef2c8]">
  <span className="opacity-80">Fails WCAG AA & breaks horological precision</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.ttn-root` on every scene shell and keep all colors strictly bound to `--ttn-*` custom properties (zero hardcoded light-only or dark-only hexes in TSX scenes; direct hex/rgba only inside standalone `cover.tsx`).
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never add `@import url(...)` inside `tokens.css`.
- Wrap multi-column COSC rate tables, bench CLI lines, acoustic traces, and JSON profiles inside `overflow-x-auto` containers within `min-w-0` grid/flex parents for clean `390px` viewports.
