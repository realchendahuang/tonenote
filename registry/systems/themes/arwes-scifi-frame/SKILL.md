# Arwes Sci-Fi Frame — AI Coding Skill (`arwes-scifi-frame`)

Use this skill to build **futuristic sci-fi command decks, orbital radar displays, telemetry relay matrices, mission dossiers, and parametric SVG chamfered consoles** inspired by **`arwes/arwes` (`MIT`)** and **`propjockey/augmented-ui` (`BSD-2-Clause`)** under **Helios Arwes Deck** (赫利俄斯星舰界面).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All illuminated SVG frames, telemetry grids, and dual-channel cyan/amber accents adapt across `.dark` (Abyssal Command Void — Default) and `:root` (Orbital Daylight Blueprint):

| Token                 | `:root` (Orbital Blueprint) | `.dark` (Abyssal Void) | Role                                          |
| :-------------------- | :-------------------------- | :--------------------- | :-------------------------------------------- |
| `--arw-bg`            | `#edf6f8`                   | `#021114`              | Deck canvas with dot-matrix & scanline layer  |
| `--arw-bg-surface`    | `#f5fafb`                   | `#061c22`              | Standard `ArwFrame` module interior           |
| `--arw-bg-elevated`   | `#ffffff`                   | `#092730`              | Priority inspection panels & modals           |
| `--arw-bg-sunken`     | `#e1eff3`                   | `#03151a`              | Inputs, radar chambers, gauge tracks, logs    |
| `--arw-ink`           | `#072229`                   | `#e4fbff`              | Primary headings & telemetry values           |
| `--arw-ink-secondary` | `#1b434d`                   | `#a8e4f0`              | Descriptions, briefings, table rows           |
| `--arw-ink-muted`     | `#375f69`                   | `#7bc0d1`              | Coordinates, timestamps, captions             |
| `--arw-cyan`          | `#00657a`                   | `#26dafd`              | Primary wireframe stroke & button hover fill  |
| `--arw-cyan-text`     | `#005466`                   | `#5ee6ff`              | AA-calibrated cyan text & active badges       |
| `--arw-amber`         | `#8f5600`                   | `#ffb833`              | Priority override accent & alert frame stroke |
| `--arw-amber-text`    | `#7a4800`                   | `#ffc966`              | AA-calibrated amber labels & statuses         |
| `--arw-nominal`       | `#076e4b`                   | `#2ee6a6`              | Bio-Emerald nominal telemetry & gauges        |
| `--arw-nominal-text`  | `#055c3e`                   | `#6ef0c2`              | Nominal status copy & verified badges         |
| `--arw-alert`         | `#b51f3b`                   | `#ff5c77`              | Critical alert border & invalid input ring    |
| `--arw-alert-text`    | `#96162e`                   | `#ff94a6`              | Accessible alert ink (`role="alert"`)         |
| `--arw-border`        | `#00657a`                   | `#26dafd`              | Parametric SVG polygonal border stroke        |
| `--arw-chamfer-md`    | `14px`                      | `14px`                 | Standard 45-degree corner chamfer cut         |
| `--arw-dur-energize`  | `240ms`                     | `240ms`                | Frame energize entrance (`--arw-ease-beam`)   |

Typography: `--arw-font-display` / `--arw-font-ui` (`Titillium Web` + CJK sans), `--arw-font-mono` (`Share Tech Mono`, `JetBrains Mono`, `tabular-nums`). Utilities: `.arw-root`, `.arw-display`, `.arw-mono`, `.arw-clip-octa`, `.arw-clip-kranox`, `.arw-clip-underline`, `.arw-clip-btn`, `.arw-btn`, `.arw-btn-amber`, `.arw-frame-energize`, `.arw-border-pulse`, `.arw-scan-sweep`, `.arw-radar-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<ArwDeckEmblem>`, `<ArwIcon>`, `<ArwFrame>`, `<ArwRadarDisplay>`, `<ArwButton>`, `<ArwInput>`, `<ArwBadge>`, `<ArwGauge>`, `<ArwTabs>`, `<ArwToggle>`.

1. **Five Illuminated SVG Frames**: Choose `<ArwFrame variant="octa" | "kranox" | "nefrex" | "lines" | "underline" tone="cyan" | "amber" />` for authentic 45-degree polygonal chrome with corner anchor nodes.
2. **Orbital Radar SVG**: Mount `<ArwRadarDisplay tone="cyan" | "amber" activeId="..." onSelectBlip={...} />` for interactive vector target locking that respects `prefers-reduced-motion`.
3. **Focus & Loading**: Controls enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]`; `<ArwButton loading>` sets `aria-busy` and shows an animated beacon.
4. **Error & Validation**: `<ArwInput error="..." />` marks `aria-invalid`, highlights borders in `--arw-alert`, and renders `role="alert"` in `--arw-alert-text`; `<ArwInput validMessage="..." />` confirms nominal validation in `--arw-nominal-text`.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame sci-fi telemetry inside illuminated ArwFrame + chamfered ArwButton
<ArwFrame variant="kranox" tone="cyan" title="SECTOR-04 // RELAY">
  <ArwButton variant="cyan">ENGAGE VECTOR</ArwButton>
</ArwFrame>

// DON'T: Use soft rounded consumer cards or raw low-contrast neon hex in light mode
<div className="rounded-2xl bg-slate-900 border border-cyan-400">
  <button className="rounded-full text-[#26dafd]">Generic Neon Pill</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="arw-root min-h-full w-full overflow-x-hidden">`.
- Load `Titillium Web`, `Share Tech Mono`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Keep `>= 16px` interior padding inside clipped polygons, `min-w-0` on flex/grid children, and `overflow-x-auto` on tables and code exporters.
- Route all labels through `--arw-cyan-text` / `--arw-amber-text` rather than raw `#26dafd` / `#ffb833` so Light Blueprint mode stays >= 4.5:1 WCAG 2.1 AA.
