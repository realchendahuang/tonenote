# DESIGN.md — The Verge Avant-Garde Tech Media (`the-verge`)

> Clean-room editorial media design system grounded in live inspection of **theverge.com** — uniting `#131313` dark newsroom theater, `#ffffff` crisp Light Mode contrast, **Acid Mint (`#3cffd0`)**, **Ultraviolet (`#5200ff`)**, and **Hot Magenta (`#e5127d`)** diagonal slashes with ultra-condensed display typography, the signature **Live Story Stream** vertical rail, and interactive **Hardware Review Scorecards (`8.5 / 10`)**.

---

## 1. Editorial Philosophy: Developer Console Meets Rave Zine

Modern technology journalism fails when it looks like an anonymous SaaS blog. The Verge aesthetic treats the newsroom as a **live, high-voltage broadcast console**:

1. **Unapologetic Polarity & Zero Soft Fog**: Instead of washed-out gray cards and blurry drop shadows, stories sit directly on stark `#131313` dark newsroom surfaces (or crisp `#ffffff` print-grade paper in Light Mode), framed by crisp `1px`–`2px` structural borders and top neon accent bars.
2. **Diagonal Slash Syntax (`/`)**: Section headers consistently fuse a punchy bold title with an editorial deck separated by an electric forward slash — e.g., `WEEKEND READS / CATCH UP ON OUR FAVORITE STORIES` or `LATEST REVIEWS / TESTED IN OUR LAB`. Diagonal neon tri-color slash strips (`--vrg-slash-bg`) punctuate lead features, scorecards, and breaking tickers.
3. **Chronological Immediacy (The Story Stream)**: Breaking news does not wait for a 1,500-word article. A vertical `2px` Ultraviolet/Acid Mint timeline rail carries stamped uppercase mono timestamps (`11:42 AM`), Quick Posts, external wire links, and inline reporter takes right next to the monumental cover story.
4. **Monumental Hardware Verdict (The Scorecard)**: Every flagship review anchors around a high-impact `X.X / 10` Verge-style Scorecard featuring giant condensed numerals, a segmented neon bar, and blunt side-by-side **The Good Stuff** / **The Bad Stuff** lists.

---

## 2. Dual-Polarity Color System & WCAG AA Calibration

Neon colors easily break accessibility when dropped carelessly onto white or dark panels. Every `--vrg-*` token pair is mathematically verified to hold **>= 4.5:1 WCAG AA** contrast across both polarities:

| Token Role | Dark Newsroom (`.dark`, Default) | Crisp Light Mode (`:root`) | Contrast & Usage Rule |
| :--- | :--- | :--- | :--- |
| `--vrg-bg` | `#131313` | `#ffffff` | Primary newsroom canvas (live-measured `rgb(19, 19, 19)` & `rgb(255, 255, 255)`) |
| `--vrg-surface` | `#1b1b1f` | `#f7f7f9` | Elevated article cards, scorecards, and composer panels |
| `--vrg-surface-alt` | `#24242b` | `#ededf2` | Inset metadata trays, pull-quote wells, and discussion blocks |
| `--vrg-ink` | `#ffffff` | `#131313` | Primary headlines and UI copy (`18.58:1` AAA) |
| `--vrg-ink-secondary` | `#d4d4d8` | `#4a4a4a` | Sub-decks and long-form paragraphs (`8.86:1`–`12.57:1`) |
| `--vrg-ink-muted` | `#a1a1aa` | `#5c5c5c` | Uppercase Story Stream timestamps and captions (`6.69:1`–`7.25:1`) |
| `--vrg-mint` / `--vrg-mint-ink` | `#3cffd0` / `#0a1a16` | `#3cffd0` / `#0a1a16` | Electric Acid Mint fills ALWAYS carry deep `#0a1a16` ink (`14.00:1` AAA) |
| `--vrg-mint-text` | `#3cffd0` (`13.4:1+`) | `#006b52` (`5.9:1+`) | Calibrated mint text token — NEVER set raw `#3cffd0` text on white! |
| `--vrg-uv` / `--vrg-uv-ink` | `#5200ff` / `#ffffff` | `#5200ff` / `#ffffff` | Electric Ultraviolet fills and rail badges (`7.49:1` AAA) |
| `--vrg-uv-text` | `#b088ff` (`6.39:1`) | `#5200ff` (`6.82:1+`) | Readable Ultraviolet links/tags on both dark panels and light paper |
| `--vrg-magenta-solid` / `-text` | `#d10d70` / `#ff5ca8` | `#d10d70` / `#c80f6b` | Calibrated Hot Magenta (`#e5127d` decorative slashes + `>= 5.1:1` AA ink/fills) |

---

## 3. Four-Tier Typography Ladder & CJK Harmony

Grounded directly in live CSS custom properties inspected on `theverge.com` (`--font-manuka`, `--font-polysans`, `--font-fkroman`, `--font-polysans-mono`), mapped to open-source Google Fonts with crisp Chinese sans-serif fallbacks (strictly **zero legacy Songti** on CJK):

1. **Ultra-Condensed Display (`--vrg-font-display`)**: `"Oswald", "Barlow Condensed", "PingFang SC", "Noto Sans SC", sans-serif`
   - Used for frontpage lead headlines, section mastheads, and oversized `8.5 / 10` Scorecard numerals (`line-height: 1.04`, tight `-0.015em` tracking, uppercase Latin impact).
2. **Geometric Newsroom UI (`--vrg-font-sans`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", sans-serif`
   - Used for `24px / 700` StoryStream headers, card headlines, decks, buttons, and filter tabs.
3. **Editorial Feature Serif (`--vrg-font-editorial`)**: `"Newsreader", "PingFang SC", "Noto Sans SC", Georgia, serif`
   - Used for multi-paragraph deep-dive reviews and pull quotes (`17px`–`18px`, `line-height: 1.72`), keeping Latin literary while Chinese prose remains clean, legible HeiTi (`Noto Sans SC`).
4. **Wire Metadata Mono (`--vrg-font-mono`)**: `"IBM Plex Mono", "PingFang SC", "Noto Sans SC", monospace`
   - Used for uppercase `11px` StoryStream timestamps (`11:42 AM`, `NOV 21`), review spec sheets, and comment counters with `tabular-nums`.

---

## 4. Signature Structural Components

### A. Live Story Stream Vertical Rail (`<VrgStoryStream>`)
- Left vertical `2px` `--vrg-rail` guideline punctuated by square `8px` Acid Mint / Ultraviolet / Magenta node markers.
- Each entry displays: uppercase mono timestamp, beat tag (`QUICK POST`, `LINK`, `REVIEW`, `AI`), crisp headline, optional short reporter take, and live bookmark/upvote toggle.
- Mobile `390px` discipline: Every stream row and grid child uses `min-w-0` so long headlines wrap cleanly with `0px` horizontal overflow.

### B. Interactive Hardware Review Scorecard (`<VrgScorecard>`)
- Header band crowned by a `3px` diagonal tri-color neon slash stripe (`.vrg-slash-ribbon`).
- Monumental condensed numerical readout (`8.5` paired with `/ 10`), dynamic 10-segment Acid Mint / Ultraviolet / Magenta meter bar, price/MSRP metadata, and verdict tier badge (`EDITORS' CHOICE`, `RECOMMENDED`, `MIXED`).
- Balanced 2-column (1-column on mobile) **The Good Stuff** (Acid Mint check markers) vs **The Bad Stuff** (Hot Magenta X markers) breakdown.

### C. Duotone Editorial Art Plates (`<VrgEditorialPlate>`)
- Clean-room geometric SVG visual covers (`silicon`, `audio`, `prism`, `neural`, `optics`) rendered with dark/ultraviolet grids, acid-mint focal contours, and diagonal neon slashes — eliminating external hotlinked photos and proprietary logos.

---

## 5. Broadcast Cut Motion Discipline & Anti-Slop Redlines

- **Primary Curve**: `--vrg-ease-cut: cubic-bezier(0.2, 0.9, 0.2, 1)`. Fast attack, crisp broadcast settle (`110ms` filter snaps, `160ms` scorecard sweeps, `220ms` stream reveals).
- **Live Indicators Only**: Reserve looping animation solely for the `LIVE` stream pulse dot (`.vrg-live-dot`, `1600ms`), collapsing immediately under `prefers-reduced-motion: reduce`.
- **Redlines**:
  - **DO NOT** put raw `#3cffd0` text on `#ffffff` Light Mode surfaces — always use `var(--vrg-mint-text)` (`#006b52` Light / `#3cffd0` Dark).
  - **DO NOT** put raw `#5200ff` text on `#131313` Dark Mode panels — always use `var(--vrg-uv-text)` (`#b088ff` Dark / `#5200ff` Light), and keep `#5200ff` for solid fills with `#ffffff` ink or structural rules.
  - **DO NOT** round everything into bubbly SaaS cards with diffuse shadows; keep corners razor-sharp (`0px`–`2px`, pills only for compact status/filter chips) and borders crisp.
  - **DO NOT** leak Chinese Songti serif fonts onto CJK headlines or body paragraphs.
