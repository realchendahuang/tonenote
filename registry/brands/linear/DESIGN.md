# DESIGN.md — Linear Dark-First Engineering Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`linear.app`** (753 measured CSS variables): obsidian stepped surface hierarchy, `1px` translucent hairlines with top-edge specular highlights, `Inter Variable (cv01, ss03)` precision typography, and `0ms`-in / `140ms`-out keyboard-first micro-motion.

---

## 1. Design Philosophy: Calm Obsidian Precision

Linear rejects bloated enterprise chrome, neon glow bloat, and rubbery motion in favor of **precision engineering instruments**:

1. **Stepped Obsidian Surfaces Over Drop Shadows**: In Dark Mode (Linear's default flagship register), `linear.app` explicitly sets `--shadow-tiny` through `--shadow-high` to `0px 0px 0px transparent`. Depth comes from four tightly calibrated near-black steps (`#08090a` → `#0f1011` → `#141516` → `#191a1b`) framed by `1px` translucent borders (`rgba(255,255,255,0.08)`) and a subtle top-edge specular catchlight (`inset 0 1px 0 rgba(255,255,255,0.12)`).
2. **Restrained Indigo + High-Contrast Chalk**: Linear Indigo (`#5e6ad2` / `#7170ff`) is rationed strictly for focus rings, active workflow progress, primary workspace actions, and status completion—never flooding whole panels. Marketing primary actions use crisp Chalk (`#e5e5e6` with `#08090a` ink).
3. **Sub-Frame Keyboard Ergonomics**: Every high-frequency task (`⌘K` Command Menu, `C` Create Issue, `L` Labels, status transitions) exposes compact monospaced keycaps (`.lin-kbd`), dense `36px–40px` scannable rows, and instant `0ms` row hover highlights.

---

## 2. Exact Surface, Border & Semantic Token Ladder

| Role Token | Dark Mode (Default · Measured) | Light Mode (Accessible) | Usage |
| :--- | :--- | :--- | :--- |
| `--lin-bg` | `#08090a` | `#ffffff` | Void obsidian page canvas |
| `--lin-bg-base` | `#0f1011` | `#f7f8f8` | App sidebar, issue list backdrop, inset stages |
| `--lin-bg-panel` | `#141516` | `#f2f3f5` | Bento cards, settings groups, code/spec panels |
| `--lin-bg-elevated` | `#191a1b` | `#ffffff` | Nested sub-cards, active inputs, chips |
| `--lin-border` | `rgba(255, 255, 255, 0.08)` | `rgba(8, 9, 10, 0.09)` | Crisp `1px` structural hairlines |
| `--lin-specular-top` | `rgba(255, 255, 255, 0.12)` | `rgba(255, 255, 255, 0.9)` | `inset 0 1px 0` top rim catchlight on `.lin-edge-card` |
| `--lin-ink` | `#f7f8f8` | `#0f1011` | Primary headlines, issue titles, active labels |
| `--lin-ink-secondary` | `#d0d6e0` | `#3c4048` | Body prose, changelog summaries |
| `--lin-ink-muted` | `#8a8f98` | `#666b75` | Metadata, issue IDs, timestamps, sidebar nav |
| `--lin-indigo` / `bright` | `#5e6ad2` / `#7170ff` | `#5e6ad2` / `#4e5bc4` | Focus rings, Done checkmarks, primary app CTAs |
| `--lin-cta-chalk-bg` | `#e5e5e6` (`ink #08090a`) | `#141516` (`ink #f7f8f8`) | Measured `linear.app` primary pill/button CTA |
| **Status Hues** | Green `#27a644` · Blue `#4ea7fc` · Amber `#f2c94c` · Orange `#fc7840` · Red `#eb5757` | High-contrast darkened light equivalents | Cycle progress, In Progress, Urgent, Bug chips |

---

## 3. Typography & CJK Mixed-Script Rules

Grounded verbatim in `linear.app` computed styles:
- **Sans Stack (`--lin-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` with **`font-feature-settings: "cv01", "ss03"`** enabled across `.lin-root-type`.
- **Mono Stack (`--lin-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` on every issue identifier (`LIN-412`), keycap, cycle percentage, and timestamp.
- **Calibrated Weight Scale**:
  - Hero Display: `48px–64px / 1.04`, weight `510`–`600`, tracking `-0.024em` (`-1.4px` at `64px`)
  - Section Heading: `24px–32px / 1.18`, weight `590`–`600`, tracking `-0.02em`
  - UI Nav / Buttons: `13px–14px`, weight `510` (Tailwind `font-medium` / inline `510`)
  - Dense Issue Row: `13.5px` title (`500`), `12px` monospaced ID (`--lin-ink-muted`), `11.5px` label pill
- **CJK Legibility**: Keep Chinese text on modern geometric sans (`PingFang SC` / `Noto Sans SC`), never Songti, with `1.65` prose line-height and `tabular-nums` alignment beside Latin IDs.

---

## 4. Surgical `1.5px` Iconography & Issue Glyphs

- **Functional Icons (`LinearIcon` over `lucide-react`)**: Strictly `1.5px` stroke width at `15px–16px` (`1.6px` at `13px` micro meta, `1.45px` at `18px` bento icons) — lighter and sharper than consumer `2.0px` defaults.
- **Custom Workflow Status Glyphs (`LinearStatusIcon`)**:
  - `Backlog`: dashed muted circle (`strokeDasharray="2 2.2"`)
  - `Todo`: crisp hollow `1.5px` ring
  - `In Progress`: amber (`#f2c94c`) outer ring with filled half-pie wedge
  - `Done`: solid `#5e6ad2` Linear Indigo disc with crisp white check
  - `Canceled`: muted cross inside hollow circle
- **4-Bar Signal Priority (`LinearPriorityIcon`)**: Urgent (`#fc7840` exclamation badge), High (3 lit bars), Medium (2 lit bars), Low (1 lit bar).

---

## 5. Snappy Micro-Motion System (Measured Live from `linear.app`)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--lin-dur-instant` | `0ms` (`--speed-highlightFadeIn`) | Immediate hover highlight-in on issue rows & sidebar links |
| `--lin-dur-quick` | `100ms` (`--speed-quickTransition`) | Switch thumbs, tag selections, keycap press |
| `--lin-dur-micro` | `140ms cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Highlight fade-out, filter chips, button state settles |
| `--lin-dur-menu` | `220ms cubic-bezier(0.23, 1, 0.32, 1)` | Floating `⌘K` Command Palette (`translateY(-6px) scale(0.985) → 1`) |
| `--lin-dur-panel` | `250ms cubic-bezier(0.23, 1, 0.32, 1)` | Inspector drawer & segmented tab transitions |

- Honor `prefers-reduced-motion: reduce` by eliminating transforms and stopping ambient beam pulses.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use pure `#000000` flat void or garish glowing purple neon borders around every card — Linear's beauty lives in restrained `#08090a` / `#141516` charcoal steps and subtle `rgba(255,255,255,0.08)` hairlines.
- **DO NOT** paint large drop shadows onto resting dark cards — reserve `--lin-menu-shadow` strictly for floating `⌘K` command palettes and popovers.
- **DO NOT** add springy overshoot or slow `500ms` fades to developer tables, filters, or command menus — developer tools must feel instantaneous (`0ms` hover-in, `140ms` quad settle).
- **DO NOT** neglect Light Mode contrast — every surface, hairline, and status hue MUST invert cleanly onto `#ffffff` / `#f7f8f8` with WCAG AA+ ink.
- **DO NOT** include proprietary Linear brand marks or Songti CJK fonts.
