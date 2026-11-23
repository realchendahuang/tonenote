# DESIGN.md — OpenAI Conversational Clarity Design System

> Unofficial clean-room open-source study inspired by the **OpenAI / ChatGPT** web interface and `VoltAgent/awesome-design-md`. Captures radical monochrome whitespace (`#ffffff` / `#f9f9f9` / `#f4f4f4` Light; `#212121` / `#171717` / `#2f2f2f` Dark), stark `#0d0d0d` circular send/stop controls (`#ffffff` in Dark), `24px` composer capsules, bubble-free assistant reading columns, and restrained `#10a37f` API health signals. Fictional entity: **Veritas AI (清朗智能)** — zero proprietary OpenAI blossom trademarks.

---

## 1. Philosophy: Quiet Canvas, Zero Chrome Noise

Modern conversational AI succeeds when the interface gets out of the way of thought. Rather than decorating chat windows with brand-colored headers, glossy cards, or drop-shadow stacks, this system obeys three strict principles:

1. **Radical Airy Whitespace**: The main viewport stays pure `#ffffff` in Light Mode (`#212121` in Dark Mode) with generous vertical breathing room. Structure comes from whisper-subtle tonal steps (`#f9f9f9` sidebar rail, `#f4f4f4` pill and composer surfaces) rather than thick boxes or dividers.
2. **Asymmetric Conversation Rhythm**: User messages are compact right-aligned pills (`--oai-bg-bubble`, `--oai-radius-bubble: 18px`), while assistant responses flow directly on `--oai-bg-canvas` inside a comfortable `~68ch` reading column — allowing long reasoning, lists, and code fences to read like clean editorial paper.
3. **Strict Monochrome Polarity + Single Health Signal**: Primary interactive certainty comes from pure `#0d0d0d` ink on `#ffffff` (and `#ffffff` on `#212121` in `.dark`). Emerald `#10a37f` (`--oai-health`) appears exclusively as a `6px–8px` API status dot, endpoint uptime pill, or verified indicator — never as a noisy hero background or generic button fill.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role                                             | Light Mode (`:root`)  | Dark Mode (`.dark`)   | Functional Scope                                                |
| :-------------------------------------------------------- | :-------------------- | :-------------------- | :-------------------------------------------------------------- |
| **Main Canvas (`--oai-bg-canvas` / `--oai-bg`)**          | `#ffffff`             | `#212121`             | Conversation thread, landing viewport, playground canvas        |
| **Sidebar Rail (`--oai-bg-sidebar`)**                     | `#f9f9f9`             | `#171717`             | History rail, secondary navigation, parameter drawer            |
| **Pill & Composer Surface (`--oai-bg-surface`)**          | `#f4f4f4`             | `#2f2f2f`             | Floating `24px` composer, prompt chips, segmented switches      |
| **User Message Pill (`--oai-bg-bubble`)**                 | `#f4f4f4`             | `#2f2f2f`             | Right-aligned user message pill (`18px` radius)                 |
| **Code Fence Surface (`--oai-bg-code`)**                  | `#f9f9f9`             | `#171717`             | Fenced code blocks & JSON API payloads                          |
| **Elevated Popover (`--oai-bg-elevated`)**                | `#ffffff`             | `#2a2a2a`             | Model switcher menu, floating cards, dialogs                    |
| **Primary Ink (`--oai-ink`)**                             | `#0d0d0d`             | `#ececec`             | Headlines, assistant prose, active labels (`19.4:1` / `14.1:1`) |
| **Secondary Ink (`--oai-ink-secondary`)**                 | `#5d5d5d`             | `#b4b4b4`             | Supporting copy, prompt hints, parameter descriptions           |
| **Muted Ink (`--oai-ink-muted`)**                         | `#8f8f8f`             | `#8e8e8e`             | Timestamps, token counts, disclaimers, placeholder copy         |
| **Circular Action (`--oai-action` / `--oai-action-ink`)** | `#0d0d0d` / `#ffffff` | `#ffffff` / `#0d0d0d` | Circular Send/Stop disc, primary pill CTA                       |
| **API Health (`--oai-health` / `--oai-health-ink`)**      | `#10a37f` / `#0b7a5f` | `#10a37f` / `#34d399` | Live API endpoint dot, latency OK badge                         |
| **Warning (`--oai-warning` / `--oai-warning-ink`)**       | `#d97706` / `#92400e` | `#fbbf24` / `#fcd34d` | Context window threshold & rate-limit notice                    |
| **Danger (`--oai-danger` / `--oai-danger-ink`)**          | `#dc2626` / `#b91c1c` | `#f87171` / `#fca5a5` | Revoked API keys, destructive actions, validation errors        |

---

## 3. Typography & Reading Column Discipline

- **Primary Interface & Prose Stack (`--oai-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Body copy sits at `15px–16px` with relaxed `1.65` leading so dense technical explanations remain effortless to scan. Headlines use restrained `600` weight and tight `-0.025em` tracking without theatrical display flourishes.
- **Technical Monospace Stack (`--oai-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used strictly for fenced code snippets, inline identifiers, model slugs (`veritas-4.5`, `veritas-mini`), API key prefixes, and tabular token readouts.
- **Tabular Telemetry (`.oai-tabular`)**: Every token budget, context percentage, latency metric (`ms`), and per-million-token estimate applies `font-variant-numeric: tabular-nums` so numbers never shift horizontally while streaming.

---

## 4. Capsule Geometry & Elevation Hierarchy

| Token                   | Value    | Application                                                        |
| :---------------------- | :------- | :----------------------------------------------------------------- |
| `--oai-radius-sm`       | `8px`    | Code copy button, inline inputs, model menu items                  |
| `--oai-radius-md`       | `12px`   | Fenced code blocks, API playground cards, warning callouts         |
| `--oai-radius-bubble`   | `18px`   | User prompt bubble pills in conversational threads                 |
| `--oai-radius-composer` | `24px`   | Signature floating message composer capsule                        |
| `--oai-radius-pill`     | `9999px` | Circular Send/Stop disc, starter prompt chips, model switcher pill |

Shadows are intentionally whisper-quiet: `--oai-shadow-composer` anchors the floating input capsule with a delicate `1px` perimeter and soft blur, while `--oai-shadow-popover` elevates dropdown menus only when open. Resting layout cards prefer `--oai-border` hairlines over drop shadows.

---

## 5. Motion Choreography & Streaming Cadence

- **Calm Deceleration (`--oai-ease-calm`)**: `cubic-bezier(0.22, 1, 0.36, 1)` governs message entry (`.oai-msg-in` over `--oai-dur-stream: 260ms`) and button micro-press (`scale(0.97)` over `--oai-dur-fast: 120ms`).
- **Composer Focus Ring (`--oai-dur-base: 180ms`)**: `.oai-composer-ring` transitions border color to `--oai-border-focus` with `--oai-shadow-focus` smoothly on `:focus-within`.
- **Streaming Pulse & Health Heartbeat**: Active streaming appends a subtle circular dot (`.oai-stream-dot`) while the circular send control flips instantly to a centered stop square. Live API endpoints pulse gently via `.oai-health-pulse` (`2.4s`).
- **Reduced Motion**: Every transition and keyframe collapses immediately inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. Iconography, Interactive States & Clean-Room Identity

- **Quiet 1.65px Utility Icons (`OaiIcon` over `lucide-react`)**: Lightweight monochrome glyphs (`14px`–`20px`) keep copy, regenerate, attach, and search controls unobtrusive.
- **7-State Interactive Boundaries**: All inputs and buttons implement Default, Hover, Active, `:focus-visible`, Disabled (`opacity: 0.45`), Loading (`<OaiButton loading>`, `<OaiSpinner>`, `<OaiSkeleton>`), and Error (`.oai-input-error`, `aria-invalid="true"`, `role="alert"`).
- **Clean-Room Entity (`VeritasMark`)**: Uses a minimal concentric aperture glyph for **Veritas AI (清朗智能)** — zero OpenAI blossom trademarks.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** flood the interface with `#10a37f` green headers, green primary buttons, or rainbow AI gradients — `#10a37f` is strictly a subtle health/status accent.
- **NEVER** trap assistant answers inside heavy bordered boxes or colored chat bubbles; assistant prose lives directly on `--oai-bg-canvas`.
- **NEVER** replace the signature `24px` composer capsule and circular `#0d0d0d` / `#ffffff` send-stop disc with sharp rectangular corporate forms.
- **NEVER** break Light/Dark polarity inversion (e.g., leaving `#0d0d0d` text or dark buttons on `#212121` dark backgrounds).
- **NEVER** allow Simplified Chinese prose or titles to fall back to Songti serif.
