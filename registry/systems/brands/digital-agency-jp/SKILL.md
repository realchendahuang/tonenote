# Digital Agency Japan Design System — AI Coding Skill (`digital-agency-jp`)

Use this skill to build East-Asian e-Government portals, municipal citizen desks, structured certificate filing forms, disaster readiness boards, and accessible administrative dashboards grounded in the **Digital Agency Japan Design System (DADS)** (`design.digital.go.jp`, `@digital-go-jp/design-tokens`): Color 2.0 Digital Sea Blue (`#0017c1` Light / `#7ca2ff` Dark), crisp `#ffffff` / `#f2f2f2` / `#e6e6e6` neutral tiers (`#15171c` / `#1f222a` Dark), official `Noto Sans JP` + `Noto Sans Mono` (with `Noto Sans SC` fallback), signature double yellow-black focus outline (`#ffd43d` + `#1a1a1c`), `1.7` body line-height, and explicit `必须 / 任意` (`Required / Optional`) form tags.

---

## Step 1: Read Foundation Docs & Core Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Always consume semantic CSS variables rather than raw hex strings:

| Role                       | CSS Token (`tokens.css`)                                                | Light (`:root`)                                            | Dark (`.dark`)                    |
| :------------------------- | :---------------------------------------------------------------------- | :--------------------------------------------------------- | :-------------------------------- |
| Canvas / Card / Footer     | `--djp-bg-canvas` / `--djp-bg-card` / `--djp-bg-footer`                 | `#ffffff` / `#ffffff` / `#f2f2f2`                          | `#15171c` / `#1f222a` / `#1a1d24` |
| Subtle / Muted Surface     | `--djp-bg-subtle` / `--djp-bg-muted`                                    | `#f2f2f2` / `#e6e6e6`                                      | `#1f222a` / `#292d38`             |
| Primary Sea Blue / Ink     | `--djp-blue` / `--djp-ink-on-blue`                                      | `#0017c1` / `#ffffff`                                      | `#7ca2ff` / `#0b1226`             |
| Double Civic Focus Ring    | `--djp-focus-yellow` / `--djp-focus-black`                              | `#ffd43d` + `#1a1a1c` (`--djp-shadow-focus`)               | `#ffd43d` + `#1a1a1c`             |
| Content Ink (1 / 2 / 3)    | `--djp-ink` / `--djp-ink-secondary` / `--djp-ink-muted`                 | `#1a1a1c` / `#4d4d52` / `#66666c`                          | `#f2f3f5` / `#cfd3dc` / `#9fa6b5` |
| Emergency Banner Set       | `--djp-emergency-bg` / `--djp-emergency-border` / `--djp-emergency-ink` | `#fff5f5` / `#c90000` / `#990000`                          | `#2e181b` / `#ff7a7a` / `#ffb3b3` |
| Required & Semantic Alerts | `--djp-required` / `--djp-success` / `--djp-warning`                    | `#ec0000` / `#197a4b` / `#926000`                          | `#ff7a7a` / `#4ade80` / `#fbbf24` |
| Typography & Leading       | `--djp-font-sans` / `--djp-font-mono` / `--djp-leading-body`            | `Noto Sans JP` + `Noto Sans SC` / `Noto Sans Mono` / `1.7` | same                              |
| Functional Radii           | `--djp-radius-sm` / `--djp-radius-md` / `--djp-radius-lg`               | `4px` / `8px` / `12px`                                     | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                       | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                               |
| :--------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons, focus lab, `必须/任意` fields, breadcrumbs, emergency banners | `primitives.tsx`                 | `<CivicDeskMark>`, `<DjpButton variant="primary \| secondary \| tertiary \| danger" loading>`, `<DjpTextField required error>`, `<DjpTag tone="required \| optional">`, `<DjpBreadcrumb>`, `<DjpEmergencyBanner>`, `<DjpBanner>`, `<DjpStepTracker>`, `<DjpSwitch>`, `<DjpDisclosure>`, `<DjpSkeleton>` |
| Municipal e-Gov portal & shelter board                                 | `examples/landing.tsx`           | Utility strip with text-size control, full `<nav>` header, `<DjpBreadcrumb>`, `<DjpEmergencyBanner>`, vector civic spot graphic, life-event search directory, ward congestion & shelter status, official notices, 4-column municipal footer                                                             |
| Resident application & certificate vault                               | `examples/workspace.tsx`         | Breadcrumb header, status filter tabs, dossier search, detail inspector, inline supplement resolution, empty-state recovery                                                                                                                                                                             |
| Multi-step resident certificate filing                                 | `examples/content-or-chat.tsx`   | 4-step `<DjpStepTracker>`, explicit `必须/任意` validation, fee & delivery calculator, consent confirmation, printable receipt                                                                                                                                                                          |
| Citizen ID sign-in & reading settings                                  | `examples/auth-and-settings.tsx` | Validated Citizen ID & NFC/Passkey login, live plain-language & spacing preview, notification switches, 90-day access history                                                                                                                                                                           |

---

## Step 3: Accessibility & Interactive Boundary Rules

1. **Double Yellow-Black Keyboard Focus**: Every focusable button, input, link, switch, and tab MUST apply `.djp-focus` so `:focus-visible` renders `--djp-shadow-focus` (`#1a1a1c` inner + `#ffd43d` outer) with elevated `z-index`.
2. **Explicit Requirement & Format Hints**: Label every field with `<DjpTag tone="required">` or `<DjpTag tone="optional">` and place persistent example hints above the input—never hide format rules inside `placeholder`.
3. **Loading & Validation Errors**: Use `<DjpButton loading>` (`aria-busy="true"`) and `<DjpSkeleton>` for async lookups; on invalid input, apply `.djp-input-error`, `aria-invalid="true"`, and a clear `role="alert"` message alongside a top error `<DjpBanner>`.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.djp-step-reveal`, `.djp-focus-beacon`, `.djp-spinner`, and `.djp-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** pair explicit `必须 / 任意` tags, persistent format hints, `Noto Sans JP`, and `.djp-focus` on civic forms:
  ```tsx
  <DjpTextField
    id="postal"
    label="現住所の郵便番号"
    required
    requiredTag="必須"
    hint="半角数字・ハイフンあり（例：001-0419）"
  />
  ```
- **DON'T** strip focus rings, squeeze CJK prose to tight line-height, or rely on an unlabeled red asterisk:
  ```tsx
  {
    /* BAD: removes focus visibility and fails East-Asian legibility */
  }
  <input className="outline-none focus:ring-0 leading-tight" placeholder="Postal*" />;
  ```
- **DO** rely on `--djp-blue` + `--djp-ink-on-blue` so Dark Mode shifts automatically to `#7ca2ff` with `#0b1226` ink.
- **DON'T** hardcode `#0017c1` text on dark `#15171c` cards, leak QA/contrast meta-copy into citizen screens, or embed real Japanese government emblems.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, API clients, and state stores.
- Load `Noto Sans JP` (`400;500;700`), `Noto Sans Mono`, and `Noto Sans SC` from `pack.json` `fontImportUrls`.
- Keep all emblems clean-room (`CivicDeskMark` or host municipal mark—never real Japanese government seals).
- Verify Light (`:root`) and Dark (`.dark`) polarity, `390px` mobile stacking (`min-w-0`), Tab keyboard focus visibility across every surface, and form `role="alert"` validation.
