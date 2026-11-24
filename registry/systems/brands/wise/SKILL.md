# Wise Borderless Fintech — AI Coding Skill (`wise`)

Use this skill to craft international transfer calculators, multi-currency wallets, FX treasury dashboards, payment trackers, and card controls grounded in **Wise's live design language** (`wise.design` & `wise.com`): Bright Lime (`#9fe870`) strictly paired with Deep Forest Green (`#163300`) at `11.5:1` contrast, crisp `#ffffff` Light & official `#121511`/`#1e211d` Olive Charcoal Dark modes, standalone `.wis-surface-forest` (`#163300`) accent bands, `9999px` full-pill CTAs, and `tabular-nums` fee transparency.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Always consume the exact semantic CSS custom properties below instead of raw hex literals:

| Role                         | CSS Token (`tokens.css`)                                                          | Light (`:root`)                                        | Dark (`.dark`)                    |
| :--------------------------- | :-------------------------------------------------------------------------------- | :----------------------------------------------------- | :-------------------------------- |
| Screen / Canvas              | `--wis-bg-canvas` / `--wis-bg`                                                    | `#ffffff`                                              | `#121511`                         |
| Elevated Card                | `--wis-bg-card` / `--wis-bg-elevated`                                             | `#ffffff`                                              | `#1e211d`                         |
| Subtle Neutral Well          | `--wis-bg-subtle`                                                                 | `rgba(22, 51, 0, 0.08)`                                | `rgba(255, 255, 255, 0.1)`        |
| Primary CTA Fill / Ink       | `--wis-lime` / `--wis-ink-on-lime`                                                | `#9fe870` / `#163300`                                  | `#9fe870` / `#163300`             |
| Forest Accent Band           | `.wis-surface-forest` (`--wis-forest`)                                            | `#163300` (elevated `#223d0d`)                         | `#163300` (elevated `#223d0d`)    |
| Content Ink (1 / 2 / 3)      | `--wis-ink` / `--wis-ink-secondary` / `--wis-ink-muted`                           | `#0e0f0c` / `#454745` / `#6a6c6a`                      | `#f3f5f1` / `#e8ebe6` / `#cacfc7` |
| Sentiment (Pos / Warn / Neg) | `--wis-positive` / `--wis-warning` / `--wis-negative`                             | `#054d28` / `#ffd11a` / `#cb272f`                      | `#bae5a0` / `#fadc65` / `#ffa8ad` |
| Radii                        | `--wis-radius-sm` / `md` / `lg` / `xl` / `pill`                                   | `10px` / `16px` / `24px` / `32px` / `9999px`           | same                              |
| Motion                       | `--wis-dur-snap` (`150ms`), `--wis-dur-swap` (`240ms`), `--wis-dur-nav` (`350ms`) | `--wis-ease-brand: cubic-bezier(0.8, 0.05, 0.2, 0.95)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                   | Read first                       | Key primitives & interaction patterns                                                                                                                                                            |
| :----------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-pill CTAs, loading/error fields, currency emblems, motion lab | `primitives.tsx`                 | `<WiseButton variant="lime \| forest \| outline \| ghost \| danger" loading>`, `<WiseTextField error>`, `<WiseSpinner>`, `<WiseSkeleton>`, `<WiseCurrencyEmblem>`, `<WiseBadge>`, `<WiseSwitch>` |
| Hero marketing & live FX converter                                 | `examples/landing.tsx`           | Bold uppercase geometric display hero, live FX calculator with vertical breakdown rail (`−`, `=`, `×`), currency swap, and `.wis-surface-forest` guarantee band                                  |
| Multi-currency accounts & Balance Jars                             | `examples/workspace.tsx`         | Consolidated tabular portfolio header, selectable Balance Jars, local IBAN/ACH copy cards, instant jar conversion, and filterable ledger                                                         |
| Cross-border transfer tracking & fee comparison                    | `examples/content-or-chat.tsx`   | 5-step interactive transfer timeline simulator, rate-lock summary, and side-by-side hidden bank markup chart                                                                                     |
| Card freeze controls, spending limits & passkey auth               | `examples/auth-and-settings.tsx` | Bright Lime / Forest / Virtual debit card switcher, instant freeze overlay, channel switches, monthly limit slider, and validated 2-step passkey sign-in                                         |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, pill tab, input, and switch MUST expose a visible `2px` focus ring using `--wis-border-focus` (or `.wis-input-ring` on input wrappers).
2. **Loading & Async Rate Locks**: Use `<WiseButton loading>` (embedded `<WiseSpinner>`) during rate-lock/transfer submissions and `<WiseSkeleton>` while live FX quotes refresh—never freeze controls silently.
3. **Inline Validation Errors**: Validate currency amounts and emails explicitly before advancing flows; apply `.wis-input-error` (`--wis-negative` border + `--wis-shadow-danger` halo), `aria-invalid="true"`, and a concise actionable fix message in `--wis-negative-ink`.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` via `.wis-pill-motion`, `.wis-swap-spin`, and `.wis-step-in`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `--wis-lime` (`#9fe870`) exclusively with `--wis-ink-on-lime` (`#163300`, `11.5:1` AAA):
  ```tsx
  <WiseButton variant="lime">Send money now</WiseButton>
  ```
- **DON'T** put white text on Bright Lime or use corporate banking blue:
  ```tsx
  {
    /* BAD: 1.4:1 contrast failure & off-brand */
  }
  <button className="rounded bg-[#0052cc] text-white">Send</button>;
  ```
- **DO** keep `.dark` screens on `#121511` (`--wis-bg-canvas`) and cards on `#1e211d` (`--wis-bg-card`), using `.wis-surface-forest` (`#163300`) selectively for high-emphasis guarantee bands.
- **DON'T** paint the entire dark app canvas dark green or hardcode raw `#163300` / `#ffffff` styles directly in TSX components.
- **DO** apply `.wis-tabular` (`tabular-nums`) to every exchange rate, fee, balance, and countdown.
- **DON'T** use sharp `0px–4px` rectangular primary buttons or hide FX spread inside the rate without an explicit fee row.

---

## Step 5: Host Adoption Checklist

- Preserve the host app's existing router, state management, API layer, and TypeScript interfaces.
- Load `Inter`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json` (never fall back to Songti serif on Chinese headlines).
- Keep all brand marks clean-room (`FastRailMark` / host brand logo — zero Wise trademarks or proprietary Wise Sans binaries).
- Verify both Light (`:root`) and Dark (`.dark`) modes, `390px` mobile stacking (`min-w-0` on grid children), keyboard tabbing, and form error states before finishing.
