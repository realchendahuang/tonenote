# Pip-Boy Phosphor CRT — AI Coding Skill (`pipboy-phosphor-crt`)

Use this skill to craft **retro-futuristic wrist-mounted survival terminals, field Geiger dosimeter consoles, bio-limb diagnostic workbenches, and olive-paper bunker checklists** governed by monochrome P31 green-phosphor CRT Dark (`.dark` default: `#071409` / `#0c1e0f` / `#42ff75`), live-switchable P3 amber phosphor filter (`#ffb84d`), chunky segmented vitality/radiation bar gauges, rotary bezel tab headers, and a crisp **Daylight Field-Manual Olive Paper Light Mode** (`:root`: `#eff4e7` / `#f9fcf5` with forest stencil ink `#174d24`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, phosphor beams, dosimeter bands, and raster scanline layers resolve via `.dark` (P31 Green-Phosphor CRT — default), `:root` (Daylight Field-Manual Olive Paper), and tube filter classes (`.ppb-tube-p31`, `.ppb-tube-p3`):

| Token                 | `.dark` (P31 Green CRT)    | `:root` (Olive Manual Light) | Role                                                 |
| :-------------------- | :------------------------- | :--------------------------- | :--------------------------------------------------- |
| `--ppb-bg`            | `#071409`                  | `#eff4e7`                    | Primary CRT / olive manual backdrop (`.ppb-root`)    |
| `--ppb-bg-deep`       | `#040c05`                  | `#e3ebd7`                    | Recessed Geiger wells, inputs & terminal logs        |
| `--ppb-bg-card`       | `#0c1e0f`                  | `#f9fcf5`                    | Primary phosphor bezel panel (`.ppb-panel`)          |
| `--ppb-bg-surface`    | `#132b17`                  | `#e5eed8`                    | Secondary metric decks, rotary rails & switch tracks |
| `--ppb-bg-active`     | `#1a381f`                  | `#d6e3c5`                    | Selected supply row & active diagnostic zone         |
| `--ppb-ink`           | `#d6ffe0`                  | `#102815`                    | Primary headlines, sector codes & dosimeter numerals |
| `--ppb-ink-sub`       | `#9ef0b2`                  | `#204026`                    | Field checklist notes & supply specifications        |
| `--ppb-ink-muted`     | `#75d48d`                  | `#36563b`                    | Graticule ticks, helper text & units (`>= 6.18:1`)   |
| `--ppb-border`        | `#1f4d28`                  | `#a9bf98`                    | Standard CRT panel frames & inventory dividers       |
| `--ppb-border-strong` | `#368046`                  | `#5c7d4d`                    | Emphasized rotary tabs, inputs & outlined triggers   |
| `--ppb-phosphor-text` | `#42ff75`                  | `#144720`                    | AA P31 Green / Forest Stencil readable labels        |
| `--ppb-phosphor-fill` | `#42ff75`                  | `#174d24`                    | Primary CTA fill paired with `--ppb-on-phosphor`     |
| `--ppb-amber-text`    | `#ffc461`                  | `#6e3d00`                    | AA P3 Amber / Field Ochre readable labels            |
| `--ppb-amber-fill`    | `#ffb84d`                  | `#7a4400`                    | Amber filter CTA fill paired with `--ppb-on-amber`   |
| `--ppb-rad-text`      | `#ffe45e`                  | `#5c4a00`                    | AA ionizing radiation dosage advisories              |
| `--ppb-danger-text`   | `#ff8c82`                  | `#911c1c`                    | AA critical limb trauma & clearance error alerts     |
| `--ppb-tube`          | `var(--ppb-phosphor)`      | `var(--ppb-phosphor)`        | Live-switchable phosphor stroke & focus ring         |
| `--ppb-tube-text`     | `var(--ppb-phosphor-text)` | `var(--ppb-phosphor-text)`   | Live-switchable AA phosphor label ink                |
| `--ppb-tube-fill`     | `var(--ppb-phosphor-fill)` | `var(--ppb-phosphor-fill)`   | Live-switchable primary CTA fill (`--ppb-on-tube`)   |
| `--ppb-radius-panel`  | `6px`                      | `6px`                        | Rugged hardware CRT screen panel corners             |
| `--ppb-radius-seg`    | `2px`                      | `2px`                        | Chunky segmented HP/AP/RAD gauge cell corners        |

Typography: `--ppb-font-display` (`Chakra Petch` + CJK sans), `--ppb-font-ui` (`IBM Plex Sans` + CJK sans), `--ppb-font-mono` (`JetBrains Mono` / `Share Tech Mono`, `tabular-nums`). Utilities: `.ppb-root`, `.ppb-panel`, `.ppb-panel-active`, `.ppb-deck`, `.ppb-chamber`, `.ppb-scanlines`, `.ppb-display`, `.ppb-mono`, `.ppb-transition`, `.ppb-raster-sweep`, `.ppb-cursor-blink`, `.ppb-spinner-tick`.

---

## 2. Core Primitives & 7-State Hardware Rules (`primitives.tsx`)

Exported primitives: `<PpbVaultMark>`, `<PpbBioScanWireframe>`, `<PpbGeigerGauge>`, `<PpbSegmentedBar>`, `<PpbRotaryTabs>`, `<PpbTubeSwitcher>`, `<PpbCrtFrame>`, `<PpbButton>`, `<PpbBadge>`, `<PpbInput>`, `<PpbToggle>`, `<PpbIcon>`, `<PpbSpinner>`.

1. **Chunky Segmented Meters**: Render vitality, action points, carry weight, and radiation exposure via `<PpbSegmentedBar>` using discrete `2px`-radius lit cells (`--ppb-radius-seg`) — never smooth consumer gradient sliders.
2. **Rotary Tab Detents**: Mount top-level wrist modes (`STAT / INV / DATA / MAP / RADIO`) in `<PpbRotaryTabs>` with sharp top-bezel bracket markers, `role="tablist"`, and crisp `focus-visible:outline-2` focus rings.
3. **Disabled / Loading / Error**: `<PpbButton>` drops to `opacity-45` when disabled and displays stepped `<PpbSpinner>` + `aria-busy` while loading; `<PpbInput error="..." />` sets `aria-invalid` and renders `role="alert"` in `--ppb-danger-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .ppb-root + phosphor filter channel and render AA tokens with chunky segmented bars
<div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
  <PpbCrtFrame active scanlines>
    <PpbSegmentedBar label="HP" value={86} max={100} segments={14} tone="tube" />
    <PpbButton variant="primary">Run Diagnostic</PpbButton>
  </PpbCrtFrame>
</div>

// DON'T: Paint glowing #42ff75 text onto olive light paper or stack blurry neon text-shadows
<div className="bg-[#eff4e7] text-[#42ff75]">
  <span className="blur-[1px]">Fails WCAG AA & ruins crisp oscilloscope legibility</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.ppb-root` plus `.ppb-tube-p31` or `.ppb-tube-p3` on every scene container.
- Keep scanline overlays strictly decorative (`pointer-events-none` `.ppb-scanlines` at `<= 4.5%` opacity) so numeric readouts preserve full WCAG 2.1 AA sharpness.
- Load `Chakra Petch`, `IBM Plex Sans`, `JetBrains Mono`, `Share Tech Mono`, and `Noto Sans SC` via `brand.json` (`fontImportUrls`) — never embed `@import url(...)` in `tokens.css`.
- Wrap multi-column supply ledgers, diagnostic telemetry streams, and JSON firmware panels inside `overflow-x-auto` within `min-w-0` containers for zero overflow at `390px`.
