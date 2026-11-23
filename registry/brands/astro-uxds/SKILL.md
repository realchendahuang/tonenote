# Astro UXDS Aerospace Mission Control — AI Coding Skill (`astro-uxds`)

Use this skill to design satellite ground-control dashboards, orbital pass schedules, telemetry monitoring consoles, and real-time anomaly triage interfaces grounded in **Astro UXDS** (`astrouxds.com`): deep navy telemetry surfaces (`#101923` base, `#172635` surface, `#1b2d3e` elevated) with daylight operations mode (`#eef3f8` / `#ffffff`), interactive telemetry blue (`#4dacff`), canonical **6-tier mission status symbols**, crisp `3px` tactical corner geometry, and tabular UTC mission readouts.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume semantic CSS custom properties instead of hardcoded hex values:

| Role                        | CSS Token (`tokens.css`)                                                                                                                                                | Light (`:root`)                                                       | Dark (`.dark`)                                                        |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------------------------------------------- |
| Base Canvas                 | `--ast-bg-canvas` / `--ast-bg`                                                                                                                                          | `#eef3f8`                                                             | `#101923`                                                             |
| Panel Surface / Elevated    | `--ast-bg-surface` / `--ast-bg-elevated`                                                                                                                                | `#ffffff` / `#f7fafc`                                                 | `#172635` / `#1b2d3e`                                                 |
| Global Header / Subtle Well | `--ast-bg-header` / `--ast-bg-subtle`                                                                                                                                   | `#e2ebf4` / `#e6eef6`                                                 | `#14212e` / `#1e3246`                                                 |
| Primary Interactive Blue    | `--ast-accent` / `--ast-ink-on-accent`                                                                                                                                  | `#005a8f` / `#ffffff`                                                 | `#4dacff` / `#08121c`                                                 |
| Content Ink (1 / 2 / 3)     | `--ast-ink` / `--ast-ink-secondary` / `--ast-ink-muted`                                                                                                                 | `#101923` / `#2e4256` / `#50657a`                                     | `#ffffff` / `#d4e1ed` / `#93acc4`                                     |
| 6-Tier Status Fills         | `--ast-status-critical` / `--ast-status-serious` / `--ast-status-caution` / `--ast-status-normal` / `--ast-status-standby` / `--ast-status-off`                         | `#ff3838` / `#ffb302` / `#fce83a` / `#56f000` / `#2dccff` / `#9ea7b0` | same                                                                  |
| 6-Tier Status Inks (AA)     | `--ast-status-critical-ink` / `--ast-status-serious-ink` / `--ast-status-caution-ink` / `--ast-status-normal-ink` / `--ast-status-standby-ink` / `--ast-status-off-ink` | `#b81414` / `#8a5600` / `#6e5c00` / `#1f6b00` / `#005c7a` / `#4b5661` | `#ff7a7a` / `#ffc94d` / `#fdf072` / `#82f542` / `#72dcff` / `#b9c2ca` |
| Radii & Motion              | `--ast-radius-sm` / `--ast-radius-md` / `--ast-radius-lg` / `--ast-dur-snap` / `--ast-ease-tactical`                                                                    | `2px` / `3px` / `4px` / `120ms` / `cubic-bezier(0.2, 0, 0, 1)`        | same                                                                  |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                       | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                               |
| :--------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 6-tier geometric status symbols, UTC clocks, 3px buttons, error fields | `primitives.tsx`                 | `<AstroStatusSymbol status="critical \| serious \| caution \| normal \| standby \| off">`, `<AstroButton variant="primary \| secondary \| outline \| critical" loading>`, `<AstroTextField error>`, `<AstroClock>`, `<AstroBadge>`, `<AstroPanel>`, `<AstroSwitch>` |
| Ground segment overview & live Global Status Bar                       | `examples/landing.tsx`           | Live UTC/DOY clock bar, 6-tier subsystem rollups, Orbital Telemetry Network (OTN) station link cards, and pass coverage summary                                                                                                                                     |
| Filterable satellite pass & contact schedule                           | `examples/workspace.tsx`         | Multi-filter contact table (severity + ground station + search), empty-state recovery action, and antenna elevation lock inspector                                                                                                                                  |
| Live subsystem telemetry & command uplink console                      | `examples/content-or-chat.tsx`   | Satellite switcher, 6-tier health monitors, interactive command uplink queue simulator, and anomaly triage feed                                                                                                                                                     |
| Operator clearance login & alarm threshold settings                    | `examples/auth-and-settings.tsx` | Callsign/clearance key validation with `aria-invalid` and `role="alert"`, severity audio/visual toggles, and UTC/DOY display settings                                                                                                                               |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, table filter tab, input, and toggle switch MUST display a clear `2px` focus halo using `--ast-border-focus` and `--ast-shadow-focus`.
2. **Loading & Async Uplink States**: Show `<AstroButton loading>` (embedded `<AstroSpinner>`) during command uplinks or pass lock operations and `<AstroSkeleton>` while telemetry frames sync—never freeze controls silently.
3. **Inline Validation Errors**: Validate operator callsigns, NORAD IDs, and clearance keys before dispatching commands; apply `.ast-input-error` (`--ast-border-critical` + `--ast-shadow-critical`), `aria-invalid="true"`, and a `role="alert"` message in `--ast-status-critical-ink`.
4. **Shape + Color Redundancy**: Always pair 6-tier status colors with their distinct geometric `<AstroStatusSymbol>` silhouette (diamond, square, triangle, circle, ring, hollow dot) so severity reads unambiguously under color deficiency.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.ast-tactical-transition`, `.ast-uplink-pulse`, `.ast-spinner`, and `.ast-skeleton`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use `--ast-accent` with `--ast-ink-on-accent` and `3px` tactical radius (`--ast-radius-md`):
  ```tsx
  <AstroButton variant="primary">Acquire S-Band Lock</AstroButton>
  ```
- **DON'T** put white text on `#4dacff` in dark mode or use playful pill shapes and neon purple glows:
  ```tsx
  {
    /* BAD: low contrast white-on-sky and off-brand pill glow */
  }
  <button className="rounded-full bg-[#4dacff] text-white shadow-purple-500">Acquire</button>;
  ```
- **DO** pair canonical 6-tier `<AstroStatusSymbol>` glyphs with AA-calibrated `-ink` text tokens (`--ast-status-caution-ink` / `--ast-status-normal-ink`) so labels remain readable on both `#172635` and `#ffffff`.
- **DON'T** render raw `#fce83a` or `#56f000` text directly on white daylight panels (`< 1.4:1` contrast failure).
- **DO** apply `.ast-tabular` and `--ast-font-mono` to every UTC timestamp, azimuth/elevation angle, and orbital pass countdown.
- **DON'T** bounce or spring-animate numeric telemetry rows while operators scan active contacts.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state store, telemetry transport, and TypeScript contracts.
- Load `Inter`, `Roboto Mono`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Keep all emblems clean-room (`OtnMark` or host mission identity — zero US Space Force or military insignia).
- Verify Dark (`.dark`, default) and Light (`:root`, daylight ops) modes, `390px` mobile horizontal safety (`min-w-0` and `overflow-x-auto` tables), keyboard navigation, and inline form alerts before shipping.
