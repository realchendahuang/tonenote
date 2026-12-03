# DESIGN.md — Notion Paper & Tatami Design System

> Unofficial clean-room study grounded in live inspection of `notion.com` marketing surfaces and Notion Web App workspaces. Strictly separates the pure-black marketing register from the warm-charcoal paper workspace register.

---

## 1. Visual Philosophy: Two Registers, One Monochrome Discipline

Notion never feels like a generic SaaS template because it enforces a strict boundary between two surfaces while sharing one calm monochrome backbone:

1. **Marketing Surface (`notion.com`)**: Pure `#ffffff` canvas with pure black `#000000` (`--notion-ink-strong`) headings and `rgba(0, 0, 0, 0.9)` (`--notion-ink-marketing`) running text, alternating `#f6f5f4` (`--notion-bg-recessed`) bands, a 64px centered 3-column header, oversized tight-tracked display headlines (`1.04–1.05` leading), `Source Serif 4` (`Lyon Text` stand-in) editorial quotes, and one confident interaction blue (`#0075de` -> `#005bab`).
2. **Product Workspace (Notion App)**: Opens as an unobstructed sheet of paper. Left navigation sits on warm cream `#f7f6f3` (`--notion-bg-sidebar-app`; `#202020` in dark mode) with compact `28px` rows and `4px` radii; body text softens to warm charcoal `#37352f` (`--notion-ink`; `#d4d4d4` in dark mode); page appearance controls (`Default / Serif / Mono`, `Small text`, `Full width`) live quietly inside the top-right `•••` popover rather than a permanent heavy toolbar; and color enters exclusively through the **10-hue low-saturation paper palette**.

---

## 2. Exact Dual-Register Color System & WCAG Contrast

All primary foreground/background pairs exceed **WCAG 2.1 AA (≥ 4.5:1)** in both Light and Dark modes (for example, `#37352f` on `#ffffff` is `12.1:1`, `#73726e` on `#ffffff` is `4.8:1`, `#d4d4d4` on `#191919` is `12.1:1`, `#9b9b9b` on `#191919` is `6.3:1`, and `#ffffff` on `#0075de` is `4.58:1`).

### Core Surfaces & Neutral Inks

| Role                         | Token                     | Light Value              | Dark Value                  | Usage                                                  |
| :--------------------------- | :------------------------ | :----------------------- | :-------------------------- | :----------------------------------------------------- |
| **Primary Canvas**           | `--notion-bg`             | `#ffffff`                | `#191919`                   | Main document sheet & marketing canvas                 |
| **App Sidebar Surface**      | `--notion-bg-sidebar-app` | `#f7f6f3`                | `#202020`                   | Warm-cream Notion App page tree & settings sidebar     |
| **Marketing Band / Surface** | `--notion-bg-recessed`    | `#f6f5f4`                | `#252525`                   | Alternating `notion.com` sections & inactive tabs      |
| **Floating Popover Surface** | `--notion-bg-popover`     | `#ffffff`                | `#252525`                   | `/` Slash Menu, `•••` Appearance menu, `⌘K` Quick Find |
| **Marketing Headline Ink**   | `--notion-ink-strong`     | `#000000`                | `#f0efed`                   | `notion.com` headings & active workspace titles        |
| **Workspace Body Ink**       | `--notion-ink`            | `#37352f`                | `#d4d4d4`                   | Document prose, table cells & block content            |
| **Muted Metadata Ink**       | `--notion-ink-muted`      | `#73726e`                | `#9b9b9b`                   | Property labels, timestamps, muted icons (WCAG AA)     |
| **Hairline Border**          | `--notion-border`         | `rgba(55, 53, 47, 0.09)` | `rgba(255, 255, 255, 0.09)` | Vertical & horizontal database cell rules, dividers    |
| **Whisper Hover Fill**       | `--notion-bg-hover`       | `rgba(55, 53, 47, 0.06)` | `rgba(255, 255, 255, 0.055)`| Tree rows, table rows, ghost buttons (`75ms linear`)   |
| **Inline Code Span**         | `--notion-code-ink`       | `#eb5757`                | `#eb5757`                   | Inline `code` over `--notion-code-bg` (`3px` radius)   |

### Official Interaction Blue & Semantic Button States

- **Primary CTA (`.notion-btn-primary`)**: `--notion-blue-600` (`#0075de`) fill with `#ffffff` label, `8px` radius; hover/focus shifts semantically to `--notion-blue-700` (`#005bab`) with **zero scale bounce**.
- **Tinted Secondary CTA (`.notion-btn-secondary`)**: `--notion-blue-200` (`#e6f3fe`) fill with `--notion-blue-700` (`#005bab`) label, `8px` radius; hover/focus **lightens** to `--notion-blue-100` (`#f2f9ff`).
- **Surface Button (`.notion-btn-surface`)**: `#ffffff` fill with `--notion-blue-500` (`#097fe8`) label, `8px` radius; hover shifts to `--notion-gray-300` (`#dfdcd9`) with `#000000` text.
- **Ghost Control (`.notion-btn-ghost`)**: Transparent resting state, `4px` radius; hover fills with `--notion-bg-hover`.
- **Focus Ring**: Every interactive control uses `2px solid var(--notion-blue-600)` with `2px` offset.

### Official Notion App 10-Hue Low-Saturation Paper Palette

Used for database Select chips (`3px` radius), Status pills (`rounded-full` with dot), and **borderless** tinted Callout blocks (`4px` radius). Dark mode uses matte solid dark surfaces rather than glowing translucent neons:

| Hue        | Light Bg (`--notion-*-bg`) | Light Ink (`--notion-*-ink`) | Dark Bg   | Dark Ink  |
| :--------- | :------------------------- | :--------------------------- | :-------- | :-------- |
| **Gray**   | `#f1f1ef`                  | `#787774`                    | `#252525` | `#9b9b9b` |
| **Brown**  | `#f3eeee`                  | `#976d57`                    | `#2e2724` | `#a27763` |
| **Orange** | `#f8ecdf`                  | `#cc782f`                    | `#36291f` | `#cb7b37` |
| **Yellow** | `#faf3dd`                  | `#c29343`                    | `#372e20` | `#c19138` |
| **Green**  | `#eef3ed`                  | `#548164`                    | `#242b26` | `#4f9768` |
| **Teal**   | `#edf5f4`                  | `#3c7a77`                    | `#1f2c2b` | `#4e9692` |
| **Blue**   | `#e9f3f7`                  | `#487ca5`                    | `#1f282d` | `#447acb` |
| **Purple** | `#f6f3f8`                  | `#8a67ab`                    | `#2a2430` | `#865dbb` |
| **Pink**   | `#f9f2f5`                  | `#b35488`                    | `#2e2328` | `#ba4a78` |
| **Red**    | `#faecec`                  | `#c4554d`                    | `#332523` | `#be524b` |

---

## 3. Typography & 3-Font Document System

| Level / Voice            | Size / Line-Height | Weight | Tracking  | Implementation & Usage                                                                      |
| :----------------------- | :----------------- | :----- | :-------- | :------------------------------------------------------------------------------------------ |
| **Marketing Hero H1**    | `84px–96px / 1.04` | `600`  | `-0.045em`| Monumental `Inter` (`NotionInter` stand-in) paired with `0.78em` inline status pill         |
| **Marketing Section H2** | `44px–54px / 1.06` | `700`  | `-0.035em`| Architectural section anchor without monospace eyebrows                                     |
| **Editorial Quote**      | `18px–24px / 1.55` | `400`  | `0`       | `Source Serif 4` (`Lyon Text` stand-in) for customer quotes & footer editorial lines        |
| **Document Page Title**  | `36px–40px / 1.18` | `700`  | `-0.025em`| Workspace H1 directly above borderless key-value properties                                 |
| **Document Body**        | `15px–16px / 1.55` | `400`  | `0`       | Centered `708px` reading column; switches via `•••` menu between Default / Serif / Mono     |
| **Sidebar / Table Row**  | `13.5px / 1.4`     | `450`  | `0`       | Compact `28px` sidebar rows and vertical-rule database cells                                |

CJK prose stays on modern sans-serif (`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`) even when Serif mode is active so Chinese text never falls back to jagged legacy Songti.

---

## 4. 4-Step Radius Discipline & Multi-Layer Elevation

- **4 Official Radii**: `--notion-radius-xs` (`4px` — ghost controls, sidebar rows, callouts, inputs, board cards), `--notion-radius-sm` (`8px` — all filled/tinted/bordered buttons, popovers), `--notion-radius-md` (`12px` — marketing cards, `⌘K` dialog, settings modal), `--notion-radius-pill` (`9999px` — hero chips, status pills, billing toggle).
- **Elevation**: Static document blocks carry zero shadow. Use `--notion-shadow-nav` (`0 1px 0 rgba(0,0,0,0.1)`) on the 64px marketing header, `--notion-shadow-card` on Kanban cards, `--notion-shadow-popover` on `/` menus and `•••` menus, and `--notion-shadow-300` (6-layer ambient stack) on `⌘K` Quick Find, Settings modals, and hero product frames.

---

## 5. Zero-Bounce Motion & Compact 1.75px Iconography

- **Motion**: `75ms linear` (`.notion-whisper`) for tree and table rows; `150ms` `cubic-bezier(0.16, 1, 0.3, 1)` (`--notion-ease-expo-out`) for popover pop-ins; `200ms` `cubic-bezier(0.42, 0, 1, 1)` (`--notion-ease-in`) for button fill transitions. All animations honor `prefers-reduced-motion`.
- **Icons**: `lucide-react` calibrated via `NotionIcon` to `1.75px` standard stroke (`1.85px` at `14px`, `1.65px` at `20px`) with muted stone default color snapping to strong ink on hover.

---

## 6. Anti-Slop Redlines

- **DO NOT** make primary or secondary CTAs pill-shaped (`rounded-full`) — official Notion buttons are strictly `8px` (`4px` for ghost).
- **DO NOT** fake button hovers with `brightness-95` or `active:scale(...)` — use exact semantic fills (`#0075de -> #005bab`, `#e6f3fe -> #f2f9ff`).
- **DO NOT** use neon or high-saturation Tailwind badges in workspace tables/callouts, and **DO NOT** add borders to tinted Callout blocks (only `default` white Callouts carry a 1px border).
- **DO NOT** clutter document pages with a permanently mounted font-switcher bar or fixed bottom chat input — keep page appearance inside the top-right `•••` menu and trigger AI on demand.
- **DO NOT** use uppercase monospace eyebrows on marketing pages or cold `slate-*` / `#000000` backgrounds in dark mode (`#191919` canvas + `#202020` sidebar are mandatory).
- **DO NOT** copy Notion's trademarked `N` cube logo or Notion Faces characters — use clean-room geometry (`TatamiMark`) and original ink stickers (`NotionEditorialSticker`).
