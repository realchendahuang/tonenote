# DESIGN.md — BBC GEL Broadcast Grid (Clean-Room Specification)

> Unofficial clean-room open-source design study grounded in **BBC Global Experience Language (`github.com/bbc/gel`)** and **BBC World Service Psammead (`github.com/BBC-archive/psammead`)**. Captures global public broadcasting visual discipline: bold News Crimson (`#B80000`) mastheads, high-contrast Broadcast Ink (`#141414`), Sport Yellow (`#FFD230`) signal bands, named cross-screen typographic scale (Canon through Brevier), sharp `0px` multi-column promo grids, and WCAG 2.1 AA+ live wire journalism. All station identifiers, programs, correspondents, and copy belong to the fictional clean-room broadcaster **Meridian Public Broadcasting (子午公共广播)** using open-source Google Fonts (`Public Sans`, `Source Serif 4`, `Noto Sans SC`, `IBM Plex Mono`) with zero BBC trademarks or proprietary Reith font binaries.

---

## 1. Philosophy & Visual Thesis: Public-Service Broadcast Clarity Across Every Screen

Public broadcasting serves millions of readers, listeners, and viewers simultaneously across low-end mobile phones, desktop newsrooms, assistive screen readers, and widescreen studio displays. Unlike trend-driven consumer marketing apps, the GEL visual philosophy treats every layout decision as **public infrastructure**:

1. **Unmistakable Institutional Masthead**: A dark charcoal global bar (`--gel-bg-masthead`: `#141414`) crowned directly above a saturated News Crimson service band (`--gel-crimson`: `#B80000`) announces editorial provenance within 100 milliseconds. Viewers know immediately whether they are reading News (`--gel-crimson`), Sport (`--gel-sport`), World (`--gel-world`), Science (`--gel-science`), or Culture (`--gel-culture`).
2. **Sharp Modular Grid Architecture**: News stories sit in strictly rectangular `0px` containers (`--gel-radius-none`) delineated by crisp `1px` hairlines (`--gel-border`) and `4px` service bars (`--gel-rule-service`). Information hierarchy comes from typographic contrast, grid proportion, and rule weight—never blurred glass, oversized corner radii, or decorative elevation shadows.
3. **Cross-Screen Named Typographic Scale**: Rather than arbitrary pixel tweaks per component, GEL maps semantic editorial roles to named British hot-metal print sizes (**Canon**, **Trafalgar**, **Great Primer**, **Pica**, **Long Primer**, **Brevier**) so headline weight and reading comfort hold consistently from `390px` phones to widescreen newsfronts.
4. **Universal Accessibility as Aesthetic Discipline**: Dual-ring yellow-and-black focus outlines (`--gel-shadow-focus`), explicit error summaries above invalid forms, crisp `>= 6:1` newsprint text contrast, and optional closed captions are built into the first layer of visual polish rather than patched on afterward.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color token in `tokens.css` separates **solid masthead/badge fills** from **surface text inks** so both daylight newsprint (`:root`) and studio control-room dark mode (`.dark`) preserve WCAG 2.1 AA+ clarity without muddying News Crimson or Sport Yellow.

| Semantic Role              | Token (`tokens.css`)                                          | Light (`:root`)                   | Dark (`.dark`)                    | Broadcast Usage                                               |
| :------------------------- | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------ |
| **Base Newsprint**         | `--gel-bg`                                                    | `#ffffff`                         | `#141414`                         | Primary reading plane and masthead body backdrop              |
| **Page Canvas**            | `--gel-bg-canvas`                                             | `#f6f6f6`                         | `#141414`                         | Outer newsfront canvas separating promo grid rows             |
| **Card / Table Surface**   | `--gel-bg-surface`                                            | `#ffffff`                         | `#1e1e1e`                         | Promo cards, rundown tables, live dispatch entries            |
| **Elevated Panel**         | `--gel-bg-elevated`                                           | `#ffffff`                         | `#262626`                         | Floating drawers, audio caption bar, error summary boxes      |
| **Subtle Inset Well**      | `--gel-bg-subtle`                                             | `#ebebeb`                         | `#2c2c2e`                         | Key Points rails, Most Watched index wells, skeletons         |
| **Global Utility Bar**     | `--gel-bg-masthead`                                           | `#141414`                         | `#0c0c0d`                         | Top broadcaster navigation strip and player chrome            |
| **News Crimson Fill**      | `--gel-crimson`                                               | `#b80000`                         | `#b80000`                         | News masthead band, primary CTA, LIVE solid beacon            |
| **Crimson Hover / Active** | `--gel-crimson-hover` / `--gel-crimson-active`                | `#940000` / `#780000`             | `#9e0000` / `#820000`             | Tactile hover/press deepening on solid crimson controls       |
| **Ink on Crimson**         | `--gel-ink-on-crimson`                                        | `#ffffff`                         | `#ffffff`                         | Guaranteed `6.91:1` foreground text on `--gel-crimson`        |
| **Crimson Text Ink**       | `--gel-crimson-ink`                                           | `#b80000`                         | `#ff7878`                         | Inline breaking kickers, active tab labels, live timestamps   |
| **Crimson Soft Surface**   | `--gel-crimson-soft` / `--gel-crimson-ink-soft`               | `#fdf0f0` / `#9e0000`             | `#331616` / `#ff8f8f`             | Breaking ticker well, alert callouts, tinted live tags        |
| **Primary Ink**            | `--gel-ink`                                                   | `#141414`                         | `#f4f5f6`                         | Canon/Trafalgar headlines, lead body copy, form values        |
| **Secondary Ink**          | `--gel-ink-secondary`                                         | `#3f3f42`                         | `#d0d2d6`                         | Story standfirsts, rundown notes, caption transcripts         |
| **Muted Metadata Ink**     | `--gel-ink-muted`                                             | `#545458`                         | `#a8acb3`                         | Bylines, publish timestamps, section kickers, table headers   |
| **Sport Yellow Band**      | `--gel-sport` / `--gel-sport-ink`                             | `#ffd230` / `#141414`             | `#ffd230` / `#141414`             | Sport service banner & high-priority highlights (`12.73:1`)   |
| **Sport Inline Text**      | `--gel-sport-text` / `--gel-sport-soft`                       | `#6e5400` / `#fff9db`             | `#ffd230` / `#2e260c`             | Accessible inline Sport category tags on light/dark cards     |
| **World Teal Accent**      | `--gel-world-ink` / `--gel-world-soft`                        | `#006666` / `#e6f5f5`             | `#4dd4d4` / `#102a2a`             | International desk bars, World Service badges & links         |
| **Science Blue Accent**    | `--gel-science-ink` / `--gel-science-soft`                    | `#0052a5` / `#eaf2fb`             | `#74b8ff` / `#12243b`             | Climate, health & technology coverage channel markers         |
| **Culture Plum Accent**    | `--gel-culture-ink` / `--gel-culture-soft`                    | `#6e2375` / `#f6ecf7`             | `#df9ee6` / `#2a182e`             | Arts, documentary & audio programming identifiers             |
| **Grid Rules & Borders**   | `--gel-border` / `--gel-border-strong`                        | `#dcdce0` / `#8a8a90`             | `#38383d` / `#686870`             | `1px` column hairlines (`border`) & input outlines (`strong`) |
| **Semantic Status Inks**   | `--gel-success-ink` / `--gel-warning-ink` / `--gel-error-ink` | `#0d6832` / `#7d4800` / `#a80000` | `#6ee09c` / `#ffca6b` / `#ff8f8f` | On-air clearance, embargo warnings, validation errors         |
| **Dual Focus Halo**        | `--gel-shadow-focus`                                          | `3px #ffd230 + 5px #141414`       | `3px #141414 + 5px #ffd230`       | High-visibility WCAG keyboard focus on any background         |

---

## 3. Typography & CJK Discipline (Clean-Room Humanist Broadcast Stack)

Proprietary BBC Reith fonts are strictly excluded. This clean-room pack pairs open-source humanist faces with modern CJK sans fallbacks so bilingual Latin and Simplified Chinese broadcasts align cleanly without serif Songti degradation:

- **Editorial Display & Long-Form Serif (`--gel-font-serif`)**: `"Source Serif 4", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", Georgia, serif` — applied via `.gel-headline` (`-0.015em` tracking, `1.16` line-height) for lead newsfront headlines, investigative essays, and live key-point titles. Simplified Chinese glyphs automatically resolve to crisp modern `PingFang SC` / `Noto Sans SC`.
- **Broadcast UI & Service Sans (`--gel-font-sans`)**: `"Public Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — drives masthead navigation, channel tabs, rundown tables, captions, and form controls with wide open counters.
- **Broadcast Timecode & Wire Mono (`--gel-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.gel-tabular` (`font-variant-numeric: tabular-nums`) for `14:32 GMT` dispatches, slot durations (`04:30`), and Most Watched rankings.

| GEL Named Role   | Dimension Token           | Size / Weight  | Leading | Bilingual Usage                                                        |
| :--------------- | :------------------------ | :------------- | :------ | :--------------------------------------------------------------------- |
| **Canon**        | `--gel-size-canon`        | `36px` / `700` | `1.12`  | Lead breaking-news hero headline (`text-wrap: balance`)                |
| **Trafalgar**    | `--gel-size-trafalgar`    | `28px` / `700` | `1.18`  | Section frontpage headers & live event titles                          |
| **Great Primer** | `--gel-size-great-primer` | `20px` / `700` | `1.28`  | Primary story cards, rundown drawer headings                           |
| **Pica**         | `--gel-size-pica`         | `16px` / `600` | `1.45`  | Secondary promo titles, standfirst decks, primary buttons              |
| **Long Primer**  | `--gel-size-long-primer`  | `15px` / `400` | `1.65`  | Body journalism, live wire dispatches, CJK paragraphs (`1.72` optimal) |
| **Brevier**      | `--gel-size-brevier`      | `13px` / `500` | `1.45`  | Timestamps, channel tags, bylines, rundown table metadata              |

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Dual-Band Masthead + Breaking Ticker**: A compact `#141414` (`--gel-bg-masthead`) utility strip sits directly above the `#B80000` (`--gel-crimson`) service banner, followed by horizontal scrolling/wrapping channel navigation (`News`, `Sport`, `World`, `Science`, `Culture`) underlined by a `4px` active bar (`--gel-rule-service`).
2. **Modular 12-Column Newsfront Rhythm**: Lead promos occupy an asymmetric `7:5` or `8:4` split on desktop, transitioning cleanly into 3-column and 4-column secondary story rows separated by `1px` `--gel-border` hairlines and `16px–24px` gutters.
3. **Sharp Geometry Hierarchy**:
   - `--gel-radius-none` (`0px`): Editorial promo cards, mastheads, rundown table frames, live dispatch cards, Key Points boxes.
   - `--gel-radius-xs` (`2px`): LIVE badges, service category pills, compact buttons, form inputs.
   - `--gel-radius-sm` (`4px`): Accessibility toggle switches and media player scrim controls.
4. **390px / 540px Narrow Viewport Safety**: Every root scene shell applies `overflow-x-hidden`, all grid/flex wrappers carry `min-w-0`, channel tabs wrap cleanly without clipping, and multi-column rundown tables wrap in `overflow-x-auto` so timecodes and slot descriptions remain readable on `390px` phones.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Broadcast Primitives (`primitives.tsx`)

- `MeridianMark`: Clean-room three-block frequency monogram (`M·P·B`) — strictly zero BBC trademarks.
- `GelButton`: Variants `crimson` (primary breaking/submit), `solid` (high-contrast charcoal/inverted), `outline` (bordered secondary), `sport` (yellow with `#141414` ink), and `ghost` — complete with `loading` (`<GelSpinner>`), `disabled`, and `.gel-focus`.
- `GelLiveBadge`: High-urgency crimson `LIVE` badge featuring `.gel-live-dot` pulse + tabular timecode.
- `GelServiceTag` & `GelCard`: Channel-keyed `4px` top/left accent bars (`news | sport | world | science | culture`) with crisp `0px` framing.
- `GelTextField`, `GelSwitch`, `GelErrorSummary`, and `GelSkeleton`: Accessible form primitives implementing GEL's left-bar error cue (`.gel-input-error`), `aria-invalid`, `role="alert"`, and skeleton loading tracks.

### Component State Matrix

| Primitive                   | Default                                                                  | Hover                                                   | Active / Focus-Visible                                                                         | Disabled / Loading / Error                                                                    |
| :-------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------ | :--------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| **`GelButton` (`crimson`)** | `--gel-crimson` bg, `--gel-ink-on-crimson` text, `2px` radius            | Deepens to `--gel-crimson-hover` (`120ms`, `.gel-ctrl`) | Deepens to `--gel-crimson-active`; `.gel-focus` renders dual yellow/black `--gel-shadow-focus` | `disabled`: reduced opacity + muted cursor; `loading`: `aria-busy="true"` + `<GelSpinner>`    |
| **`GelButton` (`sport`)**   | `--gel-sport` (`#ffd230`) bg, `--gel-sport-ink` (`#141414`) text         | Darkens border & subtle brightness shift                | Dual focus ring `--gel-shadow-focus`                                                           | Maintains `#141414` foreground ink at all times                                               |
| **`GelTextField`**          | `--gel-bg-surface`, `1px` `--gel-border-strong`, `2px` radius            | Border deepens toward `--gel-ink`                       | `.gel-focus` applies high-visibility `--gel-shadow-focus`                                      | `.gel-input-error` adds `3px` left `--gel-error` bar + `aria-invalid="true"` + `role="alert"` |
| **`GelCard`**               | `--gel-bg-surface`, `1px` `--gel-border`, `0px` radius, `4px` accent bar | Headline underlines crisply; zero bouncy card lift      | Focusable promo triggers apply `--gel-shadow-focus`                                            | Supports `<GelSkeleton>` blocks during wire hydration                                         |

### Broadcast Motion Choreography

| Token / Animation                      | Timing & Curve                 | Broadcast Role                                                           |
| :------------------------------------- | :----------------------------- | :----------------------------------------------------------------------- |
| `--gel-dur-fast`                       | `120ms` `--gel-ease-broadcast` | Tab underline cuts, button hover fills, rundown row selection            |
| `--gel-dur-base`                       | `200ms` `--gel-ease-broadcast` | Dual-ring focus transition, accessibility switch toggles, filter updates |
| `--gel-dur-reveal` + `gel-dispatch-in` | `240ms` `--gel-ease-broadcast` | Incoming live correspondent wire dispatch entry                          |
| `gel-live-pulse`                       | `1600ms` infinite              | Steady LIVE broadcast status dot heartbeat                               |
| `gel-spin` / `gel-shimmer`             | `720ms` / `1400ms`             | Async wire sync spinner and newsfront loading skeletons                  |

All transitions and animations collapse to `0.01ms` automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pairing in both `:root` (Light Newsprint) and `.dark` (Studio Control Room) is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text, `>= 3:1` for UI graphics):

- **Newsprint & Studio Text**:
  - Light: `--gel-ink` (`#141414`) on `#FFFFFF` = **`18.42:1`** (AAA), on `#F6F6F6` = **`17.05:1`**; `--gel-ink-secondary` (`#3F3F42`) on `#FFFFFF` = **`10.49:1`**; `--gel-ink-muted` (`#545458`) on `#EBEBEB` = **`6.32:1`** (AA+).
  - Dark: `--gel-ink` (`#F4F5F6`) on `#1E1E1E` = **`15.27:1`** (AAA), on `#141414` = **`16.88:1`**; `--gel-ink-secondary` (`#D0D2D6`) on `#1E1E1E` = **`11.01:1`**; `--gel-ink-muted` (`#A8ACB3`) on `#262626` = **`6.64:1`** (AA+).
- **News Crimson Dual-Polarity Rule**:
  - Solid fills (`--gel-crimson` `#B80000` with `--gel-ink-on-crimson` `#FFFFFF`) achieve **`6.91:1`** (AA+) in both modes; hover (`#940000` / `#9E0000`) reaches **`9.30:1`** / **`8.56:1`**.
  - Inline crimson text switches from `#B80000` in Light (**`6.91:1`** on `#FFFFFF`, **`6.40:1`** on `#F6F6F6`) to luminous `--gel-crimson-ink` `#FF7878` in Dark (**`6.52:1`** on `#1E1E1E`) and `#FF8F8F` on `--gel-crimson-soft` `#331616` (**`7.56:1`**).
- **Sport Yellow & Channel Inks**:
  - `--gel-sport-ink` (`#141414`) on `--gel-sport` (`#FFD230`) yields **`12.73:1`** (AAA). Inline Sport labels use `--gel-sport-text` (`#6E5400` on white = **`7.16:1`**; `#FFD230` on `#1E1E1E` = **`11.52:1`**).
  - Channel inks clear AA comfortably in both modes: World (`6.79:1` L / `9.28:1` D), Science (`7.64:1` L / `7.97:1` D), Culture (`9.72:1` L / `8.07:1` D).
- **Semantic Status Badges**: Success (`6.37:1` L / `9.31:1` D), Warning (`6.99:1` L / `10.39:1` D), Error (`7.09:1` L / `7.56:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text (`#FFFFFF`) on `--gel-sport` (`#FFD230`) — always use `--gel-sport-ink` (`#141414`).
2. **NEVER** use raw Light-mode `#B80000` for small inline text on `#141414` / `#1E1E1E` dark surfaces — always consume `--gel-crimson-ink` (`#FF7878`) in dark mode.
3. **NEVER** round broadcast newsfront promo cards to `16px–24px` consumer pills or float them with diffused SaaS drop shadows — keep editorial frames strictly `0px` (`--gel-radius-none`) with `1px` hairlines and `4px` service bars.
4. **NEVER** hide or strip keyboard focus outlines — preserve the dual-ring high-visibility `--gel-shadow-focus` across all interactive controls.
5. **NEVER** embed proprietary BBC trademarks, BBC block logos, or BBC Reith font binaries — ship clean-room `MeridianMark` branding and open-source web fonts only.
6. **NEVER** let Simplified Chinese headlines fall back to Songti serif — always route CJK characters through `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`.
7. **NEVER** allow newsroom rundown tables or breaking ticker strips to cause horizontal page scroll at `390px` — isolate horizontal table scroll strictly inside `overflow-x-auto`.
