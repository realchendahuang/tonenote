# DESIGN.md — Notion Tatami Workspace (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of `notion.com`, `notion.com/product`, `notion.com/pricing`, and Notion's `Tatami` CSS token architecture (904 measured custom properties).

---

## 1. Visual Philosophy: Paper Precision & Utilitarian Calm

Notion operates across two tightly coupled visual registers under one unmistakable Tatami identity:

1. **Editorial Product Marketing (`notion.com`)**: Pure `#ffffff` paper canvas paired with monumental, ultra-tight **`600`/`500`-weight** display headings (`1.04` line-height, `-0.04em` tracking), signature inline status pills (`• Ship` in `#d0f4d8` + `#1aae39`), crisp `8px` blue product CTAs (`#0075de` + `#e6f3fe`), and **Active (`#ffffff` + `1px #dfdcd9`) vs. Recessed (`#f6f5f4`, borderless)** card contrast.
2. **Whisper-Quiet Block Workspace**: Zero visual friction while thinking, writing, or querying databases. Navigation chrome sits on `#f9f9f8` (`notion.com` Tatami) or `#f7f6f3` (`--notion-bg-sidebar-app` in Notion App; `#202020` in Dark Mode), interactive controls vanish into `75ms linear` whisper washes (`rgba(55,53,47,0.05)`) until hovered, structure relies on `1px` hairlines (`rgba(55,53,47,0.09)`), and color arrives strictly via the **10-hue Tatami pastel-to-ink spectrum**.

---

## 2. Exact Tatami Color System (Marketing `notion.com` vs. Workspace App)

### Neutral Warm Stone Scale & Workspace Surfaces

| Role                          | Light Token / Hex                                       | Dark Token / Hex                     | Usage                                                                            |
| :---------------------------- | :------------------------------------------------------ | :----------------------------------- | :------------------------------------------------------------------------------- |
| **Primary Canvas**            | `#ffffff` (`--notion-bg`)                               | `#191919`                            | Document body & main canvas                                                      |
| **Marketing Sidebar Surface** | `#f9f9f8` (`--notion-bg-sidebar` / `--notion-gray-100`) | `#202020`                            | `notion.com` Tatami navigation & marketing preview chrome                        |
| **In-App Sidebar Surface**    | `#f7f6f3` (`--notion-bg-sidebar-app`)                   | `#202020`                            | Classic Notion App warm-cream left page tree (subtle warmer cast than `#f9f9f8`) |
| **Recessed Stone Card**       | `#f6f5f4` (`--notion-gray-200`)                         | `#222221`                            | Inactive cards, segmented tracks, stone pills                                    |
| **Elevated Card / Popover**   | `#ffffff` (`--notion-bg-card`)                          | `#262625`                            | Active template cards, slash menu, ⌘K dialog                                     |
| **Primary Text**              | `#37352f` / `rgba(0,0,0,0.95)`                          | `#e6e6e6` / `#ffffff`                | Warm charcoal ink, never sterile blue-gray                                       |
| **Secondary / Metadata**      | `#615d59` / `#78736f`                                   | `#adaba7` / `#8a8884`                | Properties labels, timestamps, muted icons                                       |
| **Hairline Border**           | `rgba(55, 53, 47, 0.09)` / `#dfdcd9`                    | `rgba(255, 255, 255, 0.09)`          | Card edges, table rows, section dividers                                         |
| **Whisper Hover Fill**        | `rgba(55, 53, 47, 0.05)`                                | `rgba(255, 255, 255, 0.06)`          | Tree rows, table rows, toolbar icon buttons                                      |
| **Inline Code Badge**         | `rgba(135, 131, 120, 0.14)` / `#c4412c`                 | `rgba(255,255,255,0.08)` / `#ff8b7c` | Document inline `code` spans                                                     |

### Signature Blues & 10-Hue Tatami Semantic Spectrum

- **Product Action Blue**: `#0075de` (`--notion-blue-600`, hover `#005bab`) paired with ice-blue tint `#e6f3fe` (`--notion-blue-200`, ink `#005bab`) for secondary buttons and `#f2f9ff` (`--notion-blue-100`) for AI / Business pricing group wash.
- **In-App Accent Blue**: `#2383e2` (`--notion-app-blue`) for checked checkboxes, toggle switches, active focus rings, and links.
- **Inline Hero Status Mint**: `#d0f4d8` (`--notion-green-200`) pill with `#1aae39` (`--notion-green-500`) status dot.
- **Complete 10-Hue Pastel-to-Ink Scale**:
  - **Gray** (`rgba(55,53,47,0.08)` / `#37352f`), **Brown** (`#fcf8f5` / `#885d3d`), **Orange** (`#fff5ed` / `#dd5b00`), **Yellow** (`#fff5e0` / `#c78600`), **Green** (`#f0faf2` / `#14832b`), **Teal** (`#f2fafa` / `#0a7b77`), **Blue** (`#f2f9ff` / `#0075de`), **Purple** (`#f8f5fc` / `#7237ae`), **Pink** (`#fff5fc` / `#c04873`), **Red** (`#fef3f1` / `#e32d14`).

---

## 3. Typography & 3-Font Document System

Notion's live Tatami scale uses calibrated variable weights (`420 / 520 / 620 / 680` — never bloated `800`/`900`) and offers an iconic **3-Font Document Switcher** (`Default` / `Serif` / `Mono`) inside every page:

| Level / Voice               | Size / Line-Height  | Weight           | Tracking   | Implementation & Rationale                                                                                                                                 |
| :-------------------------- | :------------------ | :--------------- | :--------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Marketing Hero H1**       | `48px–80px / 1.04`  | `600` (or `500`) | `-0.04em`  | Compact monumental sans; pairs with inline status pill                                                                                                     |
| **Marketing H2**            | `36px–54px / 1.05`  | `600`–`700`      | `-0.03em`  | Architectural section anchor; tight 4px-grid line-height                                                                                                   |
| **Document Page Title**     | `32px–40px / 1.15`  | `700`            | `-0.025em` | Workspace H1 above key-value page properties                                                                                                               |
| **Document Body (Default)** | `15px–16px / 1.55`  | `400`            | `0`        | Centered `708px` reading column (`Inter` + `PingFang SC` / `Noto Sans SC`)                                                                                 |
| **Document Body (Serif)**   | `15.5px–16px / 1.6` | `400`            | `0`        | Clean-room `Newsreader` for Latin (`Lyon Text` equivalent); **CJK stays on modern sans (`PingFang SC` / `Noto Sans SC`)** rather than jagged system Songti |
| **Document Body (Mono)**    | `14px / 1.6`        | `400`            | `0`        | `JetBrains Mono` (`iA Writer Mono` equivalent) for technical specs                                                                                         |
| **Database / Sidebar Row**  | `13px–14px / 1.4`   | `450`–`500`      | `0`        | Crisp 28–32px row height with tabular numerals                                                                                                             |

---

## 4. Signature Layout, Radius & 4-Tier Elevation Grammar

1. **Active vs. Inactive Card Contrast**:
   - Active/selected card: pure `#ffffff` fill + `1px solid #dfdcd9` border + whisper `--notion-shadow-100` + `#0075de` link.
   - Inactive sibling cards: recessed `#f6f5f4` fill with **transparent border** and zero shadow.
2. **2026 Dual-Cluster Pricing Pattern (Measured from `notion.com/pricing`)**:
   - Billing toggle: `#f6f5f4` rounded-full pill track with sliding `#ffffff` active thumb (`--notion-shadow-100`).
   - Group 1 (_Essentials_ — Free + Plus): `#ffffff` super-card with `1px solid #dfdcd9` border and `#e6f3fe` buttons.
   - Group 2 (_AI Workspace_ — Business [Recommended] + Enterprise): soft `#f2f9ff` (`--notion-blue-100`) tinted super-card with `#0075de` primary CTA and `#ffffff` Enterprise CTA.
3. **4-Tier Official Tatami Shadow Scale** (Static cards stay flat or whisper-light; shadows belong to floating surfaces):
   - `--notion-shadow-100`: Segmented pill active thumb & selected template card.
   - `--notion-shadow-200` / `--notion-shadow-popover`: Floating `/` Slash Menu, dropdowns, date pickers (`+ 1px rgba(55,53,47,0.09)` ring).
   - `--notion-shadow-300`: 6-layer ambient shadow for `⌘K` Quick Find modal, Workspace Settings dialog, and hero app frame.

---

## 5. Motion Choreography & Zero-Bounce Tatami Physics

Unlike spring-heavy OS animations or slow editorial fades, Notion's Tatami motion is engineered for **zero-bounce utilitarian speed**—controls feel instantaneous so power users never wait on animation frames.

### Live-Measured Tatami Timing Tokens

| Token                  | Value             | Official Role                                                                                      |
| :--------------------- | :---------------- | :------------------------------------------------------------------------------------------------- |
| `--notion-dur-whisper` | `75ms` (`linear`) | Sidebar tree rows, database table rows, toolbar ghost buttons (`rgba(55,53,47,0.05)` fill)         |
| `--notion-dur-100`     | `100ms`           | Micro color shifts, button active press settle (`scale(0.988)`)                                    |
| `--notion-dur-150`     | `150ms`           | Slash menu & popover pop-in, toggle chevron `90deg` rotation, `0fr → 1fr` disclosure, switch thumb |
| `--notion-dur-200`     | `200ms`           | Button bg/color hover, sliding segmented pill (`Pay monthly / yearly`), scrolled sticky nav shadow |
| `--notion-dur-250`     | `250ms`           | Mobile sidebar drawer & settings panel transition                                                  |
| `--notion-dur-shimmer` | `1400ms`          | Notion AI inline shimmer sweep while drafting (`.notion-shimmer`)                                  |

### Easing Curves (Measured from Notion's live Tatami timing system)

- **Primary Utilitarian Curve**: `cubic-bezier(0.645, 0.045, 0.355, 1)` (`--notion-ease-in-out-cubic`) — toggles, switches, sliding segmented thumbs, border/shadow shifts.
- **Popover Pop-In Curve**: `cubic-bezier(0.16, 1, 0.3, 1)` (`--notion-ease-expo-out`) — floating `/` slash menus and `⌘K` dialogs scale cleanly from `0.97 → 1` (`translateY(-4px → 0)`) with **zero overshoot**.
- **Drawer & Panel Curve**: `cubic-bezier(0.76, 0, 0.24, 1)` (`--notion-ease-in-out-quart`) — structured panel reveals.
- **Reduced Motion**: Every `.notion-*` transition and `@keyframes` respects `@media (prefers-reduced-motion: reduce)`.

---

## 6. Iconography & Clean-Room Editorial Ink Stickers

Notion pairs two complementary icon languages:

1. **Functional Workspace Icons (`lucide-react`, calibrated to Notion's `20×20` grid)**:
   - **Optical Stroke**: **`1.75px`** standard (`sm 16px` / `md 18px`), **`1.85px`** at micro sizes (`xs 14px` sidebar chevrons, property labels), and **`1.65px`** at `lg 20px`. Round `strokeLinecap` and `strokeLinejoin`.
   - **State Semantics**: Default color is muted warm stone (`--notion-ink-muted` / `rgba(0,0,0,0.54)`), snapping to `--notion-ink-strong` or `--notion-blue-600` on `75ms linear` whisper hover. Never wrap functional icons in glowing colored boxes or heavy `2px` pure-black strokes.
   - **No AI Clichés**: Avoid abusing generic 4-point sparkles everywhere; reserve subtle AI markers strictly for dedicated Notion AI inputs.
2. **Clean-Room Editorial Ink Stickers (`NotionEditorialSticker`)**:
   - Inspired by Notion's crisp black-ink editorial spot illustrations (`notion.com/pricing`, docs headers) while remaining **100% clean-room** (zero proprietary Notion Faces or trademarked mascots).
   - Drawn with **`1.9px` expressive charcoal ink** (`currentColor`) over paper fill (`--notion-bg-card`) accented with **1–2 flat Tatami pastel blocks** (`--notion-blue-200`, `--notion-green-200`, `--notion-yellow-200`, `--notion-orange-200`, `--notion-purple-200`).

---

## 7. Anti-Slop Redlines

- **DO NOT** use cold Tailwind `slate-*` or pure black `#000000` for dark mode canvases (`#191919` canvas and `#202020` sidebar are mandatory).
- **DO NOT** add spring overshoot, bouncy popovers, scroll fade-in-up waterfalls, or hover `translateY(-4px)` card-lift shadows — Tatami stays planted and zero-bounce.
- **DO NOT** bloat marketing headings with `font-weight: 800/900` and tall `1.4` line-height, or force CJK Serif mode onto jagged legacy system Songti (`Songti SC` / `STSong`).
- **DO NOT** use neon gradients, saturated white-text pill badges, or heavy drop shadows on static workspace blocks; keep borders at `rgba(55,53,47,0.09)` and shadows strictly on floating popovers/modals.
- **DO NOT** copy Notion's proprietary `N` cube logo or Notion Faces characters — always use clean-room geometry (`TatamiMark`) and original workspace stationery stickers (`NotionEditorialSticker`).
