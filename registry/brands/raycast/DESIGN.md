# DESIGN.md — Raycast Obsidian Command Launcher Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`raycast.com`** (82 measured CSS variables, `#07080a`–`#1b1c1e` obsidian ladder, `#ff6363` Coral-Crimson accent, `#e6e6e6` luminous metal CTA, `Inter` + `JetBrains Mono` typography) combined with native macOS translucent command-launcher ergonomics.

---

## 1. Design Philosophy: Native Velocity Under Frosted Glass

Raycast bridges **native macOS craft** and **developer-grade keyboard velocity**. Instead of cluttered sidebars and web-form sprawl, every workflow collapses into a floating frosted command plane summoned in a single keystroke:

1. **Obsidian Canvas + Coral-Crimson Ambient Glow**: The default Dark Mode lives on a deep cool-tinted obsidian substrate (`#0a0a0d` / `#07080a`), illuminated subtly from above by a signature **Coral-Crimson radial glow** (`#ff6363` / `#e5484d`) that adds warmth and unmistakable brand identity without polluting reading surfaces.
2. **Frosted Floating Launcher Architecture**: The command palette floats over content using translucent dark glass (`rgba(20, 21, 27, 0.78)` + `backdrop-filter: blur(20px) saturate(160%)`), edged with a razor-crisp **`1px solid rgba(255, 255, 255, 0.12)`** rim and a subtle `inset 0 1px 0` top specular catchlight.
3. **Keycap-First Discoverability**: Every primary action and secondary operation (`Open ↵`, `Actions ⌘K`, `Copy Deeplink ⇧⌘C`, `Trigger ⌘ Space`) exposes tactile sculpted keyboard keycaps (`.ray-kbd`) in tabular monospace so power users immediately learn shortcuts by sight.
4. **Crisp Light Translucent Parity**: Flipping to Light Mode shifts the frosted material to `rgba(255, 255, 255, 0.84)` over `#f5f5f8` with high-contrast charcoal metal CTAs (`#14151a`) and WCAG AA deepened crimson (`#c82832`) so both registers feel unmistakably native.

---

## 2. Exact Surface, Glow & Semantic Token Ladder

| Role Token | Dark Mode (Default · Measured) | Light Mode (Frosted Parity) | Usage |
| :--- | :--- | :--- | :--- |
| `--ray-bg` | `#0a0a0d` | `#f5f5f8` | Primary obsidian page substrate |
| `--ray-bg-canvas` | `#07080a` (live `--grey-900`) | `#eeeef3` | Deep hero backdrop & inset preview stage |
| `--ray-bg-surface` | `#111216` (live `--grey-700`) | `#ffffff` | Sidebar, toolbar, and structural panels |
| `--ray-bg-panel` | `#17181d` (live `--color-bg-200`) | `#f7f7fa` | Extension Store cards & Bento feature tiles |
| `--ray-bg-elevated` | `#202229` | `#ffffff` | Inputs, nested toggles, active chips |
| `--ray-glass` | `rgba(20, 21, 27, 0.78)` | `rgba(255, 255, 255, 0.84)` | Floating Launcher window (`blur(20px)`) |
| `--ray-border` | `rgba(255, 255, 255, 0.12)` | `rgba(15, 16, 20, 0.12)` | Crisp `1px` frosted launcher hairline |
| `--ray-ink` | `#f5f5f7` | `#111216` | Headlines, active command titles |
| `--ray-ink-secondary` | `#c8cad0` | `#373942` | Body copy, AI answers, descriptions |
| `--ray-ink-muted` | `#989ba6` | `#555866` | Command subtitles, metadata (`>= 5.5:1`) |
| `--ray-crimson` | `#ff6363` (live `--red-dark`) | `#c82832` (`5.5:1` AA) | Accent labels, active indicators, AI spark |
| `--ray-crimson-deep` | `#e5484d` | `#b01f28` | Ambient glow core & gradient rims |
| `--ray-crimson-solid` | `#c92a35` (`#fff` ink `5.4:1`) | `#c82832` (`#fff` ink `5.5:1`) | Solid crimson primary actions |
| `--ray-cta-bg` / `fg` | `#e6e6e6` / `#141518` | `#14151a` / `#ffffff` | Live-measured `raycast.com` primary metal CTA |
| **Extension Hues** | Blue `#56c2ff` · Green `#5fc992` · Amber `#ffbc33` · Purple `#b88cff` | AA-calibrated `#0969da` · `#16794b` · `#9a5b00` · `#6e40c9` | Squircle extension badges & status dots |

---

## 3. Typography & CJK Mixed-Script Hierarchy

Grounded directly in live-measured `raycast.com` computed styles:
- **UI & Display (`--ray-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` with OpenType `"cv02", "cv03", "cv04", "cv11"` enabled on `.ray-root-type`.
- **Shortcuts, Aliases & Code (`--ray-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, monospace` with `font-variant-numeric: tabular-nums` on every keycap, download count, execution latency (`12ms`), and alias (`!gh`).
- **Type Scale**:
  - Marketing Hero Display: `48px–64px / 1.1` (`weight: 600`, tight `-0.025em` tracking — measured live `64px / 70.4px`)
  - Launcher Search Input: `16px–17px / 1.4` (`weight: 400`, zero box border, crisp placeholder)
  - Command Row Title: `13.5px` (`weight: 500`) paired with `12.5px` muted subtitle & right-aligned type badge (`Command` / `Extension` / `Script`)
  - Action Footer & Keycaps: `11.5px–12px` metadata + `10.5px` monospaced sculpted keycaps
- **CJK Polish**: Modern geometric sans (`PingFang SC` / `Noto Sans SC`) across every Chinese label — strictly zero Songti serif fallback.

---

## 4. Iconography & Squircle Extension Tiles

- **Utility Stroke Weight (`RaycastIcon`)**: Calibrated to **`1.65px`** (`15px–16px` inside command rows and `⌘K` action lists) for clear scannability over frosted translucent surfaces.
- **Extension Squircle Tiles (`RaycastAppIcon`)**: Clean-room `24px` (inline command row) and `40px` (Extension Store card) rounded macOS squircles pairing subtle vertical surface gradients, crisp inner `1px` specular rings, and semantic icon tinting. Zero proprietary Raycast triangles or third-party trademarked logos.

---

## 5. Snappy Launcher Motion System

| Token | Value | Role |
| :--- | :--- | :--- |
| `--ray-dur-snap` | `80ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Instant command row hover & keyboard focus selection |
| `--ray-dur-press` | `100ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Physical keycap press (`translateY(1px) scale(0.96)`) & button micro-press |
| `--ray-dur-popover` | `140ms cubic-bezier(0.16, 1, 0.3, 1)` | `⌘K` Action Panel upward bloom (`translateY(6px) scale(0.97) → 1`) |
| `--ray-dur-launcher` | `180ms cubic-bezier(0.16, 1, 0.3, 1)` | Main frosted Launcher window materialize (`translateY(-6px) scale(0.985) → 1`) |
| `--ray-dur-overlay` | `220ms cubic-bezier(0.16, 1, 0.3, 1)` | AI Quick-Ask thread reveal & Extension Store filter transitions |

- Always honor `prefers-reduced-motion: reduce` by collapsing durations to `0.01ms`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** flood full backgrounds with flat bright red `#ff6363` or render white text on raw `#ff6363` (`3.28:1` fails WCAG AA) — use `#ff6363` for Dark Mode accent text (`6.1:1`) and atmospheric radial glows, while reserving `#c92a35` / `#c82832` (`>= 5.4:1`) for solid crimson fills and Light Mode crimson ink.
- **DO NOT** omit the `1px solid var(--ray-border)` hairline or `backdrop-filter: blur(20px)` on floating launcher modals and `⌘K` action popovers — without the crisp frosted edge, dark modals collapse into generic flat boxes.
- **DO NOT** attach slow bouncy animations to search filtering or row navigation — a command launcher lives or dies by instant sub-100ms responsiveness.
- **DO NOT** allow narrow `390px` viewports to overflow horizontally — always put `min-w-0` on every grid/flex child and wrap shortcut rows cleanly.
- **DO NOT** include proprietary Raycast marks, binary fonts, or Songti CJK fonts.
