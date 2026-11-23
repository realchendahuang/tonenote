# Cyber Bioluminescent — AI Coding Skill (`cyber-bioluminescent`)

Use this skill to craft **bathypelagic deep-sea bioluminescence observatories, ROV oceanographic telemetry consoles, acoustic sonar workbenches, and marine spectral monitors** governed by abyssal trench indigo (`.dark` default: `#040c17` / `#091728` / `#10243d`), switchable Jellyfish Cyan (`#2cf6df`, 472 nm) and Pelagic Violet (`#b185ff`, 418 nm) photophore channels, undulating organic contour-membrane SVG glows, and a crisp **Sunlit Coastal-Reef Pelagic Light Mode** (`:root`: `#f2f8fa` / `#ffffff` with deep marine teal `#086963` and ocean indigo `#3d2f9e`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, luminous photophores, contour membranes, and acoustic telemetry rings resolve via `.dark` (Abyssal Trench Indigo — default), `:root` (Sunlit Coastal-Reef Pelagic Light), and live channel classes (`.blm-channel-cyan`, `.blm-channel-violet`):

| Token                 | `.dark` (Abyssal Trench) | `:root` (Coastal Reef Light) | Role                                                      |
| :-------------------- | :----------------------- | :--------------------------- | :-------------------------------------------------------- |
| `--blm-bg`            | `#040c17`                | `#f2f8fa`                    | Primary bathypelagic / coastal canvas (`.blm-root`)       |
| `--blm-bg-deep`       | `#020811`                | `#e5f1f5`                    | Recessed sonar chambers, inputs & telemetry logs          |
| `--blm-bg-card`       | `#091728`                | `#ffffff`                    | Organic membrane panel container (`.blm-panel`)           |
| `--blm-bg-surface`    | `#10243d`                | `#e8f3f7`                    | Elevated metric decks, tab rails & toggle tracks          |
| `--blm-bg-active`     | `#16304f`                | `#d9ecf2`                    | Selected specimen row & focused depth stratum             |
| `--blm-ink`           | `#eaf9ff`                | `#061b26`                    | Primary headlines, depth meters & telemetry titles        |
| `--blm-ink-sub`       | `#bddfeb`                | `#1c3b4c`                    | Oceanographic descriptions & table body values            |
| `--blm-ink-muted`     | `#94bfd6`                | `#385869`                    | Axis labels, helper text & coordinates (`>=6.22:1`)       |
| `--blm-border`        | `#1b3857`                | `#b4d2dc`                    | Standard membrane contour & table dividers                |
| `--blm-border-strong` | `#2d5c86`                | `#6899aa`                    | Emphasized input frames & interactive rims                |
| `--blm-cyan-text`     | `#2cf6df`                | `#065953`                    | AA Jellyfish Cyan / Marine Teal readable text             |
| `--blm-cyan-fill`     | `#2cf6df`                | `#086963`                    | Primary cyan CTA fill paired with `--blm-on-cyan`         |
| `--blm-violet-text`   | `#c5a3ff`                | `#3d2f9e`                    | AA Pelagic Violet / Ocean Indigo readable text            |
| `--blm-violet-fill`   | `#b185ff`                | `#3d2f9e`                    | Secondary violet CTA fill paired with `--blm-on-violet`   |
| `--blm-plankton-text` | `#59f5ae`                | `#0d613b`                    | AA nominal sonar lock & calibrated status                 |
| `--blm-amber-text`    | `#ffd066`                | `#7a4500`                    | AA hydrothermal load & pressure advisory                  |
| `--blm-coral-text`    | `#ff94a1`                | `#a11b2d`                    | AA validation alert & hull critical warning               |
| `--blm-channel`       | `var(--blm-cyan)`        | `var(--blm-cyan)`            | Live-switchable photophore stroke & focus outline         |
| `--blm-channel-text`  | `var(--blm-cyan-text)`   | `var(--blm-cyan-text)`       | Live-switchable AA photophore label ink                   |
| `--blm-channel-fill`  | `var(--blm-cyan-fill)`   | `var(--blm-cyan-fill)`       | Live-switchable primary trigger fill (`--blm-on-channel`) |
| `--blm-radius-panel`  | `14px`                   | `14px`                       | Smooth organic membrane panel corners                     |
| `--blm-dur-sonar`     | `3.4s`                   | `3.4s`                       | Concentric acoustic sonar ping duration                   |

Typography: `--blm-font-display` (`Syne` + CJK sans), `--blm-font-ui` (`Plus Jakarta Sans` + CJK sans), `--blm-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.blm-root`, `.blm-panel`, `.blm-panel-active`, `.blm-deck`, `.blm-chamber`, `.blm-display`, `.blm-mono`, `.blm-transition`, `.blm-membrane-drift`, `.blm-sonar-ping`, `.blm-pulse-beacon`, `.blm-spinner-orbit`.

---

## 2. Core Primitives & 7-State Membrane Rules (`primitives.tsx`)

Exported primitives: `<BlmMedusaMark>`, `<BlmContourBackdrop>`, `<BlmSonarGauge>`, `<BlmChannelSwitcher>`, `<BlmMembraneCard>`, `<BlmButton>`, `<BlmBadge>`, `<BlmInput>`, `<BlmToggle>`, `<BlmTabs>`, `<BlmIcon>`, `<BlmSpinner>`.

1. **Organic Contour-Membrane Hierarchy**: Wrap deck modules in `<BlmMembraneCard>` (`.blm-panel` / `.blm-panel-active`) featuring a hairline photophore gradient edge and rounded `14px` (`--blm-radius-panel`) silhouette — never hard chamfered metal polygons or neon gaming boxes.
2. **Focus-Visible & Keyboard Safety**: Every interactive control displays `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)]`.
3. **Disabled / Loading / Error**: `<BlmButton>` drops to `opacity-45` when disabled and mounts `<BlmSpinner>` + `aria-busy` while loading; `<BlmInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--blm-coral-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .blm-root + photophore channel and pair AA semantic tokens across dark & reef light
<div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
  <BlmMembraneCard active>
    <BlmBadge tone="violet">418 NM</BlmBadge>
    <BlmButton variant="primary">Emit Sonar</BlmButton>
  </BlmMembraneCard>
</div>

// DON'T: Paint raw #2cf6df neon text onto sunlit reef light cards or stack opaque cyan glass blobs
<div className="bg-white text-[#2cf6df]">
  <span className="shadow-[0_0_40px_#2cf6df]">Fails WCAG AA & breaks pelagic restraint</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.blm-root` and `.blm-channel-cyan` or `.blm-channel-violet` on every scene container.
- Load `Syne`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never add `@import url(...)` inside `tokens.css`.
- Wrap multi-column specimen ledgers, spectral telemetry logs, and JSON calibration blocks in `overflow-x-auto` inside `min-w-0` containers for zero horizontal clipping at `390px`.
