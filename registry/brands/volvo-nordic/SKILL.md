# Volvo Nordic Sanctuary — AI Coding Skill (`volvo-nordic`)

Use this skill to design Scandinavian safety-first editorial mobility sites, low-cognitive-load cabin HMI telemetry panels, sustainable birch/wool material dossiers, and Care Key family-safety interfaces grounded in **Volvo Nordic Sanctuary**: serene Nordic frost-white (`#fafafa` / `#ffffff` / `#f2f4f6`) and midnight fjord-slate (`#10151b` / `#182029` / `#212c38`), signature Volvo Nordic Blue (`#1c5ba8` Light AA / `#70b0ff` Dark), warm Nordic birch/oatmeal secondary accents (`#f5f1ea` / `#705330` Light; `#24211c` / `#d8c3a3` Dark), gentle `4px / 8px / 12px` corners, and `Newsreader` + `Inter` + `IBM Plex Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Bind every surface, ink, Nordic Blue CTA, birch highlight, and safety status pill to `--vlv-*` tokens:

| Role                          | CSS Token (`tokens.css`)                                                       | Light (`:root`, Default)               | Dark (`.dark`)                    |
| :---------------------------- | :----------------------------------------------------------------------------- | :------------------------------------- | :-------------------------------- |
| Frost / Midnight Fjord Canvas | `--vlv-bg`                                                                     | `#fafafa`                              | `#10151b`                         |
| Sanctuary Surface & Mist Elev | `--vlv-surface` / `--vlv-surface-elevated` / `--vlv-surface-hover`             | `#ffffff` / `#f2f4f6` / `#e7ebf0`      | `#182029` / `#212c38` / `#2a3746` |
| Warm Nordic Birch & Wool      | `--vlv-surface-birch` / `--vlv-birch` / `--vlv-birch-ink`                      | `#f5f1ea` / `#705330` / `#664a28`      | `#24211c` / `#d8c3a3` / `#e0cca8` |
| Signature Volvo Nordic Blue   | `--vlv-primary` / `--vlv-primary-hover` / `--vlv-ink-on-primary`               | `#1c5ba8` / `#154887` / `#ffffff`      | `#70b0ff` / `#8dc1ff` / `#081729` |
| Calm Safety Telemetry         | `--vlv-safe` / `--vlv-warn` / `--vlv-danger`                                   | `#186f4c` / `#965800` / `#ba2634`      | `#4cd99c` / `#f0b954` / `#ff7a85` |
| Ink Hierarchy                 | `--vlv-ink` / `--vlv-ink-secondary` / `--vlv-ink-muted`                        | `#141a21` / `#374350` / `#515e6d`      | `#f2f5f8` / `#c6d0db` / `#9aa8b8` |
| Quiet Borders & Focus Ring    | `--vlv-border` / `--vlv-border-strong` / `--vlv-border-focus`                  | `#dde3ea` / `#b9c5d3` / `#1c5ba8`      | `#283544` / `#3d4f64` / `#70b0ff` |
| Organic Scandinavian Radii    | `--vlv-radius-sm` / `--vlv-radius-md` / `--vlv-radius-lg`                      | `4px` / `8px` / `12px` (`9999px` pill) | same                              |
| Unhurried Nordic Motion       | `--vlv-dur-fast` (`200ms`), `--vlv-dur-editorial` (`340ms`), `--vlv-ease-calm` | `cubic-bezier(0.25, 0.1, 0.25, 1)`     | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                            | Read first                       | Key primitives & interaction patterns                                                                                                                                                                    |
| :---------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nordic Blue & Birch buttons, safety pills, calm HMI toggles | `primitives.tsx`                 | `<VlvButton variant="primary \| birch \| secondary \| ghost \| danger" loading>`, `<VlvPanel>`, `<VlvSafetyTile>`, `<VlvBadge>`, `<VlvAlert>`, `<VlvSegmented>`, `<VlvSwitch>`, `<VlvInput error>`       |
| Editorial frost-white mobility hero & interior atmosphere   | `examples/landing.tsx`           | Generous whitespace editorial hero (`Newsreader` + `Inter`), interactive cabin atmosphere switcher (`Nordic Birch` / `Tailored Wool` / `Fjord Slate`), and calm SafeSpace safety pillars                 |
| Calm SafeSpace cabin HMI & sensor telemetry workbench       | `examples/workspace.tsx`         | Glanceable 250 m LiDAR readiness, Pilot Assist headway selector (`1–4 s`), CleanZone PM2.5 cabin purifier toggle, and filterable `overflow-x-auto` safety diagnostics table with empty-state reset       |
| Safety heritage chronicle & sustainable materials dossier   | `examples/content-or-chat.tsx`   | Scandinavian safety heritage timeline (three-point restraint ethos to LiDAR shielding), Nordic Birch / Recycled Wool / Flax material inspector, and `overflow-x-auto` circularity compliance ledger      |
| Care Key family speed-cap & owner sanctuary preferences     | `examples/auth-and-settings.tsx` | Validated Driver Profile & Care Key binding form (`aria-invalid`, `role="alert"`), speed-cap segmented control (`110–180 km/h`), occupant-sensing & rear child-lock toggles, and night-glare preferences |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, cabin atmosphere chip, headway selector, switch, and input MUST apply `.vlv-focus`, rendering a calm double-offset Nordic Blue focus halo (`--vlv-shadow-focus` + `--vlv-border-focus`).
2. **Loading & Calibration States**: Async handover bookings or SafeSpace diagnostics use `<VlvButton loading>` (`<VlvSpinner>` + `aria-busy="true"`) and `<VlvSkeleton>` for hydrating cabin sensor cards.
3. **Inline Validation Errors**: Invalid owner emails, chassis references, or Care Key labels trigger `.vlv-input-error`, `aria-invalid="true"`, and a calm, clear `role="alert"` message in `--vlv-danger-ink`.
4. **Disabled & Empty States**: Unavailable driver-assist modes render at `opacity-45 cursor-not-allowed` with an explanatory status note; sensor filter tables with zero matches render a serene recovery prompt with one-click reset.
5. **Reduced Motion**: Collapse `.vlv-glide`, `.vlv-calm-reveal`, `.vlv-perimeter-breath`, `.vlv-spinner`, and `.vlv-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair generous whitespace, calm `8px / 12px` Scandinavian radii, Volvo Nordic Blue (`--vlv-primary`), and warm Nordic Birch (`--vlv-surface-birch` + `--vlv-birch-ink`) for understated human-centric luxury:
  ```tsx
  <VlvPanel surface="birch" eyebrow="SAFESPACE · CABIN" title="Nordic Birch & Wool Sanctuary">
    <VlvBadge tone="safe" dot>
      CleanZone PM2.5 · 4 µg/m³
    </VlvBadge>
    <VlvButton variant="primary">Configure Safety Profile</VlvButton>
  </VlvPanel>
  ```
- **DON'T** imitate Polestar's stark `0px` Swedish Gold industrial harshness or Porsche's aggressive racing-red track timers, and never place light text on bright dark-mode Nordic Blue (`#70b0ff` + `#ffffff` fails WCAG AA at `2.30:1`!):
  ```tsx
  {
    /* BAD: motorsport red glare + broken contrast on dark Nordic Blue */
  }
  <button className="rounded-none bg-[#70b0ff] text-white uppercase">RACE LAUNCH</button>;
  ```
  Always pair `--vlv-primary` (`#1c5ba8` Light / `#70b0ff` Dark) with `--vlv-ink-on-primary` (`#ffffff` Light = `6.75:1` / `#081729` Dark = `8.02:1`).
- **DO** wrap every sensor diagnostic sheet and circularity ledger table in `overflow-x-auto` and apply `.vlv-tabular` on LiDAR distances, headway seconds, PM2.5 counts, and Care Key km/h limits.
- **DON'T** embed Volvo iron-marks, diagonal grille slashes, or official press photos — use the clean-room `HavenCompassMark` emblem and fictional **Skandia Haven Mobility** (`SH-90 Sanctuary` / `SH-60 Nordic`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's vehicle telemetry APIs, localization setup, and routing structure.
- Load `Inter`, `Newsreader`, `IBM Plex Mono`, `Noto Sans SC`, and `Noto Serif SC` via the font URLs in `brand.json`.
- Verify both Frost-White Light (`:root`, default) and Midnight Fjord-Slate Dark (`.dark`) polarities, `390px` mobile reflow (`overflow-x-hidden` + `min-w-0` + `overflow-x-auto` tables), Nordic Blue focus rings, and inline validation alerts before shipping.
