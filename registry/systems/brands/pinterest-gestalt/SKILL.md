# Pinterest Gestalt Visual Masonry — AI Coding Skill (`pinterest-gestalt`)

Use this skill to craft visual discovery walls, moodboard organizers, inspiration libraries, and visual tag explorers grounded in **Pinterest Gestalt's official design system**: warm quiet `#ffffff` / `#f1f1f1` / `#e9e9e9` pill chrome (dark `#111111` / `#1e1e1e` / `#2b2b2b`), iconic **Gestalt Red** (`#e60023`, `#ff4d67` dark text) full-pill Save buttons, generous `16px–24px` rounded masonry pin cards, and smooth hover quick-save overlays.

---

## Step 1: Load Semantic Tokens First

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--pnt-*` semantic variables instead of raw hex literals:

| Role                    | CSS Variable (`tokens.css`)                                                            | Light (`:root`)                     | Dark (`.dark`)                      |
| :---------------------- | :------------------------------------------------------------------------------------- | :---------------------------------- | :---------------------------------- |
| Canvas / Card Surface   | `--pnt-bg-canvas` / `--pnt-bg-card`                                                    | `#ffffff` / `#ffffff`               | `#111111` / `#1e1e1e`               |
| Pill Neutral / Hover    | `--pnt-bg-pill` / `--pnt-bg-pill-hover`                                                | `#f1f1f1` / `#e9e9e9`               | `#2b2b2b` / `#3a3a3a`               |
| Gestalt Red Save Fill   | `--pnt-red` / `--pnt-ink-on-red`                                                       | `#e60023` / `#ffffff`               | `#e60023` / `#ffffff`               |
| Gestalt Red Text Accent | `--pnt-red-text` / `--pnt-red-soft`                                                    | `#cc0000` / `#ffe0e5`               | `#ff4d67` / `rgba(230, 0, 35, 0.2)` |
| Active Dark Pill        | `--pnt-dark-pill` / `--pnt-ink-on-dark-pill`                                           | `#111111` / `#ffffff`               | `#f5f5f5` / `#111111`               |
| Content Ink (1 / 2 / 3) | `--pnt-ink` / `--pnt-ink-secondary` / `--pnt-ink-muted`                                | `#111111` / `#5f5f5f` / `#767676`   | `#f5f5f5` / `#c7c7c7` / `#9a9a9a`   |
| Radii                   | `--pnt-radius-md` / `--pnt-radius-xl` / `--pnt-radius-pill`                            | `16px` / `24px` / `9999px`          | Same                                |
| Motion                  | `--pnt-dur-tap` (`120ms`) / `--pnt-dur-overlay` (`180ms`) / `--pnt-dur-card` (`240ms`) | `--pnt-ease-tap` & `--pnt-ease-pop` | Same                                |

---

## Step 2: Reference Patterns by Scenario

| When building...                                       | Read first                       | Key primitives & patterns                                                                                                                                                                  |
| :----------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-pill Save CTAs, 7-state fields, vector art plates | `primitives.tsx`                 | `<PntButton variant="red \| dark \| gray \| outline \| ghost \| danger" loading>`, `<PntTextField error>`, `<PntArtPlate>`, `<PntPillTab>`, `<PntSwitch>`, `<PntSpinner>`, `<PntSkeleton>` |
| Multi-column masonry discovery wall                    | `examples/landing.tsx`           | Pill search bar, category chips, staggered SVG art cards (`16px` radius), hover scrim with board picker, Gestalt Red Save toggle, Share & Explore-Similar actions                          |
| Board collage organizer & empty states                 | `examples/workspace.tsx`         | Three-tile rounded board collages, section filter pills, cross-board pin organization, zero-result empty-state reset                                                                       |
| Pin closeup & interactive visual tag explorer          | `examples/content-or-chat.tsx`   | `24px` elevated closeup frame, clickable visual hotspot dots on artwork, swatch palette extraction chips, maker notes                                                                      |
| Creator profile, website claim & secret boards         | `examples/auth-and-settings.tsx` | Validated handle & domain form (`aria-invalid` + `role="alert"`), secret board privacy switches, home-feed topic tuner                                                                     |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Keyboard Focus (`--pnt-border-focus`)**: Attach `.pnt-focus-ring` or `.pnt-input-ring` on every pill button, search input, tab, and switch so keyboard focus draws a crisp `4px` blue halo (`--pnt-shadow-focus`).
2. **Seven-State Boundary Coverage**: Buttons support default, hover, active press (`scale(0.965)`), focus-visible, `loading` (with `<PntSpinner>`), and `disabled`. Text fields render inline errors using `.pnt-input-error`, `aria-invalid="true"`, and `role="alert"`.
3. **Touch & Mobile Accessibility**: Keep Save triggers accessible on small touchscreens (`390px`) alongside desktop `.pnt-pin-overlay` hover controls so mobile users never lose curation actions.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.pnt-pill-motion`, `.pnt-save-pop`, and `.pnt-card-rise`.

---

## Step 4: Do / Don't Examples

- **DO** ration `--pnt-red` (`#e60023`) for primary Save / Create pill buttons and let staggered visual plates fill the canvas:
  ```tsx
  <PntButton variant="red" size="sm" onClick={handleSave}>
    Save
  </PntButton>
  ```
- **DON'T** use sharp `2px` enterprise rectangles or heavy card borders around every pin:
  ```tsx
  {
    /* BAD: rigid square cards and sharp corners erase Gestalt's organic masonry feel */
  }
  <div className="rounded-xs border-2 shadow-xl aspect-square">...</div>;
  ```
- **DO** wire Share, More, and Board-picker controls to real state feedback so every overlay icon responds cleanly.
- **DON'T** render `#e60023` small text on dark `#111111` canvases — use `--pnt-red-text` (`#ff4d67`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, media loader, and state store; adopt Gestalt's `--pnt-*` token grammar and masonry cadence.
- Load `Plus Jakarta Sans`, `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json` so bilingual board headings and captions render cleanly.
- Keep all emblems and visual plates clean-room (`PinBoardLoomMark` — zero Pinterest trademarks or P-logos).
- Verify Light (`:root`), Dark (`.dark`), `390px` responsive overflow safety (`min-w-0`), keyboard focus rings, and empty-state reset before shipping.
