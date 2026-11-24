# Stripe Financial Optics (HDS & Sail) — Executable Design Skill (`stripe`)

Build payment checkouts, multi-currency financial dashboards, API references, and fraud rule consoles grounded in **Stripe's live marketing HDS** (`#533afd`, `300`-weight display + `ss01`, diagonal mesh light-fields) and **Dashboard `Sail`** (`#f6f9fc` / `#0a2540` / `#635bff`).

> **Mode Provenance**: Light Mode (`:root`) is official HDS/Sail; Dark Mode (`.dark`) is **extrapolated** from Stripe's Midnight navy bands (`#0a2540` / `#061b31`) and Stripe Elements `night` theme.

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                           | CSS Variable                                             | Official Light (`:root`)             | Extrapolated Dark (`.dark`)       |
| :----------------------------- | :------------------------------------------------------- | :----------------------------------- | :-------------------------------- |
| Page Surface / Canvas          | `--str-bg` / `--str-bg-canvas`                           | `#ffffff` / `#f6f9fc`                | `#0a1929` / `#0d1738`             |
| Card Surface                   | `--str-bg-card`                                          | `#ffffff`                            | `#112236`                         |
| HDS Emphasis / Classic Blurple | `--str-hds-brand` / `--str-accent`                       | `#533afd` / `#635bff`                | `#7a73ff` / `#7a73ff`             |
| Primary / Secondary Ink        | `--str-ink` / `--str-ink-secondary`                      | `#0a2540` / `#425466`                | `#f2f7fe` / `#c0cee6`             |
| Electric Cyan / Green / Red    | `--str-cyan` / `--str-green` / `--str-red`               | `#00d4ff` / `#00a67d` / `#df1b41`    | `#00d4ff` / `#2dd4bf` / `#fb7185` |
| Code Console                   | `--str-code-bg` / `--str-code-header` / `--str-code-ink` | `#0a2540` / `#061b31` / `#e3ecf7`    | `#06101f` / `#09172b` / `#eaf2ff` |
| Shadow Ladder                  | `--str-shadow-xs` .. `--str-shadow-lg`                   | navy-tinted `rgba(50,50,93,.14–.25)` | deep shadow + `1px` cool hairline |
| Focus Halo                     | `--str-shadow-focus`                                     | `0 0 0 3px rgba(99,91,255,.28)`      | `0 0 0 3px rgba(0,212,255,.32)`   |

## 2. Core Primitives & 7-State Contract (`primitives.tsx`)

Exported components: `<MeridianMark>`, `<StripeHoverArrow>`, `<StripeIcon>`, `<StripeRailGlyph>`, `<StripeButton>`, `<StripeBadge>`, `<StripeElevationCard>`, `<StripeCurrencyFigure>`, `<StripeSegmentedControl>`, `<StripeSwitch>`, `<StripeMeshHeroBackdrop>`, `<StripeInput>`, `<StripeSpinner>`, `<StripeSkeleton>`.

| State             | Required Implementation                                                                                                     |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `--str-bg-card` + `--str-shadow-sm` (`12px` radius); `.str-display-hds` (`300` weight + `ss01`) on HDS display headers      |
| **Hover**         | `300ms` `--str-ease-out-quart` brightness/lift (`-2px` on `.str-card-lift`), `180ms` chevron-to-arrow morph on `arrow` CTAs |
| **Active**        | `150ms` tactile press (`translateY(0.5px) scale(0.988)`); active tabs sit on `--str-bg-card` with `--str-shadow-xs`         |
| **Focus-Visible** | `.str-focus` renders `3px` `--str-shadow-focus` ring with zero layout shift                                                 |
| **Loading**       | `<StripeButton loading>` (`aria-busy="true"` + `<StripeSpinner size="sm" />`) and `<StripeSkeleton>`                        |
| **Error**         | `<StripeInput error="...">` sets `aria-invalid="true"`, `--str-red` border, and `role="alert"` helper text                  |
| **Disabled**      | `disabled:opacity-50 disabled:cursor-not-allowed`, zero transform or arrow expansion                                        |

## 3. Do / Don't Patterns

```tsx
// DO: HDS emphasis CTA with morphing arrow, validated StripeInput, tabular currency
<StripeElevationCard level="lg" className="space-y-4 p-5">
  <StripeInput id="email" type="email" label="Work email" value={email} onChange={...} error={emailError} />
  <StripeButton variant="blurple" size="lg" arrow loading={authorizing}>Pay $148.00</StripeButton>
</StripeElevationCard>

// DO NOT: Never hardcode raw navy/white hexes in TSX or use uncalibrated gray drop shadows
// BAD: <div className="bg-white text-[#0a2540] shadow-xl"><button className="bg-[#635bff]">Pay</button></div>
```

- **DO** isolate `.str-mesh-field` + `.str-diagonal-cut` to hero light-fields; render Sail dashboards on calm `--str-bg-canvas`.
- **DO** apply `.str-tabular` (`tabular-nums`) to every currency figure, fee, FX rate, and risk score.
- **DO NOT** leak `bg-white` or raw `#0a2540` / `#635bff` hex strings in TSX—always reference `--str-*` and `--str-code-*` variables.
- **DO NOT** bounce buttons or ledgers; stay on `--str-ease-out-quart` (`cubic-bezier(0.25, 1, 0.5, 1)`).

## 4. Reference Scenes & Host Adoption Checklist

- `examples/landing.tsx` — Diagonal mesh light-field hero, live multi-currency Checkout widget, modular Bento, midnight developer proof.
- `examples/workspace.tsx` — Sail-inspired financial dashboard with live FX switching, interactive MRR bar chart, and ledger breakdown drawer.
- `examples/content-or-chat.tsx` — Interactive API parameter toggles synced to Node/Python/cURL/Go console and live Webhook stream.
- `examples/auth-and-settings.tsx` — Radar fraud threshold simulator paired with validated 2FA / Passkey merchant sign-in.

**Host Integration Checklist**:

1. Import `tokens.css` and load `Plus Jakarta Sans` (`300–800`), `Inter` (`300–700`), `JetBrains Mono`, and `Noto Sans SC`.
2. Verify both Light (`:root`) and Dark (`.dark`) preserve crisp contrast on midnight code consoles and slider pins.
3. Confirm keyboard Tab focus reveals `--str-shadow-focus` and `prefers-reduced-motion: reduce` halts mesh drift.
