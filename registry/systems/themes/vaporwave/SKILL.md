# Vaporwave & 80s Synthwave — AI Coding Skill (`vaporwave`)

Build **1980s Synthwave / Outrun nocturnal neon** and **Mallsoft lavender-cream daylight** interfaces featuring pure CSS 3D perspective laser horizons, horizontal-stripe Outrun sunsets, VHS OSD timestamps, chrome-rimmed deck panels, and mathematically verified contrast across `.dark` and `:root`. Read `DESIGN.md` and `tokens.css` before authoring components.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Semantic Token                            | Light (`:root` Mallsoft)                    | Dark (`.dark` Midnight Plum)                            | Surface / Pairing Role                            |
| :---------------------------------------- | :------------------------------------------ | :------------------------------------------------------ | :------------------------------------------------ |
| `--vap-bg`                                | `#faf2fb`                                   | `#0d0221`                                               | Primary canvas backdrop (`.vap-root`)             |
| `--vap-surface` / `--vap-elevated`        | `#ffffff` / `#f3e6f7`                       | `#170736` / `#220b4d`                                   | Chrome deck panel & elevated control bay          |
| `--vap-inset`                             | `#ead9f0`                                   | `#080115`                                               | Recessed VHS OSD badge, sequencer pad, input well |
| `--vap-ink` / `--vap-ink-muted`           | `#240842` / `#5d3685`                       | `#f8f0ff` / `#b59fde`                                   | Primary body copy & secondary telemetry ink       |
| `--vap-magenta-fill` / `--vap-on-magenta` | `#b8115c` / `#ffffff`                       | `#c81766` / `#ffffff`                                   | Primary magenta action fill & foreground ink      |
| `--vap-magenta-text`                      | `#a60c52`                                   | `#ff6eb4`                                               | Inline magenta accents, alerts & validation copy  |
| `--vap-cyan-fill` / `--vap-on-cyan`       | `#00f0ff` / `#0d0221`                       | `#00f0ff` / `#0d0221`                                   | Electric cyan trigger fill & mandatory dark ink   |
| `--vap-cyan-text`                         | `#005a6b`                                   | `#3cf5ff`                                               | Inline cyan telemetry, borders & focus rings      |
| `--vap-gold-fill` / `--vap-on-gold`       | `#ffbe0b` / `#0d0221`                       | `#ffbe0b` / `#0d0221`                                   | Sunset gold trophy/badge fill & dark ink          |
| `--vap-gold-text`                         | `#7a4800`                                   | `#ffd24d`                                               | Inline gold highlights & clock indicators         |
| `--vap-border` / `--vap-border-strong`    | `rgba(36, 8, 66, 0.24)` / `#5d3685`         | `rgba(181, 159, 222, 0.28)` / `rgba(0, 240, 255, 0.56)` | Hairline divider & chrome panel border            |
| `--vap-font-display` / `--vap-font-mono`  | `"Orbitron", ...` / `"JetBrains Mono", ...` | Same                                                    | Squared arcade display & tabular VHS OSD numerals |
| `--vap-dur-snap` / `--vap-ease-synth`     | `80ms` / `cubic-bezier(0.22, 1, 0.36, 1)`   | Same                                                    | Instant arcade detent trigger response            |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

- **Atmosphere & Chrome**: `<VaporHorizonBackdrop>` (pure CSS `.vap-grid-stage` + `.vap-grid-plane` + `.vap-sun-disc`), `<VaporVhsOsd>`, `<VaporChromeCard accent="magenta|cyan|gold|none">`, `<VaporMark>`, `<VaporIcon>` (`1.75px` calibrated stroke).
- **Interactive Controls**: `<VaporButton variant="magenta|cyan|gold|chrome" loading?>`, `<VaporInput>`, `<VaporLoader>`, `<VaporBadge>`, `<VaporSegmented>`, `<VaporSwitch>`.
- **7 Required States**:
  1. **Default**: Crisp `1.5px` chrome/neon border with `inset 0 1px 0 var(--vap-chrome-edge)` rim.
  2. **Hover**: `hover:brightness-105` on buttons without breaking foreground contrast.
  3. **Active**: `active:translate-y-[1px]` mechanical key press detent.
  4. **Focus-Visible**: Mandatory `2px solid var(--vap-cyan-text)` outline (`outline-offset: 2px`) on buttons, tabs, switches, inputs, and sequencer pads.
  5. **Disabled**: `disabled:opacity-45 disabled:cursor-not-allowed`.
  6. **Loading**: Pass `loading` to `<VaporButton>` (`aria-busy` + `<VaporLoader size="xs" />` running `.vap-loader-spin`) or standalone `<VaporLoader role="status" />`.
  7. **Error**: `<VaporInput error={msg}>` switches border to `var(--vap-magenta)`, sets `aria-invalid`, and displays a `role="alert"` magenta-tinted banner.

---

## 3. Do / Don't Code Contrast

```tsx
// ✅ DO: Pair neon fills with their verified --vap-on-* ink and use <VaporInput> validation
<VaporChromeCard accent="cyan" className="p-5">
  <VaporInput label="ARCADE HANDLE" value={handle} onChange={onHandle} error={handleErr} />
  <VaporButton variant="cyan" loading={submitting}>ACTIVATE PASS</VaporButton>
</VaporChromeCard>

// ❌ DON'T: Put white text on #00f0ff / #ffbe0b or render uncontained 3D grids
<button className="bg-[#00f0ff] text-white">LAUNCH</button>
<div className="vap-grid-plane" /> // Missing overflow-hidden .vap-grid-stage causes horizontal scroll
```

---

## 4. Host Integration & Anti-Breakage Checklist

- **Few-Shot Reference Scenes**: Outrun Horizon Landing (`examples/landing.tsx`), Arcade Sequencer Workspace (`examples/workspace.tsx`), Cassette Deck & FM Radio (`examples/content-or-chat.tsx`), Neon Club Pass & VHS Console (`examples/auth-and-settings.tsx`), Primitives Lab (`primitives.tsx`).
- **Dual-Mode Parity**: Rely exclusively on `--vap-*` tokens — Mallsoft Light (`:root`) uses `#240842`, `#a60c52`, `#005a6b`, and `#7a4800` text tokens so neon accents stay sharp in daylight.
- **Typography Loading**: Load `Orbitron`, `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json`, keeping `tabular-nums` on every VHS timestamp, BPM clock, and arcade score.
- **Zero Uncontained Perspective / Zero Meta Copy**: Always wrap `.vap-grid-plane` inside `.vap-grid-stage` (`overflow: hidden`), keep `.vap-scanlines` capped at `<= 0.065` opacity, and never write CSS specs or mode jargon in business copy.
- **Form Validation Integrity**: Use `<VaporInput>` with `aria-invalid` and `role="alert"` banners on authentication flows, gating pass activation behind real handle/passkey checks and `<VaporButton loading>`.
- **Mobile & Reduced Motion**: Apply `min-w-0` on every grid child and `overflow-x-hidden` on `.vap-root` for `0px` horizontal overflow at `390px`. Honor `@media (prefers-reduced-motion: reduce)` across `.vap-grid-cruise`, `.vap-grid-turbo`, `.vap-reel-spin`, and `.vap-loader-spin`.
