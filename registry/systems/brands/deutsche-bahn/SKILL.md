# Deutsche Bahn UX Wayfinding — AI Coding Skill (`deutsche-bahn`)

Use this skill to build railway departure boards, intercity connection planners, public-transit wayfinding portals, and mobile ticket wallets grounded in the **Deutsche Bahn UX Design System** (`db-ux-design-system/core-web` & `@db-ux/core-foundations`): 4px Pulse Red top beam (`.dbx-pulse-bar`), cool railway concourse surfaces (`#f0f3f5` / `#ffffff`, dark `#131821` / `#1c2330`), deep slate rail ink (`#282d37`), Focus Rail Blue (`#257fa8`), struck-through revised delay/platform badges, and interactive **Wagenreihung (A–F)** coach formations.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Always consume semantic CSS variables rather than raw hex literals:

| Role                       | CSS Token (`tokens.css`)                                                        | Light (`:root`)                                        | Dark (`.dark`)                                |
| :------------------------- | :------------------------------------------------------------------------------ | :----------------------------------------------------- | :-------------------------------------------- |
| Station Canvas             | `--dbx-bg-canvas` / `--dbx-bg`                                                  | `#f0f3f5`                                              | `#131821`                                     |
| Timetable Card / Elevated  | `--dbx-bg-surface` / `--dbx-bg-elevated`                                        | `#ffffff` / `#f8fafb`                                  | `#1c2330` / `#252e3f`                         |
| Hero Corridor Band         | `--dbx-bg-hero` / `--dbx-hero-ink`                                              | `#1f2530` / `#ffffff`                                  | `#0d1118` / `#f4f6f8`                         |
| Pulse Red Accent / Top Bar | `--dbx-pulse` / `--dbx-pulse-bar`                                               | `#ec0016` / `#ec0016`                                  | `#ff4d5a` / `#ec0016`                         |
| Primary CTA Fill / Ink     | `--dbx-cta-bg` / `--dbx-cta-fg`                                                 | `#ec0016` / `#ffffff`                                  | `#ff4d5a` / `#131821`                         |
| AA Pulse Text Ink          | `--dbx-pulse-ink`                                                               | `#c50014`                                              | `#ff828c`                                     |
| Content Ink (1 / 2 / 3)    | `--dbx-ink` / `--dbx-ink-secondary` / `--dbx-ink-muted`                         | `#282d37` / `#434c5b` / `#566173`                      | `#f4f6f8` / `#cfd6e0` / `#9aa7b8`             |
| Platform Badge (`Gl. 7`)   | `--dbx-platform-bg` / `--dbx-platform-fg`                                       | `#282d37` / `#ffffff`                                  | `#f4f6f8` / `#131821`                         |
| Transit Semantics          | `--dbx-ontime-ink` / `--dbx-delay-ink` / `--dbx-warning-ink` / `--dbx-info-ink` | `#005c2c` / `#b30012` / `#7d4a00` / `#005180`          | `#7ae89b` / `#ff858e` / `#ffd475` / `#89ccf5` |
| Focus Outline & Borders    | `--dbx-border` / `--dbx-border-focus`                                           | `#d7dce1` / `#257fa8`                                  | `#313d52` / `#72c2f5`                         |
| Radii & Motion             | `--dbx-radius-sm` / `--dbx-radius-md` / `--dbx-dur-fast` / `--dbx-ease-transit` | `4px` / `8px` / `150ms` / `cubic-bezier(0.2, 0, 0, 1)` | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                     | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                    |
| :--------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pulse Red bars, Wagenreihung, DBNotification, badges | `primitives.tsx`                 | `<DbxHeader>`, `<DbxCoachSequence>`, `<DbxNotification>`, `<DbxInfotext>`, `<DbxOccupancyMeter>`, `<DbxPlatformBadge previousPlatform changed>`, `<DbxTrainClassPill>`, `<DbxDelayBadge>`, `<DbxButton loading>`, `<DbxTextField error>` |
| Concourse hub & floating journey search              | `examples/landing.tsx`           | `<DbxHeader>`, dark architectural corridor hero with `<DbxCorridorHeroSvg>`, elevated `bahn.de` finder with BahnCard discount toggle, Super Sparpreis cards, and A-F coach preview                                                       |
| Live station departure & arrival monitor             | `examples/workspace.tsx`         | Abfahrt/Ankunft mode toggle, struck-through delayed times & reassigned platforms, train-class & delay filters, empty-state reset, vertical stop timeline, and `<DbxCoachSequence>`                                                       |
| Intercity connection & 3-tier fare matrix            | `examples/content-or-chat.tsx`   | Live BahnCard 25/50 fare rules, expandable multi-leg walk-transfer breakdown, Super Sparpreis / Sparpreis / Flexpreis selector, and Ruhebereich seat picker                                                                              |
| Digital mobile ticket wallet & Mobilitätsservice     | `examples/auth-and-settings.tsx` | Geometric Aztec ticket card, validated booking import (`aria-invalid` + `role="alert"`), BahnCard tier cards, and step-free transfer margin controls                                                                                     |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, station tab, coach sector card, input, and toggle switch MUST display the double-offset Focus Rail Blue halo (`--dbx-border-focus` + `--dbx-shadow-focus`).
2. **Loading & Refresh Feedback**: Use `<DbxButton loading>` (embedded `<DbxSpinner>`) and `<DbxSkeleton>` rows when polling live timetable feeds.
3. **Inline Validation Errors**: Apply `.dbx-input-error` (`--dbx-border-error` + `--dbx-shadow-error`), `aria-invalid="true"`, and a `role="alert"` message in `--dbx-pulse-ink`.
4. **Reduced Motion**: Collapse `.dbx-motion`, `.dbx-arrive`, `.dbx-spinner`, and `.dbx-skeleton` cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `.dbx-pulse-bar` with struck-through revised values and tabular alignment:
  ```tsx
  <DbxCard pulseBar>
    <DbxPlatformBadge platform="Gl. 14" previousPlatform="Gl. 9" changed />
    <DbxDelayBadge delayMin={12} />
  </DbxCard>
  ```
- **DON'T** flood whole layouts with bright red or blurry glass overlays that impair high-speed station scanning.
- **DO** use `--dbx-pulse-ink` (`#c50014` Light / `#ff828c` Dark) for text links and delay alerts so copy clears WCAG AA (`>= 5.8:1`).
- **DON'T** omit `Wagenreihung` sector markers (`A–F`) or `Gl.` prefixes on German railway departure workflows.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, transit feed API (GTFS-RT / HAFAS / RIS), and TypeScript interfaces.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json`.
- Keep all emblems clean-room (`EuroRailMark` / host transit brand — zero Deutsche Bahn corporate logos).
- Verify Light (`:root`, default) and Dark (`.dark`, night concourse) modes, `390px` mobile stacking (`min-w-0` + scrollable tables), focus halos, and form validation alerts before shipping.
