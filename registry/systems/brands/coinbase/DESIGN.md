# DESIGN.md — Coinbase CDS Financial Clarity Design System (Full Spec)

> Unofficial clean-room study inspired by the **Coinbase Design System (CDS · `cds.coinbase.com`, `coinbase/cds`)** and `coinbase.com`. Captures stark pure `#ffffff` / `#f5f7fb` Light financial clarity (`#0a0b0d` / `#141519` Dark obsidian), unmistakable Coinbase Cobalt (`#0052ff` / `#3773ff`) `9999px` full-pill primary actions, crisp `tabular-nums` asset pricing, and disciplined Emerald (`#098551` / `#27ad75`) vs Crimson (`#cf202f` / `#f0616d`) 24h deltas. Uses the fictional exchange **ClearVault Exchange (澄库数字资产)** with zero Coinbase C-logos.

---

## 1. Philosophy: Institutional Trust Through Stark Clarity

Retail and institutional crypto interfaces often fail by chasing neon gaming tropes, cluttered dark gradients, and ambiguous fee math. The Coinbase CDS aesthetic takes the exact opposite path — **radical financial restraint**:

1. **Stark Neutral Canvas (`#ffffff` / `#f5f7fb` Light · `#0a0b0d` / `#141519` Dark)**: High-contrast neutral surfaces remove visual fatigue so prices, order tickets, and asset sparklines stand out cleanly without decorative glow.
2. **Unmistakable Cobalt Full-Pill CTAs (`#0052ff` / `#3773ff`)**: Every primary trade or onboarding action resolves into a `9999px` full-pill button in crisp Cobalt Blue with pure white ink (`#ffffff`), delivering instant affordance and unmistakable brand recognition.
3. **Disciplined Emerald & Crimson Delta Encoding**: Green (`#098551` / `#27ad75`) and Red (`#cf202f` / `#f0616d`) appear strictly on market performance deltas, price curves, and validation states — never as decorative backgrounds.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role             | Token (`tokens.css`)                    | Light Mode (`:root`)  | Dark Mode (`.dark`)                    | Exchange Usage                                                |
| :------------------------ | :-------------------------------------- | :-------------------- | :------------------------------------- | :------------------------------------------------------------ |
| **Primary Canvas**        | `--cbs-bg-canvas` / `--cbs-bg`          | `#ffffff`             | `#0a0b0d`                              | Main exchange backdrop and market tables                      |
| **Subtle Ledger Surface** | `--cbs-bg-subtle`                       | `#f5f7fb`             | `#141519`                              | Order ticket wells, search inputs, metric strips              |
| **Card / Elevated**       | `--cbs-bg-card` / `--cbs-bg-elevated`   | `#ffffff`             | `#141519` / `#1c1e24`                  | Spot ticket panels, price chart cards, security dialogs       |
| **Cobalt Primary Fill**   | `--cbs-blue` / `--cbs-blue-hover`       | `#0052ff` / `#0045d8` | `#3773ff` / `#5286ff`                  | Full-pill `Buy` / `Continue` / `Whitelist` primary CTAs       |
| **Ink on Cobalt**         | `--cbs-ink-on-blue`                     | `#ffffff`             | `#ffffff`                              | High-contrast white label on Cobalt fills (`5.2:1` Light)     |
| **Soft Cobalt Accent**    | `--cbs-blue-soft` / `--cbs-blue-ink`    | `#ebf1ff` / `#0045d8` | `rgba(55, 115, 255, 0.18)` / `#82a8ff` | Selected timeframe pills, active tab chips, custody tags      |
| **Primary Content Ink**   | `--cbs-ink`                             | `#0a0b0d`             | `#ffffff`                              | Asset prices, portfolio valuation, headings (`19.8:1` Light)  |
| **Secondary Ink**         | `--cbs-ink-secondary`                   | `#5b616e`             | `#a2a9b5`                              | Ticker symbols, fee explanations, market descriptions         |
| **Muted Ink**             | `--cbs-ink-muted`                       | `#707885`             | `#7d8594`                              | Timestamps, secondary column headers, hint text               |
| **Emerald Positive**      | `--cbs-positive` / `--cbs-positive-ink` | `#098551` / `#076c41` | `#27ad75` / `#57d6a0`                  | Positive 24h price change, upward sparklines, verified badges |
| **Crimson Negative**      | `--cbs-negative` / `--cbs-negative-ink` | `#cf202f` / `#ab1825` | `#f0616d` / `#ff909a`                  | Negative 24h price change, downward sparklines, form errors   |
| **Hairline Border**       | `--cbs-border` / `--cbs-border-strong`  | `#dfe3ec` / `#c2c9d6` | `#262932` / `#3a3f4c`                  | Crisp `1px` table dividers and input outlines                 |

---

## 3. Typography & Tabular Financial Precision

- **Display Stack (`--cbs-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Tight `-0.03em` tracking on hero headlines and portfolio totals evokes Coinbase Display's architectural poise.
- **UI Body Stack (`--cbs-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — keeps market tables, asset names, and order breakdown rows effortlessly scannable.
- **On-Chain & Verification Stack (`--cbs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used strictly for blockchain addresses (`0x...`, `bc1q...`), 6-digit authenticator codes, and transaction hashes.
- **Strict Tabular Alignment (`.cbs-tabular`)**: Every USD quote, 24h delta percentage, fee line, and crypto receive quantity enforces `font-variant-numeric: tabular-nums` to prevent horizontal jitter during live edits.

---

## 4. Radii Hierarchy & Full-Pill Discipline

- `--cbs-radius-sm`: **`8px`** — compact market badges, inline code tags
- `--cbs-radius-md`: **`12px`** — text fields, order input boxes, segmented buy/sell switcher wells
- `--cbs-radius-lg`: **`16px`** — asset cards, spot ticket containers, chart frames
- `--cbs-radius-xl`: **`24px`** — flagship hero quick-buy card and institutional proof bands
- `--cbs-radius-pill`: **`9999px`** — EVERY primary, secondary, preset amount (`$100 / $500`), and timeframe pill button

---

## 5. Motion Choreography (Damped Financial Confidence)

| Token             | Value                              | Role                                                                   |
| :---------------- | :--------------------------------- | :--------------------------------------------------------------------- |
| `--cbs-dur-snap`  | `140ms cubic-bezier(0.2, 0, 0, 1)` | Full-pill press (`scale(0.984)`), focus ring, switch toggle            |
| `--cbs-dur-panel` | `220ms cubic-bezier(0.2, 0, 0, 1)` | Buy/Sell mode transition & order confirmation reveal (`.cbs-slide-up`) |
| `--cbs-dur-chart` | `320ms cubic-bezier(0.2, 0, 0, 1)` | Timeframe redraw & point scrubber focus                                |

Live feed indicators pulse gently via `.cbs-tick` (`2.4s`), while loading spinners (`.cbs-spinner`) and quote skeletons (`.cbs-skeleton`) collapse smoothly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature Exchange Components

1. **Full-Pill Cobalt Action System (`CoinbaseButton`)**: Unmistakable `9999px` capsules in `--cbs-blue` (`#0052ff` / `#3773ff`), soft neutral secondary pills (`--cbs-bg-subtle`), outline pills, and Crimson danger actions with integrated loading spinners.
2. **Interactive SVG Price Sparklines (`CoinbaseSparkline`)**: Crisp vector price trajectories automatically colored `--cbs-positive` (Emerald) or `--cbs-negative` (Crimson) with terminal dot emphasis and optional subtle gradient wash.
3. **Live Spot Buy/Sell Ticket**: Unified Buy/Sell segmented pill switch, preset USD chips (`$100`, `$500`, `$1,000`, `Max`), itemized ClearVault fee + estimated receive calculation, and preview confirmation state.
4. **Clean-Room Token Emblems (`CoinbaseAssetEmblem`)**: Minimal geometric circular SVG tokens for `BTC`, `ETH`, `SOL`, `USDC`, `AVAX`, and `LINK` paired with the clean-room `ClearVaultMark` prism emblem.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** use neon cyberpunk cyan/magenta gradients, glassy blur blobs, or noisy crypto glow effects.
- **NEVER** replace `9999px` full-pill primary CTAs with sharp `2px–4px` corporate boxes.
- **NEVER** render non-tabular prices or hide transaction fees inside buy/sell calculators.
- **NEVER** mix Emerald and Crimson decoratively — reserve them strictly for financial deltas, sparklines, and validation status.
- **NEVER** include the proprietary Coinbase C-logo or Coinbase Sans binaries; always use clean-room marks (`ClearVaultMark`).
