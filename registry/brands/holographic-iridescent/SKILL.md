# Holographic Iridescent — AI Coding Skill (`holographic-iridescent`)

Use this skill to craft **spectral prism showcases, holographic authentication seal registries, thin-film optical workbenches, and iridescent certificate consoles** governed by deep obsidian optical glass (`.dark` default: `#0b0d16` / `#121626`) and pearl alabaster light (`.light` / `:root`: `#f7f8fc` / `#ffffff`), subtle 1.5px prismatic refractive borders, and strict **`isolation: isolate` + `z-index: -1` ink-shield stacking** so holographic shimmer never clouds text contrast.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, optical channels, refractive rims, and behind-ink shimmers resolve via `.dark` (Deep Obsidian Optical Glass — default), `:root` (Pearl Alabaster Light), and live incidence classes (`.hlg-angle-prism`, `.hlg-angle-opal`):

| Token                 | `.dark` (Obsidian Optical Glass) | `:root` (Pearl Alabaster Light) | Role                                                   |
| :-------------------- | :------------------------------- | :------------------------------ | :----------------------------------------------------- |
| `--hlg-bg`            | `#0b0d16`                        | `#f7f8fc`                       | Primary optical glass / pearl canvas (`.hlg-root`)     |
| `--hlg-bg-deep`       | `#070910`                        | `#eaedf7`                       | Recessed spectrometer wells, inputs & JSON chambers    |
| `--hlg-bg-card`       | `#121626`                        | `#ffffff`                       | Opaque WCAG-safe ink plane inside `.hlg-prism-card`    |
| `--hlg-bg-surface`    | `#1a2036`                        | `#eef1fa`                       | Secondary metric decks, switch tracks & tab bars       |
| `--hlg-bg-active`     | `#232b47`                        | `#e1e6f5`                       | Selected certificate row & active prism option         |
| `--hlg-ink`           | `#f3f6ff`                        | `#101426`                       | Primary headlines, serial hashes & optical metrics     |
| `--hlg-ink-sub`       | `#cad4f0`                        | `#2a3252`                       | Technical explanations & certificate metadata          |
| `--hlg-ink-muted`     | `#a4b3db`                        | `#465075`                       | Wavelength ticks, helper copy & captions (`>= 6.13:1`) |
| `--hlg-border`        | `#283152`                        | `#ced5eb`                       | Standard optical plate edges & table dividers          |
| `--hlg-border-strong` | `#435282`                        | `#8793bd`                       | Emphasized input frames & outlined buttons             |
| `--hlg-prism-text`    | `#5ce6ff`                        | `#095773`                       | AA Prism Cyan / Optical Teal readable labels           |
| `--hlg-prism-fill`    | `#47dcff`                        | `#0b6382`                       | Primary 45-deg CTA fill paired with `--hlg-on-prism`   |
| `--hlg-iris-text`     | `#c8a8ff`                        | `#492d9c`                       | AA Diffractive Iris Violet readable text               |
| `--hlg-opal-text`     | `#ff99db`                        | `#851e5b`                       | AA Iridescent Opal Rose readable labels                |
| `--hlg-opal-fill`     | `#ff7ed2`                        | `#962468`                       | 135-deg Opal CTA fill paired with `--hlg-on-opal`      |
| `--hlg-mint-text`     | `#5ef2be`                        | `#0b5e42`                       | AA authenticated hologram seal & verified badges       |
| `--hlg-warn-text`     | `#ffd26e`                        | `#754300`                       | AA refracting/calibrating optical advisory ink         |
| `--hlg-danger-text`   | `#ff94a8`                        | `#9c1934`                       | AA quarantined seal & invalid passkey alert ink        |
| `--hlg-angle`         | `var(--hlg-prism)`               | `var(--hlg-prism)`              | Live-switchable incidence stroke & focus ring          |
| `--hlg-angle-text`    | `var(--hlg-prism-text)`          | `var(--hlg-prism-text)`         | Live-switchable AA incidence label ink                 |
| `--hlg-angle-fill`    | `var(--hlg-prism-fill)`          | `var(--hlg-prism-fill)`         | Live-switchable primary fill (`--hlg-on-angle`)        |
| `--hlg-radius-panel`  | `14px`                           | `14px`                          | Faceted optical glass prism card radius                |

Typography: `--hlg-font-display` (`Space Grotesk` + CJK sans), `--hlg-font-ui` (`Plus Jakarta Sans` + CJK sans), `--hlg-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.hlg-root`, `.hlg-prism-card`, `.hlg-prism-card-active`, `.hlg-prism-shimmer`, `.hlg-deck`, `.hlg-chamber`, `.hlg-display`, `.hlg-mono`, `.hlg-transition`, `.hlg-foil-pan`, `.hlg-seal-orbit`, `.hlg-spinner-spin`.

---

## 2. Core Primitives & Isolation Ink-Shield Rules (`primitives.tsx`)

Exported primitives: `<HlgPrismMark>`, `<HlgPrismCard>`, `<HlgAuthSeal>`, `<HlgDispersionBar>`, `<HlgAngleSwitcher>`, `<HlgButton>`, `<HlgBadge>`, `<HlgInput>`, `<HlgToggle>`, `<HlgTabs>`, `<HlgIcon>`, `<HlgSpinner>`.

1. **Mandatory `isolation: isolate` + `z-index: -1` Shielding**: `<HlgPrismCard active>` mounts refractive gradient rims strictly on the `1.5px` border box and places `.hlg-prism-shimmer` at `z-index: -1` behind crisp opaque `--hlg-bg-card` ink layers — never layering glowing iridescent overlays on top of typography.
2. **Optical Authentication Seals**: Render verifiable medallions through `<HlgAuthSeal>` with pure-SVG micro-guilloché rings and tabular `SPC-200` serial stamps.
3. **Disabled / Loading / Error**: `<HlgButton>` dims to `opacity-45` when disabled and mounts `<HlgSpinner>` + `aria-busy` while loading; `<HlgInput error="..." />` marks `aria-invalid` and outputs `role="alert"` in `--hlg-danger-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .hlg-root + incidence channel and place shimmer strictly at z-index: -1 inside isolation: isolate
<div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
  <HlgPrismCard active shimmer>
    <HlgBadge tone="mint">SPC-200 VERIFIED</HlgBadge>
    <HlgButton variant="primary">Inspect Refraction</HlgButton>
  </HlgPrismCard>
</div>

// DON'T: Fill full card backgrounds with saturated rainbow foil directly behind body text
<div className="bg-gradient-to-r from-[#47dcff] via-[#b78fff] to-[#ff7ed2] text-white">
  <span>Fails WCAG AA & turns optical precision into unreadable rainbow slop</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.hlg-root` and `.hlg-angle-prism` or `.hlg-angle-opal` on every scene container.
- Never place bright iridescent gradient fills behind body prose; confine rainbow refraction strictly to `1.5px` prism borders (`--hlg-active-border-grad`), thin-film dispersion meters, and `<= 5%` alpha `z-index: -1` sheens.
- Load `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never embed `@import url(...)` in `tokens.css`.
- Wrap multi-column certificate ledgers, optical streams, and JSON shader manifests in `overflow-x-auto` inside `min-w-0` containers for zero overflow at `390px`.
