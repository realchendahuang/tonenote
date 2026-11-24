# DESIGN.md — Linear Dark-First Engineering Design System (Full-Spec)

> Unofficial clean-room study aligned with **Linear's 2024+ UI Redesign** (`linear.app` & `linear.app/now/how-we-redesigned-the-linear-ui`): LCH 3-parameter theme architecture (`Base / Accent / Contrast`), monochrome obsidian stepped surfaces (`#08090a` → `#191a1b`), `1px` translucent hairlines with top-edge specular highlights, `Inter Display` + `Inter Variable (cv01, ss03)` typography, and `0ms`-in / `140ms`-out keyboard-first micro-motion.

---

## 1. Design Philosophy: 2024 Monochrome Obsidian Precision

Linear's 2024 UI redesign deliberately moved away from decorative purple hero glow beams and noisy chrome toward **calm, monochrome engineering precision**:

1. **LCH 3-Parameter Theme Engine (`Base / Accent / Contrast`)**: Instead of hand-authoring dozens of disconnected color palettes, Linear derives its entire UI surface hierarchy in perceptually uniform LCH space from three parameters — **Base** (`--lin-lch-base`), **Accent** (`--lin-lch-accent`), and **Contrast** (`--lin-lch-contrast`, toggled up via `.lin-high-contrast`).
2. **Stepped Obsidian Surfaces Over Drop Shadows**: In Dark Mode (Linear's flagship register), resting cards cast zero blur shadows (equivalent to `linear.app`'s external zeroed shadow ladder). Depth comes from four tightly calibrated near-black steps (`#08090a` → `#0f1011` → `#141516` → `#191a1b`) framed by `1px` translucent borders (`rgba(255,255,255,0.08)`) and a subtle top-edge specular catchlight (`inset 0 1px 0 rgba(255,255,255,0.12)`).
3. **Restrained Indigo + High-Contrast Chalk**: Linear Indigo (`#5e6ad2` / `#7170ff`) is rationed strictly for focus rings, active workflow progress, primary workspace actions, and completion checks—never flooding entire panels or painting glowing purple hero backdrops. Marketing primary actions use crisp Chalk (`#e5e5e6` with `#08090a` ink).
4. **Sub-Frame Keyboard Ergonomics**: Every high-frequency task (`⌘K` Command Menu, `C` Create Issue, `L` Labels, status transitions) exposes compact monospaced keycaps (`.lin-kbd`), dense `36px–40px` scannable rows, and instant `0ms` row hover highlights.

---

## 2. Exact Surface, LCH & Semantic Token Ladder

| Role Token                             | Dark Mode (Default · Official)                                                                        | Light Mode (Official)                    | Usage                                                  |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------- | :--------------------------------------- | :----------------------------------------------------- |
| `--lin-lch-base`                       | `lch(3.8% 1.2 260)`                                                                                   | `lch(98.5% 0.5 260)`                     | LCH neutral surface seed                               |
| `--lin-lch-accent`                     | `lch(54% 58 282)`                                                                                     | `lch(48% 52 282)`                        | LCH focus & active workflow accent seed                |
| `--lin-lch-contrast`                   | `1` (`1.35` in `.lin-high-contrast`)                                                                  | `1` (`1.35` in `.lin-high-contrast`)     | Perceptual contrast multiplier                         |
| `--lin-bg`                             | `#08090a`                                                                                             | `#ffffff`                                | Void obsidian page canvas                              |
| `--lin-bg-base`                        | `#0f1011`                                                                                             | `#f7f8f8`                                | App sidebar, issue list backdrop, inset stages         |
| `--lin-bg-panel`                       | `#141516`                                                                                             | `#f2f3f5`                                | Bento cards, settings groups, code/spec panels         |
| `--lin-bg-elevated`                    | `#191a1b`                                                                                             | `#ffffff`                                | Nested sub-cards, active inputs, chips                 |
| `--lin-border`                         | `rgba(255, 255, 255, 0.08)`                                                                           | `rgba(8, 9, 10, 0.09)`                   | Crisp `1px` structural hairlines                       |
| `--lin-specular-top`                   | `rgba(255, 255, 255, 0.12)`                                                                           | `rgba(255, 255, 255, 0.9)`               | `inset 0 1px 0` top rim catchlight on `.lin-edge-card` |
| `--lin-ink`                            | `#f7f8f8`                                                                                             | `#0f1011`                                | Primary headlines, issue titles, active labels         |
| `--lin-ink-secondary`                  | `#d0d6e0`                                                                                             | `#3c4048`                                | Body prose, changelog summaries                        |
| `--lin-ink-muted`                      | `#8a8f98`                                                                                             | `#666b75`                                | Metadata, issue IDs, timestamps, sidebar nav           |
| `--lin-indigo` / `--lin-indigo-bright` | `#5e6ad2` / `#7170ff`                                                                                 | `#5e6ad2` / `#4e5bc4`                    | Focus rings, Done checkmarks, primary app CTAs         |
| `--lin-cta-chalk-bg`                   | `#e5e5e6` (`--lin-cta-chalk-fg: #08090a`)                                                             | `#141516` (`#f7f8f8`)                    | Measured `linear.app` primary pill/button CTA          |
| `--lin-red` / `--lin-red-soft`         | `#eb5757` / `rgba(235, 87, 87, 0.14)`                                                                 | `#d94343` / `rgba(217, 67, 67, 0.1)`     | Form validation errors, destructive alerts             |
| **Status Hues**                        | `--lin-green` `#27a644` · `--lin-blue` `#4ea7fc` · `--lin-amber` `#f2c94c` · `--lin-orange` `#fc7840` | High-contrast darkened light equivalents | Cycle progress, In Progress, Urgent, Bug chips         |

- **High-Contrast Mode (`.lin-high-contrast`)**: Raises border opacity (`0.08` → `0.18` in dark, `0.09` → `0.22` in light) and promotes secondary/muted ink luminance to mirror Linear's official Contrast theme slider.

---

## 3. Typography (`Inter Display` + `Inter Variable`) & CJK Rules

Grounded in Linear's official 2024 typography specification:

- **Display Register (`--lin-font-display` / `.lin-display`)**: Official Linear pairs `Inter Display` for `24px+` headlines with standard `Inter` for UI density. In this clean-room kit, `Inter` Variable (`opsz=14..32`) with `font-optical-sizing: auto; font-variation-settings: "opsz" 32;` activates Inter's native Display optical master automatically on `.lin-display`.
- **UI Sans Stack (`--lin-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` with **`font-feature-settings: "cv01", "ss03"`** enabled across `.lin-root-type`.
- **Mono Stack (`--lin-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` on every issue identifier (`ORB-412`), keycap, cycle percentage, and timestamp.
- **Calibrated Weight Scale**:
  - Hero Display (`.lin-display`): `48px–60px / 1.06`, weight `510`–`590`, tracking `-0.028em`
  - Section Heading (`.lin-display`): `24px–32px / 1.18`, weight `510`–`590`, tracking `-0.02em`
  - UI Nav / Buttons: `13px–14px`, weight `510`
  - Dense Issue Row: `13px–13.5px` title (`500`), `11.5px–12px` monospaced ID (`--lin-ink-muted`), `11.5px` label pill
- **CJK Legibility**: Keep Chinese text on modern geometric sans (`PingFang SC` / `Noto Sans SC`), never Songti, with `1.65` prose line-height and `tabular-nums` alignment beside Latin IDs.

---

## 4. Surgical `1.5px` Iconography & Issue Glyphs

- **Functional Icons (`<LinearIcon>` over `lucide-react`)**: Strictly `1.5px` stroke width at `15px–16px` (`1.6px` at `13px` micro meta, `1.45px` at `18px` bento icons) — lighter and sharper than consumer `2.0px` defaults.
- **Custom Workflow Status Glyphs (`<LinearStatusIcon>`)**:
  - `backlog`: dashed muted circle (`strokeDasharray="2.1 2.1"`)
  - `todo`: crisp hollow `1.45px` ring
  - `in-progress`: amber (`--lin-amber`) outer ring with filled half-pie wedge
  - `done`: solid `--lin-indigo` disc with crisp `--lin-white` check
  - `canceled`: muted cross inside hollow circle
- **4-Bar Signal Priority (`<LinearPriorityIcon>`)**: Urgent (`--lin-orange` exclamation badge), High (3 lit bars), Medium (2 lit bars), Low (1 lit bar).

---

## 5. Snappy Micro-Motion & Edge States

| Token / Class       | Value                                        | Role                                                                          |
| :------------------ | :------------------------------------------- | :---------------------------------------------------------------------------- |
| `--lin-dur-instant` | `0ms`                                        | Immediate hover highlight-in on issue rows & sidebar links (`.lin-row-hover`) |
| `--lin-dur-quick`   | `100ms`                                      | Switch thumbs, tag selections, keycap press                                   |
| `--lin-dur-micro`   | `140ms cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Highlight fade-out, filter chips, button state settles (`.lin-micro`)         |
| `--lin-dur-menu`    | `220ms cubic-bezier(0.23, 1, 0.32, 1)`       | Floating `⌘K` Command Palette (`.lin-cmd-enter`)                              |
| `--lin-dur-panel`   | `250ms cubic-bezier(0.23, 1, 0.32, 1)`       | Inspector drawer & segmented tab transitions                                  |
| `.lin-skeleton`     | `1.6s` pulse on `--lin-bg-active`            | Loading placeholder bars rendered via `<LinearSkeleton>`                      |

### Core Interactive Edge States

- **`loading`**: `<LinearButton loading>` locks interaction (`aria-busy="true"`, `disabled`) and prepends an inline crisp `Loader2` spinner without shifting button height; data regions render `<LinearSkeleton>`.
- **`error`**: `<LinearInput error="...">` switches border to `var(--lin-red)`, applies `aria-invalid="true"`, and renders a `role="alert"` inline message in `var(--lin-red)`.
- **`focus-visible`**: All interactive controls apply a `2px` `--lin-indigo` outline (`outline-offset: 2px`) on keyboard focus only.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses transitions and `.lin-cmd-enter` / `.lin-skeleton` animations to `0.01ms`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** paint glowing purple-blue radial hero spotlights or neon purple borders onto marketing heroes or cards — Linear's 2024 redesign is intentionally monochrome obsidian (`#08090a`–`#191a1b`) with crisp `1px` hairlines.
- **DO NOT** paint large blurred drop shadows onto resting dark cards — reserve `--lin-menu-shadow` strictly for floating `⌘K` command palettes and popovers.
- **DO NOT** add springy overshoot or slow `500ms` fades to developer tables, filters, or command menus — developer tools must feel instantaneous (`0ms` hover-in, `140ms` quad settle).
- **DO NOT** leak hardcoded `bg-white` or hex fills in UI controls — use `var(--lin-white)` and semantic `--lin-*` tokens so Light, Dark, and `.lin-high-contrast` modes remain 100% consistent.
- **DO NOT** include proprietary Linear brand marks or Songti CJK fonts.
