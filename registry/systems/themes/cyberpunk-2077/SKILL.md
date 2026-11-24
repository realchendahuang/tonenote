# Cyberpunk 2077 Acid — AI Coding Skill (`cyberpunk-2077`)

Use this skill to build **Night City Kiroshi optics HUDs, netrunner cyberdeck consoles, 45-degree chamfered sci-fi dashboards, playable breach-protocol hex puzzles, encrypted shard readers, and ripperdoc cyberware diagnostic panels** under the interface identity **NIGHTNET // KIRA** (夜网接入终端).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All chamfered frames, acid neon signals, optical grids, and scanline overlays resolve cleanly across `.dark` (Urban Night Netrunner — Default) and `:root` (High-Voltage Hazard Poster Yellow):

| Token                  | `.dark` (Urban Night)               | `:root` (Hazard Poster)                  | Role                                             |
| :--------------------- | :---------------------------------- | :--------------------------------------- | :----------------------------------------------- |
| `--cpk-bg`             | `#09090e`                           | `#fcee0a`                                | Nocturne asphalt void / hazard yellow canvas     |
| `--cpk-bg-surface`     | `#13131d`                           | `#fffdf0`                                | Cyberdeck cards, consoles, mission registries    |
| `--cpk-bg-elevated`    | `#1b1b29`                           | `#ffffff`                                | Focused inputs, hex cells, secondary buttons     |
| `--cpk-bg-recessed`    | `#050508`                           | `#f3e400`                                | Optical reticle wells, RAM troughs, log panes    |
| `--cpk-ink`            | `#f4f5f9`                           | `#0a0a0f`                                | Primary display headings and HUD values          |
| `--cpk-ink-secondary`  | `#c9cde0`                           | `#22222c`                                | Briefing copy, shard dossiers, holocall logs     |
| `--cpk-ink-muted`      | `#9399b4`                           | `#464656`                                | Serial metadata, latency ticks, input hints      |
| `--cpk-yellow`         | `#fcee0a`                           | `#fcee0a`                                | Signature Electric Cyber Yellow                  |
| `--cpk-yellow-fill`    | `#fcee0a`                           | `#0a0a0f`                                | Primary CTA fill (paired with `--cpk-on-yellow`) |
| `--cpk-on-yellow`      | `#09090e`                           | `#fcee0a`                                | Ink rendered over `--cpk-yellow-fill`            |
| `--cpk-yellow-text`    | `#fcee0a`                           | `#0a0a0f`                                | Accessible primary accent ink                    |
| `--cpk-yellow-soft`    | `rgba(252, 238, 10, 0.13)`          | `rgba(10, 10, 15, 0.08)`                 | Active selection & badge tint                    |
| `--cpk-crimson`        | `#ff003c`                           | `#d90033`                                | Neon Crimson ICE alert & error border            |
| `--cpk-crimson-fill`   | `#ff003c`                           | `#c7002e`                                | Alert CTA fill (paired with `--cpk-on-crimson`)  |
| `--cpk-on-crimson`     | `#09090e`                           | `#fffdf0`                                | Ink rendered over `--cpk-crimson-fill`           |
| `--cpk-crimson-text`   | `#ff5c82`                           | `#a80026`                                | Accessible validation & threat copy              |
| `--cpk-crimson-soft`   | `rgba(255, 0, 60, 0.16)`            | `rgba(217, 0, 51, 0.11)`                 | Threat badge & locked matrix cell fill           |
| `--cpk-cyan`           | `#00f0ff`                           | `#007d8c`                                | Netrunner Cyan telemetry & focus outline         |
| `--cpk-cyan-fill`      | `#00f0ff`                           | `#005f73`                                | Secondary CTA fill (paired with `--cpk-on-cyan`) |
| `--cpk-on-cyan`        | `#09090e`                           | `#fffdf0`                                | Ink rendered over `--cpk-cyan-fill`              |
| `--cpk-cyan-text`      | `#4cf4ff`                           | `#005566`                                | Accessible cyan telemetry text                   |
| `--cpk-cyan-soft`      | `rgba(0, 240, 255, 0.13)`           | `rgba(0, 95, 115, 0.12)`                 | Active matrix row/column highlight               |
| `--cpk-emerald`        | `#22e58a`                           | `#0a7a4b`                                | Nominal cyberware vitals & decrypted indicator   |
| `--cpk-emerald-text`   | `#5cf2ab`                           | `#06603b`                                | Accessible nominal diagnostic text               |
| `--cpk-emerald-soft`   | `rgba(34, 229, 138, 0.14)`          | `rgba(10, 122, 75, 0.12)`                | Sync banner & verified status tint               |
| `--cpk-rule`           | `rgba(252, 238, 10, 0.22)`          | `rgba(10, 10, 15, 0.24)`                 | Subtle panel divider lines                       |
| `--cpk-rule-strong`    | `rgba(252, 238, 10, 0.65)`          | `#0a0a0f`                                | Mechanical card & input border                   |
| `--cpk-glitch-shadow`  | `3px 0 0 #ff003c, -3px 0 0 #00f0ff` | `3px 3px 0 #d90033, -2px -2px 0 #007d8c` | Chromatic offset glitch shadow                   |
| `--cpk-scanline-alpha` | `rgba(0, 240, 255, 0.04)`           | `rgba(10, 10, 15, 0.045)`                | Retinal CRT scanline opacity                     |
| `--cpk-grid-line`      | `rgba(0, 240, 255, 0.055)`          | `rgba(10, 10, 15, 0.07)`                 | Kiroshi coordinate reticle grid line             |
| `--cpk-cut-lg`         | `20px`                              | `20px`                                   | Large hero chamfer corner notch                  |
| `--cpk-cut-md`         | `14px`                              | `14px`                                   | Standard panel 45° chamfer notch                 |
| `--cpk-cut-sm`         | `9px`                               | `9px`                                    | Button, badge & barcode chamfer notch            |
| `--cpk-icon-stroke`    | `1.75`                              | `1.75`                                   | Calibrated optical icon stroke width             |
| `--cpk-dur-shear`      | `90ms`                              | `90ms`                                   | Glitch-offset snap (`--cpk-ease-glitch`)         |
| `--cpk-dur-lock`       | `160ms`                             | `160ms`                                  | Matrix axis lock & reticle snap                  |
| `--cpk-dur-reveal`     | `280ms`                             | `280ms`                                  | Cyberware vitals bar & panel settle              |

Typography: `--cpk-font-display` (`Rajdhani` + `Space Grotesk` + CJK sans), `--cpk-font-ui` (`Space Grotesk`), `--cpk-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.cpk-root`, `.cpk-display`, `.cpk-mono`, `.cpk-chamfer-lg`, `.cpk-chamfer`, `.cpk-chamfer-sm`, `.cpk-scanlines`, `.cpk-reticle-grid`, `.cpk-hazard-bar`, `.cpk-glitch-hover`, `.cpk-scan-sweep`, `.cpk-cursor-blink`.

---

## 2. Core Primitives & Interactive States (`primitives.tsx`)

Exported components: `<CyberMark>`, `<CyberIcon>`, `<CyberChamferCard>`, `<CyberKiroshiReticle>`, `<CyberRamMeter>`, `<CyberVitalsBar>`, `<CyberButton>`, `<CyberInput>`, `<CyberBadge>`, `<CyberBarcodeTag>`, `<CyberTabs>`, `<CyberToggle>`, `<CyberLoader>`, `<CyberBreachMatrix>`.

1. **Default / Hover / Active**: `<CyberButton>` clips corners via `.cpk-chamfer-sm`, carries an optional circuit tag (`_01`, `ICE`, `DIAG`), and triggers a crisp `90ms` hover shear via `.cpk-glitch-hover`.
2. **Focus-Visible**: Every button, hex cell, tab, toggle, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-40` on `<CyberButton>` and `<CyberInput>`.
4. **Loading**: Pass `loading` to `<CyberButton>` (sets `aria-busy` and shows `<CyberLoader size="xs" />`), or render `<CyberLoader label="..." />` for ICE decryption progress. Honors `prefers-reduced-motion`.
5. **Error**: `<CyberInput error="..." />` switches perimeter borders to `var(--cpk-crimson)`, binds accessible alert linkage, and prints validation feedback in `var(--cpk-crimson-text)`.
6. **Empty**: Inside contract and quickhack consoles, render a chamfered empty-signal recovery card with a purge-filters `<CyberButton>` (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Wrap tactical panels in dual-layer 45-degree chamfer frames with semantic inks
<CyberChamferCard tone="yellow" serial="KIROSHI // MK.3" title="OPTICS TARGET LOCK" hazard>
  <CyberKiroshiReticle
    targetLabel="MILITECH TURRET MK.IV"
    classification="HOSTILE SECURITY · ICE-04"
    zoom="3.2×"
    distance="14.6m"
    threat="crimson"
  />
  <CyberButton variant="yellow" tag="_01">UPLOAD QUICKHACK</CyberButton>
</CyberChamferCard>

// DON'T: Use rounded consumer cards or raw neon yellow text on light mode
<div className="rounded-3xl bg-white text-[#fcee0a]">
  <button className="rounded-full shadow-lg">Generic Soft Pill</button>
</div>
```

- **Do** use `--cpk-yellow-text`, `--cpk-crimson-text`, `--cpk-cyan-text`, and `--cpk-emerald-text` for all readable copy across dark night and hazard-yellow light modes.
- **Do** pair `<CyberBreachMatrix onBreachComplete={...} />` with live domain state (e.g. unlocking encrypted Shard Dossiers or pushing holocall notifications).
- **Don't** replace 45° chamfers with friendly rounded pills or inject meta-spec jargon into live product screens.

---

## 4. Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">`.
- Load `Rajdhani`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Put `min-w-0` on all grid/flex children inside `<CyberChamferCard>` and keep `<CyberBreachMatrix>` columns fluid so mobile viewports never overflow horizontally.
- Always validate neural shard IDs (`KIRA-XXXX`) and passkey length before granting jack-in access (see `examples/auth-and-settings.tsx`).
