# GOV.UK Design System — Agent Execution Protocol (`gov-uk`)

> **Use when**: Building public-sector portals, government forms, compliance workflows, or WCAG 2.2 AA/AAA accessibility-first applications modeled on **`govuk-frontend v6`** (2025 Brand Refresh).
> **Mode provenance**: Light Mode (`:root`) is aligned to official `govuk-frontend v6`. GDS has **not** published an official Dark Mode; `.dark` is an unofficial high-contrast preview extrapolation.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                     | CSS Variable                                                                 | Light (`:root`, Official v6)     | Dark (`.dark`, Extrapolated)     |
| :----------------------- | :--------------------------------------------------------------------------- | :------------------------------- | :------------------------------- |
| Page Canvas              | `--gov-bg`                                                                   | `#ffffff`                        | `#0b0c0c`                        |
| Service Nav / Transition | `--gov-template-bg`                                                          | `#f4f8fb`                        | `#111820`                        |
| Secondary Surface        | `--gov-surface`                                                              | `#f3f3f3`                        | `#16181a`                        |
| Global Header            | `--gov-header-bg`                                                            | `#1d70b8`                        | `#144e81`                        |
| Header Wordmark Accent   | `--gov-header-accent`                                                        | `#00ffe0`                        | `#00ffe0`                        |
| Primary Ink              | `--gov-ink`                                                                  | `#0b0c0c`                        | `#ffffff`                        |
| Secondary Ink            | `--gov-ink-secondary`                                                        | `#484949`                        | `#c2c7cc`                        |
| Structural Border        | `--gov-border`                                                               | `#cecece`                        | `#485056`                        |
| Strong Control Border    | `--gov-border-strong`                                                        | `#0b0c0c`                        | `#d4d8dc`                        |
| Focus Highlight          | `--gov-focus`                                                                | `#ffdd00`                        | `#ffdd00`                        |
| Focus Ink / Bar          | `--gov-focus-ink` / `--gov-focus-underline`                                  | `#0b0c0c` / `#0b0c0c`            | `#0b0c0c` / `#ffffff`            |
| Start / Submit Green     | `--gov-green` (`--gov-green-hover`, `--gov-green-shadow`)                    | `#0f7a52` (`#0b5c3e`, `#083d29`) | `#0f7a52` (`#148f61`, `#083d29`) |
| Brand Link Blue          | `--gov-blue` (`--gov-blue-hover`, `--gov-blue-visited`)                      | `#1d70b8` (`#003078`, `#54319f`) | `#6cb4ee` (`#a5d3f8`, `#c8aff7`) |
| Error Red                | `--gov-red` (`--gov-red-solid`, `--gov-red-shadow`)                          | `#ca3535` (`#ca3535`, `#651b1b`) | `#ff8585` (`#ca3535`, `#651b1b`) |
| Inverse Button           | `--gov-btn-inverse-bg` / `--gov-btn-inverse-ink`                             | `#ffffff` / `#1d70b8`            | `#f3f3f3` / `#0b0c0c`            |
| Geometry & Motion        | `--gov-radius` / `--gov-dur-instant` / `--gov-dur-fast` / `--gov-dur-normal` | `0px` / `0ms` / `80ms` / `140ms` | `0px` / `0ms` / `80ms` / `140ms` |

---

## 2. Reusable Primitives & Reference Scenes

- **Core primitives (`primitives.tsx`)**: `<GovGlobalHeader>`, `<GovPhaseBanner>`, `<GovButton>` (`primary | start | secondary | warning | inverse`, supports `loading`), `<GovLink>`, `<GovTag>`, `<GovErrorSummary>`, `<GovNotificationBanner>`, `<GovInsetText>`, `<GovSummaryList>`, `<GovTextInput>`, `<GovRadios>`, `<GovDetails>`, `<GovSpinner>`, `<GovSkeleton>`, `<GovCrestMark>`.
- **Reference compositions**:
  - Service Start Page: `examples/landing.tsx` (`#1d70b8` header + `#f4f8fb` strip, `2/3` prose, `#0f7a52` Start CTA).
  - One-Thing-Per-Page Form: `examples/workspace.tsx` (multi-step form, live `5px` `#ca3535` `<GovErrorSummary>`, `<GovSummaryList>`, `#0f7a52` confirmation panel).
  - Citizen Guidance Manual: `examples/content-or-chat.tsx` (contents list, notification banner, accordion, plain-language checker, fee table).
  - Two-Step Auth & Preferences: `examples/auth-and-settings.tsx` (email + 6-digit OTP validation, inline Summary List editors).

---

## 3. Interaction & Boundary State Rules

1. **Focus (`:focus-visible`)**: Must snap at `0ms` (`--gov-dur-instant`). Links & buttons use `--gov-focus` (`#ffdd00`) fill with `--gov-focus-ink` (`#0b0c0c`) and a `4px` bottom underline (`--gov-focus-underline`). Inputs use `3px solid var(--gov-focus)` outer outline plus `inset 0 0 0 2px var(--gov-focus-input-ring)`.
2. **Error Validation**: Never disable submit buttons to hide errors, and never use auto-dismissing toasts. Render `<GovErrorSummary>` (`5px solid var(--gov-red)`) above `<h1>` with `role="alert"` and `tabIndex={-1}`, link each error item directly to its input ID, and wrap invalid fields in `.gov-form-group-error` + `.gov-input-error`.
3. **Loading**: Use `<GovButton loading>` (`aria-busy="true"`, embedded `<GovSpinner>`) during async form submission and `<GovSkeleton>` (`0px` sharp bars) for delayed Summary List / status loads.
4. **Reduced Motion**: Every `.gov-reveal`, `.gov-spinner`, and `.gov-skeleton` animation clamps to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Do / Don't Anti-Examples

### 1) Geometry & Header Chrome

```tsx
// DON'T: legacy v5 black bar, rounded pill buttons, or old #00703c green
<header className="bg-[#0b0c0c] border-b-[10px] border-[#1d70b8]" />
<button className="rounded-full bg-[#00703c] text-white">Start now</button>

// DO: govuk-frontend v6 Brand Blue header + 0px #0f7a52 shadowed button
<GovGlobalHeader serviceName="Renew a civic digital pass" />
<GovButton variant="start">Start now</GovButton>
```

### 2) Validation Recovery

```tsx
// DON'T: hide form errors in a disappearing corner toast
toast.error("Invalid email");

// DO: top-of-page 5px Error Summary + field-level 5px left rail
<GovErrorSummary title="There is a problem" errors={errors} onSelectField={focusField} />
<GovTextInput id="email" label="Email address" error={errorMap.email} />
```

### 3) Dark-Safe Semantic Tokens (Zero `bg-white` Leaks)

```tsx
// DON'T: hardcode bg-white or #f3f2f1 inside components
<button className="bg-white hover:bg-[#f3f2f1] text-[#0b0c0c]">Inverse</button>

// DO: reference --gov-btn-inverse-* semantic variables
<GovButton variant="inverse">Inverse action</GovButton>
```

---

## 5. Host Project Adoption Checklist

- [ ] Load `Atkinson Hyperlegible`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` (never bundle proprietary GDS Transport or UK Royal Crown assets).
- [ ] Import `tokens.css` once at app root; default production civic apps to Light Mode (`:root`), and clearly label `.dark` as an unofficial preview if exposed.
- [ ] Verify keyboard `Tab` traversal snaps to `#ffdd00` instantaneously (`0ms`) on every link, button, input, radio, and accordion trigger.
- [ ] Verify `400%` browser zoom (`320px` CSS width) produces zero horizontal overflow and keeps link underlines visible (`1px` rest -> `3px` hover).
- [ ] Verify form submission without input renders `<GovErrorSummary>` above `<h1>` and focuses the offending input on click.
