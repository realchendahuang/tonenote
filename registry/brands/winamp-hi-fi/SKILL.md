# Winamp Hi-Fi Deck — AI Coding Skill (`winamp-hi-fi`)

Use this skill to build **classic desktop audio rack players, lossless music libraries, 10-band parametric equalizers, spectrum analyzer consoles, and live internet radio consoles** anchored in brushed titanium gunmetal (Dark default), brushed silver aluminum stereo faceplates (Light), and recessed `#060906` phosphor green LCD displays.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All rack chassis surfaces, metallic bevels, and recessed phosphor LCD elements resolve cleanly across `.dark` (Brushed Titanium Gunmetal — default) and `:root` (Silver Brushed Aluminum Faceplate):

| Token                 | `.dark` (Titanium Gunmetal) | `:root` (Silver Aluminum) | Role                                            |
| :-------------------- | :-------------------------- | :------------------------ | :---------------------------------------------- |
| `--amp-bg`            | `#181b22`                   | `#d5dae2`                 | Outer rack bench & brushed metallic canvas      |
| `--amp-bg-surface`    | `#232730`                   | `#e4e7ec`                 | Primary deck module faceplate                   |
| `--amp-bg-elevated`   | `#2f3542`                   | `#f2f4f8`                 | Sub-panels, active preset trays & modal drawers |
| `--amp-bg-well`       | `#12151b`                   | `#c5ccd6`                 | Recessed mechanical wells & control grooves     |
| `--amp-ink`           | `#eef2f8`                   | `#141820`                 | Primary silkscreen legends & headings           |
| `--amp-ink-secondary` | `#c5cedd`                   | `#2e3545`                 | Secondary chassis notes & track descriptions    |
| `--amp-ink-muted`     | `#98a4b8`                   | `#4b5466`                 | Bitrate labels, dB ticks & metadata captions    |
| `--amp-lcd-bg`        | `#060906`                   | `#060906`                 | Recessed black phosphor display window          |
| `--amp-lcd-ink`       | `#00e676`                   | `#00e676`                 | Vivid phosphor green LCD digits & active track  |
| `--amp-phosphor-text` | `#2df08d`                   | `#006b35`                 | AA-calibrated green copy on metallic chassis    |
| `--amp-amber`         | `#ffaa00`                   | `#ffaa00`                 | Peak hold LEDs & bitrate highlight accents      |
| `--amp-amber-text`    | `#ffc040`                   | `#8c5200`                 | AA-calibrated amber labels on metallic chassis  |
| `--amp-clip`          | `#ff4757`                   | `#ff4757`                 | Overload peak indicators & validation borders   |
| `--amp-clip-text`     | `#ff7a86`                   | `#b81d2c`                 | Accessible error alerts & peak warning text     |
| `--amp-dur-click`     | `90ms`                      | `90ms`                    | Micro-switch press detent (`--amp-ease-detent`) |

Typography: `--amp-font-display` (`Chakra Petch` + CJK sans), `--amp-font-ui` (`IBM Plex Sans`), `--amp-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.amp-root`, `.amp-chassis`, `.amp-titlebar`, `.amp-lcd`, `.amp-key`, `.amp-vu-bar`, `.amp-disc-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<AmpChassisMark>`, `<AmpIcon>`, `<AmpRackChassis>`, `<AmpLcdPanel>`, `<AmpSpectrumBars>`, `<AmpTransportButton>`, `<AmpLedBadge>`, `<AmpLoader>`, `<AmpInput>`, `<AmpToggle>`, `<AmpEqFader>`, `<AmpRackTabs>`.

1. **Default / Hover / Active**: Tactile `2px` chamfered keys (`.amp-key`) with inset 1px metallic top-left highlight (`--amp-bevel-light`) and bottom-right shadow (`--amp-bevel-dark`). Active clicks invert the bevel and shift `translateY(1px)` in `90ms`.
2. **Focus-Visible**: Every transport button, EQ fader, rocker switch, tab, and input applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amp-phosphor)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<AmpTransportButton>` and `<AmpInput>`.
4. **Loading**: Pass `loading` to `<AmpTransportButton>` (sets `aria-busy` + renders `<AmpLoader size="xs" />`), or display `<AmpLoader label="..." />` while buffering streams. Honors `prefers-reduced-motion`.
5. **Error**: `<AmpInput error="..." />` switches the bezel border to `var(--amp-clip)`, sets `aria-invalid={true}`, and renders a `role="alert"` message in `var(--amp-clip-text)`.
6. **Empty**: Inside recessed playlist wells, always provide a high-contrast recovery CTA button when search or codec filters return zero tracks (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Keep phosphor #00e676 inside recessed #060906 LCD panels and use AA-calibrated text tokens on metal
<AmpLcdPanel>
  <span className="amp-mono text-2xl font-bold text-[var(--amp-lcd-ink)]">02:48</span>
</AmpLcdPanel>
<span className="amp-mono text-xs text-[var(--amp-phosphor-text)]">320 KBPS · 44 KHZ</span>

// DON'T: Place raw neon #00e676 text directly onto silver aluminum #e4e7ec faceplates
<div className="bg-[#e4e7ec] text-[#00e676]">Unreadable on brushed aluminum</div>
```

- **Do** keep all scene copy 100% grounded in audio hardware, FLAC/MP3 bitrates, EQ bands, and SonicDeck 2.9 workflows.
- **Don't** embed copyrighted player skin bitmaps, soft SaaS drop shadows, or rubbery spring animations.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="amp-root min-h-full w-full overflow-x-hidden">`.
- Load `Chakra Petch`, `IBM Plex Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json`.
- Always include `min-w-0` on grid/flex children and `overflow-x-auto` on compact 10-band EQ banks so `390px` viewports stay completely overflow-free.
- Always validate stream relay credentials (handle prefix, email syntax, passkey length) before transitioning authenticated state.
