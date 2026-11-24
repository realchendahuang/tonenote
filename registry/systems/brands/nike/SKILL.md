# Nike Bold Athletic Retail — AI Coding Skill (`nike`)

Use this skill to build gallery-stark athletic storefronts, sneaker drop launch rooms, US/EU footwear sizing matrices, and bold editorial campaign pages inspired by **Nike.com's retail design language**: `#ffffff` canvas with `#f5f5f5` product plinths (`#111111` / `#1d1d1f` in dark mode), thunderous condensed uppercase display headlines (`Anton` / `Oswald` + `Noto Sans SC` 900), high-contrast solid `#111111` `9999px` full-pill CTAs, kinetic Volt Lime (`#ceff00` strictly paired with `#111111` ink at `17.6:1`), and Infrared (`#e11d48`) drop badges.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Always bind colors, typography, radii, and motion to `--nke-*` semantic custom properties:

| Role                     | CSS Token (`tokens.css`)                                                               | Light (`:root`, Default)                            | Dark (`.dark`)                    |
| :----------------------- | :------------------------------------------------------------------------------------- | :-------------------------------------------------- | :-------------------------------- |
| Gallery Canvas           | `--nke-bg-canvas` / `--nke-bg`                                                         | `#ffffff`                                           | `#111111`                         |
| Product Plinth           | `--nke-bg-plinth`                                                                      | `#f5f5f5`                                           | `#1d1d1f`                         |
| Elevated / Subtle Tile   | `--nke-bg-elevated` / `--nke-bg-subtle`                                                | `#f5f5f5` / `#ececec`                               | `#242428` / `#26262b`             |
| Solid Full-Pill CTA      | `--nke-cta-bg` / `--nke-cta-ink`                                                       | `#111111` / `#ffffff`                               | `#ffffff` / `#111111`             |
| Kinetic Volt Lime        | `--nke-volt` / `--nke-ink-on-volt`                                                     | `#ceff00` / `#111111`                               | `#ceff00` / `#111111`             |
| Infrared Drop Accent     | `--nke-infrared` / `--nke-infrared-ink`                                                | `#e11d48` / `#be123c`                               | `#fb3765` / `#ff7f9d`             |
| Heritage Orange Kicker   | `--nke-orange` / `--nke-orange-ink`                                                    | `#fa5400` / `#9e3500`                               | `#ff6b2c` / `#ff9866`             |
| Content Ink (1 / 2 / 3)  | `--nke-ink` / `--nke-ink-secondary` / `--nke-ink-muted`                                | `#111111` / `#555555` / `#757575`                   | `#ffffff` / `#b8b8c0` / `#8a8a94` |
| Display / Condensed Font | `--nke-font-display` / `--nke-font-condensed`                                          | `Anton` / `Oswald` + `Noto Sans SC`                 | same                              |
| Radii                    | `--nke-radius-sm` / `--nke-radius-md` / `--nke-radius-pill`                            | `6px` / `12px` / `9999px`                           | same                              |
| Motion                   | `--nke-dur-snap` (`140ms`), `--nke-dur-plinth` (`260ms`), `--nke-dur-reveal` (`380ms`) | `--nke-ease-kinetic: cubic-bezier(0.16, 1, 0.3, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                                    | Read first                       | Key primitives & patterns                                                                                                                                                         |
| :---------------------------------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solid full-pill CTAs, Volt contrast proofs, sneaker silhouettes, 7-state boundaries | `primitives.tsx`                 | `<NkeButton variant="solid \| volt \| outline \| ghost \| infrared" loading>`, `<NkeSneakerIllustration>`, `<NkeTextField error>`, `<NkeBadge>`, `<NkePlinthCard>`, `<NkeSwitch>` |
| Editorial campaign hero, colorway switcher & US/EU size selector                    | `examples/landing.tsx`           | Thunderous condensed uppercase hero, live member drop countdown, `#f5f5f5` product plinth with 4 colorways, interactive US/EU size grid, and Add-to-Bag confirmation              |
| Footwear catalog wall & filterable gallery                                          | `examples/workspace.tsx`         | Stark plinth catalog grid, category filter pills, search input, per-card colorway dots, bag counter, and empty-state recovery                                                     |
| Member drop launch room & biomechanical specs                                       | `examples/content-or-chat.tsx`   | Live tabular drop timer, US/EU stock availability grid (Available / Low / Sold Out), interactive draw entry ticket, and carbon-plate telemetry                                    |
| Member pass registration, invite validation & sizing defaults                       | `examples/auth-and-settings.tsx` | Validated email, drop invite code, and default shoe size form with `aria-invalid` + `role="alert"` plus raffle push and EU sizing switches                                        |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every pill CTA, colorway swatch, size tile, switch, and input MUST render a visible focus outline using `--nke-border-focus` and `--nke-shadow-focus`.
2. **Loading & Drop Reservations**: Use `<NkeButton loading>` (embedded `<NkeSpinner>`) while entering a member draw or reserving a pair, and `<NkeSkeleton>` while plinth cards hydrate.
3. **Strict Validation Alerts**: Validate email, drop codes, and sizing inputs explicitly; apply `.nke-input-error` (`--nke-negative` + `--nke-shadow-danger`), `aria-invalid="true"`, and a `role="alert"` fix prompt in `--nke-negative-ink`.
4. **Reduced Motion**: Collapse `.nke-sprint-in`, `.nke-drop-pulse`, and `.nke-pill-motion` hover/press motion under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `--nke-volt` (`#ceff00`) exclusively with `--nke-ink-on-volt` (`#111111`, `17.6:1` AAA):
  ```tsx
  <NkeButton variant="volt">Enter Member Drop</NkeButton>
  ```
- **DON'T** ever place white text on Volt Lime or clutter `#f5f5f5` product plinths with heavy colored shadows:
  ```tsx
  {
    /* BAD: unreadable 1.1:1 white-on-volt contrast */
  }
  <button className="rounded bg-[#ceff00] text-white shadow-xl">Buy</button>;
  ```
- **DO** apply `.nke-tabular` (`tabular-nums`) to countdown timers, SKU codes, price tags, and US/EU sizing matrices.
- **DON'T** use Nike Swoosh vectors or proprietary slogans; always render clean-room marks (`StrideLabMark`) and fictional copy (_STRIDE LAB_).

---

## Step 5: Host Adoption Checklist

- Keep the host app's existing router, cart store, and checkout APIs intact while mapping styles to `tokens.css`.
- Load `Anton`, `Oswald`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs in `pack.json`.
- Verify both Light (`:root`, `#ffffff` / `#f5f5f5`) and Dark (`.dark`, `#111111` / `#1d1d1f`) polarities, `390px` mobile stacking (`min-w-0 overflow-x-hidden`), Volt contrast compliance, and accessible form errors before release.
