# USWDS Civic Public-Service System — AI Coding Skill (`uswds-civic`)

Use this skill to craft accessible public-service portals, benefit registries, multi-step citizen applications, and Section 508 forms grounded in the **U.S. Web Design System (USWDS)**: 0–90 luminance-graded accessible colors (`#005ea2` Federal Blue / `#162e51` Authority Navy / `#b50909` Civic Red in Light; `#73b3e7` with `#0c1a2a` ink in Dark), `Public Sans` + `Merriweather` editorial serif hierarchy, expandable Official Banner bar, `8px` left-bar Alerts, `4px` solid `#2491ff` keyboard focus outlines, and segmented Step Indicators.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before writing UI code. Consume these exact `--usw-*` CSS custom properties instead of hardcoding raw hex literals:

| Role                     | CSS Token (`tokens.css`)                                                                 | Light (`:root`)                                | Dark (`.dark`)                                |
| :----------------------- | :--------------------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------- |
| Canvas / Alt / Contrast  | `--usw-bg` / `--usw-bg-alt` / `--usw-bg-contrast`                                        | `#ffffff` / `#f0f0f0` / `#e6e6e6`              | `#161b22` / `#1f252e` / `#28303b`             |
| Authority Navy Hero Band | `--usw-hero-bg` / `--usw-hero-ink` / `--usw-hero-muted`                                  | `#162e51` / `#ffffff` / `#c7d9ec`              | `#0f1c2e` / `#f0f2f5` / `#b5cde3`             |
| Federal Blue CTA & Ink   | `--usw-primary` / `--usw-primary-hover` / `--usw-ink-on-primary`                         | `#005ea2` / `#1a4480` / `#ffffff`              | `#73b3e7` / `#97c8ef` / `#0c1a2a`             |
| Link & Soft Tile Wash    | `--usw-primary-ink` / `--usw-primary-soft` / `--usw-primary-soft-ink`                    | `#005ea2` / `#eff6fb` / `#004b82`              | `#73b3e7` / `#13293e` / `#97c8ef`             |
| Civic Red Action & Ink   | `--usw-red` / `--usw-red-hover` / `--usw-ink-on-red`                                     | `#b50909` / `#8b0a03` / `#ffffff`              | `#ff7a70` / `#ff9a92` / `#1b0b0b`             |
| Ink Hierarchy            | `--usw-ink` / `--usw-ink-secondary` / `--usw-ink-muted`                                  | `#1b1b1b` / `#3d4551` / `#4c525b`              | `#f0f2f5` / `#cfd5dd` / `#a3adb9`             |
| Borders & 4px Focus Ring | `--usw-border` / `--usw-border-strong` / `--usw-focus`                                   | `#c9c9c9` / `#565c65` / `#2491ff`              | `#3b4554` / `#818d9e` / `#58a6ff`             |
| 8px Alert Semantic Inks  | `--usw-success-ink` / `--usw-warning-ink` / `--usw-error-ink` / `--usw-info-ink`         | `#1a5e20` / `#6e4c00` / `#9c1e0b` / `#005470`  | `#7ee088` / `#ffd262` / `#ff9684` / `#7cdbf0` |
| Typography & Geometry    | `--usw-font-serif` / `--usw-font-sans` / `--usw-border-w-alert` / `--usw-border-w-focus` | `Merriweather` / `Public Sans` / `8px` / `4px` | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                             |
| :-------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official banner, CTAs, 8px alerts, summary box, stepper, footer | `primitives.tsx`                 | `<CivicKeystoneMark>`, `<UsaBanner>`, `<UsaHeader>`, `<UsaSummaryBox>`, `<UsaGrantAllocationSvg>`, `<UsaIdentifierFooter>`, `<UsaButton>`, `<UsaAlert>`, `<UsaStepIndicator>`, `<UsaTextField>`, `<UsaTileRadio>`, `<UsaSwitch>`, `<UsaSpinner>`, `<UsaSkeleton>` |
| Federal public portal & process list                            | `examples/landing.tsx`           | Expandable `UsaBanner`, Deep Navy `Merriweather` hero, `8px` site alert, 3-step Process List, searchable program cards                                                                                                                                            |
| Grant & benefit case registry                                   | `examples/workspace.tsx`         | Filterable status chips, searchable `overflow-x-auto` case table, pagination controls, expandable case detail card                                                                                                                                                |
| Multi-step accessible civic form                                | `examples/content-or-chat.tsx`   | 4-step `<UsaStepIndicator>`, `<UsaTileRadio>` cards, memorable date fields, top Error Summary alert, submission receipt                                                                                                                                           |
| Verified public sign-in & accessibility settings                | `examples/auth-and-settings.tsx` | Validated CivicID sign-in, plain-language & focus-guide switches, channel preferences, sign-in audit log                                                                                                                                                          |

---

## Step 3: Interactive States & 7-State Boundary Rules

1. **Default**: Render plain-language labels above crisp `0px` `.usw-input` fields and `4px` `.usw-btn` controls with `>= 5.8:1` contrast.
2. **Hover**: Primary buttons deepen/brighten to `--usw-primary-hover` in `--usw-dur-fast` (`100ms`); input borders darken to `--usw-ink`.
3. **Active**: Tile Radios shift cleanly to `2px solid var(--usw-primary)` with `--usw-primary-soft` fill.
4. **Keyboard Focus (`focus-visible`)**: Every interactive control MUST show a thick `4px solid var(--usw-focus)` outline with `2px` offset.
5. **Disabled**: Apply `disabled` (`opacity-50 cursor-not-allowed`) and never fire hover transitions.
6. **Loading**: Use `<UsaButton loading>` (`aria-busy="true"` + `<UsaSpinner>`) on submissions and `<UsaSkeleton>` placeholders for registry loads.
7. **Error & Empty Recovery**: Invalid forms render a top `8px` left-bar `<UsaAlert tone="error">` summary plus `.usw-input-error`, `aria-invalid="true"`, and inline `role="alert"` copy; empty filter queries show a reset CTA.

---

## Step 4: Do / Don't Anti-Examples

- **DO** preserve the `4px` focus ring, `8px` left-bar `<UsaAlert>`, and dual-mode `--usw-primary` + `--usw-ink-on-primary`:
  ```tsx
  <UsaButton variant="primary">Continue to Step 3</UsaButton>
  ```
- **DON'T** strip focus rings, hide `<label>` tags behind placeholders, or place white text on Dark Mode `#73b3e7`:
  ```tsx
  {
    /* BAD: fails Section 508 focus visibility and dark-mode WCAG AA contrast */
  }
  <button className="rounded-full bg-[#73b3e7] text-white outline-none">Next</button>;
  ```
- **DO** wrap case registry tables in `overflow-x-auto` and pair `Merriweather` serif headings with `Public Sans` forms.
- **DON'T** embed real U.S. flags, federal seals, or `.gov` claims in clean-room templates.

---

## Step 5: Host Adoption Checklist

- Preserve the host portal's routing, validation hooks, and API client; adopt `--usw-*` tokens cleanly across templates.
- Load `Public Sans`, `Merriweather`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` in `pack.json`.
- Keep emblems clean-room (`<CivicKeystoneMark>` or host agency's authorized emblem — zero unauthorized government seals).
- Verify Light (`:root`) and Dark (`.dark`) contrast (`>= 5.8:1`), `4px` keyboard focus visibility, `390px` mobile responsiveness, and `prefers-reduced-motion` before deployment.
