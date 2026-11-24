# DESIGN.md — Cursor Warm Charcoal AI Editor Design System

> Unofficial clean-room open-source study inspired by **Cursor (`cursor.com`, `docs.cursor.com`, `cursor.com/brand`)**. Captures warm charcoal editor obsidian (`#14120b` / `#1c1a14` / `#26231b`) with warm alabaster ink (`#edecec`), archival cream Light Mode (`#f7f7f4` / `#eeeee8`), emerald/rose inline monospace diff ribbons, floating `⌘K` composer pills, Tab-autocomplete ghost suggestions, and multi-file agent review panels. Fictional entity: **TraceIDE (痕码编辑器)** — zero proprietary Cursor cube logos.

---

## 1. Philosophy: Warm Obsidian Focus for Deep Code Craft

Traditional dark-mode IDEs often lean into frigid blue-slate shadows or neon purple-cyan marketing glows that fatigue the eyes over eight-hour sessions. This design system replaces cold neon theatrics with three grounded engineering choices:

1. **Warm Charcoal Obsidian + Archival Cream Polarity**: Default Dark Mode rests on an understated warm charcoal ladder (`#14120b` canvas → `#1c1a14` panel → `#26231b` elevated layer) paired with `#edecec` warm alabaster ink. Switching to Light Mode reveals an editorial archival cream paper (`#f7f7f4` / `#eeeee8`) with `#1b1913` ink — zero harsh `#000000` or clinical `#ffffff` glare.
2. **Code-First Inline Diff Clarity**: AI suggestions live directly inside the editor gutter and line stream. Additions use whisper-soft emerald tinting (`--crs-diff-add-bg`) with a sharp `2px` `--crs-diff-add-bar` left edge; deletions pair rose tinting (`--crs-diff-del-bg`) with `--crs-diff-del-bar`. Unconfirmed Tab completions sit in italic `--crs-ink-ghost` until accepted.
3. **Keyboard-Native Floating Micro-Chrome**: Rather than burying AI actions behind modal dialogs, inline edits summon a compact elevated `⌘K` composer pill (`--crs-bg-composer` + `--crs-shadow-composer`) with crisp `4px` keycap hints (`⌘K`, `Tab`, `Esc`, `⌘⏎`) that disappear the moment code is accepted.

---

## 2. Exact Color Architecture (`.dark` Default + `:root` Light)

| Semantic Role                                                | Dark Mode (`.dark` · Default)      | Light Mode (`:root`)               | Functional Scope                                         |
| :----------------------------------------------------------- | :--------------------------------- | :--------------------------------- | :------------------------------------------------------- |
| **Editor Canvas (`--crs-bg-canvas` / `--crs-bg`)**           | `#14120b`                          | `#f7f7f4`                          | Primary code pane & workspace backdrop                   |
| **Sidebar / File Tree (`--crs-bg-panel`)**                   | `#1c1a14`                          | `#eeeee8`                          | File explorer, agent review rail, settings cards         |
| **Elevated / Active Surface (`--crs-bg-elevated`)**          | `#26231b`                          | `#ffffff`                          | Active editor tab, keycaps, cards, popovers              |
| **Subtle Well (`--crs-bg-subtle`)**                          | `#26231b`                          | `#e5e4dc`                          | Keycap wells, segmented controls, badges                 |
| **Floating ⌘K Composer (`--crs-bg-composer`)**               | `#1c1a14`                          | `#ffffff`                          | Inline `⌘K` prompt pill & command overlay                |
| **Primary Ink (`--crs-ink`)**                                | `#edecec`                          | `#1b1913`                          | Code tokens, filenames, headings (`16.2:1` / `16.4:1`)   |
| **Secondary Ink (`--crs-ink-secondary`)**                    | `#b5b2a8`                          | `#545147`                          | Diff descriptions, agent rationale, secondary labels     |
| **Muted / Line No. Ink (`--crs-ink-muted`)**                 | `#827f75`                          | `#7a766b`                          | Gutter line numbers, timestamps, shortcut captions       |
| **Ghost Autocomplete (`--crs-ink-ghost`)**                   | `#66635a`                          | `#9b978b`                          | Unaccepted Tab completion preview text                   |
| **Primary CTA (`--crs-action` / `--crs-action-ink`)**        | `#edecec` / `#14120b`              | `#1b1913` / `#f7f7f4`              | Apply All, Run Agent, primary dialog confirmation        |
| **Warm Ember Accent (`--crs-accent` / `--crs-accent-ink`)**  | `#e8844c` / `#f3a678`              | `#c2410c` / `#9a3412`              | Active selection cursor, indexed badge, subtle highlight |
| **Diff Insert (`--crs-diff-add-bg` / `--crs-diff-add-ink`)** | `rgba(34,197,94,0.14)` / `#4ade80` | `rgba(22,163,74,0.12)` / `#15803d` | Added code lines & Accept hunk buttons                   |
| **Diff Delete (`--crs-diff-del-bg` / `--crs-diff-del-ink`)** | `rgba(244,63,94,0.14)` / `#fb7185` | `rgba(225,29,72,0.11)` / `#be123c` | Removed code lines, Reject hunk buttons, form errors     |

---

## 3. Typography & Monospace Alignment Discipline

- **Compact UI Sans (`--crs-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Used for headings (`-0.025em` tracking), file explorer items (`12px–13px`), agent explanations (`13px–14px`), and settings forms. Zero Songti fallback on Simplified Chinese.
- **Code & Diff Monospace (`--crs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for every code line, inline diff ribbon, gutter line number, file path, keycap shortcut, and `+N / -M` hunk summary. Ghost Tab suggestions render in italic `--crs-font-mono` at `--crs-ink-ghost` so developers immediately distinguish predicted tokens from committed code.
- **Tabular Metrics (`.crs-tabular`)**: Line numbers, `+N / -M` diff counters, context-window budgets, and latency readouts apply `font-variant-numeric: tabular-nums`.

---

## 4. Precision IDE Radii & Floating Elevation

| Token               | Value    | Application                                                     |
| :------------------ | :------- | :-------------------------------------------------------------- |
| `--crs-radius-xs`   | `4px`    | Keyboard keycaps (`⌘K`, `Tab`, `Esc`), tiny status pills        |
| `--crs-radius-sm`   | `6px`    | Editor buttons, input fields, file tree rows, hunk action chips |
| `--crs-radius-md`   | `8px`    | Workspace panels, diff cards, review headers                    |
| `--crs-radius-lg`   | `12px`   | Floating `⌘K` composer pill, hero editor showcase frame         |
| `--crs-radius-pill` | `9999px` | Filter tags, model selector pills, live status dots             |

Resting panels stay crisp with `1px` `--crs-border` hairlines and subtle `--crs-shadow-panel`. Only the floating `⌘K` composer pill receives `--crs-shadow-composer` so it floats effortlessly above active code lines.

---

## 5. Motion Choreography (Keyboard-Instant)

- **Snap Feedback (`--crs-dur-snap: 110ms`, `--crs-ease-editor: cubic-bezier(0.2, 0, 0, 1)`)**: Buttons and tabs react instantaneously with a tight `scale(0.98)` press settle.
- **Ghost Reveal (`--crs-dur-panel: 180ms`)**: `.crs-ghost-in` slides predicted Tab tokens `3px` into position without jarring layout shifts.
- **Diff Settle (`--crs-dur-diff: 240ms`)**: Accepting or rejecting a hunk triggers `.crs-diff-settle` for calm confirmation feedback.
- **Editor Caret (`.crs-caret`)**: Step-end `1s` blink mimicking native terminal and IDE cursors; collapses cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Iconography, Interactive States & Clean-Room Identity

- **1.65px Calibrated Engineering Icons (`CrsIcon` over `lucide-react`)**: Crisp file, git-diff, terminal, and sparkle utility glyphs sized `12px–20px`.
- **7-State Interactive Boundaries**: Complete coverage across Default, Hover, Active, `:focus-visible` (`--crs-border-focus`), Disabled (`opacity: 0.45`), Loading (`<CrsButton loading>`, `<CrsSpinner>`, `<CrsSkeleton>`), and Error (`.crs-input-error`, `aria-invalid="true"`, `role="alert"`).
- **Clean-Room Entity (`TraceMark`)**: Geometric bracketed cursor-bar emblem for **TraceIDE (痕码编辑器)** — strictly zero Cursor isometric cube logos.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** replace the warm `#14120b` / `#1c1a14` charcoal obsidian ladder with generic `#000000` black or cool blue-gray `#0f172a` Tailwind slates.
- **NEVER** flood dark code surfaces with neon purple/cyan drop shadows or glossy glassmorphism gradients.
- **NEVER** style diff insertions or deletions with opaque garish neon fills that ruin code legibility; always use translucent `.crs-diff-add` / `.crs-diff-del` ribbons with `2px` gutter bars.
- **NEVER** display ghost Tab suggestions at full primary ink brightness — preserve clear contrast separation via `--crs-ink-ghost`.
- **NEVER** let Simplified Chinese labels fall back to Songti serif.
