# DESIGN.md — Nothing OS Industrial Minimalist Design System

> Unofficial clean-room study grounded in live inspection of **`nothing.tech`** and **`teenage.engineering`**, distilled into a dual-mode hardware OS interface built on pure OLED monochrome, programmatic dot-matrix displays, and disciplined Signal Red telemetry.

---

## 1. Industrial Lineage & Radical Monochrome Philosophy

Nothing OS inherits the tactile precision of **Teenage Engineering** (`--te-white: #f5f5f5`, `--te-black: #0f0e12`, neutral anodized grey steps `#e5e5e5` to `#272727`, tactile `#b81d13` indicator red, and `48px` minimum physical click targets) and merges it with **Nothing's transparent hardware minimalism** (measured on `nothing.tech`: `#f4f4f4` light canvas, `#ffffff` / `#eeeeee` solid cards, `#000000` / `#040404` stark black ink, `#333333` & `#595a5a` secondary tones, `rgba(89, 90, 90, 0.05)` muted fills, `3px / 4px / 8px` web micro-radii, and crisp `0.15s / 0.2s / 0.5s cubic-bezier(0.4, 0, 0.2, 1)` transitions).

The aesthetic strips away software ornament so the screen feels like an extension of machined industrial hardware:
- **Zero decorative gradients, zero soft SaaS shadows, zero faux-glass blur bloat.**
- **Binary spatial clarity**: every widget sits cleanly as a matte tile on a deep OLED void (dark) or architectural paper-stone canvas (light).
- **Information as hardware telemetry**: clocks, temperatures, audio levels, battery rings, and Glyph LED light zones communicate state instantaneously through dot matrices and binary contrast.

---

## 2. Dual-Mode Color Matrix (OLED Dark Default vs Architectural Stone Light)

Nothing OS defaults to **Dark Mode** (`defaultMode: "dark"`) to leverage true-black OLED pixel shutoff, while maintaining an equally disciplined **Light Mode** inspired by `nothing.tech` and industrial spec sheets.

| Token | Dark Mode (Default · OLED) | Light Mode (Paper-Stone) | Role & Grounding |
| :--- | :--- | :--- | :--- |
| `--nth-bg` | `#000000` | `#f2f2f2` | Pure OLED void / architectural stone canvas (`nothing.tech` `#f4f4f4`) |
| `--nth-surface` | `#111111` | `#ffffff` | Primary matte hardware widget tile |
| `--nth-surface-elevated` | `#1b1b1d` | `#e6e6e6` | Elevated module / recessed hardware control well |
| `--nth-surface-pressed` | `#262629` | `#d8d8dc` | Active or depressed tactile switch surface |
| `--nth-surface-subtle` | `rgba(255,255,255,0.05)` | `rgba(89,90,90,0.05)` | Live-measured `nothing.tech` quiet fill |
| `--nth-ink` | `#ffffff` | `#000000` | Stark primary headlines & active numerals |
| `--nth-ink-body` | `#e4e4e7` | `#1f1f22` | High-contrast body prose & transcripts |
| `--nth-ink-secondary` | `#a0a0a4` | `#525256` | Supporting copy & widget captions |
| `--nth-ink-muted` | `#6b6b70` | `#6e6e73` | Micro technical labels, coordinates, timestamps |
| `--nth-border` | `rgba(255,255,255,0.12)` | `rgba(0,0,0,0.12)` | Crisp 1px hardware seam |
| `--nth-border-dotted` | `rgba(255,255,255,0.22)` | `rgba(0,0,0,0.22)` | Dotted technical divider (`.nth-dot-divider`) |
| `--nth-invert-bg` | `#ffffff` | `#000000` | High-contrast active pill / primary monochrome CTA |
| `--nth-invert-ink` | `#000000` | `#ffffff` | Inverted primary CTA label (guarantees WCAG AAA in both modes) |
| `--nth-signal` | `#d71921` | `#d71921` | **Signal Red** live telemetry indicator (`hover #ef232b`, `pressed #b81d13`) |

---

## 3. Signal Red (`#d71921`) Functional Discipline

Signal Red (`#d71921`) is the single chromatic accent in the entire OS. Its power depends entirely on restraint:
- **Permitted (Functional Live Signals)**:
  1. Active recording indicator (`REC` blinking dot + active record button).
  2. Active hardware toggle LED pip (`6px` dot on switches and quick-tile indicators).
  3. Essential Notification & live Glyph pulse alert marker.
  4. Critical battery / passcode mismatch / destructive hardware reset confirmation.
- **Strictly Forbidden**:
  - Never flood whole cards, hero backgrounds, or banners with red gradients.
  - Never use Signal Red for passive links, decorative tags, or secondary navigation tabs.
  - Never pair Signal Red with neon outer drop-shadows or cyberpunk glow halos.

---

## 4. Typography Architecture (Dot-Matrix + Neo-Grotesque + Technical Mono + CJK Rule)

Nothing OS replaces proprietary `Ndot`, `NType 82`, and `NType 82 Mono` with a clean-room open-source stack paired with programmatic SVG LED rendering:

1. **Dot-Matrix Display (`--nth-font-dot` + `<DotMatrixDisplay />`)**:
   - CSS font stack: `"Silkscreen", "DotGothic16", "Space Mono", ui-monospace, monospace`.
   - For flagship numeric displays (clocks `09:41`, temperatures `22°`, percentages `86%`, firmware IDs), render via the clean-room 5×7 circular-dot SVG component `<DotMatrixDisplay />` so dot spacing, lit/unlit contrast, and circular apertures remain mathematically uniform at every DPR.
2. **UI & Editorial Neo-Grotesque (`--nth-font-sans`)**:
   - Stack: `"Space Grotesk", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`.
   - **CJK Typography Redline**: Chinese copy MUST strictly resolve to geometric/clean sans-serif (`PingFang SC` / `Noto Sans SC`). **ZERO Songti / SimSun / editorial serif** anywhere in the system.
3. **Technical Monospace (`--nth-font-mono`)**:
   - Stack: `"Space Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`.
   - Used with `tabular-nums`, uppercase micro-tracking (`0.08em–0.14em`), and `10px–12px` scale for firmware builds, Hz/dB audio telemetry, recording timestamps, and coordinate tags.

---

## 5. Widget Geometry, Circular/Pill Frames & Tactile Hit Targets

- **Two Harmonic Radius Registers**:
  - *Technical Controls & Web Spec Cards* (`nothing.tech` measured): `3px` (`--nth-radius-xs`), `4px` (`--nth-radius-sm`), `8px` (`--nth-radius-md`) for hardware keys, spec badges, and recessed telemetry wells.
  - *Nothing OS Home Widgets*: generous `24px`–`28px` (`--nth-radius-tile`, `--nth-radius-widget`) matte tiles alongside pure `9999px` circles (`1×1` quick toggles, circular battery/clock dials) and pills (`2×1` toggle capsules, primary CTAs).
- **Tactile Minimum Click Area (`48px`)**: Inherited directly from Teenage Engineering hardware ergonomics (`--nth-hit-min: 48px`), primary hardware keys, circular quick toggles, and PIN keypad buttons maintain `>= 48px` target sizing for effortless thumb precision.
- **Dot-Grid Textures**: Subtle `16px` (`.nth-dot-grid`) or `10px` (`.nth-dot-grid-dense`) `radial-gradient` fields anchor technical headers, Glyph chambers, and telemetry stages without visual noise.

---

## 6. Mechanical Motion Choreography

Nothing OS rejects rubber-band spring bounce and floating SaaS hover cards in favor of **crisp mechanical detents and discrete electronic steps**:

| Token / Utility | Spec | Hardware Behavior |
| :--- | :--- | :--- |
| `--nth-dur-press` (`.nth-snap`) | `120ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Tactile micro-switch press `scale(0.96)` with zero rebound overshoot |
| `--nth-dur-snap` | `150ms cubic-bezier(0.4, 0, 0.2, 1)` | Live-measured `nothing.tech` surface & ink inversion |
| `--nth-dur-slide` (`.nth-toggle-thumb`) | `200ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Mechanical sliding switch thumb & segmented capsule glide |
| `--nth-dur-glyph` (`.nth-glyph-segment`) | `500ms cubic-bezier(0.4, 0, 0.2, 1)` | Smooth optical LED segment fade inside the Glyph simulator |
| `.nth-rec-blink` / `.nth-eq-bar` | `steps(2, end)` / `steps(4, end)` | Authentic discrete digital LED ticking for REC dots, clock colons, and EQ meters |

All motion honors `@media (prefers-reduced-motion: reduce)` by collapsing transitions and infinite blinks immediately.

---

## 7. Dotted-Line & 1.5px Technical Iconography

- **`NothingIcon` over `lucide-react`**: calibrated to `1.5px` nominal stroke (`1.65px` at `14px`, `1.5px` at `16px–18px`, `1.45px` at `22px`) to match fine hardware silkscreen legends printed on matte casings.
- **7×7 Dot-Matrix Status Glyphs (`DotMatrixIcon`)**: clean-room dot arrays for weather (`sun`, `rain`, `wind`) and hardware states (`bolt`, `mic`, `lock`) rendered inside pure monochrome circles.
- **Clean-Room Glyph Simulator (`GlyphRingSimulator`)**: concentric geometric LED arc segments + radial tick bar demonstrating Ringtone, Essential, Timer, Battery, and Silent light sequences without copying any patented device casing silhouette.

---

## 8. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** hardcode `text-white` or `bg-black` on adaptive surfaces — always route through `--nth-ink`, `--nth-bg`, `--nth-surface`, and `--nth-invert-*` so Light Mode (`#f2f2f2`) and Dark Mode (`#000000`) both maintain crisp WCAG contrast.
2. **DO NOT** use Signal Red (`#d71921`) as a full-bleed decorative card background, rainbow gradient, or ambient neon glow.
3. **DO NOT** apply Songti or serif typography to Chinese UI labels — keep CJK strictly on `PingFang SC` / `Noto Sans SC`.
4. **DO NOT** add soft elevation drop-shadows, glassmorphic frosted blobs, or hover lift animations (`-translate-y-1`) to matte hardware tiles.
5. **DO NOT** include proprietary Nothing wordmarks, trademarked logos, or binary font files (`.woff2` / `.ttf` / `.otf`).
6. **DO NOT** allow horizontal overflow at `390px` mobile width — keep every dot-matrix display SVG scalable (`max-w-full`) and every grid `min-w-0`.
