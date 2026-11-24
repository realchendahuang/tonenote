# DESIGN.md — Deutsche Bahn UX Railway Wayfinding Design System

> Unofficial clean-room open-source study grounded in the **Deutsche Bahn UX Design System** (`github.com/db-ux-design-system/core-web`, `@db-ux/core-foundations`, `design-system.deutschebahn.com/core-web/`, and `bahn.de`). All routes, timetables, and train emblems belong to the clean-room fictional railway network **EuroRail Express** with zero Deutsche Bahn corporate logos or proprietary DB Screen fonts.

---

## 1. Philosophy: Civic Wayfinding Built for Motion

Railway passengers read departure boards while moving briskly across bright daylight concourses or dimly lit midnight platforms. Public transit UI cannot rely on decorative gradients or ambiguous chrome — it must communicate **scheduled vs. revised time, delay delta (`+min`), track (`Gl.`), platform sector (`A–F`), and transfer safety margin** within half a second:

1. **The 4px Pulse Red Top Accent Beam (`.dbx-pulse-bar`)**: Iconic DB Pulse Red (`#ec0016`, `--dbx-pulse-bar`) crowns top navigation bars (`DbxHeader`) and primary journey cards as a crisp `4px` horizontal beam, delivering instant German railway recognition while keeping over 90% of the viewport calm, high-contrast, and scannable.
2. **Official `@db-ux/core-foundations` Cool Concourse Surface Ladder**: Light Mode pairs Cool Gray 100 (`#f0f3f5`, `--dbx-bg-canvas`) with Pure White timetable cards (`#ffffff`, `--dbx-bg-surface`), `#d7dce1` hairline dividers (`--dbx-border`), and Cool Gray 800 deep slate ink (`#282d37`, `--dbx-ink`, **`12.4:1` AAA** on canvas and **`13.7:1` AAA** on cards). Dark Mode shifts to night-station concourse navy (`#131821` / `#1c2330` / `#252e3f`) with luminous Pulse Red (`#ff4d5a`) CTAs anchored by `#131821` dark ink.
3. **Structured Transit Semantics & Wagenreihung**: Train categories (`ICE`, `IC`, `RE`, `S`), platform tracks (`Gl. 7`, plus struck-through reassignments `Gl. 9` → `Gl. 14`), punctuality pills (`+4 min` / `On time`), 3-bar occupancy meters, and interactive platform sector **Wagenreihung (A–F)** coach formations ensure passengers know exactly where to stand before the train pulls in.
4. **High-Visibility Accessibility Focus (`#257fa8`)**: Official DB UX enforces a distinct `2px` Focus Rail Blue (`--dbx-border-focus: #257fa8`, `--dbx-shadow-focus`) outline across all interactive controls for keyboard and assistive-technology users.

---

## 2. Exact Color Architecture & WCAG AA Contrast Matrix

| Semantic Role         | Token (`tokens.css`)                                          | Light Mode (`:root`)                           | Dark Mode (`.dark`)                             | Contrast & Wayfinding Role                                                |
| :-------------------- | :------------------------------------------------------------ | :--------------------------------------------- | :---------------------------------------------- | :------------------------------------------------------------------------ |
| **Station Canvas**    | `--dbx-bg-canvas` / `--dbx-bg`                                | `#f0f3f5`                                      | `#131821`                                       | Concourse ground behind white timetable cards                             |
| **Timetable Card**    | `--dbx-bg-surface`                                            | `#ffffff`                                      | `#1c2330`                                       | Departure boards, journey cards, fare matrices                            |
| **Elevated / Subtle** | `--dbx-bg-elevated` / `--dbx-bg-subtle`                       | `#f8fafb` / `#e4e9ed`                          | `#252e3f` / `#2c374b`                           | Wagenreihung rails, active drawers, skeleton blocks                       |
| **Hero Banner Band**  | `--dbx-bg-hero` / `--dbx-hero-ink` / `--dbx-hero-muted`       | `#1f2530` / `#ffffff` / `#c8d1dc`              | `#0d1118` / `#f4f6f8` / `#a6b3c6`               | High-speed rail corridor banner (`> 11:1` AAA)                            |
| **Primary Ink**       | `--dbx-ink`                                                   | `#282d37`                                      | `#f4f6f8`                                       | Station titles, clocks, fares (`12.4:1` Light / `16.5:1` Dark)            |
| **Secondary Ink**     | `--dbx-ink-secondary`                                         | `#434c5b`                                      | `#cfd6e0`                                       | Intermediate stops & descriptions (`7.7:1` Light / `12.1:1` Dark)         |
| **Muted Metadata**    | `--dbx-ink-muted`                                             | `#566173`                                      | `#9aa7b8`                                       | Footnotes, transfer durations (`5.4:1` Light / `7.2:1` Dark)              |
| **Pulse Red & CTA**   | `--dbx-pulse` / `--dbx-cta-bg` / `--dbx-cta-fg`               | `#ec0016` / `#ec0016` / `#ffffff`              | `#ff4d5a` / `#ff4d5a` / `#131821`               | Primary search/booking CTAs (`4.56:1` Light / `6.4:1` Dark)               |
| **Pulse AA Ink**      | `--dbx-pulse-ink`                                             | `#c50014`                                      | `#ff828c`                                       | Links, delay highlights, validation alerts (`5.8:1` Light / `6.6:1` Dark) |
| **Platform Badge**    | `--dbx-platform-bg` / `--dbx-platform-fg`                     | `#282d37` / `#ffffff`                          | `#f4f6f8` / `#131821`                           | Unmistakable high-contrast `Gl. 7` track indicators                       |
| **On-Time Semantic**  | `--dbx-ontime` / `--dbx-ontime-ink` / `--dbx-ontime-soft`     | `#006f35` / `#005c2c` / `rgba(0,111,53,0.11)`  | `#4ad976` / `#7ae89b` / `rgba(74,217,118,0.16)` | On-time pills, low occupancy, valid tickets (`> 6.5:1`)                   |
| **Delay / Critical**  | `--dbx-delay` / `--dbx-delay-ink` / `--dbx-delay-soft`        | `#c50014` / `#b30012` / `rgba(236,0,22,0.11)`  | `#ff4d5a` / `#ff858e` / `rgba(255,77,90,0.18)`  | `+min` delay badges & validation error banners                            |
| **Warning Semantic**  | `--dbx-warning` / `--dbx-warning-ink` / `--dbx-warning-soft`  | `#d97706` / `#7d4a00` / `rgba(243,146,0,0.15)` | `#f5b83d` / `#ffd475` / `rgba(245,184,61,0.18)` | Platform reassignment notices & medium occupancy                          |
| **Informational**     | `--dbx-info` / `--dbx-info-ink` / `--dbx-info-soft`           | `#0066a1` / `#005180` / `rgba(0,102,161,0.1)`  | `#59b6f0` / `#89ccf5` / `rgba(89,182,240,0.16)` | Corridor advisories, transfer tips, RE pills                              |
| **Coach Stripes**     | `--dbx-first-class` / `--dbx-bistro`                          | `#d99b00` / `#9b1c2c`                          | `#f5be2e` / `#e05263`                           | 1st Class yellow roof stripe & Bordbistro coach stripe                    |
| **Borders & Focus**   | `--dbx-border` / `--dbx-border-strong` / `--dbx-border-focus` | `#d7dce1` / `#8792a2` / `#257fa8`              | `#313d52` / `#53637d` / `#72c2f5`               | Structural rules & 2px offset accessibility focus halo                    |

---

## 3. Typography & Timetable Scannability

- **Display Headings (`--dbx-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean-room counterpart to **DB Screen Head**, lending crisp geometric-humanist authority to station names, hero headlines, and fare matrices.
- **Wayfinding Body & UI (`--dbx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean-room counterpart to **DB Screen Sans** with open counters for dense multi-column schedules.
- **Timetable & Platform Monospace (`--dbx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — locked with `.dbx-tabular` (`font-variant-numeric: tabular-nums`) on all 24-hour clocks (`14:28`), struck-through revised times, `+min` deltas, `Gl.` tracks, `Wg.` coach numbers, and Euro fares.

---

## 4. Geometry, Components & Civic Motion

- **Wayfinding Radii**: `--dbx-radius-sm` (`4px` — buttons, inputs, platform & delay badges, notification banners), `--dbx-radius-md` (`8px` — departure board cards, route planners, Wagenreihung modules), `--dbx-radius-pill` (`9999px` — switches & timeline dots).
- **Signature DB UX Component Grammar**:
  - `DbxHeader` — Top civic bar anchored by `.dbx-pulse-bar` (`4px` `#ec0016` beam), route navigation tabs, and live CET clock.
  - `DbxCoachSequence` — Interactive **Wagenreihung (Platform Sectors A–F)** diagram displaying 1st Class gold stripe, Bordbistro dining car, Ruhebereich quiet zone, and per-coach occupancy.
  - `DbxNotification` & `DbxInfotext` — Left-bordered semantic callout boxes and inline guidance aligned with `@db-ux/core-components`.
  - `DbxPlatformBadge` — High-contrast `Gl.` badge with optional struck-through `previousPlatform` when tracks are reassigned.
  - `DbxOccupancyMeter` — Iconic 3-bar German passenger load indicator (`Low / Moderate / High`).
- **Measured Transit Motion**: `--dbx-dur-fast` (`150ms`), `--dbx-dur-base` (`220ms`), `--dbx-dur-slide` (`280ms`) along `--dbx-ease-transit` (`cubic-bezier(0.2, 0, 0, 1)`). Zero elastic bounce; collapses under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Coverage**: Every interactive control implements default, hover (`--dbx-pulse-hover` / `--dbx-bg-hover`), active, focus-visible (`--dbx-border-focus` + `--dbx-shadow-focus`), disabled, loading (`<DbxSpinner>` / `<DbxSkeleton>`), and error (`.dbx-input-error` + `--dbx-border-error` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** flood full page backgrounds in bright red — reserve `#ec0016` strictly for `.dbx-pulse-bar`, primary search/reserve actions, ICE badges, and critical delay/track-change alerts.
  - **NEVER** place raw `#ec0016` body text on `#f0f3f5` cool gray without stepping down to `--dbx-pulse-ink` (`#c50014`) to protect WCAG AA contrast (`>= 5.8:1`).
  - **NEVER** hide delayed times or reassigned tracks in plain footnotes — always show struck-through original time/platform beside the highlighted revised value.
  - **NEVER** omit `tabular-nums` (`.dbx-tabular`) on departure clocks, fare tables, or platform badges.
  - **NEVER** embed proprietary Deutsche Bahn trademark logos or DB Screen font binaries — use clean-room `EuroRailMark` and fictional network _EuroRail Express_.
