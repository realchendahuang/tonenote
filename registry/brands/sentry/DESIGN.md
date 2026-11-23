# DESIGN.md — Sentry Observability & Stacktrace Design System (Full Spec)

> Unofficial clean-room study inspired by **Sentry's open-source application monitoring UI** (`getsentry/sentry` and `sentry.io`). Captures the unmistakable Deep Plum-Violet (`#362d59` / `#2c2447`) persistent navigation rail paired with a clean `#faf9fb` / `#ffffff` diagnostic workspace (`#161221` / `#1f1a2e` Dark), vivid Iris Purple (`#6c5fc7` / `#9c8df2`) primary controls, and Flame Coral (`#e03e2f` / `#ff6b5e`) error emphasis. Uses the clean-room entity **FaultWatch APM (哨兵排障台)** with zero proprietary Sentry logos.

---

## 1. Philosophy: Calm Chrome, Unmissable Signal

On-call debugging fails when every panel screams at once. Sentry's visual architecture solves information overload through **three strict spatial layers**:

1. **Deep Plum-Violet Anchor Rail (`#362d59` → `#2c2447`)**: A grounded, low-glare plum sidebar anchors global project navigation in both Light and Dark themes. It gives the workspace unmistakable brand personality without competing with source code or exception tables.
2. **Clean Paper / Dark Plum Diagnostic Canvas**: The working pane stays neutral (`#faf9fb` canvas with `#ffffff` cards in Light; `#161221` canvas with `#1f1a2e` cards in Dark) so stacktraces, HTTP headers, and release diffs read effortlessly for hours.
3. **Surgical Semantic Accents**: **Iris Purple (`#6c5fc7` / `#9c8df2`)** owns primary triage actions and interactive focus, while **Flame Coral (`#e03e2f` / `#ff6b5e`)** is reserved strictly for fatal/error badges, crash spikes, offending stack lines, and form validation errors.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role           | Token (`tokens.css`)                   | Light Mode (`:root`)  | Dark Mode (`.dark`)        | Diagnostic Usage                                    |
| :---------------------- | :------------------------------------- | :-------------------- | :------------------------- | :-------------------------------------------------- |
| **Navigation Rail**     | `--snt-rail-bg` / `--snt-rail-bg-deep` | `#362d59` / `#2c2447` | `#231c3a` / `#1a152c`      | Persistent sidebar chrome & mobile top rail         |
| **Workspace Canvas**    | `--snt-bg-canvas` / `--snt-bg`         | `#faf9fb`             | `#161221`                  | Primary backdrop behind issue tables & cards        |
| **Card Surface**        | `--snt-bg-card` / `--snt-bg-elevated`  | `#ffffff`             | `#1f1a2e` / `#27213a`      | Issue stream rows, stacktrace panels, alert forms   |
| **Subtle Well / Code**  | `--snt-bg-subtle` / `--snt-bg-code`    | `#f2eff8` / `#f7f5fc` | `#2a243e` / `#181426`      | Query chips, tag pairs, collapsed source frames     |
| **Offending Code Row**  | `--snt-bg-code-highlight`              | `#fef0ee`             | `rgba(255, 107, 94, 0.18)` | Exact crashing source line inside expanded frame    |
| **Iris Purple Primary** | `--snt-iris` / `--snt-iris-hover`      | `#6c5fc7` / `#584bb3` | `#9c8df2` / `#b1a4f7`      | Resolve CTAs, active tabs, selected SDK pills       |
| **Ink on Iris**         | `--snt-ink-on-iris`                    | `#ffffff`             | `#161221`                  | Guaranteed high contrast on Iris CTA fills          |
| **Content Ink**         | `--snt-ink` / `--snt-ink-secondary`    | `#2b2238` / `#544b66` | `#f3f1f8` / `#cbc5dc`      | Exception types, stack frames, prose                |
| **Muted Metadata Ink**  | `--snt-ink-muted`                      | `#756c87`             | `#9a92b0`                  | Relative timestamps, line numbers, file paths       |
| **Flame Coral Error**   | `--snt-error` / `--snt-error-ink`      | `#e03e2f` / `#b9261a` | `#ff6b5e` / `#ffa097`      | `FATAL` / `ERROR` badges, crash spikes, form errors |
| **Amber Warning**       | `--snt-warning` / `--snt-warning-ink`  | `#d97706` / `#924e04` | `#f5b942` / `#fcd479`      | `WARN` breadcrumbs, latency regression alerts       |
| **Release Success**     | `--snt-success` / `--snt-success-ink`  | `#1b8a5a` / `#116641` | `#45c88c` / `#82e3b5`      | Resolved status, `99.9%+` crash-free releases       |
| **Trace Info**          | `--snt-info` / `--snt-info-ink`        | `#2f74c0` / `#1f5591` | `#6cb4ff` / `#a2d0ff`      | HTTP/query breadcrumbs and informational spans      |

### Contrast Invariants

- Light Iris buttons pair `#ffffff` (`--snt-ink-on-iris`) on `#6c5fc7` (`--snt-iris`) at `4.95:1` AA+.
- Dark Iris buttons switch `--snt-ink-on-iris` to `#161221` on `#9c8df2` (`7.3:1` AAA) so lifted lavender never washes out white labels.
- Deep Plum navigation links pair `#f5f3fa` (`--snt-rail-ink`) on `#362d59` (`11.2:1` AAA).

---

## 3. Typography & Code-First Hierarchy

- **Display Stack (`--snt-font-display`)**: `"Rubik", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Rubik's subtly rounded geometric terminals mirror Sentry's open-source UI headings while maintaining crisp engineering authority.
- **UI Body Stack (`--snt-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — keeps dense issue lists, tag badges, and breadcrumb descriptions sharp at `12px–14px`.
- **Diagnostic Code Stack (`--snt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — mandatory for exception class names (`TypeError`, `TimeoutError`), stacktrace file paths, line numbers, commit hashes, and DSN strings.
- **Tabular Metrics (`.snt-tabular`)**: Every event count (`14.2k`), affected user total (`892`), crash-free rate (`99.84%`), and stack line number enforces `font-variant-numeric: tabular-nums`.

---

## 4. Compact Technical Radii & Borders

- `--snt-radius-xs`: **`4px`** — exception level badges (`ERROR`, `FATAL`), inline tag chips, stack line pills
- `--snt-radius-sm`: **`6px`** — buttons, query inputs, dropdown selects, stacktrace frame accordions
- `--snt-radius-md`: **`8px`** — cards, breadcrumb timeline containers, alert rule panels
- `--snt-radius-lg`: **`12px`** — hero debugger preview frame and feature summary cards
- `--snt-radius-pill`: **`9999px`** — status indicators, live ingestion badges, toggle switches

Borders rely on crisp `1px` plum-tinted hairlines (`--snt-border` and `--snt-border-strong`) rather than heavy drop shadows, preserving scannability inside high-density lists.

---

## 5. Motion Choreography & Engineering Restraint

| Token             | Value                              | Role                                                     |
| :---------------- | :--------------------------------- | :------------------------------------------------------- |
| `--snt-dur-snap`  | `120ms cubic-bezier(0.2, 0, 0, 1)` | Button press (`scale(0.985)`), filter toggle, focus ring |
| `--snt-dur-frame` | `200ms cubic-bezier(0.2, 0, 0, 1)` | Stacktrace frame source reveal (`.snt-frame-in`)         |
| `--snt-dur-panel` | `260ms ease-in-out`                | Bulk action bar & DSN rotation feedback                  |

Live ingestion indicators use a subtle `2.2s` pulse (`.snt-pulse`), while spinners (`.snt-spinner`) and loading skeletons (`.snt-skeleton`) collapse under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature Diagnostic Components

1. **Deep Plum Rail (`.snt-rail-surface`)**: Fixed-width left sidebar on desktop (`220px`) that collapses cleanly to a compact top header + horizontal scrollable tab bar on `390px` viewports.
2. **Interactive Stacktrace Frames**: Each frame header surfaces filename, function name, line/column number, and `In-App` badge. Expanding reveals surrounding source code with `--snt-bg-code-highlight` and a `3px` `--snt-error` left rail marking the crashing line.
3. **Crash-Free & Event Sparklines (`SentrySparkline`)**: Crisp inline SVG polyline/area micro-charts showing 24h event spikes in `--snt-iris` or `--snt-error` and release stability in `--snt-success`.
4. **Breadcrumb Timeline**: Chronological trail of `http`, `ui.click`, `query`, `console`, and `error` events leading up to the crash, filterable in real time.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** turn the main light-mode workspace into a solid purple gradient — keep the Deep Plum-Violet (`#362d59`) disciplined inside the navigation rail and hero accents.
- **NEVER** render white text on `#9c8df2` in Dark Mode; always use `--snt-ink-on-iris` (`#161221`) for dark primary Iris buttons.
- **NEVER** use decorative `24px–32px` toy-like corners on stacktrace cards or query inputs — stick to crisp `4px–8px` technical radii.
- **NEVER** obscure exception names or stack line numbers with proportional fonts or missing `tabular-nums`.
- **NEVER** embed proprietary Sentry logos or trademarks; always represent the system with clean-room marks (`FaultWatchMark`).
