# Stained Glass Tiffany — AI Coding Skill (`stained-glass-tiffany`)

Use this skill to build **architectural leaded stained-glass galleries, museum conservation ledgers, clerestory photometry ateliers, and craft studio workspaces** framed in crisp dark `#16161a` lead came mullions (`--stg-came`), illuminated by four WCAG 2.1 AA verified jewel pigments (**Chartres Sapphire**, **Favrile Emerald**, **Tiffany Honey Amber**, and **Clerestory Ruby**), stacking-isolated gallery backlights (`isolation: isolate; z-index: -1; pointer-events: none`), pure-SVG geometric rosette dividers (`<StgRosetteDivider>`), and authentic dual-polarity surfaces spanning **Cathedral Gallery Backlit Dark (`.dark` default)** and **Sunlit Clerestory Limestone Light (`:root`)**.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, lead came mullions, four jewel panes, and live spotlight channels resolve automatically across `.dark` (Cathedral Gallery Backlit Dark — default), `:root` (Sunlit Clerestory Limestone Light), and spotlight scopes (`.stg-jewel-sapphire`, `.stg-jewel-emerald`, `.stg-jewel-amber`, `.stg-jewel-ruby`):

| Token                 | `.dark` Cathedral Gallery  | `:root` Sunlit Clerestory  | Architectural Role                                                |
| :-------------------- | :------------------------- | :------------------------- | :---------------------------------------------------------------- |
| `--stg-bg`            | `#111116`                  | `#f4f1ea`                  | Root gallery nave / limestone canvas (`.stg-root`)                |
| `--stg-bg-deep`       | `#0b0b0f`                  | `#e9e4d9`                  | Recessed rose-window wells, inputs & JSON chambers (`.stg-well`)  |
| `--stg-bg-card`       | `#1c1d26`                  | `#fcfbf8`                  | Primary leaded glass panel interior (`.stg-pane`)                 |
| `--stg-bg-surface`    | `#232531`                  | `#efebe1`                  | Secondary clerestory trays, tab bars & metric tiles (`.stg-tray`) |
| `--stg-bg-active`     | `#2a2d3d`                  | `#e3ddd0`                  | Active selected restoration ledger row                            |
| `--stg-came`          | `#16161a`                  | `#16161a`                  | Crisp `2px` architectural lead came mullion border                |
| `--stg-ink`           | `#f7f4ec`                  | `#16161a`                  | Primary monumental headings & active titles                       |
| `--stg-ink-sub`       | `#d9d4c7`                  | `#2f2e36`                  | Editorial conservation copy & table values                        |
| `--stg-ink-muted`     | `#b8b2a6`                  | `#4b4952`                  | Archive serials, oxide formulas & helper captions (`>= 6.46:1`)   |
| `--stg-border`        | `#34374a`                  | `#cbc3b2`                  | Secondary solder seams & rosette divider rules                    |
| `--stg-border-strong` | `#535874`                  | `#6c665c`                  | Outlined controls, inputs & off-state switch borders              |
| `--stg-sapphire-fill` | `#1d4ea8` (`#fcfaf5` ink)  | `#184799` (`#fcfbf8` ink)  | Filled Chartres sapphire pane (`--stg-on-sapphire`, `>= 7.44:1`)  |
| `--stg-sapphire-text` | `#9acbff`                  | `#143d85`                  | AA readable sapphire text & soft-pane labels (`>= 6.45:1`)        |
| `--stg-emerald-fill`  | `#0c694b` (`#fcfaf5` ink)  | `#0a5e43` (`#fcfbf8` ink)  | Filled Favrile emerald pane (`--stg-on-emerald`, `>= 6.42:1`)     |
| `--stg-emerald-text`  | `#6ef0be`                  | `#085038`                  | AA readable emerald badges & verified notices (`>= 5.98:1`)       |
| `--stg-amber-fill`    | `#eab042` (`#111116` ink)  | `#e5a32b` (`#16161a` ink)  | Filled Tiffany honey-amber pane (`--stg-on-amber`, `>= 8.25:1`)   |
| `--stg-amber-text`    | `#ffd170`                  | `#733a00`                  | AA readable amber labels & soft-pane text (`>= 5.70:1`)           |
| `--stg-ruby-fill`     | `#a31b37` (`#fcfaf5` ink)  | `#9e1632` (`#fcfbf8` ink)  | Filled Clerestory ruby pane (`--stg-on-ruby`, `>= 7.27:1`)        |
| `--stg-ruby-text`     | `#ffa3b3`                  | `#8f132c`                  | AA readable ruby `role="alert"` diagnostics & tags (`>= 5.64:1`)  |
| `--stg-jewel-fill`    | `var(--stg-sapphire-fill)` | `var(--stg-sapphire-fill)` | Live-switchable spotlight fill paired with `--stg-on-jewel`       |
| `--stg-jewel-text`    | `var(--stg-sapphire-text)` | `var(--stg-sapphire-text)` | Live-switchable AA spotlight ink across `.stg-jewel-*` scopes     |
| `--stg-came-width`    | `2px`                      | `2px`                      | Architectural lead came border gauge                              |
| `--stg-radius-pane`   | `10px`                     | `10px`                     | Mitered leaded stained-glass panel corner radius                  |

Typography: `--stg-font-display` (`Cinzel` + `Noto Serif SC`), `--stg-font-ui` (`Plus Jakarta Sans` + `Noto Sans SC`), `--stg-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.stg-root`, `.stg-pane`, `.stg-pane-active`, `.stg-tray`, `.stg-well`, `.stg-came-grid`, `.stg-display`, `.stg-mono`, `.stg-transition`, `.stg-backlight-breath`, `.stg-rosette-spin`, `.stg-pane-reveal`.

---

## 2. Core Primitives & 7-State Leaded Rules (`primitives.tsx`)

Exported primitives: `<StgRosetteMark>`, `<StgRosetteDivider>`, `<StgLeadedPane>`, `<StgJewelFilterBar>`, `<StgButton>`, `<StgBadge>`, `<StgInput>`, `<StgToggle>`, `<StgTabs>`, `<StgIcon>`, `<StgSpinner>`.

1. **Lead Came Framing & Stacking-Isolated Backlight**: Wrap major modules inside `<StgLeadedPane>` (`.stg-pane` / `.stg-pane-active`), which pairs `2px solid var(--stg-came)` mullions with `isolation: isolate` and a `z-index: -1; pointer-events: none;` backlight pseudo-element so glow stays behind copy.
2. **Focus-Visible & Zero Opacity Text Dimming**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]`. Never drop contrast using `opacity-*` classes on text labels or tab counters.
3. **Disabled / Loading / Error**: `<StgButton>` dims to `opacity-45` when disabled and renders `<StgSpinner>` + `aria-busy` while loading; `<StgInput error="..." />` borders in `--stg-ruby`, sets `aria-invalid`, and renders `role="alert"` copy in `--stg-ruby-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Partition filled jewel panes with #16161A lead came grids and pair calibrated --stg-on-* inks
<div className={`stg-root ${stgJewelClass(jewel)} min-h-full w-full overflow-x-hidden`}>
  <StgLeadedPane active>
    <StgBadge tone="amber" filled>SILVER STAIN</StgBadge>
    <StgButton variant="amber">Inspect Honey Amber</StgButton>
  </StgLeadedPane>
  <StgRosetteDivider label="CLERESTORY ARCHIVE" />
</div>

// DON'T: Place white text on honey amber or blur unframed rainbow gradients behind low-opacity text
<div className="bg-gradient-to-r from-blue-600 via-amber-400 to-rose-600 text-white">
  <span className="opacity-65">Fails WCAG AA & loses architectural lead came structure</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.stg-root` alongside `.stg-jewel-sapphire` (or emerald / amber / ruby) on every scene container.
- Load `Cinzel`, `Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Serif SC`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never put `@import url(...)` inside `tokens.css`.
- Wrap all restoration tables, archive commands, photometry logs, and calibration JSON blocks in `overflow-x-auto` inside `min-w-0` containers for clean `390px` viewports.
