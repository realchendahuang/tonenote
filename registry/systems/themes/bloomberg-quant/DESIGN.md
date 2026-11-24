# DESIGN.md — Quant Financial Terminal (`bloomberg-quant`)

> Clean-room institutional trading workstation design system modeled after **pitch-black multi-monitor financial terminals, amber-orange `<GO>` command tickers, emerald/crimson L2 orderbook depth ladders, and razor-sharp `0px` tabular market grids** — engineered for bilingual (`zh` / `en`) quantitative analytics desks under _QuantWire Terminal_ (量脉金融终端).

---

## 1. Aesthetic Doctrine: Zero-Latency Market Telemetry

A financial terminal is not a consumer brochure; it is a **high-density instrument cockpit** where milliseconds, basis points, and vertical decimal alignment determine real capital outcomes. Every visual choice removes decorative friction in favor of instant scan speed: **pure `#000000` / `#0c0e12` / `#14181f` terminal bays**, **iconic `#ff9900` command amber banners**, **unambiguous emerald `#00d26a` vs crimson `#ff3b30` directional liquidity**, and **strict `0px` orthogonal table cells**.

### Non-Negotiable Terminal Laws

1. **Strict `0px` Razor-Sharp Geometry (`--bbg-radius: 0px`)**: Every panel, button, command prompt, function keycap, input field, badge, and orderbook depth bar uses zero border radius. Information locks into clean 1px hairlines (`--bbg-rule`) with zero drop shadows or blurred glass gradients.
2. **Keyboard-First `<GO>` Command Ticker**: Top-level navigation centers on an amber-accented `<GO>` command bar paired with hardware-inspired function keycaps (`F1 HELP`, `F8 EQUITY`, `F9 RATES`, `<GO>`). Analysts jump straight to tickers, blotters, or yield curves without hunting through nested consumer menus.
3. **Tabular Numeric Discipline (`tabular-nums`)**: Every price, bid/ask spread, basis-point yield, volume count, and millisecond timestamp renders in `--bbg-font-mono` with `font-variant-numeric: tabular-nums` so live price ticks never jitter column widths.
4. **Dual-Mode Fidelity (Trading Floor Dark & Research-Sheet Light)**: Default `.dark` mode delivers an authentic pitch-black OLED trading desk (`#000000` canvas, `#0c0e12` panels, `#14181f` strips). Switching to `:root` light mode transforms the workspace into an institutional **Research-Sheet Print Mode** (`#f4f3ee` warm paper, `#ffffff` crisp tables) with AA-calibrated burnt amber (`#b85c00`), deep bid emerald (`#0a7d42`), and ledger crimson (`#c81e1e`).

---

## 2. Dual-Mode Color Architecture (WCAG AA Verified)

Every text and control token maintains **>= 4.5:1 WCAG AA contrast** across both trading-floor dark and research-sheet light surfaces.

| Token                 | `.dark` (Trading Floor — Default) | `:root` (Research Sheet Print) | Workstation Role                                |
| :-------------------- | :-------------------------------- | :----------------------------- | :---------------------------------------------- |
| `--bbg-bg`            | `#000000` (Pitch Black)           | `#f4f3ee` (Research Sheet)     | Root terminal canvas / print paper              |
| `--bbg-bg-panel`      | `#0c0e12` (Console Bay)           | `#ffffff` (Ledger White)       | Quadrant widgets & market tables                |
| `--bbg-bg-surface`    | `#14181f` (Elevated Strip)        | `#eae7de` (Header Linen)       | Column headers, keycap trays, status strips     |
| `--bbg-bg-cmd`        | `#07090c` (Command Well)          | `#ffffff` (Input Sheet)        | `<GO>` ticker command input                     |
| `--bbg-ink`           | `#eef2f6` (Data White)            | `#0c0e12` (Ledger Ink)         | Ticker codes, quotes, section titles (> 15:1)   |
| `--bbg-ink-secondary` | `#bcc6d4` (Cool Silver)           | `#2c3442` (Graphite)           | News wire summaries & research commentary       |
| `--bbg-ink-muted`     | `#8a97aa` (Telemetry Gray)        | `#515b6b` (Slate Label)        | Timestamps, column labels, ISIN codes (> 5.6:1) |
| `--bbg-amber-text`    | `#ffaa2b` (Terminal Amber)        | `#b85c00` (AA Light Amber)     | Active commands, `<GO>` prompts, banners        |
| `--bbg-amber-fill`    | `#ff9900` (with `#000000`)        | `#b85c00` (with `#ffffff`)     | Primary `<GO>` CTA & panel header fill          |
| `--bbg-bid-text`      | `#20e382` (Bid Emerald)           | `#0a7d42` (Print Emerald)      | Live bid depth & positive return deltas         |
| `--bbg-ask-text`      | `#ff6b61` (Ask Crimson)           | `#c81e1e` (Print Crimson)      | Live ask depth, negative deltas & form errors   |
| `--bbg-cyan-text`     | `#60cbfa` (Telemetry Cyan)        | `#0369a1` (Benchmark Blue)     | Sovereign yield curve & macro benchmarks        |

---

## 3. Typography Stack: Institutional Monospace × Dense Bilingual UI

- **Command & Telemetry Monospace (`--bbg-font-mono`, `--bbg-font-display`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` — drives ticker symbols (`SPX`, `US10Y`, `NVQ`), `<GO>` commands, bid/ask price ladders, yield percentages, and millisecond wire timestamps (`16:42:08.412`).
- **Dense Bilingual Interface Sans (`--bbg-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps Chinese and English flash wires, quant factor notes, and risk compliance forms crisp even at `12px`–`13px` desk density.

---

## 4. `1.6px` Instrumentation Icons & Live Market Telemetry Modules

- **Icon Calibration (`BbgIcon`)**: `lucide-react` locked to a disciplined `1.6px` stroke (`1.8px` at `12px` sort chevrons, `1.6px` at `14px`–`16px` command and panel headers, `1.5px` at `20px` status emblems). Icons reinforce signal state without ever competing with numeric quotes.
- **L2 Orderbook Depth (`BbgOrderbookDepth`)**: Split or stacked 5-level bid/ask depth ladder with proportional horizontal volume bars in `--bbg-bid-soft` / `--bbg-ask-soft`, live mid-price & spread readout in basis points, and clickable price levels that route directly into an order ticket.
- **Sovereign Yield Curve (`BbgYieldCurveChart`)**: Interactive clean-room SVG curve spanning `1M`, `3M`, `6M`, `1Y`, `2Y`, `5Y`, `10Y`, `20Y`, `30Y` tenors, overlaying Live (`--bbg-cyan`), 1M Ago (`--bbg-amber-text`), and 1Y Ago (`--bbg-ink-muted`) curves with live `2s10s` slope telemetry.

---

## 5. Sub-100ms Detent Motion & Anti-Slop Redlines

| Token             | Value                              | Purpose                                                          |
| :---------------- | :--------------------------------- | :--------------------------------------------------------------- |
| `--bbg-dur-tick`  | `80ms cubic-bezier(0.2, 0, 0, 1)`  | Keycap presses, button states, row selection snaps               |
| `--bbg-dur-panel` | `150ms cubic-bezier(0.2, 0, 0, 1)` | Quadrant tab switches & command autocomplete reveal              |
| `--bbg-dur-flash` | `520ms cubic-bezier(0.2, 0, 0, 1)` | Emerald (`bbg-flash-bid`) & crimson (`bbg-flash-ask`) tick pulse |

- **Anti-Slop Redlines**: Never add `rounded-xl` cards, soft consumer gradients, or bouncy springs; never put raw `#ff9900` text on light `#f4f3ee` surfaces (always use `--bbg-amber-text`); never allow wide market blotters to push `390px` viewports into horizontal overflow (`min-w-0` + `overflow-x-auto` table wrappers are mandatory).
