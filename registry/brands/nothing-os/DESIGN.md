# DESIGN.md — Nothing OS 3.0 Industrial Minimalist Design System

> Unofficial clean-room study grounded in **Nothing OS 3.0** (`nothing.tech/pages/nothing-os-3`) and **`nothing.tech`**, distilled into a dual-mode hardware OS interface built on pure OLED monochrome, genuine circular dot-matrix displays (`Doto` + SVG LEDs), **Inter** system UI clarity, and disciplined Signal Red telemetry (`modeProvenance: { light: "official", dark: "official" }`).

---

## 1. Industrial Lineage & Radical Monochrome Philosophy

Born from early transparent-hardware collaboration with Teenage Engineering and matured inside Nothing's in-house industrial design team, Nothing OS strips away software ornament so the screen behaves like an extension of machined hardware:
- **Zero decorative gradients, zero soft SaaS shadows, zero faux-glass blur bloat.**
- **Binary spatial clarity**: matte tiles (`#111111` / `#1b1b1d`) float cleanly on a pure OLED `#000000` void (dark) or architectural `#f4f4f4` stone canvas (light).
- **Nothing OS 3.0 Legibility Maturation**: Rather than forcing dot-matrix text onto every settings label, OS 3.0 restricts dot-matrix glyphs to flagship clocks, weather widgets, and Glyph telemetry while shifting everyday UI chrome to crisp **Inter**.

---

## 2. Dual-Mode Color Matrix (OLED Dark Default vs. Architectural Stone Light)

Every hex value below matches `tokens.css` 1:1:

| Token | Dark Mode (Default · OLED) | Light Mode (`nothing.tech`) | Role & Grounding |
| :--- | :--- | :--- | :--- |
| `--nth-bg` | `#000000` | `#f4f4f4` | Pure OLED void / architectural stone canvas |
| `--nth-surface` | `#111111` | `#ffffff` | Primary matte hardware widget tile |
| `--nth-surface-elevated` | `#1b1b1d` | `#e6e6e6` | Elevated module / recessed hardware control well |
| `--nth-surface-pressed` | `#262629` | `#d8d8dc` | Active or depressed tactile switch surface |
| `--nth-surface-subtle` | `rgba(255,255,255,0.05)` | `rgba(89,90,90,0.05)` | Quiet hover fill |
| `--nth-ink` | `#ffffff` | `#000000` | Stark primary headlines & active numerals |
| `--nth-ink-body` | `#e4e4e7` | `#1f1f22` | High-contrast body prose & transcripts |
| `--nth-ink-secondary` | `#a0a0a4` | `#525256` | Supporting copy & widget captions |
| `--nth-ink-muted` | `#6b6b70` | `#6e6e73` | Micro technical labels, coordinates, timestamps |
| `--nth-border` | `rgba(255,255,255,0.12)` | `rgba(0,0,0,0.12)` | Crisp 1px hardware seam |
| `--nth-border-dotted` | `rgba(255,255,255,0.22)` | `rgba(0,0,0,0.22)` | Dotted technical divider (`.nth-dot-divider`) |
| `--nth-invert-bg` / `-ink` | `#ffffff` / `#000000` | `#000000` / `#ffffff` | Inverted monochrome primary CTA (WCAG AAA) |
| `--nth-signal` | `#d71921` | `#d71921` | **Signal Red** live telemetry (`hover #ef232b`, `pressed #b81d13`) |

---

## 3. Signal Red (`#d71921`) Functional Discipline

Signal Red (`#d71921`) is the single chromatic accent in the entire OS:
- **Permitted**: Active `REC` blinking dot, active hardware toggle LED pip (`6px`), Essential Notification & live Glyph pulse alerts, and critical passcode error feedback.
- **Strictly Forbidden**: Full-bleed decorative red cards, red gradients, passive navigation links, or glowing cyberpunk halos.

---

## 4. Nothing OS 3.0 Typography Architecture (Corrected Classification)

1. **Circular Dot-Matrix Display (`--nth-font-dot` + `<DotMatrixDisplay />`)**:
   - Stack: `"Doto", "Space Mono", ui-monospace, monospace` — uses Google Fonts' official circular dot-matrix variable font **`Doto`** (eliminating square 8-bit `Silkscreen`), paired with programmatic 5×7 circular-dot SVG `<DotMatrixDisplay />` for hero clocks, weather readouts, and Glyph telemetry.
   - **OS 3.0 Restraint**: Reserve dot-matrix strictly for clocks, widgets, Glyph headers, and numeric readouts — never body copy or dense settings menus.
2. **Default System UI Sans (`--nth-font-sans`)**:
   - Stack: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — mirrors **Nothing OS 3.0's official shift to `Inter`** for settings lists, app labels, and transcripts.
3. **Retro-Digital Display Serif Reference (`--nth-font-serif`, mapping Colophon `NType 82`)**:
   - Stack: `"IBM Plex Serif", Georgia, "PingFang SC", "Noto Sans SC", sans-serif` — accurately classifies Colophon Foundry's **`NType 82`** as a 1980s mainframe/typewriter-inspired **retro-digital serif/display family** (not neo-grotesque), applied selectively to editorial/packaging Latin display moments while keeping CJK strictly on modern sans (`PingFang SC` / `Noto Sans SC`, zero Songti).
4. **Technical Monospace (`--nth-font-mono`, mapping `NType 82 Mono`)**:
   - Stack: `"Space Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, monospace` with `tabular-nums` for firmware IDs, Hz/dB telemetry, and timestamps.

---

## 5. Widget Geometry, Tactile Targets & Boundary States

- **Two Harmonic Radius Registers**: `3px / 4px / 8px` for technical buttons and telemetry badges (`nothing.tech`); `24px / 28px` matte widget tiles and `9999px` circular quick toggles / pill buttons inside OS screens (`--nth-hit-min: 48px`).
- **Required Boundary States**:
  - **Loading**: `<NothingSpinner>` (`.nth-spinner`, stepped `steps(8, end)` mechanical LED rotation), `<NothingSkeleton>` (`.nth-skeleton`, stepped pulse), and `<NothingButton loading>` (`aria-busy`, disabled click).
  - **Error**: PIN lock mismatch highlights in `--nth-signal` (`#d71921`) with `role="alert"` and clears automatically for retry.
  - **Keyboard Focus**: Every control exposes `2px` `--nth-signal` `focus-visible` outlines.

---

## 6. Mechanical Motion Choreography

| Token / Utility | Spec | Hardware Behavior |
| :--- | :--- | :--- |
| `--nth-dur-press` (`.nth-snap`) | `120ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Tactile micro-switch press `scale(0.96)` |
| `--nth-dur-snap` | `150ms cubic-bezier(0.4, 0, 0.2, 1)` | Surface & monochrome inversion |
| `--nth-dur-slide` (`.nth-toggle-thumb`) | `200ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Sliding switch thumb & segmented pill |
| `--nth-dur-glyph` (`.nth-glyph-segment`) | `500ms cubic-bezier(0.4, 0, 0.2, 1)` | Glyph LED segment fade |
| `.nth-rec-blink` / `.nth-spinner` | `steps(2, end)` / `steps(8, end)` | Discrete digital LED ticking |

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** use square 8-bit game fonts (`Silkscreen`, `Press Start 2P`) to imitate Nothing's circular dot-matrix — always use **`Doto`** or `<DotMatrixDisplay />`.
2. **DO NOT** misclassify `NType 82` as a generic neo-grotesque or flood body paragraphs with dot-matrix text — follow OS 3.0 and render daily UI in **`Inter`**.
3. **DO NOT** hardcode `text-white` or `bg-black` on adaptive surfaces — route through `--nth-ink`, `--nth-bg`, `--nth-surface`, and `--nth-invert-*`.
4. **DO NOT** use Signal Red (`#d71921`) for full-bleed decorative backgrounds, soft drop-shadows, or neon glow halos.
5. **DO NOT** include proprietary Nothing wordmarks, hardware CAD silhouettes, or binary fonts.
