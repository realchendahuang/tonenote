# The Guardian Source Broadsheet — AI Coding Skill (`the-guardian`)

Use this skill to build authoritative news frontpages, multi-column editorial curation desks, live breaking-news blogs, and reader-funded supporter flows inspired by **The Guardian Source Design System** (`guardian/csnx` & `theguardian.design`): deep Guardian Navy (`#052962`) mastheads, high-contrast Support Yellow (`#ffe500`) CTAs paired strictly with `#052962` / `#121212` ink, crisp Light (`#ffffff` / `#f6f6f6`) and Night Edition Dark (`#12151a` / `#1c2028`) newsprint, and the unmistakable **5-Pillar color system** driving 4px card bars and section tabs.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI components. Always reference semantic tokens instead of hardcoding hex literals:

| Role                         | CSS Token (`tokens.css`)                                      | Light (`:root`)                                      | Dark (`.dark`)                    |
| :--------------------------- | :------------------------------------------------------------ | :--------------------------------------------------- | :-------------------------------- |
| Newsprint Surface / Canvas   | `--gdn-bg` / `--gdn-bg-canvas`                                | `#ffffff` / `#f6f6f6`                                | `#12151a` / `#12151a`             |
| Editorial Card / Subtle Rail | `--gdn-bg-card` / `--gdn-bg-subtle`                           | `#ffffff` / `#f1f1f1`                                | `#1c2028` / `#191d24`             |
| Masthead Navy / Dark Band    | `--gdn-navy` / `--gdn-navy-dark`                              | `#052962` / `#041f4a`                                | `#052962` / `#041f4a`             |
| Support Yellow Fill / Ink    | `--gdn-yellow` / `--gdn-ink-on-yellow`                        | `#ffe500` / `#052962`                                | `#ffe500` / `#052962`             |
| Ink Hierarchy (1 / 2 / 3)    | `--gdn-ink` / `--gdn-ink-secondary` / `--gdn-ink-muted`       | `#121212` / `#333333` / `#595959`                    | `#f3f5f8` / `#d0d5df` / `#9aa3b2` |
| News Pillar (Bar / Ink)      | `--gdn-pillar-news` / `--gdn-pillar-news-ink`                 | `#c70000` / `#ab0613`                                | `#ff6b5b` / `#ff8a7d`             |
| Opinion Pillar (Bar / Ink)   | `--gdn-pillar-opinion` / `--gdn-pillar-opinion-ink`           | `#e05e00` / `#a64400`                                | `#ff9436` / `#ffa95c`             |
| Sport Pillar (Bar / Ink)     | `--gdn-pillar-sport` / `--gdn-pillar-sport-ink`               | `#0084c6` / `#005689`                                | `#4eb8f0` / `#72c9f7`             |
| Culture Pillar (Bar / Ink)   | `--gdn-pillar-culture` / `--gdn-pillar-culture-ink`           | `#a1845c` / `#6b5840`                                | `#d4b88c` / `#e2caa3`             |
| Lifestyle Pillar (Bar / Ink) | `--gdn-pillar-lifestyle` / `--gdn-pillar-lifestyle-ink`       | `#bb3b80` / `#992663`                                | `#f080be` / `#f69bce`             |
| Broadsheet Geometry          | `--gdn-radius-none` / `--gdn-radius-sm` / `--gdn-radius-pill` | `0px` / `4px` / `9999px`                             | same                              |
| Editorial Motion             | `--gdn-dur-fast` / `--gdn-dur-base` / `--gdn-dur-reveal`      | `120ms` / `200ms` / `280ms` (`--gdn-ease-editorial`) | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                         | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                     |
| :----------------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Masthead mark, 5-pillar cards, yellow supporter CTAs, 7-state boundaries | `primitives.tsx`                 | `<CivicDispatchMark>`, `<GdnIcon>`, `<GdnButton variant="yellow \| navy \| pillar \| outline \| ghost \| danger" loading>`, `<GdnTextField error>`, `<GdnSpinner>`, `<GdnSkeleton>`, `<GdnPillarBadge>`, `<GdnPillarCard>`, `<GdnSwitch>` |
| Broadsheet frontpage with pillar switcher                                | `examples/landing.tsx`           | `.gdn-masthead` navy banner with yellow Support CTA, interactive 5-pillar section tabs re-theming accents, 4px top-bar multi-column grid, hairline column dividers, and Most Viewed rail                                                  |
| Editorial curation desk & saved reading queue                            | `examples/workspace.tsx`         | Multi-pillar beat filters, live search, saved reading-queue bookmarks, edition readiness counters, and genuine empty-state recovery CTA                                                                                                   |
| Live breaking-news blog timeline                                         | `examples/content-or-chat.tsx`   | Pulsing `.gdn-live-pulse` beacon, pinned Key Events summary rail, pillar-filtered timestamped correspondent dispatches, and live reader Q&A dispatch composer                                                                             |
| Supporter contribution & reader account                                  | `examples/auth-and-settings.tsx` | Monthly/annual/single yellow pledge selector, 5-pillar newsletter beat toggles, and validated sign-in/supporter receipt form (`role="alert"`, `aria-invalid`)                                                                             |

---

## Step 3: 7-State Interactive & Boundary Rules

1. **Default & Hover**: Broadsheet cards stay crisp `0px` with `4px` solid top pillar bars (`--gdn-rule-pillar`) and `1px` hairlines (`--gdn-border`); primary actions use full-pill `9999px` geometry (`--gdn-radius-pill`) with `--gdn-dur-fast` color transitions.
2. **Keyboard Focus (`focus-visible`)**: Every button, pillar tab, input, and switch MUST render a high-contrast focus ring via `--gdn-border-focus` and `--gdn-shadow-focus` (`#005689` in Light, `#ffe500` in Dark).
3. **Active / Selected**: Active section tabs highlight with a `4px` pillar indicator and accessible fill tokens (`--gdn-pillar-news-fill` through `--gdn-pillar-lifestyle-fill` paired with their matching `-on-fill` tokens).
4. **Loading**: Async wire refreshes and contribution submissions MUST show `<GdnButton loading>` (embedded `<GdnSpinner>` + `aria-busy="true"`) or `<GdnSkeleton>` placeholders—never lock controls silently.
5. **Disabled**: Disabled controls apply `disabled`, `opacity: 0.52`, and `cursor: not-allowed` without losing legible label contrast.
6. **Validation Error**: Invalid emails, empty supporter queries, or malformed forms MUST apply `.gdn-input-error` (`--gdn-border-error` + `--gdn-shadow-error`), `aria-invalid="true"`, `aria-describedby`, and an inline `role="alert"` message in `--gdn-error-ink`.
7. **Empty State & Reduced Motion**: Filtered desks or cleared reading queues MUST display a crisp empty-state panel with a one-click reset CTA; all motion classes (`.gdn-live-pulse`, `.gdn-dispatch-in`, `.gdn-spinner`, `.gdn-skeleton`) collapse under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** enforce Guardian Navy (`--gdn-ink-on-yellow`) or near-black (`--gdn-ink-on-yellow-dark`) ink on Support Yellow (`--gdn-yellow`, `11.8:1`–`15.2:1` AAA):
  ```tsx
  <GdnButton variant="yellow">Support The Civic Dispatch</GdnButton>
  ```
- **DON'T** ever place white text on `#ffe500` yellow (catastrophic `1.23:1` WCAG failure) or dress editorial stories in soft SaaS gradients:
  ```tsx
  {
    /* BAD: 1.23:1 contrast failure and off-brand rounded SaaS card */
  }
  <button className="rounded-2xl bg-[#ffe500] text-white shadow-xl">Support</button>;
  ```
- **DO** pair raw pillar hues (`--gdn-pillar-opinion`, `--gdn-pillar-sport`, `--gdn-pillar-culture`) strictly for 4px top bars and swatches, while using dedicated accessible ink tokens (`--gdn-pillar-opinion-ink`, `--gdn-pillar-sport-ink`, `--gdn-pillar-culture-ink`) for small body/kicker text in both Light and Dark modes.
- **DON'T** render Opinion `#e05e00` or Culture `#a1845c` as 12px text on white (`3.6:1` / `3.5:1` AA failure) or leave dark-mode pillar text un-tinted on `#1c2028`.
- **DO** use sharp `0px` editorial cards with `4px` pillar top bars and `1px` hairlines alongside full-pill `9999px` buttons.
- **DON'T** replace broadsheet serif headlines (`--gdn-font-serif`) with generic rounded display fonts or let Simplified Chinese headlines fall back to Songti serif.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, data fetching, CMS models, and TypeScript contracts.
- Load `Newsreader`, `Libre Baskerville`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` from the Google Fonts URL in `pack.json` (never allow Songti fallback on Chinese headlines).
- Keep all publication marks clean-room (`CivicDispatchMark` or the host publication's own mark—zero Guardian trademarks or roundels).
- Verify both Light (`:root`) and Night Edition Dark (`.dark`) modes, `390px` narrow mobile layout (`min-w-0` + `overflow-x-hidden`), keyboard tabbing, empty-state resets, and inline `role="alert"` form errors before shipping.
