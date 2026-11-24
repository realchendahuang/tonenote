# DESIGN.md — The Verge 2022+ Tech Media Design System (`the-verge`)

> Clean-room editorial media design system aligned with **The Verge's 2022+ redesign (`theverge.com`)** — uniting `#131313` dark newsroom theater and `#ffffff` crisp Light Mode contrast (`official` in both modes) with four high-voltage solid color blocks: **Ultraviolet (`#5200ff`)**, **Acid Mint (`#3cffd0`)**, **Verge Yellow (`#ffea00`)**, and **Hot Magenta (`#e5127d`)**, paired with ultra-condensed display typography, the signature **Live Story Stream** vertical rail, and interactive **Hardware Review Scorecards (`8.5 / 10`)**.

---

## 1. Editorial Philosophy: Bold Solid Color Blocks & Live Newsroom Wire

Modern technology journalism fails when it looks like an anonymous SaaS blog. The Verge 2022+ aesthetic treats the publication as a **live, high-voltage broadcast print-meets-web console**:

1. **Unapologetic Polarity & Solid High-Voltage Color Blocks**: Stories sit on stark `#131313` dark newsroom surfaces (or crisp `#ffffff` paper in Light Mode), structured by `1px`–`2px` newsroom grid rules and punctuated by **solid single-hue blocks** in Ultraviolet (`#5200ff`), Acid Mint (`#3cffd0`), Verge Yellow (`#ffea00`), and Hot Magenta (`#e5127d`) — **NOT** barber-pole tri-color diagonal stripes. Sharp `0px`–`2px` borders anchor newsroom feeds and tables, while `8px`–`16px` (`--vrg-radius-md` / `--vrg-radius-lg`) solid color blocks frame high-impact subscription promos and buying guide banners.
2. **Editorial Slash Syntax (`/`)**: Section headers pair a condensed uppercase masthead with a concise deck separated by a bold forward slash — e.g., `REVIEWS / LAB-TESTED BUYING GUIDES` or `NEWSLETTERS / CURATED BY OUR REPORTERS`.
3. **Chronological Immediacy (The Story Stream)**: Breaking news does not wait for a 1,500-word article. A vertical `2px` Ultraviolet/Acid Mint timeline rail carries stamped uppercase mono timestamps (`11:48 AM`), Quick Posts, external wire links, and beat tags alongside the cover story.
4. **Monumental Hardware Verdict (The Scorecard & Buying Guide Index)**: Flagship reviews anchor around a `X.X / 10` Scorecard featuring giant condensed numerals, a segmented 10-point bar, blunt side-by-side **The Good Stuff** / **The Bad Stuff** lists, and reader-facing buying guide comparison tables.

---

## 2. Dual-Polarity Color System & WCAG AA Calibration

Every `--vrg-*` token pair is calibrated to hold **>= 4.5:1 WCAG AA** contrast across both polarities:

| Token Role                          | Dark Newsroom (`.dark`, Default) | Crisp Light Mode (`:root`) | Contrast & Usage Rule                                                        |
| :---------------------------------- | :------------------------------- | :------------------------- | :--------------------------------------------------------------------------- |
| `--vrg-bg`                          | `#131313`                        | `#ffffff`                  | Primary newsroom canvas                                                      |
| `--vrg-surface`                     | `#1b1b1f`                        | `#f7f7f9`                  | Article cards, scorecards, newsletter cards                                  |
| `--vrg-surface-alt`                 | `#24242b`                        | `#ededf2`                  | Inset metadata trays, pull-quote wells, comparison headers                   |
| `--vrg-ink`                         | `#ffffff`                        | `#131313`                  | Primary headlines and UI copy (`18.58:1` AAA)                                |
| `--vrg-ink-secondary`               | `#d4d4d8`                        | `#4a4a4a`                  | Sub-decks and long-form paragraphs (`8.86:1`–`12.57:1`)                      |
| `--vrg-ink-muted`                   | `#a1a1aa`                        | `#5c5c5c`                  | Uppercase Story Stream timestamps and captions (`6.69:1`–`7.25:1`)           |
| `--vrg-uv` / `--vrg-uv-ink`         | `#5200ff` / `#ffffff`            | `#5200ff` / `#ffffff`      | Solid Ultraviolet blocks, badges & rail accents (`7.49:1` AAA)               |
| `--vrg-uv-text`                     | `#b088ff` (`6.39:1`)             | `#5200ff` (`7.49:1`)       | Readable Ultraviolet links/tags on dark and light surfaces                   |
| `--vrg-mint` / `--vrg-mint-ink`     | `#3cffd0` / `#0a1a16`            | `#3cffd0` / `#0a1a16`      | Solid Acid Mint score tiles & CTAs ALWAYS carry `#0a1a16` ink (`14.0:1` AAA) |
| `--vrg-mint-text`                   | `#3cffd0` (`13.4:1+`)            | `#006b52` (`6.5:1+`)       | Calibrated mint text — NEVER set raw `#3cffd0` text on white                 |
| `--vrg-yellow` / `--vrg-yellow-ink` | `#ffea00` / `#131313`            | `#ffea00` / `#131313`      | **Verge Yellow** buying-guide & promo highlight blocks (`16.4:1` AAA)        |
| `--vrg-yellow-text`                 | `#ffea00` (`15.1:1`)             | `#7a6b00` (`5.35:1`)       | Calibrated yellow text on dark newsroom & light paper                        |
| `--vrg-magenta-solid` / `-text`     | `#d10d70` / `#ff5ca8`            | `#d10d70` / `#c80f6b`      | Calibrated Hot Magenta (`#e5127d` graphic accent + `>= 5.2:1` AA fills/text) |

---

## 3. Four-Tier Typography Ladder & CJK Harmony

Mapped from The Verge's 2022+ custom font stack (`Manuka`, `PolySans`, `FK Roman Standard`, `PolySans Mono`) to open-source Google Fonts with clean Chinese sans-serif fallbacks (zero Songti serif on CJK):

1. **Ultra-Condensed Display (`--vrg-font-display`)**: `"Oswald", "Barlow Condensed", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — frontpage headlines, mastheads, and oversized `8.5 / 10` Scorecard numerals (`line-height: 1.04`, `-0.015em` tracking).
2. **Geometric Newsroom UI (`--vrg-font-sans`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — Story Stream headers, card headlines, decks, buying-guide tables, and buttons.
3. **Editorial Feature Serif (`--vrg-font-editorial`)**: `"Newsreader", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", Georgia, serif` — multi-paragraph feature reviews and pull quotes (`line-height: 1.72`), keeping Latin literary and Chinese crisp HeiTi.
4. **Wire Metadata Mono (`--vrg-font-mono`)**: `"IBM Plex Mono", "PingFang SC", "Noto Sans SC", ui-monospace, SFMono-Regular, Menlo, monospace` — uppercase `11px` Story Stream timestamps, spec benchmarks, and scorecard metrics with `tabular-nums`.

---

## 4. Signature Structural Components & Boundary States

- **Segmented Broadcast Accent Rule (`<VrgSlashBar>`)**: Crisp solid 4-block accent bar (`#5200ff`, `#3cffd0`, `#ffea00`, `#e5127d`) or single solid accent rule — **never** diagonal repeating barber-pole stripes.
- **Live Story Stream Vertical Rail (`<VrgStoryStream>`)**: Left `2px` `--vrg-rail` guideline with square `8px` node markers, mono timestamps, beat tags, and interactive bookmark/upvote controls with `focus-visible` outlines.
- **Hardware Review Scorecard (`<VrgScorecard>`)**: Top `4px` solid accent rule (`.vrg-accent-rule`), monumental `X.X / 10` score tile, 10-segment dynamic meter, verdict tier badge, and balanced **The Good Stuff** / **The Bad Stuff** columns.
- **Duotone Color-Block Editorial Plates (`<VrgEditorialPlate>`)**: Clean-room geometric SVG visual covers (`silicon`, `audio`, `prism`, `neural`, `optics`) using solid `#5200ff` / `#3cffd0` / `#ffea00` / `#e5127d` blocks and technical wireframe grids.
- **Boundary States**: `<VrgSpinner />` (`.vrg-spinner`), `<VrgSkeleton />` (`.vrg-skeleton`), `<VrgButton loading>` (`aria-busy` + disabled guard), validated subscription/comment inputs (`aria-invalid` + `role="alert"` in `--vrg-magenta-text`), and `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]` across every control.

---

## 5. Broadcast Cut Motion Discipline & Anti-Slop Redlines

- **Primary Curve**: `--vrg-ease-cut: cubic-bezier(0.2, 0.9, 0.2, 1)` (`110ms` filter snaps, `160ms` scorecard sweeps, `220ms` stream reveals, `1600ms` live pulse dot). All motion obeys `prefers-reduced-motion: reduce`.
- **Redlines**:
  - **DO NOT** use fabricated tri-color diagonal barber-pole stripes (`repeating-linear-gradient(-55deg, ...)`) — real The Verge uses solid color blocks (`#5200ff`, `#3cffd0`, `#ffea00`, `#e5127d`) and crisp horizontal/vertical rules.
  - **DO NOT** put raw `#3cffd0` or `#ffea00` text on `#ffffff` Light Mode surfaces — always use `var(--vrg-mint-text)` (`#006b52`) and `var(--vrg-yellow-text)` (`#7a6b00`).
  - **DO NOT** put raw `#5200ff` text on `#131313` Dark Mode panels — always use `var(--vrg-uv-text)` (`#b088ff`), reserving `#5200ff` for solid fills with `#ffffff` ink.
  - **DO NOT** leak font names, hex codes, or design-system meta-copy into reader-facing examples, and never fall back Chinese text to Songti serif.
