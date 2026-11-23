# Pinterest Gestalt Visual Masonry — AI Coding Skill (`pinterest-gestalt`)

Use this skill to build visual discovery walls, moodboard organizers, creative reference libraries, and visual tag explorers grounded in **Pinterest Gestalt's design language**: warm crisp `#ffffff` / `#f1f1f1` / `#e9e9e9` pill chrome (dark `#111111` / `#1e1e1e` / `#2b2b2b`), iconic **Gestalt Red** (`#e60023`, `#ff4d67` dark text) full-pill Save buttons, generous `16px–24px` rounded masonry pin cards, and smooth hover quick-save overlays.

---

## Step 1: Read the Token Map First

Always read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--pnt-*` tokens instead of raw hex literals:

| Role                    | CSS Token (`tokens.css`)                                                             | Light (`:root`)                                  | Dark (`.dark`)                      |
| :---------------------- | :----------------------------------------------------------------------------------- | :----------------------------------------------- | :---------------------------------- |
| Canvas / Card Surface   | `--pnt-bg-canvas` / `--pnt-bg-card`                                                  | `#ffffff` / `#ffffff`                            | `#111111` / `#1e1e1e`               |
| Pill Neutral / Hover    | `--pnt-bg-pill` / `--pnt-bg-pill-hover`                                              | `#f1f1f1` / `#e9e9e9`                            | `#2b2b2b` / `#3a3a3a`               |
| Gestalt Red Save Fill   | `--pnt-red` / `--pnt-ink-on-red`                                                     | `#e60023` / `#ffffff`                            | `#e60023` / `#ffffff`               |
| Gestalt Red Text Accent | `--pnt-red-text` / `--pnt-red-soft`                                                  | `#cc0000` / `#ffe0e5`                            | `#ff4d67` / `rgba(230, 0, 35, 0.2)` |
| Active Dark Pill        | `--pnt-dark-pill` / `--pnt-ink-on-dark-pill`                                         | `#111111` / `#ffffff`                            | `#f5f5f5` / `#111111`               |
| Content Ink (1 / 2 / 3) | `--pnt-ink` / `--pnt-ink-secondary` / `--pnt-ink-muted`                              | `#111111` / `#5f5f5f` / `#767676`                | `#f5f5f5` / `#c7c7c7` / `#9a9a9a`   |
| Radii                   | `--pnt-radius-md` / `--pnt-radius-xl` / `--pnt-radius-pill`                          | `16px` / `24px` / `9999px`                       | same                                |
| Motion                  | `--pnt-dur-tap` (`120ms`), `--pnt-dur-overlay` (`180ms`), `--pnt-dur-card` (`240ms`) | `--pnt-ease-pop: cubic-bezier(0.22, 1, 0.36, 1)` | same                                |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                    | Read first                       | Key primitives & patterns                                                                                                                                 |
| :-------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-pill Save CTAs, 7-state fields, SVG art plates | `primitives.tsx`                 | `<PntButton variant="red \| dark \| gray \| outline \| ghost \| danger" loading>`, `<PntTextField error>`, `<PntArtPlate>`, `<PntPillTab>`, `<PntSwitch>` |
| Multi-column masonry discovery wall                 | `examples/landing.tsx`           | Pill search bar, category chips, staggered SVG art cards (`16px` radius), hover scrim with board dropdown & Gestalt Red Save toggle                       |
| Board collage organizer & empty states              | `examples/workspace.tsx`         | Three-tile rounded board collages, section filter pills, cross-board pin move controls, zero-result empty-state recovery                                  |
| Pin closeup & interactive visual tag explorer       | `examples/content-or-chat.tsx`   | `24px` elevated closeup frame, clickable visual hotspot dots on artwork, swatch palette extraction chips, maker notes                                     |
| Creator profile, website claim & secret boards      | `examples/auth-and-settings.tsx` | Validated handle & domain form (`aria-invalid` + `role="alert"`), secret board privacy switches, home-feed topic tuner                                    |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Keyboard Focus (`--pnt-border-focus`)**: Every pill button, tab, search input, and switch exposes a crisp `4px` accessible blue halo (`--pnt-shadow-focus`) via `.pnt-focus-ring` or `.pnt-input-ring`.
2. **Seven-State Boundary Coverage**: Buttons support default, hover, active press (`scale(0.965)`), focus-visible, `loading` (with `<PntSpinner>`), and `disabled`. Text fields render inline validation errors with `.pnt-input-error`, `aria-invalid="true"`, and `role="alert"`.
3. **Touch & Keyboard Save Access**: While desktop cards reveal quick-save pills on hover via `.pnt-pin-overlay`, keep Save controls focusable and visible on small viewports (`390px`) so touch and keyboard users are never locked out.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.pnt-pill-motion`, `.pnt-save-pop`, and `.pnt-card-rise`.

---

## Step 4: Do / Don't Rules

- **DO** reserve `--pnt-red` (`#e60023`) strictly for primary Save / Create pill actions and selected confirmation moments so artwork stays the hero.
- **DON'T** tint the entire page canvas red or decorate every card border with heavy drop shadows that compete with visual pins.
- **DO** use `--pnt-radius-md` (`16px`) for masonry pin cards, `--pnt-radius-xl` (`24px`) for closeup modals/containers, and `--pnt-radius-pill` (`9999px`) for buttons and search bars.
- **DON'T** use sharp `2px–4px` corporate boxes or uniform square-only grids that erase organic masonry rhythm.
- **DO** keep all marks clean-room (`PinBoardLoomMark`) with zero Pinterest trademarks or P-logos.
