# Digital Agency Japan Civic Design System — AI Coding Skill (`digital-agency-jp`)

Use this skill to build East-Asian public service portals, structured resident certificate forms, step-by-step civic procedures, and high-accessibility administrative dashboards grounded in the **Digital Agency Japan Design System** (`design.digital.go.jp`): Digital Sea Blue (`#0017c1` Light / `#7ca2ff` Dark), crisp `#ffffff` / `#f2f2f2` / `#e6e6e6` surfaces (`#15171c` / `#1f222a` Dark), the iconic double yellow-black focus ring (`#ffd43d` + `#1a1a1c`), generous `1.7` body line-height, and explicit `必须 / 任意` (`Required / Optional`) form tags.

---

## Step 1: Read Foundation Docs & Core Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Always consume semantic CSS variables rather than raw hex strings:

| Role                       | CSS Token (`tokens.css`)                                  | Light (`:root`)                              | Dark (`.dark`)                    |
| :------------------------- | :-------------------------------------------------------- | :------------------------------------------- | :-------------------------------- |
| Canvas / Card              | `--djp-bg-canvas` / `--djp-bg-card`                       | `#ffffff` / `#ffffff`                        | `#15171c` / `#1f222a`             |
| Subtle / Muted Surface     | `--djp-bg-subtle` / `--djp-bg-muted`                      | `#f2f2f2` / `#e6e6e6`                        | `#1f222a` / `#292d38`             |
| Primary Brand Blue / Ink   | `--djp-blue` / `--djp-ink-on-blue`                        | `#0017c1` / `#ffffff`                        | `#7ca2ff` / `#0b1226`             |
| Double Civic Focus Ring    | `--djp-focus-yellow` / `--djp-focus-black`                | `#ffd43d` + `#1a1a1c` (`--djp-shadow-focus`) | `#ffd43d` + `#1a1a1c`             |
| Content Ink (1 / 2 / 3)    | `--djp-ink` / `--djp-ink-secondary` / `--djp-ink-muted`   | `#1a1a1c` / `#4d4d52` / `#66666c`            | `#f2f3f5` / `#cfd3dc` / `#9fa6b5` |
| Required & Semantic Alerts | `--djp-required` / `--djp-success` / `--djp-warning`      | `#ec0000` / `#197a4b` / `#926000`            | `#ff7a7a` / `#4ade80` / `#fbbf24` |
| Typography & Leading       | `--djp-font-sans` / `--djp-leading-body`                  | `Inter` + `Noto Sans SC` / `1.7`             | same                              |
| Functional Radii           | `--djp-radius-sm` / `--djp-radius-md` / `--djp-radius-lg` | `4px` / `8px` / `12px`                       | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                              | Read first                       | Key primitives & patterns                                                                                                                                                                                              |
| :------------------------------------------------------------ | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons, focus lab, `必须/任意` fields, step tracker, banners | `primitives.tsx`                 | `<DjpButton variant="primary \| secondary \| tertiary \| danger" loading>`, `<DjpTextField required error>`, `<DjpTag tone="required \| optional">`, `<DjpStepTracker>`, `<DjpBanner>`, `<DjpSwitch>`, `<DjpSkeleton>` |
| Civic service home & life-event directory                     | `examples/landing.tsx`           | Digital Sea Blue civic bar, instant service search, semantic notice banner, life-event cards, accessibility statement                                                                                                  |
| Resident application & certificate tracker                    | `examples/workspace.tsx`         | Status filter tabs, dossier search, certificate inspection drawer, empty-state recovery action                                                                                                                         |
| Multi-step resident certificate filing form                   | `examples/content-or-chat.tsx`   | 4-step `<DjpStepTracker>`, explicit `必须/任意` validation, delivery fee breakdown, expandable FAQ disclosures                                                                                                         |
| Civic ID verification & accessibility settings                | `examples/auth-and-settings.tsx` | Validated Civic ID login, live legibility/focus preview toggles, notification controls, security audit log                                                                                                             |

---

## Step 3: Accessibility & Interactive Boundary Rules

1. **Double Yellow-Black Keyboard Focus**: Every focusable button, input, checkbox, link, and tab MUST apply `.djp-focus` so `:focus-visible` renders `--djp-shadow-focus` (`#1a1a1c` inner + `#ffd43d` outer).
2. **Explicit Requirement & Format Hints**: Label every field with `<DjpTag tone="required">` or `<DjpTag tone="optional">` and place persistent example hints above the input—never hide instructions solely inside `placeholder`.
3. **Loading & Validation Errors**: Use `<DjpButton loading>` (`aria-busy="true"`) and `<DjpSkeleton>` for async lookups; on invalid input, apply `.djp-input-error`, `aria-invalid="true"`, and a clear `role="alert"` fix message.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.djp-step-reveal`, `.djp-focus-beacon`, and `.djp-spinner`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair explicit `必须 / 任意` tags, persistent format hints, and `.djp-focus` on civic forms:
  ```tsx
  <DjpTextField id="postal" label="Postal Code" required hint="Example: 001-0419" />
  ```
- **DON'T** strip focus rings, cram CJK prose at tight line-height, or rely on an unlabeled red asterisk:
  ```tsx
  {
    /* BAD: removes focus visibility and fails East-Asian civic legibility */
  }
  <input className="outline-none focus:ring-0 leading-tight" placeholder="Postal*" />;
  ```
- **DO** rely on `--djp-blue` + `--djp-ink-on-blue` so Dark Mode switches automatically to `#7ca2ff` with `#0b1226` ink.
- **DON'T** hardcode `#0017c1` text on dark `#15171c` cards or embed official Japanese government emblems.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, API clients, and state stores.
- Import `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` `fontImportUrls`.
- Keep all emblems clean-room (`CivicDeskMark` or host mark).
- Verify Light (`:root`) and Dark (`.dark`) polarity, `390px` mobile stacking (`min-w-0`), Tab keyboard focus visibility, and form validation errors.
