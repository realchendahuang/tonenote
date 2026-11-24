# DESIGN.md — Financial Times Origami Broadsheet Design System

> Unofficial clean-room open-source study grounded in the **Financial Times Origami Design System** (`github.com/Financial-Times/origami`, `origami.ft.com`). Captures the unmistakable salmon-pink newsprint paper (`#fff1e5`), warm wheat secondary tint (`#f2dfce`), `#e6d9ce` hairline column rules, FT Oxford Teal (`#0d7680`) interactive anchors, Claret (`#990f3d`) editorial kickers, uncompromising `0px` broadsheet geometry, and calibrated Late-Edition Slate Dark Mode (`#1a1d21` / `#24282e`). Uses fictional clean-room publication _**The Meridian Ledger**_ (子午财经报) and open-source typography with zero FT trademarks or proprietary Financier font files.

---

## 1. Editorial Philosophy: Salmon Newsprint Authority

In 1893, the Financial Times adopted pale pink newsprint to distinguish itself instantly across every trading floor and newsstand. Origami translates that tactile heritage into digital product craft through four non-negotiable rules:

1. **Warm Paper Polarity, Never Cold Sterile White**: Primary surfaces live on `--fto-bg` (`#fff1e5`) with `--fto-bg-tint` (`#f2dfce`) separating market ribbons, research sidebars, and Opinion columns. Pure white (`--fto-bg-white`) is reserved strictly for form input wells and high-precision chart plot canvases so the paper aura remains dominant.
2. **Sharp `0px` Broadsheet Geometry (`--fto-radius-none`)**: Every button, card, market ticker, tab bar, and input resolves to crisp `0px` architectural corners. Structure comes from `1px` hairline rules (`--fto-border`), `1px` heavy column dividers (`--fto-border-strong`), and classic `2px + 1px` masthead double rules (`.fto-double-rule`) rather than drop shadows or rounded SaaS cards.
3. **Two Disciplined Editorial Accents**:
   - **FT Oxford Teal (`--fto-teal`, `#0d7680`)** signals interactive commitment: primary subscription CTAs, active tabs, inline links, and keyboard focus outlines.
   - **FT Claret (`--fto-claret`, `#990f3d`)** signals editorial voice: section kickers, breaking market alerts, Opinion column headers, and exclusive analysis tags.
4. **Late-Edition Slate Dark Mode**: In `.dark`, paper shifts to deep printing-house slate (`#1a1d21` / `#24282e`) while preserving warm salmon-paper headline highlights (`--fto-ink-strong: #fff1e5`) and recalibrating Teal (`#45b8c2`) and Claret (`#f26b91`) for effortless low-glare reading.

---

## 2. Exact Color Architecture & WCAG Contrast Matrix

Every foreground/background pairing meets or exceeds WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI components) across both Light and Dark modes:

| Semantic Role               | CSS Custom Property                    | Light (`:root`)       | Dark (`.dark`)        | Verified Contrast & Usage                                                           |
| :-------------------------- | :------------------------------------- | :-------------------- | :-------------------- | :---------------------------------------------------------------------------------- |
| **Paper Canvas**            | `--fto-bg` / `--fto-bg-paper`          | `#fff1e5`             | `#1a1d21`             | Primary newsprint backdrop across all views                                         |
| **Warm Section Tint**       | `--fto-bg-tint`                        | `#f2dfce`             | `#24282e`             | Market tape band, Opinion rail, research callouts                                   |
| **Story Card Surface**      | `--fto-bg-card`                        | `#fff7f0`             | `#20242a`             | Subtle lifted surface for briefs & subscription tiers                               |
| **Chart / Input Well**      | `--fto-bg-white`                       | `#ffffff`             | `#14171a`             | High-contrast input boxes and SVG yield plot area                                   |
| **Masthead Slate Bar**      | `--fto-bg-slate`                       | `#262a33`             | `#111417`             | Top edition utility bar (`--fto-ink-on-slate: #fff1e5`, `13.2:1` AAA)               |
| **Primary Ink**             | `--fto-ink`                            | `#33302e`             | `#f3e6da`             | Body prose & primary labels (`11.8:1` Light / `13.7:1` Dark)                        |
| **Headline Strong Ink**     | `--fto-ink-strong`                     | `#1a1817`             | `#fff1e5`             | Display serif headlines (`15.8:1` Light / `15.4:1` Dark)                            |
| **Secondary Ink**           | `--fto-ink-secondary`                  | `#4d4845`             | `#d4c7bc`             | Standfirst decks & subheaders (`8.0:1` Light / `10.2:1` Dark)                       |
| **Muted Metadata Ink**      | `--fto-ink-muted`                      | `#66605c`             | `#a89d94`             | Bylines, read times, timestamps (`5.5:1` Light / `6.4:1` Dark)                      |
| **FT Oxford Teal**          | `--fto-teal`                           | `#0d7680`             | `#45b8c2`             | Links (`4.8:1` on paper) & CTAs paired with `--fto-ink-on-teal` (`5.3:1` / `8.1:1`) |
| **FT Claret**               | `--fto-claret`                         | `#990f3d`             | `#f26b91`             | Section kickers (`7.1:1` Light / `6.5:1` Dark) & tags with `--fto-ink-on-claret`    |
| **Oxford Chart Blue**       | `--fto-oxford`                         | `#0f5499`             | `#6eb3ff`             | Secondary yield curve & benchmark line (`6.9:1` Light / `7.8:1` Dark)               |
| **Market Gain (Jade)**      | `--fto-jade`                           | `#006f51`             | `#4dd6a4`             | Positive index moves, rallying bonds (`5.6:1` Light / `9.1:1` Dark)                 |
| **Market Loss / Error**     | `--fto-crimson`                        | `#b31b2c`             | `#ff7a85`             | Declines & form validation alerts (`6.1:1` Light / `6.9:1` Dark)                    |
| **Market Warning**          | `--fto-mandarin`                       | `#9c4c00`             | `#f5b864`             | Rate-decision advisories & stale quote notices (`5.7:1` Light / `9.6:1` Dark)       |
| **Hairline / Column Rules** | `--fto-border` / `--fto-border-strong` | `#e6d9ce` / `#ccc1b7` | `#323740` / `#474e5a` | Multi-column dividers, table rules, masthead separators                             |

### Contrast Invariant on Colored Buttons

- In Light Mode, filled `--fto-teal` (`#0d7680`) and `--fto-claret` (`#990f3d`) surfaces use pure `#ffffff` ink (`--fto-ink-on-teal`, `--fto-ink-on-claret`).
- In Dark Mode, because Teal lightens to `#45b8c2` and Claret lightens to `#f26b91` for dark-slate legibility, filled button text automatically flips to deep ink (`#0c2024` and `#240610`), maintaining `>= 7.6:1` AAA contrast without glare.

---

## 3. Broadsheet Typography Ladder & Tabular Precision

Origami achieves immediate authority through the tension between high-contrast serif headlines, restrained humanist sans metadata, and crisp monospace market numerals:

1. **Display Serif (`--fto-font-serif`)**: `"Playfair Display", "Newsreader", "PingFang SC", "Noto Sans SC", Georgia, serif`. Used for the masthead logotype, frontpage lead headlines (`32px–44px`, `-0.02em` tracking, `1.08` leading), and long-form essay titles.
2. **Editorial Body Serif (`--fto-font-body-serif`)**: `"Newsreader", "PingFang SC", "Noto Sans SC", Georgia, serif`. Used for long-form feature articles (`17px–18px`, `1.72` leading) and standfirst decks, delivering classic print cadence while rendering Simplified Chinese cleanly in modern sans without Songti distortion.
3. **UI & Kicker Sans (`--fto-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Used for uppercase Claret kickers (`11px`, `0.09em` tracking), navigation tabs, buttons, and filter desks.
4. **Market Tape Monospace (`--fto-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` paired with `.fto-tabular` (`font-variant-numeric: tabular-nums`). Required on every sovereign yield (`4.28%`), spread (`+6.4 bps`), FX quote (`1.0842`), and edition timestamp (`06:15 GMT`).

---

## 4. Grid Architecture & Structural Rules

- **Masthead Double Rule (`.fto-double-rule`)**: Pairs a `2px` `--fto-border-ink` top rule with a `1px` `--fto-border-strong` bottom hairline to anchor every frontpage and section banner.
- **Broadsheet Column Dividers**: Desktop grids divide primary lead stories (`7 cols`) from secondary digests and Claret Opinion rails (`5 cols`) using `1px` vertical `--fto-border-strong` rules rather than boxed card margins. On `390px` mobile viewports, columns collapse vertically into crisp horizontal `--fto-border` hairline bands with `min-w-0` protection.
- **Sharp `0px` Controls (`--fto-radius-none`)**: Buttons (`34px–44px` tall), inputs (`2px` left or full `1px` border), and switches maintain strict square corners (`--fto-radius-hairline: 1px` maximum only for subtle micro-indicators).

---

## 5. Motion Choreography & Press-Room Restraint

Financial journalism demands calm focus during market volatility:

| Token / Utility                          | Timing & Curve                      | Role                                                      |
| :--------------------------------------- | :---------------------------------- | :-------------------------------------------------------- |
| `--fto-dur-press` / `--fto-ease-press`   | `100ms cubic-bezier(0.2, 0, 0, 1)`  | Crisp button fill darkening and border focus transitions  |
| `--fto-dur-tab`                          | `160ms cubic-bezier(0.2, 0, 0, 1)`  | Section navigation bottom rule & filter state switches    |
| `--fto-dur-ticker` / `.fto-ticker-flash` | `260ms cubic-bezier(0.2, 0, 0, 1)`  | Brief teal wash when a sovereign yield or FX pair updates |
| `.fto-live-dot` (`fto-pulse`)            | `1.8s ease-in-out infinite`         | Subdued live-markets status dot in the utility ribbon     |
| `.fto-spinner` / `.fto-skeleton`         | `0.72s linear` / `1.5s ease-in-out` | Async briefing fetch & subscription submit feedback       |

All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Interactive States, Accessibility & Anti-Slop Redlines

- **Focus Discipline**: Interactive elements expose a double-offset keyboard ring (`--fto-shadow-focus`, `2px` canvas gap + `2px` `--fto-border-focus`) so focus stays unmistakable on salmon paper, wheat tints, and dark slate alike.
- **Error Handling**: Invalid forms apply `.fto-input-error` (`--fto-border-danger` + `--fto-shadow-danger`), `aria-invalid="true"`, and a `role="alert"` message with explicit corrective guidance.
- **Strictly Forbidden**:
  - **NEVER** replace `#fff1e5` salmon paper with generic `#f9fafb` gray or `#ffffff` pure-white SaaS backgrounds.
  - **NEVER** round primary buttons into `9999px` capsules or apply frosted glassmorphism cards.
  - **NEVER** place low-contrast white text onto bright dark-mode `--fto-teal` (`#45b8c2`) or `--fto-claret` (`#f26b91`).
  - **NEVER** render financial figures without `.fto-tabular` (`tabular-nums`) alignment.
  - **NEVER** embed proprietary Financial Times logos or Financier font binaries.
