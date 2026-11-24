# DESIGN.md — LobeUI Matte Obsidian AI Studio Design System

> Unofficial clean-room open-source study inspired by **LobeUI / LobeHub** (`lobehub/lobe-ui` and `ui.lobehub.com`). Captures matte obsidian three-tier surfaces (`#000000` / `#0e0e0e` / `#161616`), crisp light polarity (`#ffffff` / `#f8f8f8` / `#f1f1f1`), razor-thin `1px` translucent hairline borders (`rgba(255, 255, 255, 0.08)`), monochrome silver-white primary buttons, subtle radial ambient hero lighting, and multi-model AI workspace ergonomics under the fictional clean-room brand **PrismChat Studio** (棱镜对话工坊).

---

## 1. Philosophy: Quiet Obsidian Focus for Multi-Model Thinking

Modern AI agent interfaces host long streaming responses, nested JSON tool invocations, parameter sliders, and multi-session histories simultaneously. LobeUI solves visual fatigue through **monochrome restraint and razor-fine structural hairlines**:

1. **Three-Tier Matte Obsidian Depth**: Dark mode separates the void canvas (`#000000`), quiet side rails and headers (`#0e0e0e`), and elevated chat cards (`#161616`). Rather than loud drop shadows, `1px` translucent hairlines (`rgba(255, 255, 255, 0.08)`) carve surgical boundaries between panes.
2. **Soft Silver-White Primary Polarity**: Primary actions avoid loud saturated gradients. In dark mode, primary buttons use matte silver-white (`#f5f5f5`) paired with deep charcoal ink (`#0a0a0a`, **`18.1:1`** AAA contrast); in light mode, they invert cleanly to near-black (`#111111`) with crisp `#ffffff` ink (**`18.8:1`** AAA contrast).
3. **Ambient Light, Never Neon Noise**: Hero sections and active prompt headers breathe through a whisper-subtle radial top spotlight (`.lbe-ambient-hero` driven by `--lbe-spotlight` and `--lbe-spotlight-accent`), preserving total reading focus on prose and code.
4. **Transparent Agent Telemetry**: Every AI conversation surfaces model identity, temperature/top-p parameters, live context-window token usage, and collapsible tool-call bubbles without stealing vertical space from the main thread.

---

## 2. Color Architecture (`:root` Light + `.dark` Obsidian)

Every surface and ink pair is calibrated to meet or exceed **WCAG AA (`>= 4.5:1`)** across both light and dark modes:

| Semantic Role                | CSS Token                               | Dark Mode (`.dark`, Default) | Light Mode (`:root`)  | Contrast / Usage                                  |
| :--------------------------- | :-------------------------------------- | :--------------------------- | :-------------------- | :------------------------------------------------ |
| **Root Canvas**              | `--lbe-bg-canvas` / `--lbe-bg`          | `#000000`                    | `#ffffff`             | Primary viewport void and chat backdrop           |
| **Sidebar / Rail Panel**     | `--lbe-bg-panel`                        | `#0e0e0e`                    | `#f8f8f8`             | Agent catalog rail, collapsible inspector panel   |
| **Card / Message Surface**   | `--lbe-bg-card`                         | `#161616`                    | `#ffffff`             | Assistant bubbles, preset cards, modal dialogs    |
| **Subtle Input / Pill Well** | `--lbe-bg-subtle`                       | `#1e1e1e`                    | `#f1f1f1`             | Model pills, tool-call headers, segmented tracks  |
| **Hover Surface**            | `--lbe-bg-hover`                        | `#262626`                    | `#eaeaea`             | Interactive list rows and secondary button hover  |
| **Code & JSON Well**         | `--lbe-bg-code`                         | `#0b0b0b`                    | `#f5f5f5`             | Expanded tool-call payloads and prompt blocks     |
| **Primary CTA Fill**         | `--lbe-primary`                         | `#f5f5f5`                    | `#111111`             | Primary send, save, and deploy actions            |
| **Primary CTA Ink**          | `--lbe-ink-on-primary`                  | `#0a0a0a`                    | `#ffffff`             | `18.1:1` (Dark) / `18.8:1` (Light) AAA contrast   |
| **Primary Ink**              | `--lbe-ink`                             | `#f5f5f5`                    | `#0a0a0a`             | Headlines, message prose, active labels           |
| **Secondary Ink**            | `--lbe-ink-secondary`                   | `#b8b8b8`                    | `#4a4a4a`             | Descriptions, prompt excerpts (`>= 7.5:1`)        |
| **Muted Ink**                | `--lbe-ink-muted`                       | `#949494`                    | `#616161`             | Timestamps, token metadata (`>= 5.0:1` on cards)  |
| **Hairline Border**          | `--lbe-border`                          | `rgba(255, 255, 255, 0.08)`  | `rgba(0, 0, 0, 0.09)` | Default 1px structural divider                    |
| **Strong Border**            | `--lbe-border-strong`                   | `rgba(255, 255, 255, 0.16)`  | `rgba(0, 0, 0, 0.18)` | Hover borders, active pills, input outlines       |
| **Positive Status**          | `--lbe-positive` / `--lbe-positive-ink` | `#4ade80` / `#86efac`        | `#15803d` / `#14532d` | Verified API keys, successful tool calls          |
| **Warning Status**           | `--lbe-warning` / `--lbe-warning-ink`   | `#fbbf24` / `#fde68a`        | `#b45309` / `#78350f` | High context-window usage (`> 75%`)               |
| **Danger Status**            | `--lbe-danger` / `--lbe-danger-ink`     | `#f87171` / `#fca5a5`        | `#dc2626` / `#b91c1c` | Invalid API key format, failed tool execution     |
| **Info Accent**              | `--lbe-info` / `--lbe-info-ink`         | `#93c5fd` / `#bfdbfe`        | `#2563eb` / `#1d4ed8` | Tool execution trace tags, model capability chips |

---

## 3. Typography & Bilingual Precision

- **Display Headings (`--lbe-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — geometric precision on studio hero titles and panel headings with `-0.03em` tracking.
- **UI & Long-Form Prose (`--lbe-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Tight `-0.025em` tracking on headings, calm `1.65` line-height for bilingual assistant paragraphs.
- **Technical & Token Monospace (`--lbe-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for model slugs (`prism-4.5-pro`), context token counters (`14,820 / 128,000`), latency readouts (`412 ms`), and expandable JSON tool-call payloads.
- **Tabular Discipline (`.lbe-tabular`)**: Always apply `font-variant-numeric: tabular-nums` on token meters, temperature sliders, latency indicators, and cost breakdowns so numbers never shift horizontally while streaming.

---

## 4. Radii, Hairlines & Elevation Scale

| Token               | Value    | Role                                                        |
| :------------------ | :------- | :---------------------------------------------------------- |
| `--lbe-radius-xs`   | `6px`    | Inline code chips, keyboard hints, compact tool status tags |
| `--lbe-radius-sm`   | `8px`    | Buttons, inputs, sidebar agent rows                         |
| `--lbe-radius-md`   | `12px`   | Chat bubbles, tool-call accordions, inspector cards         |
| `--lbe-radius-lg`   | `16px`   | Composer docks, hero showcase frames, API vault panels      |
| `--lbe-radius-pill` | `9999px` | Filter tabs, model selector chips, token progress bars      |

Elevation relies on `--lbe-border` hairlines and whisper-subtle `--lbe-shadow-card` / `--lbe-shadow-elevated` depth rather than heavy blur halos.

---

## 5. Motion Choreography & Restraint

| Token               | Value                            | Interaction Role                                                     |
| :------------------ | :------------------------------- | :------------------------------------------------------------------- |
| `--lbe-dur-fast`    | `140ms`                          | Hairline hover brighten, silver-white button press (`scale(0.985)`)  |
| `--lbe-dur-panel`   | `220ms`                          | Collapsible model/temperature inspector & tool-call accordion toggle |
| `--lbe-dur-enter`   | `320ms`                          | Streaming assistant message entrance (`.lbe-msg-enter`)              |
| `--lbe-ease-studio` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp exponential settle with zero overshoot                         |

All transitions and keyframe animations (`lbe-msg-enter`, `lbe-cursor-blink`, `lbe-spinner`, `lbe-skeleton`) collapse gracefully under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature AI Studio Patterns & Boundary States

- **7-State Interactive Boundaries**: Every control defines default, hover, active press, keyboard `:focus-visible` (`--lbe-border-focus` + `--lbe-shadow-focus`), `loading` (`LobeSpinner` / `LobeSkeleton`), `disabled`, and `error` (`aria-invalid="true"`, `.lbe-input-error`, and `role="alert"` inline remediation).
- **Tool-Call Accordion Bubbles (`LobeToolAccordion`)**: Keep tool invocations compact by default (tool name, latency in ms, status badge), expanding smoothly on click to inspect formatted JSON arguments and structured results in `--lbe-bg-code`.
- **Context Token Meter (`LobeTokenMeter`)**: Displays exact input/output/cached tokens with a subtle hairline progress bar that shifts from `--lbe-primary` to `--lbe-warning` above 75% capacity and `--lbe-danger` above 90%.

---

## 7. Anti-Slop Redlines

- **NEVER** flood dark surfaces with purple-cyan neon glows or oversaturated rainbow borders — ambient light stays whisper-subtle via `--lbe-spotlight`.
- **NEVER** use pure `#ffffff` text on `#f5f5f5` silver-white buttons; always use `--lbe-ink-on-primary` (`#0a0a0a` in dark mode).
- **NEVER** collapse hairline borders into thick `2px` gray boxes or heavy drop shadows that muddy the `#000000` / `#0e0e0e` / `#161616` hierarchy.
- **NEVER** render raw unformatted JSON walls inside chat prose — always encapsulate tool payloads inside collapsible accordions.
