# Coinbase CDS Financial Exchange — AI Coding Skill (`coinbase`)

Use this skill to design digital asset exchanges, portfolio dashboards, spot buy/sell calculators, interactive price charts, and 2FA custody settings grounded in the **Coinbase Design System (CDS)** language: stark pure `#ffffff` / `#f5f7fb` Light clarity (`#0a0b0d` / `#141519` obsidian Dark), unmistakable Coinbase Cobalt (`#0052ff` / `#3773ff`) `9999px` full-pill buttons, strict `tabular-nums` pricing, and Emerald (`#098551` / `#27ad75`) vs Crimson (`#cf202f` / `#f0616d`) 24h deltas.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI code. Consume exact `--cbs-*` custom properties instead of raw hex literals:

| Role                                | CSS Token (`tokens.css`)                                    | Light (`:root`)                               | Dark (`.dark`)                         |
| :---------------------------------- | :---------------------------------------------------------- | :-------------------------------------------- | :------------------------------------- |
| Canvas / Ledger Surface             | `--cbs-bg-canvas` / `--cbs-bg-subtle`                       | `#ffffff` / `#f5f7fb`                         | `#0a0b0d` / `#141519`                  |
| Card / Elevated Surface             | `--cbs-bg-card` / `--cbs-bg-elevated`                       | `#ffffff` / `#ffffff`                         | `#141519` / `#1c1e24`                  |
| Coinbase Cobalt CTA / Ink           | `--cbs-blue` / `--cbs-ink-on-blue`                          | `#0052ff` / `#ffffff`                         | `#3773ff` / `#ffffff`                  |
| Soft Cobalt Wash                    | `--cbs-blue-soft` / `--cbs-blue-ink`                        | `#ebf1ff` / `#0045d8`                         | `rgba(55, 115, 255, 0.18)` / `#82a8ff` |
| Primary / Secondary / Muted Ink     | `--cbs-ink` / `--cbs-ink-secondary` / `--cbs-ink-muted`     | `#0a0b0d` / `#5b616e` / `#707885`             | `#ffffff` / `#a2a9b5` / `#7d8594`      |
| Emerald Positive / Crimson Negative | `--cbs-positive` / `--cbs-negative`                         | `#098551` / `#cf202f`                         | `#27ad75` / `#f0616d`                  |
| Container & Pill Radii              | `--cbs-radius-md` / `--cbs-radius-lg` / `--cbs-radius-pill` | `12px` / `16px` / `9999px`                    | same                                   |
| Motion                              | `--cbs-dur-snap` (`140ms`), `--cbs-dur-panel` (`220ms`)     | `--cbs-ease-snap: cubic-bezier(0.2, 0, 0, 1)` | same                                   |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                 | Read first                       | Key primitives & interaction patterns                                                                                                                                                                    |
| :--------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-pill Cobalt CTAs, 7-state inputs, token emblems, sparklines | `primitives.tsx`                 | `<CoinbaseButton variant="blue \| secondary \| outline \| ghost \| danger" loading>`, `<CoinbaseTextField error>`, `<CoinbaseAssetEmblem>`, `<CoinbaseBadge>`, `<CoinbaseSparkline>`, `<CoinbaseSwitch>` |
| Exchange hero, quick-buy card & live markets table               | `examples/landing.tsx`           | Stark financial hero, embedded live buy estimator, clickable tradable assets table with Emerald/Crimson sparklines, and custody metrics                                                                  |
| Portfolio valuation, watchlist & spot buy/sell ticket            | `examples/workspace.tsx`         | Consolidated tabular balance, filterable/searchable market table with empty-state reset, and live spot buy/sell ticket calculator with fee breakdown                                                     |
| Interactive asset price chart & live fills                       | `examples/content-or-chat.tsx`   | Multi-timeframe (`1H` / `1D` / `1W` / `1M` / `1Y`) SVG price curve with clickable scrubber points, market fundamentals grid, and spot fill feed                                                          |
| Vault security, withdrawal whitelist & 2FA validation            | `examples/auth-and-settings.tsx` | Hardware security key / 48h vault delay toggles and strictly validated on-chain address & 6-digit TOTP form                                                                                              |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every pill CTA, timeframe selector, asset row, and input MUST display a clear focus outline powered by `--cbs-border-focus` and `--cbs-shadow-focus`.
2. **Order Preview & Loading States**: Always use `<CoinbaseButton loading>` (embedded `<CoinbaseSpinner>`) while previewing/submitting spot orders or whitelisting withdrawal addresses, and `<CoinbaseSkeleton>` while quotes load.
3. **Crimson Validation Errors**: Validate numeric order sizes, wallet addresses, and 6-digit authenticator codes explicitly; apply `.cbs-input-error` (`--cbs-negative` border + `--cbs-shadow-danger`), `aria-invalid="true"`, and a `role="alert"` message in `--cbs-negative-ink`.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.cbs-pill-motion`, `.cbs-slide-up`, `.cbs-tick`, and `.cbs-spinner`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** keep primary financial CTAs in full `9999px` Coinbase Cobalt pills with strict tabular numerals on quotes:
  ```tsx
  <CoinbaseButton variant="blue" size="lg">
    Buy BTC
  </CoinbaseButton>
  ```
- **DON'T** use neon cyberpunk gradients, dark purple glow, or sharp `2px` rectangular buy buttons:
  ```tsx
  {
    /* BAD: breaks CDS stark financial trust */
  }
  <button className="rounded-sm bg-gradient-to-r from-cyan-400 to-fuchsia-500">Trade</button>;
  ```
- **DO** pair every price sparkline and 24h delta badge strictly with `--cbs-positive` (Emerald) when `>= 0` and `--cbs-negative` (Crimson) when `< 0`.
- **DON'T** omit explicit spread/fee rows inside buy/sell order tickets or let portfolio totals jitter without `.cbs-tabular`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, brokerage APIs, wallet adapters, and TypeScript schemas.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Keep all brand marks clean-room (`ClearVaultMark` or host mark — zero Coinbase C-logos).
- Verify Light (`:root`) and Dark (`.dark`) polarity, `390px` mobile stacking (`min-w-0 overflow-x-hidden`), empty-state recovery, and 2FA form validation before shipping.
