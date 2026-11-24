# Porsche Design System Precision — AI Coding Skill (`porsche`)

Use this skill to craft luxury automotive showcases, live car configurators, factory allocation workbenches, and circuit telemetry apps grounded in the **Porsche Design System** (`designsystem.porsche.com`): stark `#ffffff` / `#eeeff2` light surfaces & `#0e0e12` / `#212225` dark surfaces, persistent `#0e0e12` dark studio stage (`--prs-stage-bg`), inverted monochrome `4px` CTAs (`#010205` / `#fbfcff`), strictly restrained Racing Red (`#d5001c`), and `250ms / 400ms / 600ms` damped switchgear motion.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--prs-*` CSS custom properties exclusively:

| Role                            | CSS Token (`tokens.css`)                                                         | Light (`:root`)                                                | Dark (`.dark`)                    |
| :------------------------------ | :------------------------------------------------------------------------------- | :------------------------------------------------------------- | :-------------------------------- |
| Canvas / Surface                | `--prs-bg-canvas` / `--prs-bg-surface`                                           | `#ffffff` / `#eeeff2`                                          | `#0e0e12` / `#212225`             |
| Dark Studio Stage               | `--prs-stage-bg` / `--prs-stage-ink`                                             | `#0e0e12` / `#fbfcff`                                          | `#07070a` / `#fbfcff`             |
| Primary / Secondary / Muted Ink | `--prs-ink` / `--prs-ink-secondary` / `--prs-ink-muted`                          | `#010205` / `#3b3d44` / `#555861`                              | `#fbfcff` / `#cfd1d8` / `#989ba6` |
| Inverted Primary CTA            | `--prs-cta-bg` / `--prs-cta-fg`                                                  | `#010205` / `#fbfcff`                                          | `#fbfcff` / `#010205`             |
| Reserved Racing Red             | `--prs-racing-red` / `--prs-racing-red-ink`                                      | `#d5001c` / `#b80018`                                          | `#d5001c` / `#ff6b7d`             |
| Borders & Focus                 | `--prs-border` / `--prs-border-strong` / `--prs-border-focus`                    | `#d8d9de` / `#6b6d76` / `#1a44ea`                              | `#34363d` / `#626570` / `#6893ff` |
| Geometry & Motion               | `--prs-radius-sm` / `--prs-dur-short` / `--prs-dur-moderate` / `--prs-ease-base` | `4px` / `250ms` / `400ms` / `cubic-bezier(0.25, 0.1, 0.25, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                          | Read first                       | Key primitives & patterns                                                                                                                                                                             |
| :-------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4px buttons, segmented controls, accordions, Sport Chrono | `primitives.tsx`                 | `<PorscheHeader>`, `<CoupeSilhouetteSvg>`, `<PorscheChronoDial>`, `<PorscheSegmentedControl>`, `<PorscheAccordion>`, `<PorscheButton>`, `<PorscheTextField error>`, `<PorscheTag>`, `<PorscheSwitch>` |
| Full-bleed dark studio vehicle showcase                   | `examples/landing.tsx`           | Dark studio hero with Paint-to-Sample live swatches, asymmetric 12-col performance spread + Sport Chrono dial, 3-pillar aero cards, and technical `<PorscheAccordion>`                                |
| Factory allocation & milestone workbench                  | `examples/workspace.tsx`         | Five-stage Zuffenhausen milestone bar, series filters + search + empty-state reset, live studio silhouette & option-code inspector                                                                    |
| Interactive car configurator                              | `examples/content-or-chat.tsx`   | Live exterior/PTS paint, forged wheel, caliper, Weissach Carbon Package weight/price calculator, and 4-mode acoustic + Sport Chrono dial                                                              |
| Driver ID & Track Precision telemetry                     | `examples/auth-and-settings.tsx` | Validated Driver ID & commission code form (`aria-invalid` + `role="alert"`), Nordschleife/Hockenheim/Spa sector telemetry board, and cockpit alert switches                                          |

---

## Step 3: Interactive States & Anti-Slop Rules

1. **Keyboard Focus (`focus-visible`)**: Enforce `--prs-border-focus` and `--prs-shadow-focus` on all controls, paint swatches, and accordions.
2. **Racing Red Discipline**: NEVER paint standard primary buttons red — reserve `--prs-racing-red` strictly for redlines, calipers, Track mode, and validation errors (`role="alert"`).
3. **Tabular Telemetry**: Lock all lap splits, Euro totals, power outputs, and commission IDs with `.prs-tabular` and `--prs-font-mono`.
4. **Reduced Motion**: Collapse `.prs-motion`, `.prs-reveal`, `.prs-spinner`, and `.prs-skeleton` under `@media (prefers-reduced-motion: reduce)`.
5. **Clean-Room Identity**: Keep all graphics clean-room (`StuttgartMark` / host automotive brand — zero Porsche Crest or Porsche Next font binaries).
