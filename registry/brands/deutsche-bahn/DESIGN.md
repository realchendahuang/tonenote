# DESIGN.md — Deutsche Bahn UX Railway Wayfinding Design System

> Unofficial clean-room open-source study inspired by the **Deutsche Bahn UX Design System** (`github.com/db-ux-design-system/core-web` & DB Marketing Portal). All routes, timetables, and train emblems belong to the clean-room fictional railway network **EuroRail Express** with zero Deutsche Bahn corporate logos.

---

## 1. Philosophy: Civic Wayfinding Built for Motion

Railway passengers check departure boards while walking briskly across bustling concourses under harsh daylight or midnight station lighting. Public transit UI cannot rely on decorative flourishes — it must communicate **time, delay, track (`Gl.`), and transfer certainty** within half a second:

1. **The Pulse Red Top Accent Bar (`.dbx-pulse-bar`)**: Iconic Pulse Red (`#ec0016`, `--dbx-pulse-bar`) crowns top navigation bars and primary journey headers as a razor-sharp `4px` horizontal beam, establishing instant brand recognition while keeping 92% of the viewport calm, neutral, and scannable.
2. **Cool Station Concourse Canvas + Deep Slate Ink**: Light Mode pairs a cool architectural light-gray concourse (`#f0f3f5`, `--dbx-bg-canvas`) with pure white timetable cards (`#ffffff`, `--dbx-bg-surface`) and deep slate blue-gray ink (`#282d37`, `--dbx-ink`, **`13.4:1`** AAA). Dark Mode shifts to night-station navy slate (`#131821` / `#1c2330`) with luminous Pulse Red (`#ff4d5a`) accents.
3. **Structured Transit Badges (`ICE`, `Gl. 7`, `+4 min`)**: Train categories, platform tracks (`Gl.`), and real-time punctuality deltas occupy dedicated, high-contrast typographic containers locked with `.dbx-tabular` (`tabular-nums`).

---

## 2. Exact Color Architecture (`:root` Daylight Concourse + `.dark` Night Station)

| Semantic Role              | Token (`tokens.css`)                                          | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Wayfinding Role                                                                |
| :------------------------- | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :----------------------------------------------------------------------------- |
| **Station Canvas**         | `--dbx-bg-canvas` / `--dbx-bg`                                | `#f0f3f5`                         | `#131821`                         | Concourse ground behind crisp timetable cards                                  |
| **Timetable Card**         | `--dbx-bg-surface`                                            | `#ffffff`                         | `#1c2330`                         | Departure boards, journey legs, route forms                                    |
| **Elevated / Subtle**      | `--dbx-bg-elevated` / `--dbx-bg-subtle`                       | `#f8fafb` / `#e4e9ed`             | `#252e3f` / `#2a3447`             | Active rows, skeleton placeholders, leg rails                                  |
| **Primary Ink**            | `--dbx-ink`                                                   | `#282d37`                         | `#f4f6f8`                         | Headlines, station names, departure times (`13.4:1` Light / `16.8:1` Dark)     |
| **Secondary Ink**          | `--dbx-ink-secondary`                                         | `#485160`                         | `#cfd6e0`                         | Intermediate stops & coach info (`7.8:1` Light / `12.1:1` Dark)                |
| **Muted Metadata**         | `--dbx-ink-muted`                                             | `#646f80`                         | `#98a4b5`                         | Track footnotes, transfer durations (`4.9:1` Light / `6.7:1` Dark)             |
| **Pulse Red & CTA**        | `--dbx-pulse` / `--dbx-cta-bg` / `--dbx-cta-fg`               | `#ec0016` / `#ec0016` / `#ffffff` | `#ff4d5a` / `#ff4d5a` / `#131821` | Primary action CTAs & active journey pulses (`>= 4.56:1` Light / `6.8:1` Dark) |
| **Pulse AA Text Ink**      | `--dbx-pulse-ink`                                             | `#c50014`                         | `#ff7a84`                         | Inline links, delay warnings, validation alerts (`5.8:1` Light / `6.2:1` Dark) |
| **Platform Badge**         | `--dbx-platform-bg` / `--dbx-platform-fg`                     | `#282d37` / `#ffffff`             | `#f4f6f8` / `#131821`             | Unmistakable high-contrast `Gl. 7` track badges                                |
| **On-Time / Delay / Info** | `--dbx-ontime-ink` / `--dbx-delay-ink` / `--dbx-info-ink`     | `#145c29` / `#b80012` / `#005180` | `#7ae89b` / `#ff8089` / `#89ccf5` | Real-time punctuality badges and construction advisories                       |
| **Borders & Focus**        | `--dbx-border` / `--dbx-border-strong` / `--dbx-border-focus` | `#d2dae0` / `#8792a2` / `#005b96` | `#313d52` / `#53637d` / `#72c2f5` | Civic card borders & double-offset keyboard focus ring                         |

---

## 3. Typography & Timetable Scannability

- **Civic Wayfinding Sans (`--dbx-font-display` & `--dbx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Station names (`Frankfurt (Main) Hbf`, `München Hbf`) render bold (`700`) with open letterforms for instant distance recognition.
- **Timetable & Track Monospace (`--dbx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Paired with `.dbx-tabular` on all 24-hour times (`14:28`), delay deltas (`+4 min`), train identifiers (`ICE 594`), and track badges (`Gl. 7`).

---

## 4. Geometry, Elevation & Civic Motion

- **Wayfinding Radii**: `--dbx-radius-sm` (`4px` — buttons, inputs, platform & delay badges), `--dbx-radius-md` (`8px` — station departure cards, route planner panels), `--dbx-radius-pill` (`9999px` — switch tracks & coach occupancy dots).
- **Clean Structural Shadows**: Crisp hairline `--dbx-border` boundaries supplemented by light `--dbx-shadow-card` and `--dbx-shadow-elevated`.
- **Measured Transit Motion**: `--dbx-dur-fast` (`150ms`), `--dbx-dur-base` (`220ms`), and `--dbx-dur-slide` (`280ms`) along `--dbx-ease-transit` (`cubic-bezier(0.2, 0, 0, 1)`). Journey rows enter via `.dbx-arrive` and collapse completely under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Coverage**: Every button, station search field, filter pill, and switch supports default, hover (`--dbx-pulse-hover` / `--dbx-bg-hover`), active, focus-visible (`--dbx-shadow-focus`), disabled, loading (`<DbxSpinner>` / `<DbxSkeleton>`), and error (`.dbx-input-error` + `--dbx-border-error` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** paint entire dashboards bright red — reserve `#ec0016` for `.dbx-pulse-bar`, primary actions, ICE accents, and delay alerts.
  - **NEVER** render raw `#ec0016` body prose on `#f0f3f5` cool gray without stepping down to `--dbx-pulse-ink` (`#c50014`) for comfortable WCAG AA readability.
  - **NEVER** bury track numbers (`Gl.`) or `+min` delay badges inside unstyled body copy.
  - **NEVER** embed proprietary Deutsche Bahn trademark logos — use clean-room `EuroRailMark` and fictional network _EuroRail Express_.
