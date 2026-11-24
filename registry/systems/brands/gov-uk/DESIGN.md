# DESIGN.md — GOV.UK Design System (`govuk-frontend v6` Benchmark Spec)

> Unofficial clean-room study aligned to **`govuk-frontend v6`** (post-June 2025 Brand Refresh on `design-system.service.gov.uk`): `#1d70b8` Brand Blue global header with `#00ffe0` accent dot, `#f4f8fb` light-blue service navigation transition, `#ffffff` page canvas, `#f3f3f3` light grey surface, `#cecece` border, `#484949` secondary text, `#0f7a52` Start/Submit green (`2px` `#083d29` shadow), `#ca3535` error red (`5px` frames), `#54319f` visited link purple, `#ffdd00` Focus Yellow (`box-shadow: 0 -2px #ffdd00, 0 4px #0b0c0c`), and `0px` sharp geometry.

> **Dark Mode Provenance Notice (`modeProvenance: { light: "official", dark: "extrapolated" }`)**:
> As of `govuk-frontend v6`, the UK Government Digital Service (GDS) has **NOT** published an official GOV.UK Dark Mode. The Light Mode (`:root`) faithfully implements official `govuk-frontend v6` tokens. The `.dark` token set in `tokens.css` is an **unofficial ToneNote high-contrast preview extrapolation** provided solely so multi-theme preview environments stay readable with zero white-surface leaks. Production civic services targeting strict GDS conformance should default to Light Mode (`:root`) and respect OS Forced Colors (`forced-colors: active`).

---

## 1. Public Service Philosophy: "Do Less, Include Everyone"

The GOV.UK Design System is the global accessibility benchmark for public services. It removes every decorative distraction so citizens under stress, on low-bandwidth connections, using screen readers, keyboard-only navigation, or 400% screen magnification can complete critical tasks reliably:

1. **`govuk-frontend v6` Brand Refresh Chrome**: The legacy black global bar (`#0b0c0c`) + `10px` blue divider has been replaced by a unified **`#1d70b8` Brand Blue header** (`--gov-header-bg`) featuring the `#00ffe0` wordmark accent dot (`--gov-header-accent`), paired with a **`#f4f8fb` light-blue service navigation strip** (`--gov-template-bg`, `blue.tint-95`).
2. **Uncompromising `0px` Sharp Corners (`--gov-radius: 0px`)**: Every button, input, radio box, phase banner tag, error summary, notification banner, skeleton placeholder, and summary list stays strictly square.
3. **Signature High-Visibility Focus Yellow (`#ffdd00`) + `4px` Contrasting Bottom Underline**: Focused links and buttons snap instantaneously (`0ms`) to solid **`#ffdd00`** with **`#0b0c0c`** text and a **`4px`** bottom underline (`box-shadow: 0 -2px #ffdd00, 0 4px #0b0c0c` in Light; `0 4px #ffffff` in Dark preview). Text inputs pair a **`3px` solid `#ffdd00` outer outline** with an **`inset 0 0 0 2px #0b0c0c`** inner border.
4. **One Thing Per Page & Tactile `2px` Buttons**: Multi-field forms split into focused single-question steps followed by a **Check your answers** `Summary List` and a solid **`#0f7a52`** Confirmation Panel. Buttons sit on a solid `2px` bottom shadow (`box-shadow: 0 2px 0 var(--gov-green-shadow)`) that depresses `2px` on `:active`.

---

## 2. Color System (`govuk-frontend v6` Light vs. Extrapolated Dark Preview)

Every Light Mode pair is grounded in `govuk-frontend v6` and meets or exceeds WCAG 2.2 AA (`>= 4.5:1`), with body ink exceeding AAA (`19.6:1`):

| Semantic Token            | Light Mode (`:root`, Official v6) | Dark Preview (`.dark`, Unofficial Extrapolation) | Role                                                               |
| :------------------------ | :-------------------------------- | :----------------------------------------------- | :----------------------------------------------------------------- |
| **`--gov-bg`**            | `#ffffff`                         | `#0b0c0c`                                        | Primary page canvas                                                |
| **`--gov-template-bg`**   | `#f4f8fb`                         | `#111820`                                        | v6 light-blue service nav & footer wash (`blue.tint-95`)           |
| **`--gov-surface`**       | `#f3f3f3`                         | `#16181a`                                        | Secondary cards & light grey panels (`black.tint-95`)              |
| **`--gov-header-bg`**     | `#1d70b8`                         | `#144e81`                                        | Global header chrome (paired with `#00ffe0` `--gov-header-accent`) |
| **`--gov-ink`**           | `#0b0c0c`                         | `#ffffff`                                        | Headings & primary body ink (`19.6:1`)                             |
| **`--gov-ink-secondary`** | `#484949`                         | `#c2c7cc`                                        | Hints, metadata, captions (`black.tint-25`)                        |
| **`--gov-border`**        | `#cecece`                         | `#485056`                                        | Structural dividers & inset borders (`black.tint-80`)              |
| **`--gov-focus`**         | `#ffdd00` (`#0b0c0c` ink)         | `#ffdd00` (`#0b0c0c` ink)                        | Global `0ms` keyboard focus highlight                              |
| **`--gov-green`**         | `#0f7a52` (`shadow #083d29`)      | `#0f7a52` (`shadow #083d29`)                     | v6 Start / Submit CTA & Confirmation Panel (`hover #0b5c3e`)       |
| **`--gov-blue`**          | `#1d70b8` (`visited #54319f`)     | `#6cb4ee` (`visited #c8aff7`)                    | Underlined links & service navigation (`hover #003078`)            |
| **`--gov-red`**           | `#ca3535` (`shadow #651b1b`)      | `#ff8585` (`solid #ca3535`)                      | v6 `5px` Error Summary border, invalid inputs & inline errors      |

### Link Underline Craft

- Default: `text-decoration: underline; text-decoration-thickness: max(1px, 0.0625rem); text-underline-offset: 0.1578em; text-decoration-skip-ink: none;`
- Hover: `text-decoration-thickness: max(3px, 0.1875rem, 0.12em);` — thickening rather than removing underlines guarantees color-blind discoverability.
- Focus: switches immediately to `#ffdd00` block fill + `4px` bottom bar (`box-shadow: 0 -2px var(--gov-focus), 0 4px var(--gov-focus-underline)`).

---

## 3. Error Recovery & Boundary States

1. **Top-of-page `GovErrorSummary` (`5px solid var(--gov-red)`)**: Renders directly above `<h1>` with `role="alert"` and `tabIndex={-1}`, listing every validation error as bold underlined anchor links that programmatically `.focus()` each offending input.
2. **Inline Field Error Rail (`.gov-form-group-error`)**: Wraps invalid fields in `border-left: 5px solid var(--gov-red); padding-left: 15px;` with plain-language inline error text and a `2px` `--gov-red` input border (`.gov-input-error`).
3. **Loading Boundary States (`GovSpinner` & `GovSkeleton`)**: Async submissions disable duplicate submits via `aria-busy` and render crisp square (`0px`) `.gov-skeleton` placeholders or a high-contrast `.gov-spinner` indicator, pausing animation automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Typography & Reading-Level Discipline

- **Latin Sans (`Atkinson Hyperlegible`)**: Clean-room open-source substitute for GDS Transport, designed by the Braille Institute for unmistakable glyph disambiguation (`1 / I / l`, `0 / O`).
- **Modern CJK Pairing (`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`)**: Crisp Simplified Chinese legibility with zero Songti fallback.
- **Monospace (`IBM Plex Mono`)**: Strictly for reference codes (`HDJ2123F`), postcodes, security codes, and tabular schedules.
- **Line Measure**: Constrain main prose column to `2/3` desktop width (`<= 66ch`) with generous `1.5` line height.

---

## 5. Restrained Motion & Anti-Slop Redlines

- **Focus State**: `0ms` instantaneous snap (`#ffdd00`) — never ease or fade keyboard focus.
- **Button Press**: `80ms` (`--gov-dur-fast`) background transition + `2px` downward `:active` shift.
- **Disclosures (`GovDetails` / Accordion)**: `140ms` (`--gov-dur-normal`) subtle opacity reveal (`.gov-reveal`), clamped to `0.01ms` under `prefers-reduced-motion: reduce`.
- **DO NOT** mix legacy v5 colors (`#00703c`, `#d4351c`, `#f3f2f1`, `#505a5f`, `#b1b4b6`, black header + `10px` blue bar) with v6 tokens.
- **DO NOT** round GOV.UK controls into pills or replace `GovErrorSummary` with ephemeral toast notifications.
- **DO NOT** claim GDS has an official Dark Mode; document `.dark` honestly as an extrapolated preview.
- **DO NOT** use UK Royal Crown trademarks or unlicensed GDS Transport font files.

---

## 6. Component Anatomy & Public Service Scene Blueprints

- **Mandatory Form & Navigation Components**:
  - **`GovHeader` + Service Navigation**: Full-width `#1d70b8` Brand Blue bar with `#00ffe0` accent dot paired with a `#f4f8fb` light-blue service strip and `BETA` / `LIVE` phase tag.
  - **`GovButton`**: Strictly `0px` corners with `box-shadow: 0 2px 0 var(--gov-green-shadow)` in `#0f7a52` (`Start now`, `Continue`, `Accept and send`) and grey secondary actions.
  - **`GovSummaryList`**: Structured key / value / `Change` link rows powering the mandatory "Check your answers" step before any public submission.
  - **`GovNotificationBanner` & `GovInsetText`**: Thick `5px` outer frame (`--gov-blue` or `--gov-green`) for important status announcements, and `10px` left border for contextual reading notes.
- **Four Reference Scenes**:
  - `examples/landing.tsx`: Public service start page with eligibility bullet list, inset guidance, green `Start now ›` CTA, and related links rail.
  - `examples/workspace.tsx`: Multi-step "One Thing Per Page" citizen application flow with live `GovErrorSummary`, `Check your answers` summary list, and `#0f7a52` Confirmation Panel.
  - `examples/content-or-chat.tsx`: Structured guidance manual with numbered contents list, expandable `GovDetails` disclosures, and callout notices.
  - `examples/auth-and-settings.tsx`: Reference-number sign-in with strict inline error rails and accessible contact/correspondence preferences.
