# France DSFR Civic Public System — AI Coding Skill (`france-dsfr`)

Use this skill to craft institutional civic portals, citizen dossier trackers, multi-step public service workflows, official legal guidance pages, and RGAA-compliant forms grounded in the **Système de Design de l'État (France DSFR)**: official Bleu France (`#000091`, hover `#1212ff`; Dark `#8585f6` with `#000091` ink on filled CTAs), Rouge Marianne (`#e1000f`) tricolor discipline, pure three-tier neutral contrast surfaces (`#ffffff` / `#f6f6f6` / `#eeeeee` Light; `#161616` / `#1e1e1e` / `#242424` Dark), strict `0px` sharp civic corners, `4px` left-bordered Callouts (_Mise en avant_), and `2px` bottom-bordered institutional inputs.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume these exact CSS custom properties instead of hardcoding raw hex values:

| Role                                            | CSS Token (`tokens.css`)                                                         | Light (`:root`)                               | Dark (`.dark`)                                |
| :---------------------------------------------- | :------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Primary / Alt / Contrast Surface                | `--dfr-bg` / `--dfr-bg-alt` / `--dfr-bg-contrast`                                | `#ffffff` / `#f6f6f6` / `#eeeeee`             | `#161616` / `#1e1e1e` / `#242424`             |
| Bleu France Primary Fill & Ink                  | `--dfr-blue` / `--dfr-ink-on-blue`                                               | `#000091` / `#ffffff`                         | `#8585f6` / `#000091`                         |
| Bleu France Hover & Interactive Text            | `--dfr-blue-hover` / `--dfr-blue-ink`                                            | `#1212ff` / `#000091`                         | `#b1b1f9` / `#8585f6`                         |
| Soft Bleu France Wash & Accent                  | `--dfr-bg-blue-soft` / `--dfr-blue-accent`                                       | `#ececfe` / `#6a6af4`                         | `#1b1b35` / `#8585f6`                         |
| Rouge Marianne Accent & Danger CTA              | `--dfr-red` / `--dfr-red-action` / `--dfr-ink-on-red`                            | `#e1000f` / `#c9191e` / `#ffffff`             | `#f95c5e` / `#ff6b6b` / `#161616`             |
| Ink Hierarchy (Title / Body / Muted)            | `--dfr-ink` / `--dfr-ink-body` / `--dfr-ink-muted`                               | `#161616` / `#3a3a3a` / `#666666`             | `#ffffff` / `#cecece` / `#929292`             |
| Structural Borders & Focus                      | `--dfr-border` / `--dfr-border-strong` / `--dfr-focus`                           | `#dddddd` / `#3a3a3a` / `#0a76f6`             | `#353535` / `#cecece` / `#2a7ffe`             |
| Semantic Status (Success / Warn / Error / Info) | `--dfr-success` / `--dfr-warning` / `--dfr-error` / `--dfr-info`                 | `#18753c` / `#b34000` / `#ce0500` / `#0063cb` | `#27a658` / `#fc5d00` / `#ff5655` / `#518fff` |
| Strict Civic Geometry                           | `--dfr-radius` / `--dfr-border-w-input` / `--dfr-border-w-callout`               | `0px` / `2px` / `4px`                         | same                                          |
| Typography & Motion                             | `--dfr-font-sans` / `--dfr-font-mono` / `--dfr-dur-fast` / `--dfr-ease-standard` | `Public Sans` / `IBM Plex Mono` / `100ms`     | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                      | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                      |
| :---------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Institutional CTAs, inputs, callouts, stepper, alerts | `primitives.tsx`                 | `<CivicTricolorMark>`, `<DfrButton variant="primary \| secondary \| tertiary \| danger" loading>`, `<DfrTextField error>`, `<DfrCallout accent="blue \| red">`, `<DfrAlert>`, `<DfrBadge>`, `<DfrStepper>`, `<DfrSwitch>`, `<DfrSpinner>`, `<DfrSkeleton>` |
| Civic portal landing, search & service tiles          | `examples/landing.tsx`           | `.dfr-tricolor-rule` top discipline, Bleu France header & live filterable service search, `DfrCallout` announcement, 3-column `0px` `.dfr-tile` grid, RGAA notice band                                                                                     |
| Citizen dossier & procedure tracker                   | `examples/workspace.tsx`         | Status filter tabs, bottom-bordered search bar, dossier cards/table, official document download tiles, and zero-result empty-state recovery CTA                                                                                                            |
| Multi-step public procedure & legal guidance          | `examples/content-or-chat.tsx`   | Interactive 4-step `<DfrStepper>` workflow (`Eligibility -> Identity -> Documents -> Receipt`), step validation, `4px` legal `<DfrCallout>`, and expandable Accordéon disclosures                                                                          |
| Unified civic sign-in & RGAA preferences              | `examples/auth-and-settings.tsx` | Validated Accès Civique form (`aria-invalid`, `role="alert"`), `<DfrSwitch>` RGAA accessibility toggles, and tabular security audit log                                                                                                                    |

---

## Step 3: Interactive States & 7-State Boundary Rules

1. **Default & Institutional Hierarchy**: Every container uses strict `0px` (`--dfr-radius`) corners, clean `1px` `--dfr-border` dividers, and high-contrast ink (`--dfr-ink`, `--dfr-ink-body`).
2. **Hover**: Primary CTAs shift smoothly from `--dfr-blue` to `--dfr-blue-hover` (`#000091 -> #1212ff` Light; `#8585f6 -> #b1b1f9` Dark) in `--dfr-dur-fast` (`100ms`). Service `.dfr-tile` cards tint to `--dfr-bg-alt` without bubbly bounce or shadow bloat.
3. **Active**: Primary CTAs deepen/brighten cleanly to `--dfr-blue-active` (`#2323ff` Light / `#c6c6fb` Dark) with zero elastic scaling.
4. **Keyboard Focus (`focus-visible`)**: Every button, tab, link, input, accordion trigger, and switch MUST display an unmistakable `2px solid var(--dfr-focus)` outline with `2px` offset (`.dfr-focus` / `.dfr-btn:focus-visible`).
5. **Disabled**: Apply `disabled` with muted opacity (`opacity-50 cursor-not-allowed`) and never trigger hover transitions on disabled controls.
6. **Loading**: Use `<DfrButton loading>` (sets `aria-busy="true"` and embeds `<DfrSpinner>`) on form submissions or uploads, and square `0px` `<DfrSkeleton>` placeholders while fetching dossiers.
7. **Error & Empty Recovery**: Invalid `<DfrTextField>` controls apply `.dfr-input-error` (`--dfr-error` bottom rule), `aria-invalid="true"`, `aria-describedby`, and an inline `role="alert"` fix message in `--dfr-error-ink`. Zero-result tables/filters MUST render a clear empty-state box with a one-click reset CTA.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use DSFR's dark-mode CTA polarity (`--dfr-blue` fill `#8585f6` with `--dfr-ink-on-blue` ink `#000091`) via `<DfrButton variant="primary">`:
  ```tsx
  <DfrButton variant="primary">Déposer ma demande</DfrButton>
  ```
- **DON'T** hardcode white text over dark-mode `#8585f6` or add bubbly SaaS pill corners:
  ```tsx
  {
    /* BAD: fails RGAA contrast in dark mode and breaks 0px DSFR geometry */
  }
  <button className="rounded-full bg-[#8585f6] text-white shadow-lg">Submit</button>;
  ```
- **DO** style institutional inputs with `.dfr-input` (`--dfr-bg-contrast` fill + `2px` bottom `--dfr-border-strong` border) and `<DfrCallout>` (`4px` left accent border):
  ```tsx
  <DfrTextField id="dossier-id" label="Numéro de dossier" error={err} />
  <DfrCallout accent="blue" title="Base réglementaire">...</DfrCallout>
  ```
- **DON'T** use all-around soft rounded SaaS borders or glowing drop shadows on civic form fields, and **DON'T** embed French Republic official crests or Marianne silhouettes.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, state layer, API client, and TypeScript interfaces.
- Load `Public Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` in `pack.json` (never ship proprietary Marianne font binaries or fall back to Songti on Chinese UI headings).
- Keep all emblems strictly clean-room (`<CivicTricolorMark>` or host agency emblem — zero official French Republic crest or Marianne trademarks).
- Verify Light (`:root`) and Dark (`.dark`) contrast (`>= 4.5:1` RGAA AA), `390px` mobile responsiveness (`min-w-0`, `overflow-x-hidden`), keyboard tabbing, `prefers-reduced-motion`, and form error announcements before shipping.
