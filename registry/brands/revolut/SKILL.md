# Revolut Neo Fintech — AI Coding Skill (`revolut`)

Use this skill to design sleek obsidian neobank dashboards, interactive virtual card studios, multi-currency pockets, real-time FX charts, and card security panels inspired by **Revolut's product design language**: three-step obsidian dark surfaces (`#000000` / `#16181c` / `#22252b`) with `#f7f7f7` / `#ffffff` Light Frost parity, full-pill inverted CTAs (`#ffffff` fill / `#000000` ink in dark; `#191c1f` / `#ffffff` in light), electric cobalt (`#0075eb`) links, condensed heavy tabular balances, and tactile Metal / Chroma / Disposable virtual cards.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing components. Always bind styling to the semantic `--rvl-*` CSS custom properties below:

| Role                        | CSS Token (`tokens.css`)                                                             | Dark (`.dark`, Default)                          | Light (`:root`)                   |
| :-------------------------- | :----------------------------------------------------------------------------------- | :----------------------------------------------- | :-------------------------------- |
| Screen / Canvas             | `--rvl-bg-canvas` / `--rvl-bg`                                                       | `#000000`                                        | `#f7f7f7`                         |
| Card Surface                | `--rvl-bg-card`                                                                      | `#16181c`                                        | `#ffffff`                         |
| Elevated Well / Subtle Tile | `--rvl-bg-elevated` / `--rvl-bg-subtle`                                              | `#22252b`                                        | `#ffffff` / `#eceef2`             |
| Inverted Full-Pill CTA      | `--rvl-cta-bg` / `--rvl-cta-ink`                                                     | `#ffffff` / `#000000`                            | `#191c1f` / `#ffffff`             |
| Electric Cobalt Accent      | `--rvl-cobalt` / `--rvl-cobalt-ink`                                                  | `#0075eb` / `#5cb0ff`                            | `#0075eb` / `#0066cc`             |
| Content Ink (1 / 2 / 3)     | `--rvl-ink` / `--rvl-ink-secondary` / `--rvl-ink-muted`                              | `#ffffff` / `#a4acb8` / `#78808d`                | `#191c1f` / `#515861` / `#757d87` |
| Card Finishes               | `--rvl-metal-bg` / `--rvl-chroma-bg` / `--rvl-disposable-bg`                         | Brushed Metal / Chroma / Disposable              | same physical gradients           |
| Telemetry Status            | `--rvl-positive` / `--rvl-warning` / `--rvl-negative`                                | `#2ee59d` / `#fbbf24` / `#ff6b6b`                | `#00a86b` / `#d97706` / `#dc2626` |
| Radii                       | `--rvl-radius-sm` / `--rvl-radius-md` / `--rvl-radius-card` / `--rvl-radius-pill`    | `12px` / `18px` / `20px` / `9999px`              | same                              |
| Motion                      | `--rvl-dur-press` (`130ms`), `--rvl-dur-card` (`260ms`), `--rvl-dur-sheet` (`320ms`) | `--rvl-ease-neo: cubic-bezier(0.22, 1, 0.36, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & patterns                                                                                                                                                                                            |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inverted full-pill CTAs, virtual cards, 7-state boundaries | `primitives.tsx`                 | `<RvlButton variant="primary \| cobalt \| secondary \| ghost \| danger" loading>`, `<RvlVirtualCard finish="metal \| chroma \| disposable">`, `<RvlTextField error>`, `<RvlSpinner>`, `<RvlSkeleton>`, `<RvlSwitch>` |
| Hero showcase & interactive card finish switcher           | `examples/landing.tsx`           | Condensed balance display, interactive `Metal` / `Chroma` / `Disposable` virtual card studio, PAN mask reveal, and live spend ticker                                                                                 |
| Multi-currency pockets & filterable spend ledger           | `examples/workspace.tsx`         | Consolidated net worth header, selectable currency pockets, quick top-up/exchange bar, category filter + search, and empty-state recovery                                                                            |
| Live FX sparkline & tap-to-pay spend stream                | `examples/content-or-chat.tsx`   | Interactive 1D/1W/1M/1Y FX rate chart, target auto-convert slider, and simulated real-time merchant spend feed with spare-change vault                                                                               |
| Passcode auth, spend cap validation & card controls        | `examples/auth-and-settings.tsx` | Validated email + 6-digit security passcode + monthly limit form with `aria-invalid` / `role="alert"`, instant card freeze, and payment channel toggles                                                              |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, pocket tab, switch, and input MUST display a clear focus outline using `--rvl-border-focus` and `--rvl-shadow-focus`.
2. **Loading & Async Transfers**: Use `<RvlButton loading>` (rendering `<RvlSpinner>`) for FX execution or passcode verification, and `<RvlSkeleton>` while balance cards or feeds hydrate.
3. **Explicit Validation Errors**: Validate emails, passcodes, and spend limits before submitting; apply `.rvl-input-error` (`--rvl-negative` border + `--rvl-shadow-danger`), `aria-invalid="true"`, and a `role="alert"` message in `--rvl-negative-ink`.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.rvl-card-sheen`, `.rvl-feed-in`, `.rvl-live-pulse`, and `.rvl-pill-motion`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use inverted monochrome full-pill buttons (`9999px`) for primary actions and reserve `--rvl-cobalt` (`#0075eb`) for interactive links, active switches, and focus halos:
  ```tsx
  <RvlButton variant="primary">Add money</RvlButton>
  ```
- **DON'T** clutter obsidian canvases with heavy neon glows, sharp `2px` corporate borders, or low-contrast dark-gray-on-black text:
  ```tsx
  {
    /* BAD: muddy contrast and off-brand rectangular bevel */
  }
  <button className="rounded-sm border border-purple-500 bg-zinc-900 text-zinc-500">Top up</button>;
  ```
- **DO** apply `.rvl-tabular` (`tabular-nums`) and `.rvl-balance-display` (`--rvl-font-display`) to hero balances and live FX figures so digits never jitter.
- **DON'T** use Revolut's proprietary "R" mark or bundled commercial font files—always use clean-room marks (`VeloBankMark`) and open-source web fonts.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, data fetching, and state layer; map design tokens cleanly via `tokens.css`.
- Load `Barlow Condensed`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Verify both Dark (`.dark`, default obsidian) and Light (`:root`, `#f7f7f7` frost) modes, `390px` mobile layouts (`min-w-0 overflow-x-hidden`), keyboard navigation, and accessible form error alerts before shipping.
