# Terracotta Mediterranean — AI Coding Skill (`terracotta-mediterranean`)

Use this skill to build **slow-living hospitality portals, ceramic craft ateliers, architectural monographs, Mediterranean wellness sanctuaries, and tactile lifestyle editorials** rooted in sun-warmed travertine limewash, hand-thrown kiln terracotta, Aegean cobalt glazes, sun-cured olive groves, and serene rounded-arch courtyards.

---

## 1. Verified Token Quick Reference (`tokens.css`)

Every travertine plaster tier, kiln glaze accent, and evening twilight shadow resolves cleanly across `:root` (Sun-Warmed Travertine Limewash — default) and `.dark` (Twilight Olive-Umber Courtyard):

| Token                                     | `:root` (Travertine Limewash)      | `.dark` (Twilight Olive-Umber)     | Role                                                              |
| :---------------------------------------- | :--------------------------------- | :--------------------------------- | :---------------------------------------------------------------- |
| `--trc-bg`                                | `#f6efe6`                          | `#1c1814`                          | Primary sun-warmed limewash canvas / twilight courtyard           |
| `--trc-bg-surface`                        | `#efe5d8`                          | `#27221c`                          | Hand-troweled plaster panels and secondary trays                  |
| `--trc-bg-elevated`                       | `#fbf7f1`                          | `#322b23`                          | Sunlit limestone cards, arches, and active drawers                |
| `--trc-bg-recess`                         | `#e5d8c7`                          | `#14110e`                          | Shaded archway alcoves, switch wells, and empty states            |
| `--trc-ink`                               | `#261d16`                          | `#f3eadf`                          | Charred olive-wood / chalk headings (`14.50:1` / `14.83:1`)       |
| `--trc-ink-secondary`                     | `#473a2f`                          | `#d5c8b8`                          | Warm umber editorial essays and studio specifications             |
| `--trc-ink-muted`                         | `#5c4d40`                          | `#b5a592`                          | Kiln metadata, dates, and batch captions (`>= 5.78:1` / `5.82:1`) |
| `--trc-on-ink`                            | `#fbf7f1`                          | `#1c1814`                          | Inverse chalk ink on espresso/charred-wood CTAs                   |
| `--trc-border` / `--trc-border-strong`    | `#d7c8b6` / `#9b8772`              | `#443b31` / `#706253`              | Limewash hairline seams & travertine mortar edges                 |
| `--trc-accent` / `--trc-on-accent`        | `#b34022` / `#fbf7f1`              | `#f07c5b` / `#1c1814`              | Kiln-fired terracotta primary CTA (`5.36:1` / `6.50:1`)           |
| `--trc-accent-text`                       | `#912e14`                          | `#f89b80`                          | AA kiln terracotta links, badges, and error alerts                |
| `--trc-cobalt` / `--trc-on-cobalt`        | `#1d549b` / `#fbf7f1`              | `#7eb2f0` / `#14110e`              | Aegean cobalt shutter/glaze CTA (`7.04:1` / `8.52:1`)             |
| `--trc-cobalt-text`                       | `#1a4d8e`                          | `#92bff4`                          | AA Aegean cobalt editorial labels and active focus                |
| `--trc-olive` / `--trc-on-olive`          | `#3f5c36` / `#fbf7f1`              | `#99be87` / `#14110e`              | Sun-cured olive grove CTA & verified state (`7.04:1` / `9.02:1`)  |
| `--trc-olive-text`                        | `#37522f`                          | `#a8ca98`                          | AA olive botanical badges and residency notices                   |
| `--trc-ochre` / `--trc-ochre-text`        | `#855612` / `#72490d`              | `#e0b05e` / `#e7be77`              | Sun-baked sandstone ochre tags (`5.90:1` / `8.86:1`)              |
| `--trc-radius-card` / `--trc-radius-arch` | `12px` / `9999px 9999px 12px 12px` | `12px` / `9999px 9999px 12px 12px` | Tactile ceramic curve & Mediterranean archway crown               |
| `--trc-dur-panel`                         | `340ms`                            | `340ms`                            | Unhurried clay settle (`--trc-ease-clay`)                         |

Typography: `--trc-font-display` (`Fraunces` + `Noto Serif SC` + CJK), `--trc-font-ui` (`DM Sans` + CJK), `--trc-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.trc-root`, `.trc-display`, `.trc-mono`, `.trc-limewash-bg`, `.trc-courtyard-card`, `.trc-arch-top`, `.trc-alcove`, `.trc-transition`, `.trc-arch-bloom`, `.trc-sun-drift`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<TrcArchMark>`, `<TrcIcon>`, `<TrcVillaPlate>`, `<TrcArchCard>`, `<TrcButton>`, `<TrcInput>`, `<TrcBadge>`, `<TrcLoader>`, `<TrcTabs>`, `<TrcSwitch>`.

1. **Architectural Arch & Plaster Warmth**: Pair sunlit `.trc-courtyard-card` plinths with subtle `.trc-arch-top` vaulted frames for featured artwork and recessed `.trc-alcove` niches for telemetry and empty states — never cold blue-gray SaaS cards or glossy plastic gradients.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trc-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<TrcButton loading>` exposes `aria-busy="true"` with a smooth spinner; panel loads render `<TrcLoader />` (`trc-sun-drift` warm sunlight bar inside a recessed plaster alcove).
5. **Error**: `<TrcInput error="..." />` sets `aria-invalid={true}`, outlines in `var(--trc-accent)`, and renders `role="alert"` in `var(--trc-accent-text)`.
6. **Empty**: Display a shaded `.trc-alcove` niche with a kiln/amphora mark and a single terracotta reset button.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Sun-warmed travertine limewash, arched architectural niche, kiln terracotta CTA & olive metadata
<TrcArchCard eyebrow="KILN BATCH CS08-14" title="Hand-Thrown Amphora" trim="terracotta">
  <p className="trc-mono text-xs text-[var(--trc-olive-text)]">FIRED 1,020°C · RED CLAY</p>
  <TrcButton variant="terracotta">Reserve Vessel</TrcButton>
</TrcArchCard>

// DON'T: Cold corporate slate gray, harsh pure #000/#fff glare, or purple neon SaaS glow
<div className="rounded-3xl bg-[#0f172a] shadow-[0_0_32px_#a855f7] backdrop-blur-lg">
  <span>Destroys tactile Mediterranean limewash warmth</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="trc-root min-h-full w-full overflow-x-hidden">`.
- Route every surface, archway tint, and clay glaze exclusively through `--trc-*` tokens so Sun-Warmed Travertine (`:root`) and Twilight Olive-Umber (`.dark`) invert cleanly with zero contrast loss.
- Add `min-w-0` on every flex/grid column and wrap ceramic firing ledgers in `overflow-x-auto` (`min-w-[560px]`) so `390px` viewports stay clean and scroll-safe.
