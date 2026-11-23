# Deutsche Bahn UX Wayfinding — AI Coding Skill (`deutsche-bahn`)

Use this skill to craft railway departure boards, intercity connection planners, public-transit wayfinding portals, and passenger pass dashboards grounded in **Deutsche Bahn UX Design System** (`db-ux-design-system/core-web`): iconic Pulse Red (`#ec0016` / dark `#ff4d5a`) with a unmistakable top accent bar (`.dbx-pulse-bar`), cool railway concourse canvas (`#f0f3f5` / `#ffffff`, dark `#131821` / `#1c2330`), deep slate blue-gray ink (`#282d37`), platform badges (`Gl. 7`), and tabular delay delta pills (`+4 min`).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume the semantic CSS tokens below instead of raw hex literals:

| Role                       | CSS Token (`tokens.css`)                                                        | Light (`:root`)                                        | Dark (`.dark`)                    |
| :------------------------- | :------------------------------------------------------------------------------ | :----------------------------------------------------- | :-------------------------------- |
| Station Canvas             | `--dbx-bg-canvas` / `--dbx-bg`                                                  | `#f0f3f5`                                              | `#131821`                         |
| Timetable Card / Elevated  | `--dbx-bg-surface` / `--dbx-bg-elevated`                                        | `#ffffff` / `#f8fafb`                                  | `#1c2330` / `#252e3f`             |
| Pulse Red Accent / Top Bar | `--dbx-pulse` / `--dbx-pulse-bar`                                               | `#ec0016` / `#ec0016`                                  | `#ff4d5a` / `#ec0016`             |
| Primary CTA Fill / Ink     | `--dbx-cta-bg` / `--dbx-cta-fg`                                                 | `#ec0016` / `#ffffff`                                  | `#ff4d5a` / `#131821`             |
| AA Pulse Text Ink          | `--dbx-pulse-ink`                                                               | `#c50014`                                              | `#ff7a84`                         |
| Content Ink (1 / 2 / 3)    | `--dbx-ink` / `--dbx-ink-secondary` / `--dbx-ink-muted`                         | `#282d37` / `#485160` / `#646f80`                      | `#f4f6f8` / `#cfd6e0` / `#98a4b5` |
| Platform Badge (`Gl. 7`)   | `--dbx-platform-bg` / `--dbx-platform-fg`                                       | `#282d37` / `#ffffff`                                  | `#f4f6f8` / `#131821`             |
| Transit Semantics          | `--dbx-ontime-ink` / `--dbx-delay-ink` / `--dbx-info-ink`                       | `#145c29` / `#b80012` / `#005180`                      | `#7ae89b` / `#ff8089` / `#89ccf5` |
| Radii & Motion             | `--dbx-radius-sm` / `--dbx-radius-md` / `--dbx-dur-fast` / `--dbx-ease-transit` | `4px` / `8px` / `150ms` / `cubic-bezier(0.2, 0, 0, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                          | Read first                       | Key primitives & interaction patterns                                                                                                                                                                 |
| :------------------------------------------------------------------------ | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pulse Red buttons, `Gl.` platform badges, ICE/RE pills, `+min` delay tags | `primitives.tsx`                 | `<DbxButton variant="primary \| secondary \| outline \| ghost" loading>`, `<DbxTextField error>`, `<DbxPlatformBadge>`, `<DbxTrainClassPill>`, `<DbxDelayBadge>`, `<DbxCard pulseBar>`, `<DbxSwitch>` |
| Concourse overview & quick station finder                                 | `examples/landing.tsx`           | `.dbx-pulse-bar` civic top header, EuroRail Express hero route bar, live corridor punctuality metrics, and service advisories                                                                         |
| Live ICE/IC/RE station departure board                                    | `examples/workspace.tsx`         | Filterable departure table by train class (`ICE`, `IC`, `RE`, `S`) & search, working empty-state reset, `Gl.` badges, `+min` delays, and stop-sequence inspector                                      |
| Interactive rail connection planner                                       | `examples/content-or-chat.tsx`   | Origin/destination station swapper, direct vs. transfer itinerary cards, coach occupancy indicators, and live fare booking feedback                                                                   |
| RailCard & booking verification + passenger alerts                        | `examples/auth-and-settings.tsx` | Validated RailCard / booking code form (`aria-invalid` + `role="alert"` in `--dbx-pulse-ink`), delay push alerts, and step-free transfer switches                                                     |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, station tab, connection card, input, and toggle switch MUST display a crisp double-offset focus halo via `--dbx-border-focus` and `--dbx-shadow-focus`.
2. **Loading & Live Timetable Refresh**: Show `<DbxButton loading>` (embedded `<DbxSpinner>`) when refreshing live station departures or searching routes, and `<DbxSkeleton>` while schedule rows load.
3. **Inline Validation Errors**: Validate booking references and RailCard IDs explicitly; apply `.dbx-input-error` (`--dbx-border-error` + `--dbx-shadow-error`), `aria-invalid="true"`, and a `role="alert"` message in `--dbx-pulse-ink`.
4. **Reduced Motion**: Collapse `.dbx-motion`, `.dbx-arrive`, `.dbx-spinner`, and `.dbx-skeleton` cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** anchor railway headers and primary cards with `.dbx-pulse-bar` and keep timetable figures aligned with `.dbx-tabular` and `--dbx-font-mono`:
  ```tsx
  <DbxCard pulseBar>
    <DbxPlatformBadge platform="Gl. 7" />
    <DbxDelayBadge delayMin={4} />
  </DbxCard>
  ```
- **DON'T** flood whole page backgrounds with bright red or use decorative glass blurs that harm station legibility:
  ```tsx
  {
    /* BAD: washes out Pulse Red hierarchy & breaks civic wayfinding readability */
  }
  <div className="bg-[#ec0016] text-white backdrop-blur-xl">Departures</div>;
  ```
- **DO** use `--dbx-pulse-ink` (`#c50014` Light / `#ff7a84` Dark) for text links and delay notices so every label clears WCAG AA (`>= 5.5:1`).
- **DON'T** drop platform numbers (`Gl.`) or delay deltas (`+4 min`) into unformatted prose — always give them distinct badges.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state store, transit feed API (GTFS-RT / HAFAS), and TypeScript interfaces.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json`.
- Keep all emblems clean-room (`EuroRailMark` / host transit brand — zero Deutsche Bahn corporate logos).
- Verify Light (`:root`, default) and Dark (`.dark`, night concourse) modes, `390px` mobile stacking (`min-w-0` + scrollable departure tables), keyboard focus rings, and form validation alerts before finishing.
