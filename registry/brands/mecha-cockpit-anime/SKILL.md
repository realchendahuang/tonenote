# Mecha Cockpit Anime — AI Coding Skill (`mecha-cockpit-anime`)

Use this skill to craft **classic 1990s Japanese mecha tactical cockpits, tri-core supercomputer consensus consoles, neural synchronization waveform scopes, and honeycomb containment alert walls** governed by stark cockpit black (`.dark` default: `#0c0b0a` / `#161412`), live-switchable Signal Amber (`#ffb020`) and Emergency Vermilion (`#ff4d3d`) warning states, condensed multilingual banners, and a crisp **Daylight Technical-Manual Paper Light Mode** (`:root`: `#f6f2ea` / `#fffdf9` with Deep Amber `#a34700` and Alert Vermilion `#b81d13`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, tactical alerts, honeycomb grid lines, and waveform scopes resolve via `.dark` (Cockpit Void Black — default), `:root` (Daylight Technical-Manual Paper), and live condition classes (`.mch-alert-amber`, `.mch-alert-vermilion`):

| Token                  | `.dark` (Cockpit Black) | `:root` (Technical Manual Light) | Role                                                   |
| :--------------------- | :---------------------- | :------------------------------- | :----------------------------------------------------- |
| `--mch-bg`             | `#0c0b0a`               | `#f6f2ea`                        | Primary cockpit / archival manual canvas (`.mch-root`) |
| `--mch-bg-deep`        | `#060505`               | `#eae3d5`                        | Recessed scope chambers, inputs & command logs         |
| `--mch-bg-card`        | `#161412`               | `#fffdf9`                        | Primary tactical HUD frame container (`.mch-panel`)    |
| `--mch-bg-surface`     | `#211d1a`               | `#eee7da`                        | Consensus sub-decks, tab bars & switch tracks          |
| `--mch-bg-active`      | `#2c2621`               | `#e3d9c8`                        | Selected subsystem row & active honeycomb node         |
| `--mch-ink`            | `#faf3e6`               | `#171411`                        | Primary condensed headings, sync ratios & titles       |
| `--mch-ink-sub`        | `#ded0bc`               | `#362f28`                        | Technical readouts & subsystem descriptions            |
| `--mch-ink-muted`      | `#bfb09b`               | `#52483f`                        | Graticule scales, metadata & helper text (`>= 6.33:1`) |
| `--mch-border`         | `#3d332a`               | `#cbbda6`                        | Standard HUD armor borders & table rules               |
| `--mch-border-strong`  | `#6b5847`               | `#80705c`                        | Emphasized input frames & outlined tactical triggers   |
| `--mch-amber-text`     | `#ffb833`               | `#7d3600`                        | AA Signal Amber / Deep Amber readable labels           |
| `--mch-amber-fill`     | `#ffb020`               | `#a34700`                        | Primary amber CTA & banner fill (`--mch-on-amber`)     |
| `--mch-vermilion-text` | `#ff867a`               | `#9c170f`                        | AA Emergency Vermilion readable text & error alerts    |
| `--mch-vermilion-fill` | `#ff4d3d`               | `#b81d13`                        | Emergency alert CTA & hex fill (`--mch-on-vermilion`)  |
| `--mch-sync-text`      | `#54f0a8`               | `#0d5939`                        | AA harmonic lock & consensus approved status           |
| `--mch-cyan-text`      | `#6de4ff`               | `#0c526e`                        | AA secondary telemetry & neural bus trace ink          |
| `--mch-alert`          | `var(--mch-amber)`      | `var(--mch-amber)`               | Live-switchable condition stroke & focus ring          |
| `--mch-alert-text`     | `var(--mch-amber-text)` | `var(--mch-amber-text)`          | Live-switchable AA condition label ink                 |
| `--mch-alert-fill`     | `var(--mch-amber-fill)` | `var(--mch-amber-fill)`          | Live-switchable primary fill (`--mch-on-alert`)        |
| `--mch-radius-panel`   | `4px`                   | `4px`                            | Sharp avionics HUD frame radius                        |
| `--mch-radius-ctrl`    | `2px`                   | `2px`                            | Crisp tactical button, input & badge radius            |

Typography: `--mch-font-display` (`Oswald` + `Noto Serif SC` + CJK sans), `--mch-font-serif` (`Noto Serif SC`), `--mch-font-ui` (`IBM Plex Sans` + CJK sans), `--mch-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.mch-root`, `.mch-panel`, `.mch-panel-active`, `.mch-deck`, `.mch-chamber`, `.mch-chevron-bar`, `.mch-display`, `.mch-serif`, `.mch-mono`, `.mch-transition`, `.mch-beacon-flash`, `.mch-wave-drift`, `.mch-spinner-rot`.

---

## 2. Core Primitives & 7-State Tactical Rules (`primitives.tsx`)

Exported primitives: `<MchHexEmblem>`, `<MchBanner>`, `<MchHexAlertGrid>`, `<MchWaveMonitor>`, `<MchAlertSwitcher>`, `<MchFrame>`, `<MchButton>`, `<MchBadge>`, `<MchInput>`, `<MchToggle>`, `<MchTabs>`, `<MchIcon>`, `<MchSpinner>`.

1. **Condensed Multilingual Banners**: Lead cockpit modules with `<MchBanner>` combining crisp uppercase English codes (`WARNING // SYNC`), heavy Noto Serif SC kanji/Hanzi (`警戒 / 起動準備`), and diagonal `.mch-chevron-bar` hazard rails.
2. **Honeycomb & Harmonic Telemetry**: Visualize structural containment through clickable hexagons (`<MchHexAlertGrid>`) and neural alignment via dual-channel sine curves (`<MchWaveMonitor>`).
3. **Disabled / Loading / Error**: `<MchButton>` steps down to `opacity-45` when disabled and mounts `<MchSpinner>` + `aria-busy` while loading; `<MchInput error="..." />` marks `aria-invalid` and outputs `role="alert"` in `--mch-vermilion-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .mch-root + condition channel and use AA semantic tokens across dark & manual light
<div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
  <MchFrame active hazard>
    <MchBanner code="CONDITION 01" zh="神経接続準備" en="NEURAL LINK STANDBY" />
    <MchButton variant="primary">Engage Launch</MchButton>
  </MchFrame>
</div>

// DON'T: Render glowing #ffb020 amber text directly onto light #f6f2ea manual paper
<div className="bg-[#f6f2ea] text-[#ffb020]">
  <span>Fails WCAG AA contrast in daylight manual mode</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.mch-root` and `.mch-alert-amber` or `.mch-alert-vermilion` on every scene container.
- Load `Oswald`, `Noto Serif SC`, `Noto Sans SC`, `IBM Plex Sans`, and `JetBrains Mono` via `brand.json` (`fontImportUrls`) — never embed `@import url(...)` in `tokens.css`.
- Wrap multi-column subsystem consensus tables, cockpit command logs, and JSON manifests inside `overflow-x-auto` within `min-w-0` containers for zero clipping at `390px`.
