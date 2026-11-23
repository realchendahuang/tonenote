# Arwes Sci-Fi Frame — AI Coding Skill (`arwes-scifi-frame`)

Use this skill to build **futuristic sci-fi command decks, orbital telemetry consoles, subspace transmission streams, and parametric SVG chamfered control panels** inspired by **`arwes/arwes` (`MIT`)** and **`propjockey/augmented-ui` (`BSD-2-Clause`)** under the clean-room identity **Helios Arwes Deck** (赫利俄斯星舰界面).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All chamfered SVG frames, telemetry grids, and dual-channel cyan/amber accents adapt cleanly across `.dark` (Abyssal Command Void — Default) and `:root` (Orbital Daylight Blueprint):

| Token                 | `:root` (Orbital Blueprint) | `.dark` (Abyssal Void) | Role                                          |
| :-------------------- | :-------------------------- | :--------------------- | :-------------------------------------------- |
| `--arw-bg`            | `#e9f3f6`                   | `#021114`              | Deck canvas with dot-matrix & scanline layer  |
| `--arw-bg-surface`    | `#f4fafb`                   | `#051c22`              | Standard `ArwFrame` module interior           |
| `--arw-bg-elevated`   | `#ffffff`                   | `#08262e`              | Priority inspection panels & modals           |
| `--arw-bg-sunken`     | `#dfeef2`                   | `#03151a`              | Inputs, gauge tracks, terminal logs           |
| `--arw-ink`           | `#072229`                   | `#e4fbff`              | Primary headings & telemetry values           |
| `--arw-ink-secondary` | `#1b434d`                   | `#a8e4f0`              | Descriptions, logs, table rows                |
| `--arw-ink-muted`     | `#39616b`                   | `#79bfd0`              | Coordinates, timestamps, captions             |
| `--arw-cyan`          | `#00667a`                   | `#26dafd`              | Primary wireframe stroke & button hover fill  |
| `--arw-cyan-text`     | `#005566`                   | `#5ee6ff`              | AA-calibrated cyan text & active badges       |
| `--arw-amber`         | `#a35400`                   | `#ffb833`              | Priority override accent & alert frame stroke |
| `--arw-amber-text`    | `#824200`                   | `#ffc966`              | AA-calibrated amber labels & statuses         |
| `--arw-nominal-text`  | `#055c3e`                   | `#6ef0c2`              | Nominal telemetry status copy                 |
| `--arw-alert`         | `#b51f3b`                   | `#ff5c77`              | Critical alert border & invalid input ring    |
| `--arw-alert-text`    | `#96162e`                   | `#ff94a6`              | Accessible alert ink (`role="alert"`)         |
| `--arw-border`        | `#006c82`                   | `#26dafd`              | Parametric SVG polygonal border stroke        |
| `--arw-chamfer-md`    | `14px`                      | `14px`                 | Standard 45-degree corner chamfer cut         |
| `--arw-dur-energize`  | `240ms`                     | `240ms`                | Frame energize entrance (`--arw-ease-beam`)   |

Typography: `--arw-font-display` / `--arw-font-ui` (`Titillium Web` + CJK sans), `--arw-font-mono` (`Share Tech Mono`, `JetBrains Mono`, `tabular-nums`). Utilities: `.arw-root`, `.arw-display`, `.arw-mono`, `.arw-clip-octa`, `.arw-clip-kranox`, `.arw-clip-btn`, `.arw-btn`, `.arw-btn-amber`, `.arw-frame-energize`, `.arw-border-pulse`, `.arw-scan-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<ArwDeckEmblem>`, `<ArwIcon>`, `<ArwFrame>`, `<ArwButton>`, `<ArwInput>`, `<ArwBadge>`, `<ArwGauge>`, `<ArwTabs>`, `<ArwToggle>`.

1. **Parametric SVG Frames**: Choose `<ArwFrame variant="octa" | "kranox" | "nefrex" | "lines" tone="cyan" | "amber" />` for authentic 45-degree polygonal chrome.
2. **Focus-Visible**: All controls enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]`.
3. **Loading & Motion**: `<ArwButton loading>` sets `aria-busy` and shows an animated telemetry beacon; `<ArwGauge>` runs `arw-scan-sweep` and respects `prefers-reduced-motion`.
4. **Error & Empty**: `<ArwInput error="..." />` marks `aria-invalid`, highlights borders in `--arw-alert`, and renders a `role="alert"` message in `--arw-alert-text`. Filtered consoles always expose an empty-state reset action.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame sci-fi telemetry inside parametric SVG ArwFrame + chamfered ArwButton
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
- Load `Titillium Web`, `Share Tech Mono`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Keep `>= 16px` padding inside clipped polygons, `min-w-0` on all flex/grid children, and `overflow-x-auto` on telemetry tables for `390px` mobile safety.
- Always use `--arw-cyan-text` / `--arw-amber-text` rather than raw `#26dafd` / `#ffb833` text so Light Blueprint mode remains >= 6:1 WCAG AA.
