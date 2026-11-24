# Financial Times Origami Broadsheet — AI Coding Skill (`financial-times`)

Use this skill to build authoritative financial journalism frontpages, sovereign bond & FX market desks, macro research archives, long-form analysis readers, and institutional subscription flows grounded in **Financial Times Origami** (`origami.ft.com`): iconic salmon-pink paper (`#fff1e5`) + warm wheat tint (`#f2dfce`), FT Oxford Teal (`#0d7680`) primary actions, Claret (`#990f3d`) opinion kickers, late-edition slate Dark Mode (`#1a1d21` / `#24282e`), strict `0px` sharp broadsheet geometry, and `tabular-nums` market tickers.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring components. Consume the exact `--fto-*` custom properties below rather than hardcoding hex colors:

| Role                      | CSS Token (`tokens.css`)                                                            | Light (`:root`)                                | Dark (`.dark`)                    |
| :------------------------ | :---------------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------- |
| Newsprint Paper Canvas    | `--fto-bg` / `--fto-bg-paper`                                                       | `#fff1e5`                                      | `#1a1d21`                         |
| Warm Section Tint         | `--fto-bg-tint`                                                                     | `#f2dfce`                                      | `#24282e`                         |
| Lifted Story Card         | `--fto-bg-card`                                                                     | `#fff7f0`                                      | `#20242a`                         |
| Masthead Utility Slate    | `--fto-bg-slate` / `--fto-ink-on-slate`                                             | `#262a33` / `#fff1e5`                          | `#111417` / `#fff1e5`             |
| Primary / Strong Ink      | `--fto-ink` / `--fto-ink-strong`                                                    | `#33302e` / `#1a1817`                          | `#f3e6da` / `#fff1e5`             |
| Secondary / Muted Ink     | `--fto-ink-secondary` / `--fto-ink-muted`                                           | `#4d4845` / `#66605c`                          | `#d4c7bc` / `#a89d94`             |
| FT Oxford Teal CTA        | `--fto-teal` / `--fto-ink-on-teal`                                                  | `#0d7680` / `#ffffff`                          | `#45b8c2` / `#0c2024`             |
| Claret Section Kicker     | `--fto-claret` / `--fto-ink-on-claret`                                              | `#990f3d` / `#ffffff`                          | `#f26b91` / `#240610`             |
| Market Gain / Loss / Warn | `--fto-jade` / `--fto-crimson` / `--fto-mandarin`                                   | `#006f51` / `#b31b2c` / `#9c4c00`              | `#4dd6a4` / `#ff7a85` / `#f5b864` |
| Hairline & Heavy Rules    | `--fto-border` / `--fto-border-strong` / `--fto-border-ink`                         | `#e6d9ce` / `#ccc1b7` / `#33302e`              | `#323740` / `#474e5a` / `#fff1e5` |
| Geometry & Motion         | `--fto-radius-none` (`0px`), `--fto-dur-press` (`100ms`), `--fto-dur-tab` (`160ms`) | `--fto-ease-press: cubic-bezier(0.2, 0, 0, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                                  | Read first                       | Key primitives & broadsheet patterns                                                                                                                                                                         |
| :-------------------------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0px Teal/Claret buttons, validated fields, kickers, tickers, loading/error states | `primitives.tsx`                 | `<FtoButton variant="teal \| claret \| slate \| outline \| ghost \| danger" loading>`, `<FtoTextField error>`, `<FtoSpinner>`, `<FtoSkeleton>`, `<FtoKicker>`, `<FtoTickerChip>`, `<FtoCard>`, `<FtoSwitch>` |
| Multi-column frontpage & live bond/FX tape                                        | `examples/landing.tsx`           | Classic masthead double-rule (`.fto-double-rule`), live sovereign bond & FX tape, lead story + two-column briefs, and Claret Opinion column                                                                  |
| Filterable research desk & reading watchlist                                      | `examples/workspace.tsx`         | Macro/sector/region briefing filter bar, saved reading portfolio toggle, live sovereign rates rail, and empty-state recovery action                                                                          |
| Long-form feature reader & yield-curve lab                                        | `examples/content-or-chat.tsx`   | Editorial `Playfair Display` headline & `Newsreader` prose column, interactive multi-tenor sovereign yield curve comparator (SVG), and desk margin notes                                                     |
| Tiered subscriptions & validated briefing preferences                             | `examples/auth-and-settings.tsx` | Standard vs. Institutional pass comparison, validated subscriber sign-in (`aria-invalid` + `role="alert"`), and morning/late-edition dispatch toggles                                                        |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, section tab, ticker button, switch, and input MUST display a crisp `2px` offset focus ring via `--fto-border-focus` and `--fto-shadow-focus`.
2. **Loading & Async Market Refresh**: Use `<FtoButton loading>` (embedded `<FtoSpinner>`) when refreshing yields or submitting credentials, and `<FtoSkeleton>` for pending research briefs—never leave buttons dead without feedback.
3. **Inline Validation Errors**: Validate email addresses and subscriber codes explicitly; mark invalid fields with `.fto-input-error` (`--fto-border-danger` + `--fto-shadow-danger`), `aria-invalid="true"`, `aria-describedby`, and an inline `role="alert"` fix message in `--fto-crimson`.
4. **Disabled & Empty Boundaries**: Disabled buttons stay visibly muted (`opacity-50`, `cursor-not-allowed`) and never animate; filtered workspaces MUST render a clear empty-state panel with a one-click reset CTA.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.fto-press-motion`, `.fto-ticker-flash`, `.fto-live-dot`, and `.fto-spinner`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** enforce `0px` sharp broadsheet corners (`--fto-radius-none`) and salmon paper hierarchy (`--fto-bg`, `--fto-bg-tint`, `--fto-border`):
  ```tsx
  <FtoButton variant="teal">Subscribe to The Meridian Ledger</FtoButton>
  ```
- **DON'T** introduce bubbly rounded-full SaaS pills, drop-shadow glass cards, or cold sterile gray backgrounds:
  ```tsx
  {
    /* BAD: generic SaaS pill & cold gray breaks broadsheet identity */
  }
  <button className="rounded-full bg-blue-600 shadow-lg text-white">Subscribe</button>;
  ```
- **DO** pair `--fto-teal` with `--fto-ink-on-teal` (`#ffffff` in light, `#0c2024` in dark) and `--fto-claret` with `--fto-ink-on-claret` (`#ffffff` in light, `#240610` in dark) to preserve WCAG AA contrast in both polarities.
- **DON'T** put white text onto bright dark-mode teal (`#45b8c2`) or pink claret (`#f26b91`).
- **DO** apply `.fto-tabular` and `--fto-font-mono` to every bond yield, spread (`+4.2 bps`), FX quote, and timestamp.
- **DON'T** decorate every headline with multi-color gradients or oversized icons; let hairline column rules and serif typography carry the visual authority.

---

## Step 5: Host Adoption Checklist

- Preserve the host app's existing router, state store, data fetching, and TypeScript domain types.
- Load `Playfair Display`, `Newsreader`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `pack.json`.
- Keep all masthead marks clean-room (`MeridianLedgerMark` or the host publication's own emblem — zero Financial Times trademarks or Financier font binaries).
- Audit both Light (`:root` salmon paper) and Dark (`.dark` late-edition slate) polarities, `390px` mobile column stacking (`min-w-0`), keyboard focus traversal, and validation alerts before shipping.
