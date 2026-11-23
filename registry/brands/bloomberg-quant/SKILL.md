# Quant Financial Terminal — AI Coding Skill (`bloomberg-quant`)

Use this skill to build **high-density financial trading workstations, multi-asset order blotters, L2 orderbook depth ladders, sovereign yield-curve monitors, real-time market wires, and institutional desk authentication portals** modeled after _QuantWire Terminal_ (量脉金融终端).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, grid borders, and directional market inks resolve automatically between `.dark` (Pitch-Black Trading Floor — default) and `:root` (Institutional Research-Sheet Print Mode):

| Token                 | `.dark` (Trading Floor) | `:root` (Research Sheet) | Role                                                |
| :-------------------- | :---------------------- | :----------------------- | :-------------------------------------------------- |
| `--bbg-bg`            | `#000000`               | `#f4f3ee`                | Primary terminal canvas / ledger background         |
| `--bbg-bg-panel`      | `#0c0e12`               | `#ffffff`                | Quadrant instrument panels & data tables            |
| `--bbg-bg-surface`    | `#14181f`               | `#eae7de`                | Table headers, keycap rails, summary strips         |
| `--bbg-bg-cmd`        | `#07090c`               | `#ffffff`                | `<GO>` command ticker input field                   |
| `--bbg-ink`           | `#eef2f6`               | `#0c0e12`                | Primary quotes, ticker codes, headlines             |
| `--bbg-ink-secondary` | `#bcc6d4`               | `#2c3442`                | Analyst briefs & desk chat messages                 |
| `--bbg-ink-muted`     | `#8a97aa`               | `#515b6b`                | Column labels, timestamps, ISIN metadata            |
| `--bbg-rule`          | `#252c38`               | `#cfc9bc`                | Strict `0px` 1px table & quadrant gridlines         |
| `--bbg-amber`         | `#ff9900`               | `#ff9900`                | Brand amber indicator & focus outline               |
| `--bbg-amber-text`    | `#ffaa2b`               | `#b85c00`                | AA-calibrated amber command & banner ink            |
| `--bbg-amber-fill`    | `#ff9900`               | `#b85c00`                | `<GO>` CTA & section banner fill (`--bbg-on-amber`) |
| `--bbg-bid`           | `#00d26a`               | `#0a7d42`                | Live bid bars & positive delta swatch               |
| `--bbg-bid-text`      | `#20e382`               | `#0a7d42`                | AA-calibrated emerald price uptick ink              |
| `--bbg-ask`           | `#ff3b30`               | `#c81e1e`                | Live ask bars, risk alerts & error border           |
| `--bbg-ask-text`      | `#ff6b61`               | `#c81e1e`                | AA-calibrated crimson downtick & alert ink          |
| `--bbg-cyan-text`     | `#60cbfa`               | `#0369a1`                | Sovereign yield curve & benchmark telemetry         |
| `--bbg-radius`        | `0px`                   | `0px`                    | Strict razor-sharp orthogonal corners               |

Typography: `--bbg-font-mono` (`IBM Plex Mono`, `tabular-nums`), `--bbg-font-display`, `--bbg-font-ui` (`Inter` + `Noto Sans SC`). Utilities: `.bbg-root`, `.bbg-mono`, `.bbg-display`, `.bbg-transition`, `.bbg-cursor-blink`, `.bbg-sweep-load`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<QuantWireMark>`, `<BbgIcon>`, `<BbgFunctionKey>`, `<BbgLoader>`, `<BbgButton>`, `<BbgInput>`, `<BbgBadge>`, `<BbgPanel>`, `<BbgToggle>`, `<BbgTabs>`, `<BbgCommandBar>`, `<BbgOrderbookDepth>`, `<BbgYieldCurveChart>`.

1. **Default / Hover / Active**: Strict `0px` corners (`--bbg-radius`) and sub-100ms detents (`--bbg-dur-tick` via `.bbg-transition`). Zero pill radii or floaty card shadows.
2. **Focus-Visible**: Every button, tab, switch, input, command field, and orderbook row uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<BbgButton>` and `<BbgInput>`.
4. **Loading**: Pass `loading` to `<BbgButton>` (sets `aria-busy` + `<BbgLoader size="xs" />`), or display `<BbgLoader label="..." />` during execution / feed sync. Honors `prefers-reduced-motion`.
5. **Error**: `<BbgInput error="..." />` flips the border to `var(--bbg-ask)`, sets `aria-invalid={true}`, and renders a `role="alert"` diagnostic in `var(--bbg-ask-text)`.
6. **Empty**: Provide a clean bordered `--bbg-bg-panel` recovery state with a one-click reset action when a blotter query returns zero securities (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair tabular-nums monospace with AA semantic tokens and strict 0px borders
<BbgPanel code="QW 110 · L2 DEPTH" title="US10Y TREASURY ORDERBOOK">
  <div className="bbg-mono flex items-center justify-between text-xs">
    <span className="text-[var(--bbg-bid-text)]">BID 99-14+</span>
    <span className="text-[var(--bbg-ask-text)]">ASK 99-15</span>
  </div>
</BbgPanel>

// DON'T: Use rounded-2xl SaaS cards, proportional quote fonts, or bright #ff9900 text on light paper
<div className="rounded-2xl shadow-lg bg-white text-[#ff9900]">
  <span>99.45</span> {/* misaligned decimals & failing AA contrast in light mode */}
</div>
```

- **Do** keep all copy 100% in-world (_QuantWire Terminal_, synthetic tickers, basis points, `<GO>` commands, desk seats).
- **Don't** embed proprietary financial vendor logos, live third-party brokerage feeds, or loose marketing whitespace.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="bbg-root min-h-full w-full overflow-x-hidden">`.
- Load `IBM Plex Mono`, `Inter`, and `Noto Sans SC` via `brand.json`.
- Apply `min-w-0` on all flex/grid children and wrap wide multi-column blotters inside `overflow-x-auto` containers so `390px` viewports never overflow horizontally.
- Validate seat credentials (`QW-*` ID, institutional email, PIN length) before switching desk authentication state (see `examples/auth-and-settings.tsx`).
