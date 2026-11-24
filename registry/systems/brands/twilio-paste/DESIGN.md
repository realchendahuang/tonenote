# DESIGN.md — Twilio Paste Design System (RelayPulse API Spec)

> Unofficial clean-room open-source token normalization inspired by **Twilio Paste** (`github.com/twilio-labs/paste`, `paste.twilio.design/`, MIT). Celebrated across the industry as a **communications API console & WCAG accessibility benchmark**: warm paper-slate neutral surfaces (`#f4f4f6` / `#ffffff`) paired with deep navy ink (`#121c2d`), calibrated dark ink-slate (`#0e1522` / `#161f30`), bold Cobalt Blue (`#0263e0`) interactive controls with unmistakable dual-ring keyboard focus halos, textbook form ergonomics, and structured message/webhook telemetry logs. Uses fictional platform **RelayPulse API** (脉冲通信台) with zero Twilio trademarks.

---

## 1. Philosophy & Visual Thesis: Accessibility-First Communications Engineering

Programmable communications consoles operate under extreme cognitive pressure: engineers debug failed OTP deliveries, inspect SIP trunk 503 cascades, rotate HMAC webhook secrets, and configure regulatory sender pools — often via keyboard navigation or assistive screen readers. Paste makes accessibility the primary aesthetic engine rather than an afterthought:

1. **Warm Paper-Slate & Deep Navy Ink (`#f4f4f6` / `#ffffff` / `#121c2d`)**: Instead of harsh sterile grey or pure black `#000000`, Light Mode anchors on warm paper-slate `--pst-bg` (`#f4f4f6`) and crisp `--pst-surface` (`#ffffff`) paired with deep navy `--pst-ink` (`#121c2d`, `17.08:1` AAA). Dark Mode translates smoothly into deep navy-slate (`#0e1522` / `#161f30`).
2. **Unmistakable Bold Dual Focus Rings (`--pst-shadow-focus`)**: Every keyboard-focusable button, filter pill, switch, and text input renders a thick, high-contrast two-layer focus ring (`0 0 0 2px <surface>, 0 0 0 4px <focus-cobalt>`), staying clearly visible whether the element sits on white paper, subtle slate, or solid blue.
3. **Textbook Form Ergonomics**: Inputs never rely on disappearing placeholders. Every form control pairs a visible bold label, an explicit crimson required indicator dot when mandatory, persistent help copy underneath, and icon-prefixed `role="alert"` error statements when validation fails.
4. **Non-Color Semantic Redundancy**: Delivery badges (`Delivered`, `Queued`, `Undelivered`, `Throttled`) and callouts always combine calibrated tint fills, AA text ink, explicit icons/dots, and monospace status codes (`200`, `429`, `30008`) so color is never the sole carrier of meaning.

---

## 2. Color & Surface Hierarchy (`:root` Light Default + `.dark`)

All color roles map cleanly between Light Mode (`:root`, default API console posture) and calibrated Deep Navy-Slate Dark Mode (`.dark`):

| CSS Token (`tokens.css`)                    | Light Mode (`:root`, Default) | Dark Mode (`.dark`)                     | Comms API Console Role                                                                   |
| :------------------------------------------ | :---------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------------------- |
| `--pst-bg`                                  | `#f4f4f6`                     | `#0e1522`                               | Warm paper-slate (Light) / deep navy-slate (Dark) page canvas                            |
| `--pst-surface`                             | `#ffffff`                     | `#161f30`                               | API cards, message log tables, webhook debugger panels, forms                            |
| `--pst-surface-subtle`                      | `#eaecee`                     | `#1f2a3f`                               | Table headers, secondary action wells, toggle tracks, skeletons                          |
| `--pst-surface-hover`                       | `#e1e4ea`                     | `#27354f`                               | Table row hover washes and secondary button active fills                                 |
| `--pst-surface-code`                        | `#f7f8fa`                     | `#111827`                               | JSON webhook payloads, HTTP headers, SDK quickstart blocks                               |
| `--pst-rail` / `--pst-rail-surface`         | `#121c2d` / `#1d2b44`         | `#0a101b` / `#162135`                   | Signature Twilio Console deep navy navigation rail and active rail cards                 |
| `--pst-rail-ink` / `--pst-rail-muted`       | `#f4f6fa` / `#a3b1c9`         | `#f4f6fa` / `#9ca8bd`                   | High-contrast foreground and muted navigation labels inside the dark console rail        |
| `--pst-signal-red`                          | `#f22f46`                     | `#ff4d61`                               | Brand signal indicator dot (non-text accent; pair with `--pst-crimson` for AA text/CTAs) |
| `--pst-font-display`                        | `Plus Jakarta Sans`, `Inter`  | `Plus Jakarta Sans`, `Inter`            | Geometric neo-grotesque display stack echoing TwilioSansDisplay for page heroes          |
| `--pst-ink`                                 | `#121c2d`                     | `#f4f6fa`                               | Deep navy primary headings, active inputs, Message SID values                            |
| `--pst-ink-secondary`                       | `#424d61`                     | `#c4cddb`                               | Body prose, form guidance, secondary log metadata                                        |
| `--pst-ink-muted`                           | `#576277`                     | `#9ca8bd`                               | Column captions, timestamps, helper text, subtle labels                                  |
| `--pst-primary` / `--pst-primary-hover`     | `#0263e0` / `#004ab0`         | `#1c6ee8` / `#115ad0`                   | Primary Cobalt CTA fill (Send Replay, Save Signing Secret)                               |
| `--pst-primary-ink` / `--pst-primary-soft`  | `#0251b8` / `#e8f2ff`         | `#8ec2ff` / `rgba(75, 152, 255, 0.2)`   | Interactive links, Queued/Info badges, active tab pills                                  |
| `--pst-ink-on-primary`                      | `#ffffff`                     | `#ffffff`                               | Foreground ink on `--pst-primary` and `--pst-primary-hover`                              |
| `--pst-crimson` / `--pst-crimson-hover`     | `#c21b22` / `#9e1218`         | `#cc242b` / `#ab1b21`                   | Destructive CTA fill (Revoke API Key), required field marker                             |
| `--pst-crimson-ink` / `--pst-crimson-soft`  | `#a3141a` / `#feeced`         | `#ff969a` / `rgba(235, 76, 86, 0.2)`    | Undelivered error badges, inline `role="alert"` copy (`--pst-ink-on-crimson`: `#ffffff`) |
| `--pst-success` / `--pst-success-hover`     | `#0d7537` / `#095c2b`         | `#127d3e` / `#0d6631`                   | Verified delivery CTA fill (`--pst-ink-on-success`: `#ffffff`)                           |
| `--pst-success-ink` / `--pst-success-soft`  | `#0a612d` / `#eafaf0`         | `#6ee39c` / `rgba(44, 196, 104, 0.18)`  | Delivered `200 OK` badges, HMAC verified banners                                         |
| `--pst-warning` / `--pst-warning-ink`       | `#c47200` / `#7d4400`         | `#f2a92c` / `#ffce70`                   | Throttled `429` badges, retry backoff notices (`--pst-warning-soft`)                     |
| `--pst-neutral-soft` / `--pst-neutral-ink`  | `#e6e8ee` / `#3f495c`         | `rgba(156, 168, 189, 0.18)` / `#cbd3e1` | Neutral channel tags (`SMS`, `VOICE`, `OTP`), inactive filter pills                      |
| `--pst-border` / `--pst-border-strong`      | `#cacdd8` / `#8891aa`         | `#2a3750` / `#465778`                   | `1px` card outlines (`--pst-border`) and form control strokes (`--pst-border-strong`)    |
| `--pst-border-focus` / `--pst-border-error` | `#0263e0` / `#c21b22`         | `#8ec2ff` / `#ff969a`                   | High-contrast focus border and invalid form control rim                                  |
| `--pst-divider`                             | `rgba(18, 28, 45, 0.1)`       | `rgba(244, 246, 250, 0.11)`             | Row separators and panel header dividers                                                 |

---

## 3. Typography & CJK Discipline

Communications API consoles pair explicit instructional form labels with high-precision alphanumeric identifiers:

- **Primary UI Stack (`--pst-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Generous `1.45–1.55` line-height on help copy and callouts keeps dense developer guidance effortlessly scannable in both English and Simplified Chinese.
- **SID & Webhook Monospace (`--pst-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mandatory on Message SIDs (`SM98f2a41c`), E.164 phone numbers (`+1 415 555 0148`), HTTP status codes, `X-RelayPulse-Signature` HMAC digests, and JSON payloads.
- **CJK Rendering Safety**: `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` prevent fallback to mismatched serif faces inside Chinese form labels, error explanations, and delivery logs.
- **Tabular Metrics (`.pst-tabular`)**: Applied to delivery percentages (`99.84%`), latency histograms (`142 ms`), HTTP retry counts, and per-second rate ceilings.

| Type Role                  | Font Token        | Size / Line-Height   | Weight    | API Console Application                                                                |
| :------------------------- | :---------------- | :------------------- | :-------- | :------------------------------------------------------------------------------------- |
| **Console Page Title**     | `--pst-font-sans` | `22px–26px` / `1.22` | `600`     | Overview banner, debugger title, key management header                                 |
| **Panel / Form Legend**    | `--pst-font-sans` | `14px–15px` / `1.35` | `600`     | Card headers, fieldset section headings, callout titles                                |
| **Form Label & Body**      | `--pst-font-sans` | `12px–13px` / `1.48` | `400–600` | Required form labels (`600`), table rows, instructional text                           |
| **Help Copy & Error Line** | `--pst-font-sans` | `11px–12px` / `1.45` | `400–500` | Persistent field help (`--pst-ink-muted`), `role="alert"` errors (`--pst-crimson-ink`) |
| **SID / Header / JSON**    | `--pst-font-mono` | `11px–12px` / `1.55` | `400–500` | Message SIDs, E.164 numbers, curl/SDK blocks, webhook bodies                           |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Disciplined Radius System**: `--pst-radius-sm` (`4px`) across buttons, inputs, status badges, and code containers; `--pst-radius-md` (`8px`) across cards, callout panels, and inspector drawers; `--pst-radius-pill` (`9999px`) reserved strictly for live stream dots, required field indicators, and switch thumbs.
2. **Low-Noise Elevation**: Standard panels sit grounded with `1px solid var(--pst-border)` and `--pst-shadow-card`, stepping cleanly to `--pst-shadow-elevated` on active inspection cards or modal-style forms.
3. **Form Vertical Cadence**: Stack form fields with generous `14px` vertical spacing (`space-y-3.5`), pairing visible label → `36px` input (`h-9`) → persistent help/error slot so validation state transitions never cause disorienting layout jumps.
4. **390px & 540px Mobile Safety**: Root scene wrappers enforce `overflow-x-hidden`; all grid columns apply `min-w-0`; message log tables, SDK code snippets, and JSON webhook bodies sit inside `overflow-x-auto` containers so zero horizontal clipping happens on `390px` viewports.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Accessibility Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Icons**: `RelayWaveMark` (geometric signal relay nodes) and `PstIcon` (`lucide-react` at `1.75px` stroke width across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Disciplined Action Buttons**: `PstButton` (`primary`, `secondary`, `destructive`, `success`, `link`) with `.pst-btn-motion`, bold `.pst-focus-ring`, and embedded `PstSpinner` (`aria-busy`).
- **Accessible Form Controls**: `PstField` supporting `required` (visible crimson dot + `aria-required="true"`), persistent `helpText` (`aria-describedby`), and icon-prefixed inline `error` (`aria-invalid="true"` + `role="alert"`). Paired with `PstSwitch`, `PstCallout`, `PstBadge`, `PstCard`, and `PstSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                     | Default                                                       | Hover                           | Focus-Visible                               | Active / Selected                        | Disabled / Loading / Error                                                             |
| :---------------------------- | :------------------------------------------------------------ | :------------------------------ | :------------------------------------------ | :--------------------------------------- | :------------------------------------------------------------------------------------- |
| **`PstButton` (Primary)**     | `--pst-primary` bg, `--pst-ink-on-primary` ink, `4px` radius  | `--pst-primary-hover` (`100ms`) | Dual ring `--pst-shadow-focus`              | Solid deep cobalt press                  | `opacity-45`; `loading` shows `PstSpinner` + `aria-busy`                               |
| **`PstButton` (Secondary)**   | `--pst-surface` bg, `1px` `--pst-border-strong`, `--pst-ink`  | `--pst-surface-subtle`          | Dual ring `--pst-shadow-focus`              | `--pst-surface-hover`                    | Clean dim preserving `36px` height                                                     |
| **`PstButton` (Destructive)** | `--pst-crimson` bg, `--pst-ink-on-crimson` ink                | `--pst-crimson-hover`           | Dual ring `--pst-shadow-focus`              | Deep crimson press                       | Explicit destructive action separation                                                 |
| **`PstField`**                | `--pst-surface` bg, `1px` `--pst-border-strong`, `4px` radius | `--pst-ink-muted` rim           | `--pst-border-focus` + `--pst-shadow-focus` | Caret focus                              | `.pst-input-error` (`--pst-border-error` + `--pst-shadow-error`) + icon `role="alert"` |
| **`PstBadge` (Telemetry)**    | Calibrated soft tint + AA `-ink`, `4px` radius                | Border accent                   | `.pst-focus-ring`                           | Solid `-ink` rim + `aria-pressed="true"` | Paired with status dot / code prefix                                                   |

### Accessibility-First Motion Choreography

| Token              | Value                        | Choreography Role                                                                              |
| :----------------- | :--------------------------- | :--------------------------------------------------------------------------------------------- |
| `--pst-dur-fast`   | `100ms`                      | Dual focus rings, buttons, filter pills, switch thumbs (`.pst-btn-motion`, `.pst-input-shell`) |
| `--pst-dur-panel`  | `170ms`                      | Webhook inspector cards and inline alert mounts (`.pst-panel-in`)                              |
| `--pst-ease-paste` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp zero-vertigo deceleration                                                                |

All animations and keyframes (`pst-panel-in`, `pst-pulse-relay`, `pst-spin`, `pst-shimmer`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every ink, muted caption, button, and delivery status badge exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both Light (`:root`, default) and Dark (`.dark`) polarities:

- **Light Mode (`:root`) Paper-Slate & Navy Ink**:
  - `--pst-ink` (`#121c2d`) on `--pst-surface` (`#ffffff`) = **`17.08:1`** (AAA); on `--pst-surface-subtle` (`#eaecee`) = **`14.42:1`**.
  - `--pst-ink-secondary` (`#424d61`) on `--pst-surface` (`#ffffff`) = **`8.52:1`**; on `--pst-surface-subtle` (`#eaecee`) = **`7.19:1`**.
  - `--pst-ink-muted` (`#576277`) on `--pst-surface` (`#ffffff`) = **`6.14:1`**; on `--pst-surface-subtle` (`#eaecee`) = **`5.19:1`**.
- **Dark Mode (`.dark`) Deep Ink-Slate**:
  - `--pst-ink` (`#f4f6fa`) on `--pst-surface` (`#161f30`) = **`15.25:1`** (AAA); on `--pst-surface-subtle` (`#1f2a3f`) = **`13.28:1`**.
  - `--pst-ink-secondary` (`#c4cddb`) on `--pst-surface` (`#161f30`) = **`10.29:1`**; on `--pst-surface-subtle` (`#1f2a3f`) = **`8.97:1`**.
  - `--pst-ink-muted` (`#9ca8bd`) on `--pst-surface` (`#161f30`) = **`6.87:1`**; on `--pst-surface-subtle` (`#1f2a3f`) = **`5.99:1`**.
- **Action, Destructive & Success CTAs**:
  - Light Primary: `#ffffff` on `--pst-primary` (`#0263e0`) = **`5.44:1`** (hover `#004ab0` = **`8.06:1`**); Crimson `#ffffff` on `#c21b22` = **`6.05:1`**; Success `#ffffff` on `#0d7537` = **`5.81:1`**.
  - Dark Primary: `#ffffff` on `--pst-primary` (`#1c6ee8`) = **`4.72:1`** (hover `#115ad0` = **`6.18:1`**); Crimson `#ffffff` on `#cc242b` = **`5.45:1`**; Success `#ffffff` on `#127d3e` = **`5.21:1`**.
- **Comms Telemetry Badges**:
  - Light badges: Primary `#0251b8` on `#e8f2ff` = **`6.47:1`**, Crimson `#a3141a` on `#feeced` = **`6.90:1`**, Success `#0a612d` on `#eafaf0` = **`7.04:1`**, Warning `#7d4400` on `#fff5db` = **`7.16:1`**, Neutral `#3f495c` on `#e6e8ee` = **`7.39:1`**.
  - Dark badges over `--pst-surface` (`#161f30`): Primary `#8ec2ff` = **`6.43:1`**, Crimson `#ff969a` = **`6.37:1`**, Success `#6ee39c` = **`7.43:1`**, Warning `#ffce70` = **`7.92:1`**, Neutral `#cbd3e1` = **`7.86:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** strip keyboard focus rings (`outline-none` without `--pst-shadow-focus`) — bold dual-ring focus visibility is Paste's defining accessibility signature.
2. **NEVER** replace visible form labels or persistent help text with placeholder-only inputs, or emit error messages without an explicit icon + `role="alert"` + `aria-invalid="true"`.
3. **NEVER** indicate delivery failure (`Undelivered`) or throttling (`Throttled`) with color alone — always pair status badges with text labels, dots/icons, and numeric error codes.
4. **NEVER** use raw `--pst-warning` (`#c47200`) for small Light Mode text — always apply `--pst-warning-ink` (`#7d4400`, `7.16:1`).
5. **NEVER** bloat API forms and telemetry tables with consumer `24px` pill radii, glassmorphism blur, or bouncy hover lifts.
6. **NEVER** omit `overflow-x-auto` on Message SID log tables, HMAC header blocks, or JSON webhook payloads.
7. **NEVER** embed proprietary Twilio red-circle/four-dot trademarks — always use clean-room `RelayWaveMark` and `RelayPulse API` fictional entities.
