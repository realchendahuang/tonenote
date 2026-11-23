# Midcentury Atomic — AI Coding Skill (`midcentury-atomic`)

Use this skill to build **1950s–60s Palm Springs architecture showcases, vinyl record & film title-card studios, warm retro-modern product galleries, and optimistic design workspaces** grounded in sunlit stucco (`#f6efe2`), teak walnut (`#2b1d14`), burnt tangerine (`#d4521e`), avocado olive (`#5c7328`), atomic turquoise (`#16838c`), and sunburst mustard (`#e3a829`) with starburst and boomerang cut-paper silhouettes.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, walnut ink, and five-hue midcentury accents resolve cleanly through `:root` (Sunlit Palm Springs Stucco — default) and `.dark` (Teak Walnut Hi-Fi Lounge):

| Token                                         | `:root` (Palm Springs Stucco) | `.dark` (Teak Hi-Fi Lounge) | Role                                              |
| :-------------------------------------------- | :---------------------------- | :-------------------------- | :------------------------------------------------ |
| `--mca-bg`                                    | `#f6efe2`                     | `#1a1410`                   | Primary stucco / smoked teak canvas               |
| `--mca-bg-surface`                            | `#ebe0cb`                     | `#241c16`                   | Secondary lounge trays & liner panels             |
| `--mca-bg-elevated`                           | `#fcf8f0`                     | `#2e241c`                   | Elevated cutout cards & studio forms              |
| `--mca-bg-well`                               | `#dfd1b8`                     | `#130e0b`                   | Recessed switch tracks & vinyl wells              |
| `--mca-ink`                                   | `#2b1d14`                     | `#f6efe2`                   | Headlines, display numerals & primary copy        |
| `--mca-ink-secondary`                         | `#4a372a`                     | `#d8cbb8`                   | Liner descriptions & curatorial copy              |
| `--mca-ink-muted`                             | `#624e3e`                     | `#b3a28c`                   | Pressing codes & architectural specs              |
| `--mca-border`                                | `#3c2619`                     | `#d4bfa2`                   | `2px` (`--mca-border-width`) walnut/sand frame    |
| `--mca-tangerine-fill` / `--mca-on-tangerine` | `#b84214` / `#fcf8f0`         | `#e66a38` / `#1a1410`       | Burnt tangerine primary CTA (`5.18:1` / `5.63:1`) |
| `--mca-tangerine-text`                        | `#9e360e`                     | `#ff956b`                   | AA tangerine eyebrows & validation alerts         |
| `--mca-avocado-fill` / `--mca-on-avocado`     | `#465c19` / `#fcf8f0`         | `#92b545` / `#1a1410`       | Avocado olive action fill (`7.07:1` / `7.74:1`)   |
| `--mca-avocado-text`                          | `#3f5316`                     | `#b3d665`                   | AA avocado metadata tags                          |
| `--mca-turquoise-fill` / `--mca-on-turquoise` | `#0f6a73` / `#fcf8f0`         | `#3ab8c4` / `#141c1d`       | Palm Springs turquoise CTA (`5.95:1` / `7.28:1`)  |
| `--mca-turquoise-text`                        | `#0d5e66`                     | `#5fd6e0`                   | AA turquoise links & active highlights            |
| `--mca-mustard-fill` / `--mca-on-mustard`     | `#e3a829` / `#241810`         | `#e3a829` / `#1a1410`       | Sunburst mustard stamp (`8.16:1` / `8.60:1`)      |
| `--mca-mustard-text`                          | `#734e00`                     | `#f5c758`                   | AA mustard labels on stucco/walnut                |
| `--mca-radius-cut` / `--mca-radius-kidney`    | `6px` / `18px`                | `6px` / `18px`              | Cut-paper cards & kidney-pill shapes              |
| `--mca-dur-pop`                               | `150ms`                       | `150ms`                     | Optimistic atomic pop (`--mca-ease-atomic`)       |

Typography: `--mca-font-display` (`Bricolage Grotesque` + `Syne` + CJK sans), `--mca-font-flare` (`Syne`), `--mca-font-ui` (`Plus Jakarta Sans`), `--mca-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.mca-root`, `.mca-display`, `.mca-flare`, `.mca-mono`, `.mca-breeze-grid`, `.mca-cutout-frame`, `.mca-transition`, `.mca-cutout-pop`, `.mca-orbit-pulse`, `.mca-star-turn`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<McaStarburstMark>`, `<McaIcon>`, `<McaAtomicMotif>`, `<McaCutoutCard>`, `<McaButton>`, `<McaInput>`, `<McaBadge>`, `<McaLoader>`, `<McaTabs>`, `<McaSwitch>`.

1. **Default / Hover / Active**: Cards use `2px` `--mca-border`, `6px` cut-paper corners (`--mca-radius-cut`), and warm `--mca-shadow-cut` offset edges; buttons pop down into `--mca-shadow-pop` on press.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<McaButton loading>` sets `aria-busy="true"`, or render `<McaLoader />` (atomic pill track with bouncing turquoise orb honoring `prefers-reduced-motion`).
5. **Error**: `<McaInput error="..." />` marks `aria-invalid={true}`, borders in `var(--mca-tangerine)`, and outputs `role="alert"` in `var(--mca-tangerine-text)`.
6. **Empty**: Display a framed midcentury cutout card with a starburst emblem and one-click turquoise reset CTA.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Warm stucco canvas, cut-paper 6px card, AA tangerine CTA & turquoise kicker
<McaCutoutCard accent="turquoise" code="SP59-04" title="DESERT PAVILION">
  <p className="mca-mono text-xs text-[var(--mca-turquoise-text)]">PALM SPRINGS · 1959</p>
  <McaButton variant="tangerine">Inspect Sleeve</McaButton>
</McaCutoutCard>

// DON'T: Cold 1980s neon squiggles, metallic Art Deco black-and-gold lacquer, or raw mustard text on cream
<div className="bg-black text-[#e3a829] shadow-[0_0_24px_#ff00ff]">
  <span className="text-[#e3a829] bg-[#f6efe2]">Confuses eras & fails WCAG AA contrast</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene in `<div className="mca-root min-h-full w-full overflow-x-hidden">`.
- Route all colors through `--mca-*` tokens so Sunlit Stucco (`:root`) and Teak Hi-Fi Lounge (`.dark`) invert cleanly with zero hardcoded hex leaks.
- Put `min-w-0` on grid/flex columns and `overflow-x-auto` around catalog tables for clean `390px` mobile layouts.
