# LCARS Starship Console — AI Coding Skill (`lcars-starship`)

Use this skill to build **starship bridge command consoles, subsystem telemetry directories, interactive sector starchart scanners, warp power-allocation decks, and bridge officer authorization terminals** grounded in pitch-black optical glass (`#000000`), daylight bridge charts (`#f4efe6`), asymmetric swept L-elbow frames, and vivid segmented LCARS pill rails.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, elbow channels, and alert states resolve through `:root` (Daylight Bridge Chart), `.dark` (Pitch Black Bridge Console — default), `.lcr-yellow-alert`, and `.lcr-red-alert`:

| Token                   | `.dark` (Bridge Console) | `:root` (Daylight Chart) | Role                                              |
| :---------------------- | :----------------------- | :----------------------- | :------------------------------------------------ |
| `--lcr-bg`              | `#000000`                | `#f4efe6`                | Primary console canvas                            |
| `--lcr-bg-surface`      | `#0e0e13`                | `#e9e2d4`                | Recessed telemetry & calibration bays             |
| `--lcr-bg-elevated`     | `#181822`                | `#fbf8f2`                | Active diagnostic panels & form cards             |
| `--lcr-bg-cutout`       | `#000000`                | `#f4efe6`                | Inner concave elbow fillet cutout mask            |
| `--lcr-ink`             | `#f8e9d6`                | `#141218`                | Primary console headings & active values          |
| `--lcr-ink-secondary`   | `#d7c6b3`                | `#35303d`                | Operational prose & diagnostic summaries          |
| `--lcr-ink-muted`       | `#a8998a`                | `#595264`                | Sector codes, timestamps & field labels           |
| `--lcr-peach`           | `#ff9966`                | `#ff9966`                | Primary swept elbow & pill fill (`--lcr-on-pill`) |
| `--lcr-amber`           | `#ffaa00`                | `#ffaa00`                | Secondary command pill & Yellow Alert fill        |
| `--lcr-lavender`        | `#cc99cc`                | `#cc99cc`                | Lower elbow spine & science pill fill             |
| `--lcr-sky`             | `#99ccff`                | `#99ccff`                | Sensor & astrometrics pill fill                   |
| `--lcr-crimson`         | `#cc4444`                | `#b82929`                | Red Alert bar & error fill (`--lcr-on-crimson`)   |
| `--lcr-peach-text`      | `#ff9966`                | `#9e3f0f`                | AA-calibrated peach copy on surface               |
| `--lcr-amber-text`      | `#ffaa00`                | `#7d4b00`                | AA-calibrated amber copy on surface               |
| `--lcr-lavender-text`   | `#d8a8d8`                | `#6f3b78`                | AA-calibrated lavender copy on surface            |
| `--lcr-sky-text`        | `#99ccff`                | `#1a558c`                | AA-calibrated sky copy on surface                 |
| `--lcr-crimson-text`    | `#ff7a70`                | `#a32222`                | AA-calibrated Red Alert & error text              |
| `--lcr-elbow-primary`   | `#ff9966`                | `#ff9966`                | Top elbow structural bar (shifts on alert)        |
| `--lcr-elbow-secondary` | `#cc99cc`                | `#cc99cc`                | Bottom elbow structural bar (shifts on alert)     |
| `--lcr-elbow-ink`       | `#000000`                | `#141218`                | High-contrast ink inside swept elbows             |
| `--lcr-dur-snap`        | `90ms`                   | `90ms`                   | Capacitive latch (`--lcr-ease-lcars`)             |

Typography: `--lcr-font-display` (`Antonio` / `Oswald` + CJK sans), `--lcr-font-ui` (`Inter`), `--lcr-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.lcr-root`, `.lcr-display`, `.lcr-mono`, `.lcr-elbow-tl`, `.lcr-elbow-bl`, `.lcr-fillet-tl`, `.lcr-fillet-bl`, `.lcr-pill`, `.lcr-cap-left`, `.lcr-cap-right`, `.lcr-segment-track`, `.lcr-yellow-alert`, `.lcr-red-alert`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<LcarsEmblemMark>`, `<LcarsIcon>`, `<LcarsElbowFrame>`, `<LcarsPillButton>`, `<LcarsInput>`, `<LcarsTelemetryMatrix>`, `<LcarsStatusBar>`, `<LcarsAlertSwitch>`, `<LcarsLoader>`, `<LcarsBadge>`, `<LcarsToggle>`.

1. **Default / Hover / Active**: Solid chromatic LCARS pill fills (`peach`, `amber`, `lavender`, `sky`, `crimson`, `outline`) with `90ms` capacitive transitions (`.lcr-transition`). Zero elastic springs or blurred glow drop shadows.
2. **Focus-Visible**: Every interactive pill button, alert switch, toggle, and input enforces `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<LcarsPillButton>` and `<LcarsInput>`.
4. **Loading**: Pass `loading` to `<LcarsPillButton>` (sets `aria-busy` and embeds `<LcarsLoader size="xs" />`), or render `<LcarsLoader label="..." />` for isolinear scans and diagnostic queries. Honors `prefers-reduced-motion`.
5. **Error**: `<LcarsInput error="..." />` turns the frame border to `--lcr-crimson`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `--lcr-crimson-text`.
6. **Empty**: Provide a clear bridge recovery action inside a bordered `--lcr-bg-surface` panel when telemetry filters match zero subsystems (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame primary views in LcarsElbowFrame and use calibrated *-text tokens on surfaces
<LcarsElbowFrame
  code="LCARS 407"
  title="USS MERIDIAN · BRIDGE OPERATIONS"
  condition={condition}
  railItems={[{ code: "01-NAV", label: "HELM", tone: "peach" }]}
>
  <p className="lcr-mono text-xs text-[var(--lcr-amber-text)]">WARP CORE OUTPUT · 94.8%</p>
  <LcarsPillButton tone="peach" shape="pill">ENGAGE SCAN</LcarsPillButton>
</LcarsElbowFrame>

// DON'T: Put raw #ff9966 or #99ccff text on light #f4efe6 surfaces or use soft SaaS drop shadows
<div className="rounded-2xl shadow-xl bg-[#f4efe6]">
  <span className="text-[#ff9966]">Fails AA contrast on light chart background</span>
</div>
```

- **Do** keep all `examples/` copy 100% in-world (_USS Meridian NCC-407_, EPS plasma conduits, subspace sensor sectors, stardates, PADD officer clearance).
- **Don't** include copyrighted franchise trademarks, delta chevron logos, or generic design-system meta copy inside scene previews.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="lcr-root min-h-full w-full overflow-x-hidden ...">` and attach `.lcr-yellow-alert` or `.lcr-red-alert` on that same root container so all `--lcr-elbow-*` channels cascade cleanly.
- Load `Antonio`, `Oswald`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` from the Google Fonts URL in `brand.json`.
- Put `min-w-0` on every flex and grid child inside `<LcarsElbowFrame>` so `390px` viewports stay completely free of horizontal scrollbars.
- Always validate command clearance forms (`NCC-407-*` code, email format, passphrase length) before granting bridge authorization.
