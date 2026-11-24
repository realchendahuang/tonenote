# DESIGN.md — Sentry Observability & Stacktrace Design System (Full Spec)

> Unofficial clean-room study inspired by **Sentry's open-source application monitoring UI** (`github.com/getsentry/sentry`, `sentry.io`, and `docs.sentry.io`). Captures the unmistakable Deep Plum-Violet (`#362d59` / `#2c2447`) persistent navigation rail paired with a clean `#faf9fb` / `#ffffff` diagnostic workspace (`#161221` / `#1f1a2e` Dark), vivid Iris Purple (`#6c5fc7` / `#9c8df2`) primary controls, and Flame Coral (`#e03e2f` / `#ff6b5e`) error emphasis. Uses the clean-room entity **FaultWatch APM (哨兵排障台)** with zero proprietary Sentry logos.

---

## 1. Philosophy: Calm Chrome, Unmissable Signal

On-call debugging fails when every panel screams at once. Sentry's visual architecture solves information overload through **three strict spatial layers**:

1. **Deep Plum-Violet Anchor Rail (`#362d59` → `#2c2447`)**: A grounded, low-glare plum sidebar (`.snt-rail-surface`) anchors global project navigation in both Light and Dark themes. It gives the workspace unmistakable brand personality without competing with source code or exception tables.
2. **Clean Paper / Dark Plum Diagnostic Canvas**: The working pane stays calm and lightly plum-tinted (`--snt-bg` / `--snt-bg-canvas` `#faf9fb` with `--snt-bg-card` `#ffffff` in Light; `#161221` canvas with `#1f1a2e` cards and `#27213a` elevated surfaces in Dark) so stacktraces, HTTP headers, and release diffs read effortlessly for hours.
3. **Surgical Semantic Accents**: **Iris Purple (`--snt-iris` `#6c5fc7` Light / `#9c8df2` Dark)** owns primary triage actions and interactive focus, while **Flame Coral (`--snt-error` `#e03e2f` / `#ff6b5e`)** is reserved strictly for fatal/error badges, crash spikes, offending stack lines, and form validation errors.

---

## 2. Complete Color & Surface Token Map (`:root` + `.dark`)

| Semantic Role                 | Token (`tokens.css`)                                         | Light (`:root`)                                  | Dark (`.dark`)                                      | Diagnostic Usage                                        |
| :---------------------------- | :----------------------------------------------------------- | :----------------------------------------------- | :-------------------------------------------------- | :------------------------------------------------------ |
| **Navigation Rail Gradient**  | `--snt-rail-bg` / `--snt-rail-bg-deep`                       | `#362d59` / `#2c2447`                            | `#231c3a` / `#1a152c`                               | Persistent sidebar chrome & top navigation bar          |
| **Rail Interactive States**   | `--snt-rail-hover` / `--snt-rail-active`                     | `#453a6e` / `#544785`                            | `#31284f` / `#413569`                               | Hovered & active sidebar route capsules                 |
| **Rail Typography & Divider** | `--snt-rail-ink` / `--snt-rail-muted` / `--snt-rail-border`  | `#f5f3fa` / `#bdb3d9` / `rgba(255,255,255,0.12)` | `#f5f3fa` / `#b0a6cf` / `rgba(255,255,255,0.1)`     | Rail labels, icons, org captions, subtle dividers       |
| **Workspace Canvas**          | `--snt-bg` / `--snt-bg-canvas`                               | `#faf9fb`                                        | `#161221`                                           | Primary backdrop behind issue tables & cards            |
| **Card & Elevated Surface**   | `--snt-bg-card` / `--snt-bg-elevated`                        | `#ffffff` / `#ffffff`                            | `#1f1a2e` / `#27213a`                               | Issue stream rows, stacktrace panels, popovers          |
| **Subtle & Hover Surfaces**   | `--snt-bg-subtle` / `--snt-bg-hover`                         | `#f2eff8` / `#ebe7f5`                            | `#2a243e` / `#332c4b`                               | Query chips, tag pairs, interactive row hover           |
| **Code & Offending Row**      | `--snt-bg-code` / `--snt-bg-code-highlight`                  | `#f7f5fc` / `#fef0ee`                            | `#181426` / `rgba(255,107,94,0.18)`                 | Stacktrace code wells & exact crashing source line      |
| **Iris Purple Primary CTA**   | `--snt-iris` / `--snt-iris-hover` / `--snt-iris-active`      | `#6c5fc7` / `#584bb3` / `#473b9c`                | `#9c8df2` / `#b1a4f7` / `#8473e8`                   | Resolve CTAs, active tabs, selected SDK pills           |
| **Iris Soft & Inline Ink**    | `--snt-iris-soft` / `--snt-iris-ink` / `--snt-ink-on-iris`   | `#eeebfa` / `#4e41a8` / `#ffffff`                | `rgba(156,141,242,0.18)` / `#c6bcff` / `#161221`    | Release pills, inline accent text, primary button label |
| **Content Ink Hierarchy**     | `--snt-ink` / `--snt-ink-secondary` / `--snt-ink-muted`      | `#2b2238` / `#544b66` / `#635b75`                | `#f3f1f8` / `#cbc5dc` / `#a69ebd`                   | Exception types, body prose, timestamps & paths         |
| **Structural Hairlines**      | `--snt-border` / `--snt-border-strong`                       | `#e1dce9` / `#c8bfd9`                            | `rgba(225,220,233,0.13)` / `rgba(225,220,233,0.25)` | 1px card borders, stack frame seams, input frames       |
| **Focus & Danger Borders**    | `--snt-border-focus` / `--snt-border-danger`                 | `#6c5fc7` / `rgba(224,62,47,0.48)`               | `#9c8df2` / `rgba(255,107,94,0.52)`                 | Active keyboard focus ring & invalid field outline      |
| **Flame Coral Error**         | `--snt-error` / `--snt-error-soft` / `--snt-error-ink`       | `#e03e2f` / `#fdeceb` / `#b9261a`                | `#ff6b5e` / `rgba(255,107,94,0.18)` / `#ffa097`     | `FATAL` / `ERROR` badges, crash spikes, form alerts     |
| **Amber Warning**             | `--snt-warning` / `--snt-warning-soft` / `--snt-warning-ink` | `#d97706` / `#fef5e3` / `#924e04`                | `#f5b942` / `rgba(245,185,66,0.16)` / `#fcd479`     | `WARN` breadcrumbs, latency regression notices          |
| **Release Success**           | `--snt-success` / `--snt-success-soft` / `--snt-success-ink` | `#1b8a5a` / `#e6f7ef` / `#116641`                | `#45c88c` / `rgba(69,200,140,0.16)` / `#82e3b5`     | Resolved status, `99.9%+` crash-free releases           |
| **Trace Info**                | `--snt-info` / `--snt-info-soft` / `--snt-info-ink`          | `#2f74c0` / `#eaf3fc` / `#1f5591`                | `#6cb4ff` / `rgba(108,180,255,0.16)` / `#a2d0ff`    | HTTP/query breadcrumbs and informational spans          |

### Verified WCAG 2.1 AA / AAA Contrast Invariants

| Pair                                                      | Light Ratio    | Dark Ratio     | Guardrail                                      |
| :-------------------------------------------------------- | :------------- | :------------- | :--------------------------------------------- |
| Canvas (`--snt-bg`) ↔ Primary Ink (`--snt-ink`)           | `14.5:1` (AAA) | `16.3:1` (AAA) | Primary exception titles & stack frames        |
| Canvas (`--snt-bg`) ↔ Muted Ink (`--snt-ink-muted`)       | `6.1:1` (AA+)  | `7.1:1` (AAA)  | File paths, line numbers, relative timestamps  |
| Iris CTA (`--snt-iris`) ↔ Label (`--snt-ink-on-iris`)     | `4.95:1` (AA)  | `7.3:1` (AAA)  | Dark flips label to `#161221` over `#9c8df2`   |
| Plum Rail (`--snt-rail-bg`) ↔ Rail Ink (`--snt-rail-ink`) | `11.2:1` (AAA) | `14.1:1` (AAA) | Persistent navigation legibility in both modes |

---

## 3. Typography & Bilingual CJK Hierarchy

- **Display Stack (`--snt-font-display`)**: `"Rubik", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Rubik's subtly rounded geometric terminals mirror Sentry's open-source UI headings while pairing cleanly with Simplified Chinese sans-serif.
- **UI Body Stack (`--snt-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — keeps dense issue lists, tag badges, and breadcrumb descriptions razor-sharp at `12px–14px`.
- **Diagnostic Code Stack (`--snt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — mandatory for exception class names (`TypeError`, `TimeoutError`), stacktrace file paths, line numbers, commit hashes, and DSN strings.
- **Tabular Metrics (`.snt-tabular`)**: Every event count (`14.2k`), affected user total (`892`), crash-free rate (`99.84%`), and stack line number enforces `font-variant-numeric: tabular-nums`.

### CJK Bilingual Craft Rules

1. Apply `1.58–1.65` line-height on multi-line Chinese diagnostic descriptions and incident postmortem notes.
2. Separate inline English/code tokens (`TypeError`, `v4.18.2`, `DSN`) with clean spacing inside Chinese sentences; never italicize Simplified Chinese labels.
3. Keep issue stream badges and rail nav labels concise (`2–5` Chinese characters or `1–2` English words) so toolbars stay uncluttered on narrow screens.

---

## 4. Compact Technical Radii, Elevation & Responsive Safety

| Token               | Value    | Role                                                                          |
| :------------------ | :------- | :---------------------------------------------------------------------------- |
| `--snt-radius-xs`   | `4px`    | Exception level badges (`ERROR`, `FATAL`), inline tag chips, stack line pills |
| `--snt-radius-sm`   | `6px`    | Buttons, query inputs, dropdown selects, stacktrace frame accordions          |
| `--snt-radius-md`   | `8px`    | Cards, breadcrumb timeline containers, alert rule panels                      |
| `--snt-radius-lg`   | `12px`   | Hero debugger preview frame and elevated summary cards                        |
| `--snt-radius-pill` | `9999px` | Status indicators, live ingestion badges, toggle switches                     |

- **Shadows**: Flat hairline framing by default (`--snt-shadow-card`), stepping to `--snt-shadow-elevated` only on hero preview cards and floating dialogs. Keyboard focus uses `--snt-shadow-focus`; form validation failures apply `--snt-shadow-danger`.
- **Responsive Layout (`390px`–`1440px`)**: Desktop pins the Deep Plum rail (`220px` fixed column) beside the fluid diagnostic canvas; narrow viewports collapse the rail into a compact top strip with wrap-safe filters, `min-w-0` grid columns, and `overflow-x-auto` stacktrace code blocks.

---

## 5. Motion Choreography & Engineering Restraint

| Token                                 | Value                              | Role                                                     |
| :------------------------------------ | :--------------------------------- | :------------------------------------------------------- |
| `--snt-dur-snap` + `--snt-ease-snap`  | `120ms cubic-bezier(0.2, 0, 0, 1)` | Button press (`scale(0.985)`), filter toggle, focus ring |
| `--snt-dur-frame` + `--snt-ease-snap` | `200ms cubic-bezier(0.2, 0, 0, 1)` | Stacktrace frame source reveal (`.snt-frame-in`)         |
| `--snt-dur-panel` + `--snt-ease-io`   | `260ms ease-in-out`                | Bulk action bar & DSN rotation feedback                  |

Live ingestion indicators use a subtle `2.2s` pulse (`.snt-pulse`), while spinners (`.snt-spinner`) and loading skeletons (`.snt-skeleton`) collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature Diagnostic Components

1. **Deep Plum Rail (`.snt-rail-surface`)**: Anchors organization switching and primary views (Issues, Performance, Releases, Replays, Alerts) without competing with exception content.
2. **Interactive Stacktrace Frames (`SentryStackFrameCard`)**: Each frame header surfaces filename, function name, line/column number, and `In-App` badge. Expanding reveals surrounding source code with `--snt-bg-code-highlight` and a `3px` `--snt-error` left rail marking the crashing line.
3. **Crash-Free & Event Sparklines (`SentrySparkline`)**: Crisp inline SVG polyline/area micro-charts showing 24h event spikes in `--snt-iris` or `--snt-error` and release stability in `--snt-success`.
4. **Breadcrumb Timeline**: Chronological trail of `http`, `ui.click`, `query`, `console`, and `error` events leading up to the crash, filterable in real time.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** turn the main light-mode workspace into a solid purple gradient — keep Deep Plum-Violet (`#362d59`) disciplined inside the navigation rail and top bar.
- **NEVER** render white text on `#9c8df2` in Dark Mode; always use `--snt-ink-on-iris` (`#161221`) for dark primary Iris buttons.
- **NEVER** use decorative `24px–32px` toy-like corners on stacktrace cards or query inputs — stick to crisp `4px–8px` technical radii.
- **NEVER** obscure exception names or stack line numbers with proportional fonts or missing `.snt-tabular`.
- **NEVER** embed proprietary Sentry logos or trademarks; always represent the system with clean-room marks (`FaultWatchMark`).
