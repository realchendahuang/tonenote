# Frosted Acrylic Fluent — AI Coding Skill (`frosted-acrylic-fluent`)

Use this skill to craft **architectural frosted-acrylic desktop shells, layered surface-material inspectors, optical light workbenches, and cool daylight/twilight-slate control surfaces** built on translucent `22px` frosted acrylic panes, procedural SVG micro-noise grain strictly isolated at `z-index: -1`, crisp `1px` top-left specular & reveal-highlight border rims, and `12px`/`8px` fluent architectural geometry.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All acrylic surfaces, micro-noise overlays, reveal-highlight rims, inks, and accents resolve automatically between `:root` (Cool Daylight Acrylic Mist — default) and `.dark` (Twilight Slate Smoked Acrylic):

| Token                 | `:root` (Daylight Mist)     | `.dark` (Twilight Slate)    | Role                                                     |
| :-------------------- | :-------------------------- | :-------------------------- | :------------------------------------------------------- |
| `--acr-bg`            | `#ebf0f6`                   | `#10151c`                   | Z0 primary architectural canvas (`.acr-root`)            |
| `--acr-bg-deep`       | `#dde5ee`                   | `#0a0e14`                   | Recessed slate well & depressed telemetry tray           |
| `--acr-bg-card`       | `#f6f9fc`                   | `#19212c`                   | Calibrated opaque Z1 frosted acrylic reference           |
| `--acr-bg-surface`    | `#eef3f8`                   | `#212b38`                   | Secondary Z2 nested acrylic reference layer              |
| `--acr-bg-active`     | `#dfe9f4`                   | `#283546`                   | Selected table row & active command stratum              |
| `--acr-pane`          | `rgba(250, 252, 255, 0.78)` | `rgba(27, 36, 48, 0.78)`    | Z1 primary `22px` frosted acrylic pane (`.acr-pane`)     |
| `--acr-pane-elevated` | `rgba(255, 255, 255, 0.88)` | `rgba(36, 48, 64, 0.84)`    | Z2 nested elevated acrylic tile (`.acr-layer`)           |
| `--acr-pane-recessed` | `rgba(221, 229, 238, 0.74)` | `rgba(12, 17, 24, 0.72)`    | Recessed input well, tab track & JSON tray (`.acr-well`) |
| `--acr-border`        | `#c5d2e0`                   | `#2c3a4c`                   | Standard structural acrylic divider & table border       |
| `--acr-border-strong` | `#8fa6bf`                   | `#465b75`                   | Emphasized control frame & interactive outline           |
| `--acr-rim-top`       | `rgba(255, 255, 255, 0.96)` | `rgba(255, 255, 255, 0.34)` | Crisp `1px` top-left specular acrylic bevel              |
| `--acr-rim-edge`      | `rgba(132, 152, 176, 0.42)` | `rgba(203, 219, 238, 0.16)` | Ambient outer acrylic pane perimeter hairline            |
| `--acr-rim-reveal`    | `rgba(0, 90, 158, 0.52)`    | `rgba(98, 184, 255, 0.56)`  | Hover & focus 1px reveal-highlight border illumination   |
| `--acr-ink`           | `#0f1824`                   | `#f0f5fa`                   | Primary headlines, metric values & active titles         |
| `--acr-ink-sub`       | `#263547`                   | `#c9d5e3`                   | Architectural descriptions, form labels & table values   |
| `--acr-ink-muted`     | `#405166`                   | `#aebfd2`                   | Units, timestamps & helper captions (`>=5.18:1` peak)    |
| `--acr-neutral-fill`  | `#1b2736`                   | `#edf3fa`                   | High-contrast slate command button (`--acr-on-neutral`)  |
| `--acr-accent-text`   | `#004e8c`                   | `#85c9ff`                   | AA Fluent Cobalt / Reveal Sky readable text & links      |
| `--acr-accent-fill`   | `#005a9e`                   | `#62b8ff`                   | Primary fluent action fill paired with `--acr-on-accent` |
| `--acr-teal-text`     | `#085c55`                   | `#72ebd6`                   | AA nominal material lock & verified optical status       |
| `--acr-amber-text`    | `#753f00`                   | `#f9cc80`                   | AA blur-budget caution & contrast guardrail advisory     |
| `--acr-crimson-text`  | `#941621`                   | `#ffa3ac`                   | AA validation alert (`role="alert"`) & critical redline  |
| `--acr-radius-pane`   | `12px`                      | `12px`                      | Architectural frosted acrylic window shell radius        |
| `--acr-blur-pane`     | `22px`                      | `22px`                      | Primary acrylic backdrop Gaussian blur radius            |

Typography: `--acr-font-display` (`Plus Jakarta Sans` + CJK sans), `--acr-font-ui` (`IBM Plex Sans` + CJK sans), `--acr-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.acr-root`, `.acr-pane`, `.acr-layer`, `.acr-well`, `.acr-reveal`, `.acr-display`, `.acr-mono`, `.acr-transition`, `.acr-pane-reveal`, `.acr-pulse-halo`, `.acr-ring-spin`.

---

## 2. Core Primitives & 7-State Fluent Rules (`primitives.tsx`)

Exported primitives: `<AcrPrismMark>`, `<AcrAcrylicPane>`, `<AcrRevealTile>`, `<AcrCommandStrip>`, `<AcrButton>`, `<AcrBadge>`, `<AcrInput>`, `<AcrToggle>`, `<AcrTabs>`, `<AcrIcon>`, `<AcrSpinner>`.

1. **Isolated Micro-Noise & Reveal Overlays**: Every `.acr-pane`, `.acr-layer`, and `.acr-reveal` establishes `isolation: isolate` so procedural SVG noise (`::before`) and directional reveal sheen (`::after`) always paint at `z-index: -1` with `pointer-events: none` — never dimming or intercepting foreground ink or controls.
2. **Focus-Visible & Keyboard Safety**: Every interactive control renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]` alongside a `1px` reveal border lift.
3. **Disabled / Loading / Error**: `<AcrButton>` attenuates cleanly to `opacity-45` when disabled and mounts `<AcrSpinner>` + `aria-busy` while loading; `<AcrInput error="..." />` frames with `--acr-crimson`, sets `aria-invalid`, and renders `role="alert"` in `--acr-crimson-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .acr-root and stack isolated frosted panes with 1px specular & reveal borders
<div className="acr-root min-h-full w-full overflow-x-hidden">
  <AcrAcrylicPane title="Surface Stack">
    <AcrRevealTile active>
      <AcrBadge tone="accent">22PX FROST</AcrBadge>
    </AcrRevealTile>
  </AcrAcrylicPane>
</div>

// DON'T: Layer unisolated grain overlays on top of text or flood acrylic panes with rainbow blobs
<div className="bg-gradient-to-tr from-pink-500 to-cyan-400">
  <span className="text-slate-400/50">Fails WCAG AA & breaks cool daylight restraint</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.acr-root` on every scene container so `--acr-ambient-backdrop` supplies subtle cool-daylight or twilight-slate depth behind frosted panes.
- Load `Plus Jakarta Sans`, `IBM Plex Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never add `@import url(...)` in `tokens.css`.
- Wrap multi-column material tables and JSON configuration previews in `overflow-x-auto` inside `min-w-0` wrappers for zero horizontal clipping at `390px`.
