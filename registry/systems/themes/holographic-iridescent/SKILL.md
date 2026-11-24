# Holographic Iridescent — AI Coding Skill (`holographic-iridescent`)

Use this skill to craft **collector vinyl studios, spatial audio mastering consoles, limited-edition vaults, and holographic foil storefronts** built on deep obsidian optical glass (`.dark` default: `#0b0d16` / `#121626`) and pearl alabaster light (`:root`: `#f7f8fc` / `#ffffff`), restrained `1.5px` prismatic refractive borders, angle-responsive foil reflection cards, and isolated behind-surface foil sheen so typography always remains crystal-clear.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, foil accents, refractive borders, and specular sheens resolve via `.dark` (Deep Obsidian Optical Glass — default), `:root` (Pearl Alabaster Light), and live incidence classes (`.hlg-angle-prism`, `.hlg-angle-opal`):

| Token                 | `.dark` (Obsidian Optical Glass) | `:root` (Pearl Alabaster Light) | Role                                                    |
| :-------------------- | :------------------------------- | :------------------------------ | :------------------------------------------------------ |
| `--hlg-bg`            | `#0b0d16`                        | `#f7f8fc`                       | Primary obsidian / pearl canvas (`.hlg-root`)           |
| `--hlg-bg-deep`       | `#070910`                        | `#eaedf7`                       | Recessed turntable wells, inputs & spectrum chambers    |
| `--hlg-bg-card`       | `#121626`                        | `#ffffff`                       | Opaque foreground sleeve plate inside `.hlg-prism-card` |
| `--hlg-bg-surface`    | `#1a2036`                        | `#eef1fa`                       | Secondary metric decks, switch tracks & tab bars        |
| `--hlg-bg-active`     | `#232b47`                        | `#e1e6f5`                       | Selected pressing row & focused frequency band          |
| `--hlg-ink`           | `#f3f6ff`                        | `#101426`                       | Primary headlines, catalog serials & key metrics        |
| `--hlg-ink-sub`       | `#cad4f0`                        | `#2a3252`                       | Liner notes, edition specs & ledger metadata            |
| `--hlg-ink-muted`     | `#a4b3db`                        | `#465075`                       | Wavelength ticks, helper copy & captions (`>= 6.13:1`)  |
| `--hlg-border`        | `#283152`                        | `#ced5eb`                       | Standard passive card edges & table dividers            |
| `--hlg-border-strong` | `#435282`                        | `#8793bd`                       | Emphasized input frames & outlined buttons              |
| `--hlg-prism-text`    | `#5ce6ff`                        | `#095773`                       | High-contrast Prism Cyan / Deep Teal readable labels    |
| `--hlg-prism-fill`    | `#47dcff`                        | `#0b6382`                       | Primary 45-deg CTA fill paired with `--hlg-on-prism`    |
| `--hlg-iris-text`     | `#c8a8ff`                        | `#492d9c`                       | Readable Diffractive Iris Violet text                   |
| `--hlg-opal-text`     | `#ff99db`                        | `#851e5b`                       | Readable Iridescent Opal Rose labels                    |
| `--hlg-opal-fill`     | `#ff7ed2`                        | `#962468`                       | 135-deg Opal CTA fill paired with `--hlg-on-opal`       |
| `--hlg-mint-text`     | `#5ef2be`                        | `#0b5e42`                       | Minted edition seal & confirmation labels               |
| `--hlg-warn-text`     | `#ffd26e`                        | `#754300`                       | Pressing / calibration advisory labels                  |
| `--hlg-danger-text`   | `#ff94a8`                        | `#9c1934`                       | Vaulted status & passkey validation alert ink           |
| `--hlg-angle`         | `var(--hlg-prism)`               | `var(--hlg-prism)`              | Live-switchable incidence stroke & focus ring           |
| `--hlg-angle-text`    | `var(--hlg-prism-text)`          | `var(--hlg-prism-text)`         | Live-switchable incidence label ink                     |
| `--hlg-angle-fill`    | `var(--hlg-prism-fill)`          | `var(--hlg-prism-fill)`         | Live-switchable primary fill (`--hlg-on-angle`)         |
| `--hlg-radius-panel`  | `14px`                           | `14px`                          | Faceted studio card & foil sleeve radius                |

Typography: `--hlg-font-display` (`Space Grotesk` + CJK sans), `--hlg-font-ui` (`Plus Jakarta Sans` + CJK sans), `--hlg-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.hlg-root`, `.hlg-prism-card`, `.hlg-prism-card-active`, `.hlg-prism-shimmer`, `.hlg-foil-sheen`, `.hlg-deck`, `.hlg-chamber`, `.hlg-display`, `.hlg-mono`, `.hlg-transition`, `.hlg-foil-pan`, `.hlg-seal-orbit`, `.hlg-vinyl-spin`, `.hlg-vinyl-paused`, `.hlg-spinner-spin`.

---

## 2. Core Primitives & Foil Layering Rules (`primitives.tsx`)

Exported primitives: `<HlgPrismMark>`, `<HlgPrismCard>`, `<HlgFoilTiltCard>`, `<HlgVinylDisc>`, `<HlgSpectrumMeter>`, `<HlgAuthSeal>`, `<HlgDispersionBar>`, `<HlgAngleSwitcher>`, `<HlgButton>`, `<HlgBadge>`, `<HlgInput>`, `<HlgToggle>`, `<HlgTabs>`, `<HlgIcon>`, `<HlgSpinner>`.

1. **Isolated Opaque Surface Plates**: `<HlgPrismCard active>` and `<HlgFoilTiltCard>` confine prismatic gradients strictly to the `1.5px` border box and place `.hlg-prism-shimmer` / `.hlg-foil-sheen` at `z-index: -1` inside `isolation: isolate`, keeping foreground typography crisp on `--hlg-bg-card`.
2. **Interactive Foil & Audio Craft**: Pair `<HlgFoilTiltCard angleDeg={...} onAngleChange={...}>` with `<HlgVinylDisc>` for angle-responsive vinyl sleeves and collector passes, and mount `<HlgSpectrumMeter>` for live harmonic frequency feedback.
3. **Interactive States**: `<HlgButton>` dims to `opacity-45` when disabled and shows `<HlgSpinner>` + `aria-busy` while loading; `<HlgInput error="..." />` marks `aria-invalid` and outputs `role="alert"` in `--hlg-danger-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .hlg-root + incidence channel and use HlgFoilTiltCard / HlgPrismCard over opaque surfaces
<div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
  <HlgFoilTiltCard angleDeg={45} shimmer>
    <HlgBadge tone="mint">PRSM-042 · MINTED</HlgBadge>
    <HlgButton variant="primary">Reserve Pressing</HlgButton>
  </HlgFoilTiltCard>
</div>

// DON'T: Fill full card backgrounds with saturated rainbow foil directly behind body text
<div className="bg-gradient-to-r from-[#47dcff] via-[#b78fff] to-[#ff7ed2] text-white">
  <span>Destroys contrast and turns tactile foil craft into unreadable rainbow slop</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.hlg-root` and `.hlg-angle-prism` or `.hlg-angle-opal` on every scene container.
- Never place bright iridescent gradient fills behind body prose; confine rainbow refraction strictly to `1.5px` prism borders (`--hlg-active-border-grad`), dispersion meters, vinyl groove highlights, and `<= 5%` alpha `z-index: -1` sheens.
- Load `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` (`fontImportUrls`) — never embed `@import url(...)` in `tokens.css`.
- Wrap multi-column edition ledgers in `overflow-x-auto` inside `min-w-0` containers to avoid horizontal scroll on narrow screens.
