# Singapore Government Design System (SGDS) — AI Coding Skill (`gov-singapore`)

Use this skill to author trustworthy, accessible, multilingual Asian digital public-service portals, e-service case trackers, CivicPass QR verification screens, and multi-step resident application wizards grounded in **SGDS (`GovTechSG/sgds`, MIT)**: expandable official Masthead trust strip, Civic Crimson (`--sgv-primary` `#C8102E` with `#FFFFFF` at `5.88:1` AA Light; `#FF7B89` with `#24060B` at `7.64:1` AAA Dark), Deep Civic Navy (`#1A2B49`) institutional bands, and Inter + Simplified Chinese typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing civic interfaces. Consume `--sgv-*` CSS custom properties exclusively:

| Role                          | CSS Token (`tokens.css`)                                                 | Light (`:root` Default)           | Dark (`.dark`)                    |
| :---------------------------- | :----------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated   | `--sgv-bg-canvas` / `--sgv-bg-surface` / `--sgv-bg-elevated`             | `#f7f8fa` / `#ffffff` / `#ffffff` | `#0d1524` / `#131f35` / `#1b2a46` |
| Official Masthead Strip       | `--sgv-masthead-bg` / `--sgv-masthead-border`                            | `#edf0f5` / `#d4dbe6`             | `#0a1220` / `#223352`             |
| Authority Deep Civic Navy     | `--sgv-navy` / `--sgv-ink-on-navy` / `--sgv-navy-muted`                  | `#1a2b49` / `#ffffff` / `#cbd5e1` | `#0a1220` / `#f1f5f9` / `#b6c5db` |
| Civic Crimson Primary CTA     | `--sgv-primary` / `--sgv-primary-hover` / `--sgv-ink-on-primary`         | `#c8102e` / `#a60d26` / `#ffffff` | `#ff7b89` / `#ff9aa5` / `#24060b` |
| Crimson Soft & Border Tokens  | `--sgv-primary-soft` / `--sgv-primary-ink-soft` / `--sgv-primary-border` | `#fdf2f4` / `#9b0c23` / `#f5b8c2` | `#361119` / `#ffa3ae` / `#7a2335` |
| Action Blue Links & Focus     | `--sgv-link` / `--sgv-link-hover` / `--sgv-focus`                        | `#0f5ca8` / `#0b4682` / `#1a6fd1` | `#6cb4ff` / `#93c9ff` / `#6cb4ff` |
| High-Contrast Civic Inks      | `--sgv-ink` / `--sgv-ink-secondary` / `--sgv-ink-muted`                  | `#1a202c` / `#374151` / `#4b5563` | `#f1f5f9` / `#cbd5e1` / `#a3b3c9` |
| Semantic Status Inks          | `--sgv-success-ink` / `--sgv-warning-ink` / `--sgv-danger-ink`           | `#0a6c32` / `#8a4b08` / `#b41826` | `#6ee7a0` / `#fcd34d` / `#fca5a5` |
| Approachable Civic Radii      | `--sgv-radius-xs` .. `--sgv-radius-lg`                                   | `4px` / `6px` / `8px` / `12px`    | same                              |
| Keyboard Focus & Civic Motion | `--sgv-shadow-focus`, `--sgv-dur-step` (`200ms`), `--sgv-ease-civic`     | Blue dual-ring focus, zero bounce | Luminous night blue focus ring    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                    |
| :---------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official Masthead, stepper & civic controls lab | `primitives.tsx`                 | `<CivicShieldMark>`, `<SgdsMasthead>`, `<SgdsButton variant="primary \| navy \| secondary \| outline \| ghost" loading>`, `<SgdsBadge>`, `<SgdsCard>`, `<SgdsInput error>`, `<SgdsCallout>`, `<SgdsStepper>` |
| Public digital-service portal & directory       | `examples/landing.tsx`           | Expandable `<SgdsMasthead>`, 4-language bar (`EN / 中文 / Bahasa / தமிழ்`), Deep Civic Navy hero with Civic Crimson CTA, searchable public-service cards, and advisory banner                                 |
| Resident e-Service application tracker          | `examples/workspace.tsx`         | Filterable case registry (`all / processing / action-required / approved`), receipt reference search, `overflow-x-auto` status table, empty-state reset, and right-hand approval timeline inspector          |
| Multilingual 4-step civic application wizard    | `examples/content-or-chat.tsx`   | Signature numbered `<SgdsStepper>`, 4-language guidance chips, simulated CivicPass MyData pre-fill toggle, top `role="alert"` Error Summary, statutory declaration checkbox, and official receipt            |
| CivicPass QR sign-in & accessibility settings   | `examples/auth-and-settings.tsx` | Clean-room CivicPass QR scan simulator & PassID input with inline `aria-invalid` validation, default language selector, SMS/postal alert toggles, and verified sign-in audit table                           |

---

## Step 3: Trust-First Asian Civic Discipline

1. **Always Anchor Trust With the Expandable Masthead**: Every public-service page opens with `<SgdsMasthead>` on `--sgv-masthead-bg` (`#EDF0F5` Light / `#0A1220` Dark). Clicking the disclosure trigger reveals clear two-column verification guidance (official domain check and HTTPS padlock confirmation).
2. **Crimson + Navy Institutional Hierarchy**: Reserve `--sgv-primary` (Civic Crimson `#C8102E` Light / `#FF7B89` Dark) strictly for the primary citizen action (e.g., "Log in with CivicPass", "Submit Application") and active stepper progress. Anchor page headers, authority cards, and institutional badges in Deep Civic Navy (`--sgv-navy` `#1A2B49`), and render inline links in Civic Action Blue (`--sgv-link` `#0F5CA8` Light / `#6CB4FF` Dark) so links never collide with error red.
3. **Inclusive 4-Language Hospitality**: Support concise language pills (`EN`, `中文`, `Bahasa`, `தமிழ்`) without overcrowding the header or truncating labels at `390px`. Always preserve generous line-height (`1.62–1.68`) for Simplified Chinese public instructions.
4. **Zero Bounce & Mandatory Error Summaries**: Multi-step civic forms display an explicit top `role="alert"` summary whenever validation fails, pair every input with a visible `<label>` and `aria-invalid`, and honor `prefers-reduced-motion: reduce`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair Civic Crimson primary actions with Deep Civic Navy or outline secondary controls using `--sgv-*` tokens:
  ```tsx
  <div className="flex flex-wrap items-center gap-2.5">
    <SgdsButton variant="primary" size="md">
      Log in with CivicPass
    </SgdsButton>
    <SgdsButton variant="outline" size="md">
      Check Eligibility
    </SgdsButton>
  </div>
  ```
- **DON'T** put white text onto Dark-mode `--sgv-primary` (`#FF7B89`) or use raw red for non-action body links:
  ```tsx
  {
    /* BAD: #FFFFFF on #FF7B89 fails WCAG AA (2.56:1); use --sgv-ink-on-primary */
  }
  <button className="rounded-md bg-[#ff7b89] px-4 py-2 text-white">Submit</button>;
  ```
- **DO** format receipt numbers (`MC-2026-84102`), masked IDs, and processing times with `.sgv-tabular` (`--sgv-font-mono`).
- **DON'T** render real Singapore state crests, Merlion trademarks, Singpass logos, or `.gov.sg` domains — keep all demos clean-room under **Meridian Civic Digital Services (`services.meridiancivic.example`)**.

---

## Step 5: Host Adoption Checklist

- Keep host application authentication, backend APIs, and routing intact while applying `--sgv-*` CSS custom properties across surfaces, mastheads, steppers, and callout banners.
- Load `Inter`, `Noto Sans SC`, and `IBM Plex Mono` from `brand.json` font URLs for crisp multilingual and tabular receipt rendering.
- Verify Light (`:root`, default), Dark (`.dark`), expandable Masthead keyboard accessibility, `role="alert"` form error summaries, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on grid containers), and WCAG 2.1 AA contrast across every state.
