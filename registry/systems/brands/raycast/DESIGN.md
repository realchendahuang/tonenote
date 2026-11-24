# DESIGN.md — Raycast Obsidian Command Launcher Design System (Full-Spec)

> Unofficial clean-room study grounded in **`raycast.com`** (`#07080a`–`#17181d` obsidian surface ladder, official `#ff6363` Coral-Crimson accent, `#e6e6e6` luminous metal CTA, `Inter (ss03)` + `Geist Mono`) combined with native macOS Raycast launcher ergonomics (`SF Pro` / `NSVisualEffectView` frosted glass). Both Dark (default) and Light modes are officially supported in the Raycast desktop client (`modeProvenance: { light: "official", dark: "official" }`).

---

## 1. Design Philosophy: Native Velocity Under Frosted Glass

Raycast bridges **native macOS craft** and **developer-grade keyboard velocity**. Instead of cluttered sidebars and web-form sprawl, every workflow collapses into a floating frosted command plane summoned in a single keystroke:

1. **Two Official Carriers (Web Brand vs. Native Desktop Launcher)**:
   - **Web (`raycast.com`)**: Deep cool-tinted obsidian substrate (`#0a0a0d` / `#07080a`) illuminated from above by a **Coral-Crimson radial glow** (`#ff6363` / `#e5484d`), paired with `Inter (ss03)` + `Geist Mono` and luminous `#e6e6e6` metal CTAs.
   - **macOS Native Launcher**: Translucent system glass (`rgba(20, 21, 27, 0.78)` dark / `rgba(255, 255, 255, 0.84)` light + `backdrop-filter: blur(20px) saturate(160%)`), crisp `1px` specular rim, native `SF Pro` (`-apple-system`) UI legibility, and zero-latency keyboard navigation.
2. **Official Brand Crimson (`#ff6363`) Separated from Accessible Text (`--ray-crimson-text`)**:
   - `--ray-crimson` holds the exact official brand Coral-Crimson **`#ff6363`** across both modes for brand marks, focus rings, active indicators, dots, and radial glow accents.
   - Text-bearing badges, inline alerts, and captions strictly use `--ray-crimson-text` (**`#ff8a8a`** Dark / **`#c82832`** Light) to guarantee WCAG AA (`>= 5.5:1`) readability on translucent surfaces, while solid crimson buttons use `--ray-crimson-solid` (**`#c92a35`** Dark / **`#c82832`** Light) with `#ffffff` ink (`>= 5.4:1`).
3. **Keycap-First Discoverability**: Every primary action and secondary operation (`Open ↵`, `Actions ⌘K`, `Copy Deeplink ⇧⌘C`, `Trigger ⌘ Space`) exposes tactile sculpted keyboard keycaps (`.ray-kbd`) in tabular monospace.

---

## 2. Exact Surface, Glow & Semantic Token Ladder

Every hex value below matches `tokens.css` 1:1:

| Role Token            | Dark Mode (Default)                                                   | Light Mode (Official Parity)                     | Usage                                                         |
| :-------------------- | :-------------------------------------------------------------------- | :----------------------------------------------- | :------------------------------------------------------------ |
| `--ray-bg`            | `#0a0a0d`                                                             | `#f5f5f8`                                        | Primary obsidian / frosted light substrate                    |
| `--ray-bg-canvas`     | `#07080a`                                                             | `#eeeef3`                                        | Deep hero backdrop & inset preview stage                      |
| `--ray-bg-surface`    | `#111216`                                                             | `#ffffff`                                        | Sidebar, toolbar, inputs, and structural panels               |
| `--ray-bg-panel`      | `#17181d`                                                             | `#f7f7fa`                                        | Extension Store cards & Bento feature tiles                   |
| `--ray-bg-elevated`   | `#202229`                                                             | `#ffffff`                                        | Active segmented thumbs & elevated chips                      |
| `--ray-glass`         | `rgba(20, 21, 27, 0.78)`                                              | `rgba(255, 255, 255, 0.84)`                      | Floating Launcher window (`blur(20px)`)                       |
| `--ray-border`        | `rgba(255, 255, 255, 0.12)`                                           | `rgba(15, 16, 20, 0.12)`                         | Crisp `1px` frosted launcher hairline                         |
| `--ray-ink`           | `#f5f5f7`                                                             | `#111216`                                        | Headlines, active command titles                              |
| `--ray-ink-secondary` | `#c8cad0`                                                             | `#373942`                                        | Body copy, AI answers, descriptions                           |
| `--ray-ink-muted`     | `#989ba6`                                                             | `#555866`                                        | Command subtitles, metadata (`>= 5.5:1`)                      |
| `--ray-crimson`       | `#ff6363`                                                             | `#ff6363`                                        | Official brand Coral-Crimson: logos, focus rings, dots, glows |
| `--ray-crimson-text`  | `#ff8a8a` (`>= 7.5:1`)                                                | `#c82832` (`5.5:1` AA)                           | Crimson accent text, tag labels, validation errors            |
| `--ray-crimson-deep`  | `#e5484d`                                                             | `#b01f28`                                        | Ambient glow core & gradient rims                             |
| `--ray-crimson-solid` | `#c92a35` (`#fff` ink `5.4:1`)                                        | `#c82832` (`#fff` ink `5.5:1`)                   | Solid crimson primary buttons & active switches               |
| `--ray-cta-bg` / `fg` | `#e6e6e6` / `#141518`                                                 | `#14151a` / `#ffffff`                            | Measured `raycast.com` primary metal CTA                      |
| **Extension Hues**    | Blue `#56c2ff` · Green `#5fc992` · Amber `#ffbc33` · Purple `#b88cff` | AA `#0969da` · `#16794b` · `#9a5b00` · `#6e40c9` | Squircle extension badges & status dots                       |

---

## 3. Typography & Carrier Stack Strategy

- **Web Display & UI (`--ray-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` with OpenType `"ss03", "cv02", "cv03", "cv04", "cv11"` enabled on `.ray-root-type`. Note: inside native macOS desktop windows, Raycast renders with system **SF Pro** (`-apple-system`); web surfaces standardize on **Inter (`ss03`)**.
- **Shortcuts, Aliases & Code (`--ray-font-mono`)**: `"Geist Mono", "SF Mono", ui-monospace, Menlo, Monaco, monospace` with `font-variant-numeric: tabular-nums` on every keycap, download count, execution latency (`12ms`), and alias (`!pr`).
- **Type Scale**:
  - Marketing Hero Display: `48px–64px / 1.1` (`weight: 600`, tight `-0.025em` tracking)
  - Launcher Search Input: `16px–17px / 1.4` (`weight: 400`, zero box border)
  - Command Row Title: `13.5px` (`weight: 500`) paired with `12.5px` muted subtitle & right-aligned type badge
  - Action Footer & Keycaps: `11.5px–12px` metadata + `10.5px–11px` monospaced sculpted keycaps
- **CJK Polish**: Modern geometric sans (`PingFang SC` / `Noto Sans SC`) across every Chinese label — strictly zero Songti serif fallback.

---

## 4. Iconography, Squircle Tiles & Boundary States

- **Utility Stroke Weight (`RaycastIcon`)**: Calibrated to **`1.65px`** (`15px–16px` inside command rows and `⌘K` action lists).
- **Extension Squircle Tiles (`RaycastAppIcon`)**: Clean-room `24px` (`sm`), `32px` (`md`), and `40px` (`lg`) rounded macOS squircles with crisp inner `1px` specular rings.
- **Required Production Boundary States**:
  - **Loading**: `<RaycastSpinner>` (`.ray-spinner`, `14px–18px` crisp arc), `<RaycastSkeleton>` (`.ray-skeleton`, subtle pulse bar), and `<RaycastButton loading>` (locks pointer events, renders spinner, preserves width).
  - **Form Error**: Invalid inputs apply `--ray-crimson-border` / `--ray-crimson`, `aria-invalid="true"`, `aria-describedby`, and actionable inline hints in `--ray-crimson-text` (`role="alert"`).
  - **Keyboard Focus**: Every interactive element exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]`.

---

## 5. Snappy Launcher Motion System

| Token                | Value                                  | Role                                                                           |
| :------------------- | :------------------------------------- | :----------------------------------------------------------------------------- |
| `--ray-dur-snap`     | `80ms cubic-bezier(0.2, 0.8, 0.2, 1)`  | Instant command row hover & keyboard focus selection                           |
| `--ray-dur-press`    | `100ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Physical keycap press (`translateY(1px) scale(0.96)`) & button micro-press     |
| `--ray-dur-popover`  | `140ms cubic-bezier(0.16, 1, 0.3, 1)`  | `⌘K` Action Panel upward bloom (`translateY(6px) scale(0.97) → 1`)             |
| `--ray-dur-launcher` | `180ms cubic-bezier(0.16, 1, 0.3, 1)`  | Main frosted Launcher window materialize (`translateY(-6px) scale(0.985) → 1`) |
| `--ray-dur-overlay`  | `220ms cubic-bezier(0.16, 1, 0.3, 1)`  | AI Quick-Ask thread reveal & Extension Store filter transitions                |

- Always honor `prefers-reduced-motion: reduce` by collapsing durations to `0.01ms`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** render white text on raw `#ff6363` (`3.28:1` fails WCAG AA) or raw `#ff6363` text on white Light Mode surfaces — use `--ray-crimson` (`#ff6363`) for brand marks, glows, dots, and focus rings; use `--ray-crimson-text` (`#ff8a8a` Dark / `#c82832` Light) for text, and `--ray-crimson-solid` (`#c92a35` / `#c82832`) for white-on-crimson buttons.
- **DO NOT** omit `1px solid var(--ray-border)` or `backdrop-filter: blur(20px)` on floating launcher modals and `⌘K` action popovers.
- **DO NOT** attach slow bouncy animations to search filtering or row navigation — keep row transitions at `80ms`.
- **DO NOT** include proprietary Raycast marks, binary fonts, or Songti CJK fonts.
