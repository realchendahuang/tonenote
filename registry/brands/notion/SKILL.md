# Notion Tatami Workspace — AI Coding Skill (`notion`)

Use this skill when crafting interfaces in Notion's **clean paper, warm stone, 1px hairline, 1.75px compact iconography, and zero-bounce utilitarian motion** aesthetic (`notion.com`, `notion.com/pricing`, & Notion Workspace).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Dual-register grammar (Marketing vs Workspace), exact 10-hue Tatami color scale, 3-font Document Switcher, 4-tier shadows, Zero-Bounce Motion Choreography, 1.75px Iconography & Ink Stickers, and Anti-Slop redlines.
2. `tokens.css` — All warm stone, 10-hue pastel, 4-tier shadow, 3-font, iconography (`--notion-icon-*`), and live-measured Tatami motion tokens/keyframes (`.notion-whisper`, `.notion-toggle-panel`, `.notion-popover-enter`, `.notion-segmented-indicator`, `.notion-shimmer`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Buttons, segmented pills, switches, 10-hue tags, icons, motion lab | `primitives.tsx` | `NotionIcon` (`1.75px`), 6 clean-room `NotionEditorialSticker` ink glyphs, `NotionSegmentedControl`, `NotionSwitch`, `0fr → 1fr` `NotionToggleBlock`, 4-track Zero-Bounce Motion Lab |
| Product landing page, hero, template grid, pricing | `examples/landing.tsx` | Tight `600`-weight hero with interactive inline `• Ship` status pill, active `#ffffff` vs recessed `#f6f5f4` 4-card switcher, 2026 dual-cluster pricing (`#ffffff` vs `#f2f9ff`) |
| Productivity app shell, nested tree sidebar, `⌘K`, database views | `examples/workspace.tsx` | Collapsible `#f9f9f8`/`#202020` page tree, mobile drawer toggle, animated `⌘K` Quick Find modal (`--notion-shadow-300`), Table / Board / List views |
| Rich block document, 3-font switcher, properties, `/` menu, AI bar | `examples/content-or-chat.tsx` | `Default / Serif / Mono` + Full-Width page style toolbar, `708px` column, animated `.notion-popover-enter` `/` menu, `.notion-shimmer` AI drafting sweep |
| Sign-in screen, account & workspace settings modal | `examples/auth-and-settings.tsx` | Quiet centered sign-in + 3-tab interactive Workspace Settings dialog (`My account`, `Workspace`, `Security`) using `NotionSegmentedControl` & `NotionSwitch` |

---

## Step 3: Non-Negotiable Execution Rules

1. **Respect the two registers (Marketing vs App Workspace)**:
   - Marketing uses `#ffffff` canvas, tight `600`/`500` display type, inline status pills (`#d0f4d8` + `#1aae39`), `#0075de` / `#e6f3fe` `8px` buttons (or monochrome `#000`/`#f6f5f4` pills), and dual-cluster pricing (`#ffffff` bordered vs `#f2f9ff` AI blue tint).
   - App workspaces use `#ffffff` / `#f9f9f8` (light) or `#191919` / `#202020` (dark), compact **`6px`** hover rows with **`75ms linear` whisper fills** (`rgba(55,53,47,0.05)`), and `1px` hairlines (`rgba(55,53,47,0.09)`).
2. **Enforce Zero-Bounce Tatami Motion**:
   - Row/icon hover: `75ms linear` (`.notion-whisper`).
   - Popovers, `/` menus, `⌘K` dialogs: `150ms cubic-bezier(0.16, 1, 0.3, 1)` (`.notion-popover-enter`, `scale(0.97) → 1`, zero overshoot).
   - Toggles, switches, sliding segmented controls: `150–200ms cubic-bezier(0.645, 0.045, 0.355, 1)` (`--notion-ease-in-out-cubic`).
   - Never add rubber-band spring bounce, scroll fade-in-up animations, or floating hover card shadows.
3. **Calibrate Functional Iconography (`1.75px` optical weight)**:
   - Use `lucide-react` via `NotionIcon` or explicit `strokeWidth={1.75}` (`1.85` at `12–14px`, `1.65` at `20px+`).
   - Keep icons muted (`--notion-ink-muted`) by default, snapping to `--notion-ink-strong` on hover.
4. **Use the 10-Hue Tatami Pastel-to-Ink Palette** (Gray, Brown, Orange, Yellow, Green, Teal, Blue, Purple, Pink, Red) and **reserve `--notion-shadow-popover` / `--notion-shadow-300` strictly for floating menus and modals**.
5. **Preserve CJK Typography Hygiene**: When Document Serif mode is active, apply optical serif (`Newsreader`) to Latin while keeping CJK on `PingFang SC` / `Noto Sans SC` / `Microsoft YaHei` — never jagged legacy Songti.
6. **Keep custom UI clean-room**: never embed Notion's proprietary `N` cube mark or Notion Faces characters; use `TatamiMark` and `NotionEditorialSticker`.
