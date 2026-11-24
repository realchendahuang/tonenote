# DESIGN.md — OpenAI Conversational Clarity Design System

> Unofficial clean-room open-source study inspired by the **OpenAI / ChatGPT** web interface (`openai.com`, `chatgpt.com`, and `platform.openai.com/docs`). Captures radical monochrome whitespace (`#ffffff` / `#f9f9f9` / `#f4f4f4` Light; `#212121` / `#171717` / `#2f2f2f` Dark), stark `#0d0d0d` circular send/stop controls (`#ffffff` in Dark), `24px` composer capsules with Search / Deep Research / Canvas toggles, bubble-free assistant reading columns, and restrained `#10a37f` API health signals. Fictional entity: **Veritas AI (清朗智能)** — zero proprietary OpenAI blossom trademarks.

---

## 1. Philosophy & Visual Thesis: Quiet Canvas, Zero Chrome Noise

Modern conversational AI succeeds when interface chrome vanishes behind human thought. Rather than framing chat threads inside brand-colored headers, glossy cards, or heavy drop shadows, this system enforces three uncompromising principles:

1. **Radical Airy Whitespace**: The primary viewport stays pure `#ffffff` in Light Mode (`#212121` in Dark Mode) with generous vertical breathing room. Visual hierarchy emerges from whisper-subtle monochrome surface steps (`#f9f9f9` sidebar rail, `#f4f4f4` pill and composer surfaces) rather than dense borders or decorative color blocks.
2. **Asymmetric Conversation Rhythm**: User prompts sit inside compact right-aligned capsules (`--oai-bg-bubble`, `--oai-radius-bubble: 18px`), while assistant responses flow directly on `--oai-bg-canvas` inside a centered `~68ch` reading column — letting long reasoning, structured lists, and fenced code blocks read like clean editorial paper.
3. **Strict Monochrome Polarity + Single Health Signal**: Primary interactive certainty comes from stark `#0d0d0d` action controls on `#ffffff` (inverting completely to `#ffffff` on `#212121` in `.dark`). Emerald `#10a37f` (`--oai-health`) appears strictly as a `6px–8px` API endpoint heartbeat dot, uptime status badge, or verified token indicator — never as a loud hero backdrop or primary button fill.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                         | Light Mode (`:root` Default)       | Dark Mode (`.dark`)                  | Conversational & API Role                                               |
| :------------------------------------------- | :--------------------------------- | :----------------------------------- | :---------------------------------------------------------------------- |
| `--oai-bg` / `--oai-bg-canvas`               | `#ffffff`                          | `#212121`                            | Primary thread viewport, landing canvas, API playground root            |
| `--oai-bg-sidebar`                           | `#f9f9f9`                          | `#171717`                            | Collapsible history rail, parameter drawer, secondary nav               |
| `--oai-bg-surface`                           | `#f4f4f4`                          | `#2f2f2f`                            | Floating `24px` composer capsule, starter prompt pills, `.oai-skeleton` |
| `--oai-bg-bubble`                            | `#f4f4f4`                          | `#2f2f2f`                            | Right-aligned user message pill (`18px` radius)                         |
| `--oai-bg-code`                              | `#f9f9f9`                          | `#171717`                            | Fenced code blocks, JSON responses, API key readout wells               |
| `--oai-bg-elevated`                          | `#ffffff`                          | `#2a2a2a`                            | Model switcher popover, dialogs, elevated API cards                     |
| `--oai-bg-hover`                             | `#ececec`                          | `#3a3a3a`                            | Sidebar thread hover, icon button & menu row hover wash                 |
| `--oai-ink`                                  | `#0d0d0d`                          | `#ececec`                            | Headlines, assistant streaming prose, active labels                     |
| `--oai-ink-secondary`                        | `#5d5d5d`                          | `#b4b4b4`                            | Supporting copy, parameter notes, prompt hints, timestamps              |
| `--oai-ink-muted`                            | `#686868`                          | `#a3a3a3`                            | Calibrated AA muted captions, timestamps & placeholder chrome           |
| `--oai-action`                               | `#0d0d0d`                          | `#ffffff`                            | Circular Send/Stop button disc & primary pill CTA fill                  |
| `--oai-action-hover`                         | `#2b2b2b`                          | `#d9d9d9`                            | Pointer hover state for primary monochrome buttons                      |
| `--oai-action-ink`                           | `#ffffff`                          | `#0d0d0d`                            | Foreground arrow/stop-square ink inside `--oai-action`                  |
| `--oai-health` / `--oai-health-ink`          | `#10a37f` / `#086e55`              | `#10a37f` / `#34d399`                | Live API endpoint heartbeat dot & AA status badge ink                   |
| `--oai-health-soft`                          | `rgba(16, 163, 127, 0.12)`         | `rgba(16, 163, 127, 0.18)`           | Soft emerald pill backing for operational uptime badges                 |
| `--oai-warning` / `--oai-warning-ink`        | `#d97706` / `#92400e`              | `#fbbf24` / `#fcd34d`                | Context-window threshold & rate-limit warning ink                       |
| `--oai-warning-soft`                         | `rgba(217, 119, 6, 0.12)`          | `rgba(251, 191, 36, 0.16)`           | Soft amber wash for token-limit callouts                                |
| `--oai-danger` / `--oai-danger-ink`          | `#dc2626` / `#b91c1c`              | `#f87171` / `#fca5a5`                | Validation errors (`.oai-input-error`), revoked keys, destructive CTAs  |
| `--oai-danger-soft`                          | `rgba(220, 38, 38, 0.1)`           | `rgba(248, 113, 113, 0.16)`          | Soft crimson wash for inline error banners                              |
| `--oai-border` / `--oai-border-strong`       | `rgba(13,13,13,0.08)` / `0.16`     | `rgba(255,255,255,0.1)` / `0.2`      | Whisper-quiet hairline dividers & resting input outlines                |
| `--oai-border-focus` / `--oai-border-danger` | `#0d0d0d` / `rgba(220,38,38,0.42)` | `#ffffff` / `rgba(248,113,113,0.45)` | Active composer focus ring & invalid field perimeter                    |

---

## 3. Typography & Reading Column Discipline

- **Display & Navigation Stack (`--oai-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — captures **OpenAI Sans**'s circular geometric warmth and tight negative tracking on centered entry greetings and navigation headers.
- **Primary Interface & Prose Stack (`--oai-font-sans`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — neutral humanist sans delivering effortless bilingual reading across English and Simplified Chinese (zero legacy Songti).
- **Technical Monospace Stack (`--oai-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used strictly for fenced code blocks, inline code spans, model slugs (`veritas-4.5`, `veritas-mini`), API keys, and token/latency readouts.

| Role                        | Token / Utility                    | Size / Leading       | Weight & Tracking         | Conversational Usage                                           |
| :-------------------------- | :--------------------------------- | :------------------- | :------------------------ | :------------------------------------------------------------- |
| **Centered Entry Prompt**   | `--oai-font-display`               | `26px–36px` / `1.2`  | `600`, `-0.03em`          | Empty-thread greeting above centered `24px` composer           |
| **Section / Card Title**    | `--oai-font-sans`                  | `16px–20px` / `1.32` | `600`, `-0.015em`         | Playground panels, API key modal headers, privacy sections     |
| **Assistant Reading Prose** | `--oai-font-sans`                  | `15px–16px` / `1.65` | `400`, `0`                | Bubble-free assistant responses strictly capped at `65ch–72ch` |
| **UI Controls & Sidebar**   | `--oai-font-sans`                  | `13px–14px` / `1.45` | `400–500`, `0`            | Model switcher pills, thread history list, starter chips       |
| **Metadata & Disclaimers**  | `--oai-font-sans`                  | `12px` / `1.4`       | `400–500`, `0`            | Token usage footnotes, privacy notices, model captions         |
| **Code & Token Telemetry**  | `--oai-font-mono` + `.oai-tabular` | `12px–13px` / `1.55` | `400–500`, `tabular-nums` | Code fences, `ms` latency, context % meters, API key prefixes  |

---

## 4. Layout Rhythm, Capsule Geometry & Elevation Hierarchy

1. **Centered Reading Column & Sticky Composer**:
   - Pair a collapsible `260px` `--oai-bg-sidebar` history rail with a pure `--oai-bg-canvas` main pane containing a centered `max-w-3xl` (`~768px` / `68ch`) conversation column and a bottom-anchored `24px` composer capsule (`--oai-shadow-composer`).
   - On `390px` mobile viewports, collapse the history sidebar into a toggleable drawer, keep starter prompt chips wrapping cleanly without clipping, and enforce `overflow-x-auto` on fenced code blocks and API key tables (`min-w-0` on all flex/grid parents).
2. **Capsule Radii Scale**:
   - `--oai-radius-sm` (`8px`): code copy buttons, inline text fields, model dropdown rows.
   - `--oai-radius-md` (`12px`): fenced code blocks (`--oai-bg-code`), `OaiCard` panels, warning callouts.
   - `--oai-radius-bubble` (`18px`): right-aligned user prompt capsules (`--oai-bg-bubble`).
   - `--oai-radius-composer` (`24px`): flagship floating message composer container.
   - `--oai-radius-pill` (`9999px`): `32px–36px` circular Send/Stop button (`OaiSendButton`), starter prompt chips, model switcher trigger.
3. **Whisper-Quiet Elevation**: Resting layout cards stay flat with `1px solid var(--oai-border)` hairlines; reserve `--oai-shadow-composer` solely for the floating prompt capsule and `--oai-shadow-popover` for open dropdown menus and dialogs.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives & `1.65px` Quiet Iconography

- **Primitives**: `VeritasMark`, `OaiIcon`, `OaiButton`, `OaiSendButton`, `OaiTextField`, `OaiBadge`, `OaiSwitch`, `OaiCard`, `OaiHealthDot`, `OaiSpinner`, and `OaiSkeleton`.
- **Quiet `1.65px` Icon Calibration**: `OaiIcon` (`lucide-react`) uses `1.75px` at `14px` copy/metadata actions, `1.65px` at `16px–18px` composer and sidebar controls, and `1.55px` at `20px` empty states. Resting toolbar icons sit in `--oai-ink-secondary` and step cleanly to `--oai-ink` on hover.
- **Circular Send/Stop Toggle (`OaiSendButton`)**: Idle state renders an upward arrow inside a `32×32px` solid `--oai-action` circle (`--oai-action-ink` icon); while streaming, the icon flips immediately to a centered `10px` stop square while a subtle `.oai-stream-dot` trails the active paragraph.

### 7-State Interactive Accessibility Matrix

| Component                          | Default                                                                    | Hover                                          | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                               |
| :--------------------------------- | :------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| **`OaiSendButton` / Primary Pill** | `--oai-action` fill, `--oai-action-ink` icon/label, `9999px`               | `--oai-action-hover` (`120ms`, `.oai-control`) | `scale(0.97)`; `focus-visible`: `--oai-shadow-focus`                        | `disabled`: `opacity: 0.45` (when composer is empty); `loading`: `<OaiSpinner>`                          |
| **Floating `24px` Composer**       | `--oai-bg-surface`, `--oai-shadow-composer`, `24px` radius                 | Subtle border emphasis                         | `.oai-composer-ring`: `--oai-border-focus` + `--oai-shadow-focus` (`180ms`) | Empty submit disabled; attachment error shows `--oai-danger-ink` hint                                    |
| **`OaiTextField`**                 | `--oai-bg-canvas` / `--oai-bg-surface`, `1px` `--oai-border-strong`, `8px` | Border tightens (`120ms`)                      | `.oai-composer-ring` monochrome focus ring                                  | `.oai-input-error`: `--oai-danger` border + `--oai-shadow-danger`, `aria-invalid="true"`, `role="alert"` |
| **`OaiSwitch`**                    | `--oai-bg-hover` track (`9999px`)                                          | Subtle contrast lift                           | Active track `--oai-action`, thumb `--oai-action-ink`                       | `role="switch"`, `aria-checked`, keyboard accessible                                                     |
| **Streaming & Loading States**     | `<OaiSkeleton>` (`.oai-skeleton` on `--oai-bg-surface`)                    | —                                              | `.oai-stream-dot` (`0.9s` blink), `.oai-health-pulse` (`2.4s`)              | All collapse cleanly under `prefers-reduced-motion: reduce`                                              |

### Calm Deceleration Motion Ladder

| Token              | Value   | Curve (`tokens.css`)                                                   | Intended Surface                                                         |
| :----------------- | :------ | :--------------------------------------------------------------------- | :----------------------------------------------------------------------- |
| `--oai-dur-fast`   | `120ms` | `--oai-ease-calm` (`cubic-bezier(0.22, 1, 0.36, 1)`) / `--oai-ease-io` | Pill & icon hovers, circular button `scale(0.97)` press (`.oai-control`) |
| `--oai-dur-base`   | `180ms` | `--oai-ease-io` (`ease-in-out`)                                        | Model switcher popover reveal, `.oai-composer-ring` focus transition     |
| `--oai-dur-stream` | `260ms` | `--oai-ease-calm`                                                      | New conversation turn settle (`.oai-msg-in`: `translateY(6px → 0)`)      |

All transitions and keyframes (`.oai-stream-dot`, `.oai-health-pulse`, `.oai-msg-in`, `.oai-spinner`, `.oai-skeleton`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Stark monochrome interfaces achieve superior readability when every ink tier and polarity flip obeys **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI borders & large display)**:

- **Primary & Secondary Prose Contrast**:
  - Light (`:root`): `--oai-ink` (`#0d0d0d`) on `--oai-bg` (`#ffffff`) = **`19.44:1`** (AAA); `--oai-ink-secondary` (`#5d5d5d`) on `#ffffff` = **`6.58:1`** and on `--oai-bg-surface` (`#f4f4f4`) = **`5.99:1`**.
  - Dark (`.dark`): `--oai-ink` (`#ececec`) on `--oai-bg` (`#212121`) = **`13.63:1`** (AAA); `--oai-ink-secondary` (`#b4b4b4`) on `#212121` = **`7.77:1`**; `--oai-ink-muted` (`#8e8e8e`) on `#212121` = **`4.91:1`**.
- **Muted Metadata Guardrail (Light Mode Critical Check)**:
  - Note that Light `--oai-ink-muted` (`#8f8f8f`) delivers only `3.23:1` on `#ffffff` and `2.94:1` on `--oai-bg-surface` (`#f4f4f4`), which fails WCAG AA (`4.5:1`) for small readable copy!
  - **Mandatory AA Rule**: Always render readable timestamps, token counts, API latency captions, model descriptions, and legal disclaimers with **`--oai-ink-secondary`** (`#5d5d5d` Light = **`5.99:1–6.58:1`**; `#b4b4b4` Dark = **`7.77:1`**), or ensure any light-mode muted ink reaches at least `>= 4.5:1` against `#f4f4f4` (`<= #6b6b6b`). Reserve `#8f8f8f` strictly for non-essential placeholder hints.
- **Full Polarity Inversion on Circular Actions**:
  - `--oai-action-ink` on `--oai-action` maintains **`19.44:1`** in both modes (`#ffffff` on `#0d0d0d` in Light; `#0d0d0d` on `#ffffff` in Dark). Never hardcode `text-white` inside primary buttons or they become invisible in Dark Mode.
- **Calibrated Health & Semantic Ink Pairings**:
  - Always use the dedicated `-ink` tokens for readable status text rather than raw `--oai-health` (`#10a37f`, `3.21:1` on white):
    - Light on `#ffffff`: `--oai-health-ink` (`#0b7a5f`, **`5.30:1`**), `--oai-warning-ink` (`#92400e`, **`7.09:1`**), `--oai-danger-ink` (`#b91c1c`, **`6.47:1`**).
    - Dark on `#212121`: `--oai-health-ink` (`#34d399`, **`8.38:1`**), `--oai-warning-ink` (`#fcd34d`, **`11.17:1`**), `--oai-danger-ink` (`#fca5a5`, **`8.48:1`**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** flood headers, primary buttons, or hero cards with `#10a37f` emerald green or rainbow purple-cyan "AI gradients" — keep `#10a37f` strictly confined to `6px–8px` API health dots and verified badges.
2. **DO NOT** trap assistant answers inside heavy bordered boxes or colored chat bubbles — assistant responses must flow directly on `--oai-bg-canvas` inside a `~68ch` reading column.
3. **DO NOT** render essential timestamps, disclaimers, or token metrics in Light `#8f8f8f` on `#f4f4f4` (`2.94:1` fails AA) — use `--oai-ink-secondary` (`#5d5d5d`, `5.99:1`) or calibrated `>= 4.5:1` ink.
4. **DO NOT** replace the signature `24px` composer capsule (`--oai-radius-composer`) and circular `#0d0d0d` / `#ffffff` Send/Stop disc with sharp rectangular corporate toolbars.
5. **DO NOT** break Light/Dark polarity inversion by hardcoding `#0d0d0d`, `#ffffff`, or `bg-white` — always consume `--oai-action`, `--oai-action-ink`, and `--oai-bg-canvas`.
6. **DO NOT** allow Simplified Chinese prose or titles to fall back to Songti serif, and never animate streaming token numbers without `.oai-tabular`.
7. **DO NOT** embed proprietary OpenAI blossom logos — use the clean-room `VeritasMark` concentric optical aperture glyph.
