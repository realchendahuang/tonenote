# Wise Borderless Fintech — AI Coding Skill (`wise`)

Use this skill when building international money transfer calculators, multi-currency wallets, FX treasury workspaces, payment trackers, or transparent fintech interfaces grounded in **Wise's live design language**: Bright Lime (`#9fe870`) paired strictly with Deep Forest Green (`#163300`) at `11.5:1` contrast, crisp `#ffffff`/`#f2f5f7` Light & `#0d1807`/`#14230c` Forest Dark modes, `9999px` full-pill CTAs, and `tabular-nums` fee transparency.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Bright Lime + Deep Forest `11.5:1` contrast law, `:root` & `.dark` Forest Green palette, live-measured `wise.com` radii (`10px`–`32px`, `9999px`) and motion curves (`cubic-bezier(0.8, 0.05, 0.2, 0.95)`), typography, and anti-slop redlines.
2. `tokens.css` — All `--wis-*` tokens, `.wis-pill-motion`, `.wis-nav-glide`, `.wis-input-ring`, `.wis-tabular`, and reduced-motion safeguards.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Full-pill CTAs, 11.5:1 contrast chips, currency emblems, motion lab | `primitives.tsx` | `<WiseButton variant="lime \| forest \| outline \| ghost">`, `<WiseCurrencyEmblem>`, `<WiseBadge>`, `<WiseSwitch>`, interactive contrast proof & 4-track `wise.com` motion race |
| Hero marketing & live FX converter | `examples/landing.tsx` | Bold uppercase geometric display hero, **Live Multi-Currency Transfer Calculator** (`USD/EUR/GBP/JPY/CNY`, swap button, vertical fee rail, bank savings badge), and Deep Forest guarantee band |
| Multi-currency accounts & Balance Jars | `examples/workspace.tsx` | Consolidated tabular portfolio balance, selectable **Balance Jars** with local IBAN/ACH routing reveal, instant Jar-to-Jar conversion drawer, and filterable activity ledger |
| Cross-border transfer tracking & fee comparison | `examples/content-or-chat.tsx` | Interactive 5-stage **Live Transfer Tracker Timeline** with step progression simulator, rate-lock countdown, and side-by-side hidden bank markup comparison chart |
| Card freeze controls, limits & passkey auth | `examples/auth-and-settings.tsx` | Interactive **Bright Lime / Forest Debit Card** with one-tap Freeze toggle, PIN reveal, spending channel switches, monthly limit slider, and 2-step passkey sign-in |

---

## Step 3: Non-Negotiable Wise Execution Rules

1. **Enforce `#163300` Ink on `#9fe870` Lime Everywhere**: Never place white or light gray text on Bright Lime surfaces. Use `--wis-ink-on-lime` (`#163300`, `11.5:1`) on Lime and `--wis-ink-on-forest` (`#9fe870`, `11.5:1`) on Forest Green.
2. **Use Forest Dark Surfaces in `.dark`**: Anchor dark mode on `#0d1807` (canvas) and `#14230c` (cards) with `color-scheme: dark`, never sterile gray `#111111`.
3. **Keep Primary Buttons Full-Pill (`9999px`) & Cards Generous (`16px–24px`)**: Pair crisp pill CTAs with subtle `scale(1.018)` hover / `scale(0.982)` press feedback (`150ms`).
4. **Apply `.wis-tabular` to All FX Math**: Every currency input, exchange rate, fee deduction, balance, and ETA must use `font-variant-numeric: tabular-nums`.
5. **Stay Clean-Room & Responsive**: Use `FastRailMark` and geometric SVG currency circles (zero Wise trademarks); put `min-w-0` on every grid child and `inline-flex items-center gap-1.5` on every icon+text badge/button.
