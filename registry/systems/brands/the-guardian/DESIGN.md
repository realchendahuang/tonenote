# DESIGN.md — The Guardian Source Broadsheet Design System

> Clean-room design system specification inspired by **The Guardian Source Design System** (`theguardian.design`, `github.com/guardian/csnx`, and `theguardian.com`). Anchored in the signature deep Guardian Navy (`#052962`) masthead and footer, iconic Support Yellow (`#ffe500`) reader-funding CTA paired strictly with `#052962` / `#121212` ink, crisp Light (`#ffffff` / `#f6f6f6`) and Night Edition Dark (`#12151a` / `#1c2028`) newsprint, the **5-Pillar editorial color architecture**, unmistakable **4-line parallel hairline section dividers** (`.gdn-lines-four`), authoritative broadsheet serif typography, and live breaking-news blog timelines. All masthead marks, reporters, stories, and the publication _The Civic Dispatch_ (公民邮报) are clean-room open-source assets using Google Fonts with zero Guardian trademarks, roundels, or proprietary Guardian Egyptian / Text Sans binaries.

---

## 1. Editorial Philosophy & Source Foundations (`@guardian/source`)

Broadsheet journalism does not whisper behind frosted glass or mask hierarchy with soft SaaS drop shadows. Grounded in the architectural principles of `@guardian/source` (`guardian/csnx`), every surface and rule communicates **editorial authority, instant thematic wayfinding, and reader-funded public-interest independence** through five structural pillars:

1. **Deep Guardian Navy Frame (`#052962`) + Support Yellow Civic Beacon (`#ffe500`)**: The `--gdn-navy` (`#052962`) and `--gdn-navy-dark` (`#041f4a`) header and multi-column footer bracket the entire broadsheet with institutional weight. Across that deep navy plane, `--gdn-yellow` (`#ffe500`) acts as a singular, unmissable civic call to action strictly reserved for reader contributions and support appeals—never diluted into decorative badges or secondary tags.
2. **The 5-Pillar Editorial Wayfinding Palette**: In Guardian Source, color functions as editorial taxonomy rather than brand decoration. Every story, live blog, column, and podcast lives inside one of five distinct editorial pillars—**News**, **Opinion**, **Sport**, **Culture**, and **Lifestyle**. Each pillar owns a calibrated chromatic register driving `4px` card top bars (`--gdn-rule-pillar`), masthead navigation tabs, kicker ink, live-wire accents, and accessible dark-mode luminous tints.
3. **Unmistakable 4-Line Parallel Hairline Dividers (`.gdn-lines-four`)**: Alongside sharp `1px` column hairlines (`--gdn-rule-hairline`) and double-hairline rails (`.gdn-rule-double`), Guardian Source separates major frontpage containers using four parallel `1px` horizontal rules spaced `3px` apart (`13px` total stack height). This geometric rhythm evokes traditional hot-metal newspaper make-up while keeping visual mass feather-light.
4. **Sharp `0px` Editorial Containers vs. `9999px` Full-Pill Interactive Controls**: Content frames obey strict newspaper column geometry—zero corner radius (`--gdn-radius-none`), crisp `1px` borders (`--gdn-border`), and `4px` pillar bars. Action buttons deliberately contrast against that rectangular grid with full-pill `9999px` geometry (`--gdn-radius-pill`) so interactive controls stand apart immediately inside dense newsprint.
5. **Composed Wire Urgency Without Motion Bloat**: Headlines, standfirsts, and multi-column broadsheet grids stay completely motionless. Motion is strictly scoped to breaking-news crimson heartbeat beacons (`.gdn-live-pulse`), newly arriving wire dispatches (`.gdn-dispatch-in`), and tactile `120ms`–`200ms` focus/hover feedback (`--gdn-ease-editorial`).

---

## 2. Source Foundations & 5-Pillar Color Architecture

### 2.1 Core Newsprint, Masthead & Supporter Polarity Tokens

| Semantic Role               | CSS Token                  | Light (`:root`)             | Dark (`.dark`)              | Verified Contrast & Usage                             |
| :-------------------------- | :------------------------- | :-------------------------- | :-------------------------- | :---------------------------------------------------- |
| Primary Newsprint           | `--gdn-bg`                 | `#ffffff`                   | `#12151a`                   | Primary document canvas                               |
| Page Sheet Backing          | `--gdn-bg-canvas`          | `#f6f6f6`                   | `#12151a`                   | Subtle newsprint backdrop behind cards                |
| Editorial Card Plane        | `--gdn-bg-card`            | `#ffffff`                   | `#1c2028`                   | Lead & multi-column story modules                     |
| Elevated Panel              | `--gdn-bg-elevated`        | `#ffffff`                   | `#232833`                   | Side rails, composer plates, and overlays             |
| Subtle Rail / Graphic Well  | `--gdn-bg-subtle`          | `#f1f1f1`                   | `#191d24`                   | Data graphic plates, Most Viewed rails, skeleton fill |
| Surface Hover               | `--gdn-bg-hover`           | `#e6e6e6`                   | `#2a303d`                   | Interactive list row and secondary pill hover         |
| Primary Ink                 | `--gdn-ink`                | `#121212`                   | `#f3f5f8`                   | `18.73:1` Light / `16.75:1` Dark (AAA)                |
| Secondary Ink (Standfirsts) | `--gdn-ink-secondary`      | `#333333`                   | `#d0d5df`                   | `12.63:1` Light / `12.40:1` Dark (AAA)                |
| Muted Ink (Bylines / GMT)   | `--gdn-ink-muted`          | `#595959`                   | `#9aa3b2`                   | `7.00:1` Light / `7.19:1` Dark (AAA)                  |
| Guardian Navy Masthead      | `--gdn-navy`               | `#052962`                   | `#052962`                   | `14.00:1` with `--gdn-ink-on-navy` (`#ffffff`)        |
| Masthead Utility Band       | `--gdn-navy-dark`          | `#041f4a`                   | `#041f4a`                   | Edition strip above main masthead                     |
| Navy Button Hover           | `--gdn-navy-hover`         | `#0a3a85`                   | `#0d3f8f`                   | Interactive hover on navy pills                       |
| Navy Secondary Accent       | `--gdn-navy-light`         | `#506991`                   | `#6d8ab8`                   | Subdued masthead dividers & secondary marks           |
| Navy Accessible Link Ink    | `--gdn-navy-ink`           | `#052962`                   | `#8cb8ff`                   | `14.00:1` Light / `9.05:1` Dark inline action ink     |
| Ink on Navy                 | `--gdn-ink-on-navy`        | `#ffffff`                   | `#ffffff`                   | Primary masthead & footer typography                  |
| Muted Ink on Navy           | `--gdn-ink-on-navy-muted`  | `#c8d6eb`                   | `#c8d6eb`                   | `9.80:1` AAA on `--gdn-navy`                          |
| Hairline Border on Navy     | `--gdn-border-on-navy`     | `rgba(255, 255, 255, 0.22)` | `rgba(255, 255, 255, 0.24)` | Pillar tab dividers & footer rules on Navy            |
| Support Yellow Fill         | `--gdn-yellow`             | `#ffe500`                   | `#ffe500`                   | `10.97:1` with `--gdn-ink-on-yellow` (`#052962`)      |
| Support Yellow Hover        | `--gdn-yellow-hover`       | `#f3c100`                   | `#ffed4a`                   | Tactile hover shift preserving `> 9:1` contrast       |
| Support Yellow Soft Tint    | `--gdn-yellow-soft`        | `#fff8cc`                   | `rgba(255, 229, 0, 0.15)`   | Subtle highlight callout backing                      |
| Ink on Yellow (Primary)     | `--gdn-ink-on-yellow`      | `#052962`                   | `#052962`                   | Mandatory Guardian Navy ink on Support Yellow         |
| Ink on Yellow (Body Copy)   | `--gdn-ink-on-yellow-dark` | `#121212`                   | `#121212`                   | `15.10:1` AAA high-density appeal body text           |
| Hairline Border             | `--gdn-border`             | `#dcdcdc`                   | `rgba(255, 255, 255, 0.14)` | Column dividers, card edges, and 4-line rules         |
| Strong Control Border       | `--gdn-border-strong`      | `#999999`                   | `rgba(255, 255, 255, 0.3)`  | Form input outlines and secondary button borders      |
| Keyboard Focus Border       | `--gdn-border-focus`       | `#005689`                   | `#ffe500`                   | High-contrast keyboard focus outline                  |
| Error Border                | `--gdn-border-error`       | `#c70000`                   | `#ff6b5b`                   | Invalid input and alert framing                       |

### 2.2 The Ironclad Support Yellow Contrast Law

- **ALWAYS** pair `--gdn-yellow` (`#ffe500`) and `--gdn-yellow-hover` (`#f3c100` / `#ffed4a`) exclusively with `--gdn-ink-on-yellow` (`#052962`, **`10.97:1` AAA**) or `--gdn-ink-on-yellow-dark` (`#121212`, **`15.10:1` AAA**).
- **NEVER** render white text (`#ffffff`) or light-gray icons on `#ffe500`—that combination collapses to **`1.23:1`**, failing every WCAG legibility threshold.

### 2.3 The 5-Pillar Editorial Palette (Source Foundations Tone Ladder)

In `@guardian/source/foundations`, each editorial pillar spans five tonal steps—**Dark (300)**, **Main (400)**, **Bright (500)**, **Pastel (600)**, and **Faded (800)**—so newsrooms never sacrifice text legibility for chromatic identity. Raw display pillar hues like Opinion (`#e05e00`) and Culture (`#a1845c`) excel as `4px` structural bars (`>= 3:1` non-text contrast) but fall below `4.5:1` for small `12px–14px` text on `#ffffff`. This token architecture strictly splits **Bar / Display Hue**, **Accessible Small-Text Ink**, **Soft Tint**, and **Solid Fill + On-Fill Pairings** across both Light and Dark editions:

| Pillar        | Editorial Scope                            | 4px Bar Token (`Light` / `Dark`)                | Small-Text Ink (`Light` / `Dark`)                                       | Soft Tint Token               | Solid Fill & On-Fill Pairing                                                         |
| :------------ | :----------------------------------------- | :---------------------------------------------- | :---------------------------------------------------------------------- | :---------------------------- | :----------------------------------------------------------------------------------- |
| **News**      | Hard news, politics, world, investigations | `--gdn-pillar-news`: `#c70000` / `#ff6b5b`      | `--gdn-pillar-news-ink`: `#ab0613` (`7.6:1`) / `#ff8a7d` (`7.1:1`)      | `--gdn-pillar-news-soft`      | `--gdn-pillar-news-fill` + `--gdn-pillar-news-on-fill` (`6.1:1` / `6.7:1`)           |
| **Opinion**   | Editorials, guest columns, debate, letters | `--gdn-pillar-opinion`: `#e05e00` / `#ff9436`   | `--gdn-pillar-opinion-ink`: `#a64400` (`6.1:1`) / `#ffa95c` (`8.4:1`)   | `--gdn-pillar-opinion-soft`   | `--gdn-pillar-opinion-fill` + `--gdn-pillar-opinion-on-fill` (`6.1:1` / `8.5:1`)     |
| **Sport**     | Football, athletics, live match trackers   | `--gdn-pillar-sport`: `#0084c6` / `#4eb8f0`     | `--gdn-pillar-sport-ink`: `#005689` (`7.8:1`) / `#72c9f7` (`8.2:1`)     | `--gdn-pillar-sport-soft`     | `--gdn-pillar-sport-fill` + `--gdn-pillar-sport-on-fill` (`7.8:1` / `7.9:1`)         |
| **Culture**   | Film, books, music, architecture, stage    | `--gdn-pillar-culture`: `#a1845c` / `#d4b88c`   | `--gdn-pillar-culture-ink`: `#6b5840` (`6.8:1`) / `#e2caa3` (`9.4:1`)   | `--gdn-pillar-culture-soft`   | `--gdn-pillar-culture-fill` + `--gdn-pillar-culture-on-fill` (`6.8:1` / `9.9:1`)     |
| **Lifestyle** | Food, fashion, design, travel, health      | `--gdn-pillar-lifestyle`: `#bb3b80` / `#f080be` | `--gdn-pillar-lifestyle-ink`: `#992663` (`7.1:1`) / `#f69bce` (`7.6:1`) | `--gdn-pillar-lifestyle-soft` | `--gdn-pillar-lifestyle-fill` + `--gdn-pillar-lifestyle-on-fill` (`7.1:1` / `7.8:1`) |

### 2.4 Semantic Wire & Validation Status Tokens

| Status                | Fill / Dot Token                         | Text Ink Token                               | Soft Backing Token    | Role                                                          |
| :-------------------- | :--------------------------------------- | :------------------------------------------- | :-------------------- | :------------------------------------------------------------ |
| **Breaking LIVE**     | `--gdn-live` (`#c70000` / `#ff5943`)     | `--gdn-live-ink` (`#ab0613` / `#ff8a7d`)     | `--gdn-live-soft`     | Breaking newsroom ticker, pulsing wire dot, live blog headers |
| **Confirmed / Saved** | `--gdn-positive` (`#185e36` / `#63d494`) | `--gdn-positive-ink` (`#185e36` / `#7ee0a8`) | `--gdn-positive-soft` | Pledge confirmation receipt, reading-queue saved notice       |
| **Validation Error**  | `--gdn-error` (`#c70000` / `#ff6b5b`)    | `--gdn-error-ink` (`#ab0613` / `#ff8a7d`)    | `--gdn-error-soft`    | Accessible inline `role="alert"` form errors                  |

---

## 3. Broadsheet Typography & CJK Pairing

Guardian Source's proprietary Commercial Type suite (_Guardian Headline_, _Guardian Titlepiece_, _Guardian Text Egyptian_, _Guardian Text Sans_) is clean-room mapped to open-source Google Fonts that preserve optical editorial contrast in Latin while keeping Simplified Chinese sharp and modern:

| Role                   | Token              | Font Stack                                                                                                 | Scale & Typographic Treatment                                                                                                                                                                                 |
| :--------------------- | :----------------- | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Editorial Serif**    | `--gdn-font-serif` | `"Newsreader", "Libre Baskerville", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", Georgia, serif`      | Masthead `30px–48px` (`-0.03em`), A1 Lead `24px–30px` (`1.12` leading via `.gdn-headline`), card headlines `16px–20px`, Most Viewed rank numerals `24px`. Zero legacy Songti fallback for Simplified Chinese. |
| **UI & Utility Sans**  | `--gdn-font-sans`  | `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` | Pillar navigation tabs (`12px–14px` bold), uppercase kickers (`10px–11px`, `0.04em–0.08em` tracking), standfirsts (`13px–14px`), form labels, and supporter pledge controls.                                  |
| **Newsroom Wire Mono** | `--gdn-font-mono`  | `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`                                          | Live GMT timestamps (`14:28 GMT`), edition numbers (`EDITION NO. 14,820`), `FIG. 01` graphic tags, and aligned contribution figures paired with `.gdn-tabular` (`tabular-nums`).                              |

---

## 4. Broadsheet Geometry, Rules & 4-Line Dividers

### 4.1 Radii, Rules & Structural Shadows

| Token                 | Value                                                                    | Structural Assignment                                                                                              |
| :-------------------- | :----------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| `--gdn-radius-none`   | `0px`                                                                    | Broadsheet frontpage cards, live blog dispatch frames, Most Viewed rails, graphic plates, masthead & footer planes |
| `--gdn-radius-sm`     | `4px`                                                                    | Text inputs, search bars, and compact inline badges                                                                |
| `--gdn-radius-md`     | `6px`                                                                    | Structured callout panels and confirmation banners                                                                 |
| `--gdn-radius-pill`   | `9999px`                                                                 | Full-pill `<GdnButton>` controls (Support Yellow, Navy, Pillar, Outline, Ghost) and edition filter chips           |
| `--gdn-rule-hairline` | `1px`                                                                    | Vertical column separators, card borders, and table hairlines                                                      |
| `--gdn-rule-pillar`   | `4px`                                                                    | Top accent bar across every story module and active masthead pillar tab                                            |
| `--gdn-shadow-card`   | `0 1px 2px rgba(18, 18, 18, 0.05)` / `0 2px 8px rgba(0, 0, 0, 0.35)`     | Whisper-subtle lift on editorial plates without blurry SaaS drop shadows                                           |
| `--gdn-shadow-focus`  | `0 0 0 3px rgba(0, 86, 137, 0.32)` / `0 0 0 3px rgba(255, 229, 0, 0.35)` | High-visibility keyboard focus halo across Light and Night Editions                                                |
| `--gdn-shadow-error`  | `0 0 0 3px rgba(199, 0, 0, 0.2)` / `0 0 0 3px rgba(255, 107, 91, 0.28)`  | Immediate validation boundary ring paired with `.gdn-input-error`                                                  |

### 4.2 Signature Divider Patterns

- **4-Line Parallel Hairline Divider (`.gdn-lines-four`)**: Four stacked `1px` horizontal rules spaced `3px` apart (`height: 13px`), directly echoing Guardian Source `<Lines count={4} />`. Place above the primary headline container, between major multi-column sections ("Across the Pillars"), and immediately preceding the Navy footer.
- **Double-Rule Rail Top (`.gdn-rule-double`)**: Crisp dual hairline accent reserved for secondary side rails such as **Most Viewed** and **Key Events**.
- **5-Pillar Spectrum Strip**: A `5`-column horizontal stripe (`#c70000`, `#e05e00`, `#0084c6`, `#a1845c`, `#bb3b80`) crowning both the top masthead and the multi-column Guardian Navy footer.

---

## 5. Component Anatomy & Interaction Contracts

### 5.1 Guardian Navy Masthead & 5-Pillar Navigation Bar

- **Utility Band (`.gdn-masthead-band`)**: Displays live edition date, regional edition switcher (`UK` / `International` / `US` / `Europe`), and saved queue status in `--gdn-ink-on-navy-muted`. Active edition receives a `2px` bottom indicator in `--gdn-yellow`.
- **Masthead Bar (`.gdn-masthead`)**: Houses the clean-room `CivicDispatchMark`, bold editorial nameplate in `--gdn-font-serif`, and the signature Support Yellow full-pill button (`--gdn-yellow` fill + `--gdn-ink-on-yellow` text + arrow icon).
- **5-Pillar Tab Grid (`<nav>`)**: Five equal-width column cells divided by `--gdn-border-on-navy`. Clicking any pillar updates the active `4px` top bar, highlights the active tab background (`rgba(255, 255, 255, 0.1)`), and focuses the frontpage lead package and graphic accent to that pillar.

### 5.2 Lead Package + Editorial Data Graphic Plate

- **12-Column Broadsheet Split**: `8` main columns paired with a `4`-column right rail on desktop (`lg:grid-cols-12`), stacking smoothly to single column at `390px` mobile viewports with `min-w-0` on every grid child and `overflow-x-hidden` on the root shell.
- **Data Graphic Plate**: Sits inside a crisp `--gdn-bg-subtle` well separated by a `1px` hairline (`--gdn-border`), featuring a `FIG. 01` monospace tag, horizontal-only hairline gridlines, a pillar-colored focal bar/target line, direct data labels above each bar, and a clear Data Desk source citation underneath.

### 5.3 Live Breaking-News Blog & Reader Support Appeal

- **Breaking Wire Ticker**: Pairs a solid crimson `LIVE` badge (with `.gdn-live-pulse`) against high-contrast serif lead text and a right-aligned `GMT` monospace stamp.
- **Support Yellow Appeal Box**: Solid `--gdn-yellow` card carrying a `--gdn-navy` pill badge, serif headline in `--gdn-ink-on-yellow`, high-contrast body text in `--gdn-ink-on-yellow-dark`, selectable monthly pledge pills (`£5` / `£10` / `£20`), and a full-width Navy confirmation CTA.
- **Multi-Column Navy Footer**: Closes the broadsheet with a 5-pillar spectrum top rule, 4 editorial link columns (`Pillars`, `Editions`, `About Us`, `Services`) plus an inline Support Yellow appeal column, and a clean London Kings Place colophon line.

---

## 6. WCAG 2.1 AA / AAA Accessibility Verification

Every surface, ink, button, pillar kicker, and focus ring is audited across both Light (`:root`) and Night Edition Dark (`.dark`) modes:

- **Body & Display Prose**: `--gdn-ink` on `--gdn-bg` achieves **`18.73:1`** (Light) and **`16.75:1`** (Dark); card text (`--gdn-ink` on `--gdn-bg-card`) achieves **`18.73:1`** (Light) and **`14.94:1`** (Dark).
- **Muted Metadata & Bylines**: `--gdn-ink-muted` on `--gdn-bg` achieves **`7.00:1`** (Light) and **`7.19:1`** (Dark), comfortably clearing WCAG AA (`4.5:1`) and AAA (`7.0:1`).
- **Masthead & Support CTAs**: `--gdn-ink-on-navy` on `--gdn-navy` achieves **`14.00:1`**; `--gdn-ink-on-yellow` on `--gdn-yellow` achieves **`10.97:1`**.
- **Light / Dark Polarity Separation**: Relative luminance delta between `#ffffff` (`L = 1.000`) and `#12151a` (`L = 0.007`) is **`0.993`**, guaranteeing unmistakable daylight vs. nocturnal reading polarity.
- **Keyboard & Screen Reader Semantics**: All interactive tabs expose `aria-current="page"`, async triggers expose `aria-busy="true"`, invalid fields expose `aria-invalid="true"` + `aria-describedby` linked to `role="alert"` error messaging, and all graphics include descriptive `role="img"` + `aria-label` text.

---

## 7. Composed Newsroom Motion System

| Token / Keyframe                       | Timing & Easing                  | Editorial Purpose                                                                            |
| :------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------- |
| `--gdn-dur-fast`                       | `120ms` (`--gdn-ease-editorial`) | Full-pill hover fill, edition underline, and subtle row highlight                            |
| `--gdn-dur-base`                       | `200ms` (`--gdn-ease-editorial`) | Pillar accent border shift, input focus halo, and toggle switch slide                        |
| `--gdn-dur-reveal` + `gdn-dispatch-in` | `280ms` (`--gdn-ease-editorial`) | Crisp vertical entrance (`6px -> 0px`) for incoming breaking-news wire entries               |
| `gdn-live-pulse`                       | `1800ms` infinite                | Composed crimson heartbeat on `LIVE` breaking wire dots                                      |
| `gdn-spin` / `gdn-shimmer`             | `720ms` / `1500ms`               | Async wire refresh spinners (`.gdn-spinner`) and broadsheet card skeletons (`.gdn-skeleton`) |

All transitions and keyframe animations collapse immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 8. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** place white (`#ffffff`) or light-gray text on `--gdn-yellow` (`#ffe500`); always enforce `--gdn-ink-on-yellow` (`#052962`) or `--gdn-ink-on-yellow-dark` (`#121212`).
- **NEVER** use raw `--gdn-pillar-opinion` (`#e05e00`) or `--gdn-pillar-culture` (`#a1845c`) for small `12px–14px` body or kicker text on white newsprint—always pair text with their accessible `-ink` tokens (`--gdn-pillar-opinion-ink`, `--gdn-pillar-culture-ink`) for `>= 6:1` legibility.
- **NEVER** bloat broadsheet story cards with `20px+` SaaS border radii, heavy blurry drop shadows, neon glow gradients, or frosted-glass blur layers.
- **NEVER** omit the signature 4-line parallel hairline dividers (`.gdn-lines-four`), `4px` pillar bars, or multi-column Guardian Navy footer on full-page editorial surfaces.
- **NEVER** let dark mode flatten into washed-out mid-gray or leave raw Light-mode pillar dark reds/blues unreadable against `#1c2028`.
- **NEVER** ship proprietary Guardian roundels, logos, or Guardian Egyptian / Text Sans binary font files—always use clean-room marks (`CivicDispatchMark`) and open-source web fonts.
- **NEVER** allow Simplified Chinese broadsheet headlines to fall back to Songti serif.
- **NEVER** leak QA metrics, contrast ratios, hex codes, or "clean-room demo" disclaimers into live newsroom product interfaces.
