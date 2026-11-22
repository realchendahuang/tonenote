# GOV.UK Design System — AI Coding Skill (`gov-uk`)

Use this skill when building civic portals, public-sector applications, compliance workflows, or WCAG 2.2 AA/AAA accessibility-first web forms grounded in the **GOV.UK Design System (GDS Frontend v5)**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — `#ffffff`/`#0b0c0c`/`#f3f2f1` civic surface hierarchy, `#ffdd00` + `4px` bottom underline focus contract, `#00703c` tactile Start/Submit green, `5px` `#d4351c` error recovery architecture, `0px` sharp geometry, and One-Thing-Per-Page patterns.
2. `tokens.css` — All `--gov-*` light & `.dark` (`color-scheme: dark`) custom properties, `.gov-link` `1px → 3px` underline rules, `.gov-btn` 2px bottom shadow press physics, `.gov-input` `3px #ffdd00` + `2px` inset focus rings, `.gov-error-summary`, `.gov-form-group-error`, and `.gov-inset-text`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Focus yellow lab, shadowed buttons, GDS v5 tags, Summary List, error frames | `primitives.tsx` | `<GovButton>` (`0px` + `2px` bottom shadow), `<GovLink>` (`1px→3px` underline + `#ffdd00` focus), `<GovPhaseBanner>` (`BETA`), `<GovErrorSummary>`, `<GovSummaryList>`, `<GovTextInput>`, `<GovRadios>`, Focus Yellow Simulator |
| Public service landing / Start Page with related sidebar | `examples/landing.tsx` | Black global bar + `10px` `#1d70b8` divider, `BETA` Phase Banner, breadcrumbs, `2/3` prose column, `10px` inset text, `#00703c` `Start now >` button with interactive eligibility pre-check, related links rail |
| Multi-step public form with live validation & Check-your-answers | `examples/workspace.tsx` | Authentic **One-Thing-Per-Page** 4-step workflow, real `5px` `#d4351c` Error Summary with click-to-focus anchor links, GDS `Day/Month/Year` date input, `<GovSummaryList>` with `Change` jump links, solid `#00703c` confirmation panel |
| Policy handbook, guidance documentation & plain-language tools | `examples/content-or-chat.tsx` | Service Manual contents list, `5px` Notification Banner, interactive `Details` & `Accordion` (`Show all sections`), Plain Language jargon simplifier, Service Standard audit table |
| Civic One Login authentication & accessibility preferences | `examples/auth-and-settings.tsx` | 2-step One-Thing-Per-Page email + 6-digit OTP sign-in with real error summary, `<GovSummaryList>` inline preference editor, focus contrast check & session log |

---

## Step 3: Non-Negotiable GOV.UK Execution Rules

1. **Preserve the `#ffdd00` + `4px` bottom underline focus signature**: every link, button, and input must snap instantaneously (`0ms`) into high-visibility `#ffdd00` yellow focus in both Light and Dark themes.
2. **Maintain strict `0px` sharp corners** across all buttons, inputs, banners, error summaries, radios, and cards—zero rounded SaaS pills.
3. **Never hide form validation inside toasts**: always render a `5px` `#d4351c` `<GovErrorSummary>` above the heading with clickable anchor links that `.focus()` each `.gov-form-group-error` field.
4. **Keep underlines visible on links**: default `max(1px, 0.0625rem)` thickening to `max(3px, 0.1875rem, 0.12em)` on hover so links never depend on hue alone.
5. **Respect clean-room & typography rules**: use `Atkinson Hyperlegible` + `Noto Sans SC` (zero Songti), keep all crests clean-room geometric (`GovCrestMark`), and enforce `>= 4.5:1` WCAG AA contrast in both Light and Dark modes.
