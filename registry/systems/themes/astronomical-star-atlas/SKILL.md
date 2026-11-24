# Astronomical Star Atlas — AI Coding Skill (`astronomical-star-atlas`)

Use this skill to build **celestial observatories, scientific museum catalogs, literary dark-mode publications, astronomy tools, and classical editorial archives** rooted in 17th-century copperplate star atlases (Bayer's _Uranometria_ & Hevelius) — uniting a deep midnight indigo star-field (`#0B1224` Dark default) and aged celestial vellum Light (`#F5EEDB`), fine ecliptic SVG coordinate rings, brass astrolabe gold (`#8A6200` Light / `#F0C75E` Dark), and graded constellation star-magnitude plates.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All celestial star-field elevations, brass astrolabe inks, and vellum surfaces resolve cleanly across `.dark` (Deep Midnight Indigo Star-Field — **default Dark**) and `:root` (Aged Celestial Vellum — Light):

| Token                                    | `:root` (Aged Vellum Light) | `.dark` (Midnight Star-Field — Default) | Role                                                                   |
| :--------------------------------------- | :-------------------------- | :-------------------------------------- | :--------------------------------------------------------------------- |
| `--cel-bg`                               | `#f5eedb`                   | `#0b1224`                               | Aged celestial vellum / deep midnight indigo star-field                |
| `--cel-bg-surface`                       | `#ebe1c8`                   | `#111c36`                               | Copperplate folio margin / planisphere dome chamber                    |
| `--cel-bg-elevated`                      | `#fbf7ec`                   | `#182647`                               | Illuminated star plate / brass astrolabe folio card (`.cel-folio`)     |
| `--cel-bg-ecliptic`                      | `#e5ebf2`                   | `#142342`                               | Celestial equator & zodiacal ecliptic band wash                        |
| `--cel-bg-recess`                        | `#e1d6ba`                   | `#070c19`                               | Recessed ephemeris well, empty states, and switch tracks               |
| `--cel-ink`                              | `#161c2c`                   | `#f4eedb`                               | Primary engraved starlight/indigo-gall ink (`14.67:1` L / `16.07:1` D) |
| `--cel-ink-secondary`                    | `#2f384e`                   | `#ced7ea`                               | Astronomer treatise prose and constellation notes                      |
| `--cel-ink-muted`                        | `#495267`                   | `#9db0d4`                               | RA/Dec coordinates and magnitude ticks (`>= 5.41:1` L / `6.82:1` D)    |
| `--cel-on-ink`                           | `#fbf7ec`                   | `#0b1224`                               | Inverse ink inside `--cel-ink` action slabs                            |
| `--cel-border` / `--cel-border-strong`   | `#c7bba0` / `#6b624d`       | `#263961` / `#4b6594`                   | Fine meridian graticule & engraved copperplate border                  |
| `--cel-gold` / `--cel-on-gold`           | `#8a6200` / `#fbf7ec`       | `#f0c75e` / `#0b1224`                   | Brass astrolabe gold primary CTA (`5.13:1` Light / `11.57:1` Dark)     |
| `--cel-gold-text`                        | `#6b4b00`                   | `#f3cf72`                               | AA-verified brass links, Bayer labels, and soft gold badges            |
| `--cel-indigo` / `--cel-on-indigo`       | `#1e376d` / `#fbf7ec`       | `#88b8fa` / `#0b1224`                   | Hevelius planisphere indigo secondary fill (`10.76:1` / `9.13:1`)      |
| `--cel-crimson` / `--cel-on-crimson`     | `#9c2824` / `#fbf7ec`       | `#ff847c` / `#0b1224`                   | Ecliptic transit vermilion & error fill (`7.15:1` / `7.85:1`)          |
| `--cel-crimson-text`                     | `#87211d`                   | `#ff9c96`                               | AA-verified `role="alert"` validation copy and perihelion alerts       |
| `--cel-verdigris` / `--cel-on-verdigris` | `#1f5c52` / `#fbf7ec`       | `#6dd4bf` / `#0b1224`                   | Comet ephemeris verified status fill (`7.24:1` / `10.50:1`)            |
| `--cel-radius-folio`                     | `2px`                       | `2px`                                   | Crisp copperplate folio trim corner geometry                           |
| `--cel-dur-orbit`                        | `340ms`                     | `340ms`                                 | Geared brass astrolabe curve (`--cel-ease-celestial`)                  |

Typography: `--cel-font-display` (`Cinzel` + `Noto Serif SC` + CJK), `--cel-font-serif` (`Cormorant Garamond` + `Noto Serif SC` + CJK), `--cel-font-sans` (`IBM Plex Sans` + CJK), `--cel-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.cel-root`, `.cel-display`, `.cel-serif`, `.cel-mono`, `.cel-graticule-bg`, `.cel-folio`, `.cel-brass-rule`, `.cel-recess`, `.cel-transition`, `.cel-plate-emerge`, `.cel-meridian-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<CelAstrolabeSeal>`, `<CelIcon>`, `<CelAstrolabeDial>`, `<CelMagnitudeScale>`, `<CelStarPlate>`, `<CelAtlasFrame>`, `<CelButton>`, `<CelInput>`, `<CelBadge>`, `<CelLoader>`, `<CelTabs>`, `<CelSwitch>`.

1. **Copperplate Folio Framing**: Frame observatory panels inside `<CelAtlasFrame>` with `1px` `--cel-border-strong` boundaries, `.cel-brass-rule` astrolabe fillets, and tabular RA/Dec headers — never neon purple space-gamer HUDs or glassmorphism modals.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cel-gold)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<CelButton loading>` marks `aria-busy="true"` with a calm spinner; standalone ephemeris loads use `<CelLoader />` (`.cel-meridian-sweep` bar inside `.cel-recess`).
5. **Error**: `<CelInput error="..." />` attaches `aria-invalid={true}`, outlines in `var(--cel-crimson)`, and announces `role="alert"` copy in `var(--cel-crimson-text)`.
6. **Empty**: Render a recessed `.cel-recess` zenith well with a star icon and a one-click reset button to restore filtered Bayer entries.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Midnight star-field copperplate frame, Cinzel constellation title, brass astrolabe CTA & RA/Dec mono
<CelAtlasFrame plateNo="TABULA XXIV · ORIONIS" coords="RA 05h 55m · DEC +07° 24'" title="ORIONIS">
  <CelStarPlate plate="orion-folio" maxMagnitude={4.5} showEcliptic />
  <CelButton variant="gold">Align Sidereal Meridian</CelButton>
</CelAtlasFrame>

// DON'T: Cyberpunk purple galaxy blur, glowing neon stars, or hardcoded raw hex polarity traps
<div className="rounded-3xl bg-gradient-to-br from-[#3b0764] to-[#000000] shadow-[0_0_28px_#a855f7]">
  <span>Violates 17th-century Uranometria copperplate discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="cel-root min-h-full w-full overflow-x-hidden">`.
- Route every star-field surface, ecliptic ring, brass gold accent, and Bayer glyph through `--cel-*` variables so Midnight Indigo (`.dark` default) and Aged Celestial Vellum (`:root`) invert cleanly.
- Place `min-w-0` on every flex/grid container and wrap ephemeris star tables in `overflow-x-auto` (`min-w-[560px]`) so `390px` viewports stay completely free of horizontal page scroll.
