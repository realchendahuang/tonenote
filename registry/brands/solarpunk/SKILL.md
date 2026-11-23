# Solarpunk Conservatory — AI Coding Skill (`solarpunk`)

Use this skill to build **Solarpunk eco-futurist civic hubs, cooperative solar microgrid consoles, botanical conservatory schedulers, rainwater sharing dashboards, and resident co-op portals** grounded in sunlit warm limestone cream, arched glasshouse dome geometry, and calibrated AA emerald/honey/clay accents.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink tiers, and microgrid accents resolve through `:root` (Sunlit Warm Limestone — default) and `.dark` (Twilight Conservatory):

| Token                 | `:root` (Sunlit)      | `.dark` (Twilight)    | Role                                             |
| :-------------------- | :-------------------- | :-------------------- | :----------------------------------------------- |
| `--slr-bg`            | `#faf7ee`             | `#111c17`             | Primary limestone / twilight conservatory canvas |
| `--slr-bg-surface`    | `#f1ebd8`             | `#192922`             | Travertine panels, shift rows, secondary bars    |
| `--slr-bg-elevated`   | `#fffdf7`             | `#21352c`             | Elevated glasshouse cards & form decks           |
| `--slr-bg-canopy`     | `#e6eedf`             | `#16261f`             | Soft botanical leaf-shade tint panel             |
| `--slr-ink`           | `#16261d`             | `#eef4ec`             | Primary display headings & tabular readouts      |
| `--slr-ink-secondary` | `#2f4538`             | `#c5d6cb`             | Body descriptions & co-op instructions           |
| `--slr-ink-muted`     | `#4a5e52`             | `#96b0a1`             | Metadata labels & schedule timestamps            |
| `--slr-rule`          | `#d7cfb8`             | `#2b4237`             | Standard mortar hairline border                  |
| `--slr-rule-strong`   | `#9b957d`             | `#456756`             | Brass / oxidized-copper mullion frame            |
| `--slr-emerald`       | `#147a42`             | `#34d399`             | Live renewable arc, wind/grid graphic accent     |
| `--slr-emerald-text`  | `#0e6334`             | `#5eeab4`             | AA-calibrated emerald text (`>= 6.17:1`)         |
| `--slr-emerald-fill`  | `#147a42`             | `#34d399`             | Primary CTA fill (`--slr-on-emerald`)            |
| `--slr-honey`         | `#d99000`             | `#facc15`             | Solar harvest gauge arc & sunbeam indicator      |
| `--slr-honey-text`    | `#855300`             | `#fde047`             | AA-calibrated solar text (`>= 5.45:1`)           |
| `--slr-honey-fill`    | `#d99000`             | `#facc15`             | Solar highlight CTA fill (`--slr-on-honey`)      |
| `--slr-clay`          | `#c25932`             | `#e67e55`             | Terracotta alert border & error indicator        |
| `--slr-clay-text`     | `#9b3a18`             | `#f69f7b`             | AA-calibrated alert & error text (`>= 5.85:1`)   |
| `--slr-clay-fill`     | `#b54b25`             | `#e06b3f`             | Terracotta CTA fill (`--slr-on-clay`)            |
| `--slr-cistern`       | `#1b7a8c`             | `#38bdf8`             | Rainwater cistern & aquaponic arc stroke         |
| `--slr-cistern-text`  | `#125d6b`             | `#7dd3fc`             | AA-calibrated cistern telemetry copy             |
| `--slr-radius-dome`   | `28px 28px 14px 14px` | `28px 28px 14px 14px` | Signature arched glass dome card corners         |
| `--slr-dur-louver`    | `280ms`               | `280ms`               | Louver easing (`--slr-ease-canopy`)              |

Typography: `--slr-font-display` (`Fraunces` + CJK sans), `--slr-font-ui` (`Plus Jakarta Sans`), `--slr-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.slr-root`, `.slr-dome-card`, `.slr-conservatory-glass`, `.slr-mullion-band`, `.slr-limestone-grain`, `.slr-transition`, `.slr-bloom-rise`, `.slr-sun-pulse`, `.slr-turbine-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<SlrConservatoryMark>`, `<SlrIcon>`, `<SlrDomeCard>`, `<SlrMicrogridGauge>`, `<SlrButton>`, `<SlrInput>`, `<SlrLoader>`, `<SlrBadge>`, `<SlrTabs>`, `<SlrToggle>`.

1. **Default / Hover / Active**: Use `--slr-radius-dome` (`28px 28px 14px 14px`) on `<SlrDomeCard>` and `--slr-radius-control` (`10px`) on inputs and buttons with `.slr-transition` (`--slr-dur-tap` / `--slr-ease-canopy`).
2. **Focus-Visible**: Every button, tab, toggle, input, and range slider exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]`.
3. **Disabled**: Apply `disabled:cursor-not-allowed disabled:opacity-45` on `<SlrButton>` and `<SlrInput>`.
4. **Loading**: Pass `loading` to `<SlrButton>` (sets `aria-busy={true}`, disables clicks, and mounts `<SlrLoader size="xs" />`), or render standalone `<SlrLoader label="..." />` for inverter sync and cistern telemetry fetches.
5. **Error**: `<SlrInput error="..." />` switches its border to `var(--slr-clay)`, sets `aria-invalid={true}`, links `aria-describedby`, and renders an accessible `role="alert"` message in `var(--slr-clay-text)`.
6. **Empty**: Inside filterable workspaces or shift boards, render a bordered arched dome empty panel with a one-click reset action so residents recover immediately.
7. **Reduced Motion**: Every animation and transition honors `@media (prefers-reduced-motion: reduce)` inside `tokens.css`.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame primary energy modules inside SlrDomeCard with AA-calibrated text tokens
<SlrDomeCard
  eyebrow="BLOCK B · SOLAR ARCH"
  title="Conservatory Roof Array"
  accent="honey"
  badge={<SlrBadge tone="emerald">SURPLUS +6.4 kW</SlrBadge>}
>
  <SlrMicrogridGauge value={84} max={100} unit="kW" label="Solar Harvest" tone="honey" />
  <p className="text-sm text-[var(--slr-ink-secondary)]">
    Sharing clean afternoon surplus across the aquaponics bay and tool library.
  </p>
</SlrDomeCard>

// DON'T: Put raw bright yellow text on limestone cream or bypass dome tokens with flat white cards
<div className="rounded-none bg-white text-[#facc15]">
  <span>Unreadable yellow text on white with zero botanical architecture</span>
</div>
```

- **Do** keep all scene copy in-world around _Helios Commons_ (microgrid dispatch, rainwater cisterns, aquaponics bays, tool library shifts, neighborhood surplus).
- **Don't** use raw `#d99000` / `#facc15` for small copy on light surfaces, hardcode dark-only hexes, or import external proprietary icons.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="slr-root min-h-full w-full overflow-x-hidden">` so sunlit radial washes, limestone background, and `.dark` cascade uniformly.
- Load `Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json` (never via CSS `@import`).
- Apply `min-w-0` on every CSS grid and flex child so arched dome headers, SVG microgrid gauges, and bilingual shift filters remain clean with zero horizontal scroll at `390px`.
- Always validate resident member credentials before signing in (email format, `HLC-*` co-op ID pattern, and minimum passphrase length).
