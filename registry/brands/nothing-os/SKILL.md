# Nothing OS — Industrial Monochrome & Dot-Matrix AI Coding Skill (`nothing-os`)

Use this skill when building interfaces inspired by **Nothing OS**, **Nothing.tech**, and **Teenage Engineering** industrial hardware: pure OLED monochrome surfaces, programmatic 5×7 LED dot-matrix readouts, modular matte widget tiles, and strict Signal Red (`#d71921`) functional indicators.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Industrial lineage, OLED Dark (`#000000`) vs Paper-Stone Light (`#f2f2f2`) color matrix, Signal Red `#d71921` functional discipline, Dot-Matrix + Space Grotesk + CJK Sans typography rules, `48px` tactile hit geometry, mechanical motion curves, and Anti-Slop redlines.
2. `tokens.css` — All `--nth-*` dual-mode tokens (`:root` light & `.dark` default OLED), `.nth-dot-grid`, `.nth-dot-divider`, `.nth-snap`, `.nth-toggle-thumb`, `.nth-rec-blink`, `.nth-led-pulse`, and reduced-motion rules. (Zero `@import url(...)`; fonts load from `brand.json` `fontImportUrls`.)

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Dot-matrix displays, Glyph LED ring, hardware buttons/toggles, segmented controls, icon & motion lab | `primitives.tsx` | `<NothingDotMark>`, `<DotMatrixDisplay>` (5×7 LED SVG), `<DotMatrixIcon>` (7×7 weather/status), `<NothingButton>`, `<NothingHardwareToggle>`, `<NothingSegmentedControl>`, `<NothingWidgetTile>`, `<GlyphRingSimulator>`, plus Signal Red Discipline Tester & Mechanical Motion Lab |
| Hardware OS showcase hero, live Glyph simulator, technical spec strip | `examples/landing.tsx` | Technical monochrome header, interactive Glyph LED light pattern simulator (Ringtone / Essential / Timer / Battery / Silent) with brightness slider & stepped audio bars, dot-matrix hardware spec grid |
| Modular OS widget home grid (clock, weather, ANC audio, battery rings, quick toggles) | `examples/workspace.tsx` | Live ticking 24H/12H dot-matrix clock, cycling weather tile, interactive ANC / Transparency / Off equalizer bars, circular SVG battery rings, 6× `48px` tactile hardware toggles with Signal Red LEDs, dot-bar pedometer |
| Voice recorder, waveform deck, Essential capture notes & transcripts | `examples/content-or-chat.tsx` | Live `#d71921` blinking REC deck, real-time 32-bar waveform, timestamped marker & save flow, Essential tag filters, interactive playback scrubber with transcript drawer |
| Mindful Focus mode, Glyph schedule/rules, monochrome PIN lock & device pairing | `examples/auth-and-settings.tsx` | Interactive 4-digit dot-matrix PIN pad (`48px` circular keys) & passkey hardware pair radar, Flip-to-Glyph & Monochrome toggles, live Glyph brightness bar, Bedtime schedule, Essential app rules |

---

## Step 3: Non-Negotiable Nothing OS Execution Rules

1. **Dual-Mode OLED & Paper-Stone Integrity**:
   - Default to Dark Mode (`#000000` OLED canvas, `#111111` matte tiles, `#1b1b1d` elevated modules, `#262629` pressed keys) while ensuring Light Mode (`#f2f2f2` stone canvas, `#ffffff` tiles, `#e6e6e6` recessed wells) maintains stark contrast via `--nth-*` variables — never hardcode `text-white` on adaptive surfaces.
2. **Strict Signal Red (`#d71921`) Discipline**:
   - Reserve `#d71921` exclusively for functional live telemetry: blinking REC dots, active hardware switch LED pips, live Glyph essential alerts, and active primary recording triggers. Never flood entire cards with red gradients or decorative glows.
3. **Tri-Register Typography & Zero Songti on CJK**:
   - Pair programmatic `<DotMatrixDisplay />` / `Silkscreen` + `DotGothic16` for display telemetry, `Space Grotesk` + `PingFang SC` / `Noto Sans SC` for crisp UI prose (never Songti), and `Space Mono` / `JetBrains Mono` (`tabular-nums`) for technical specs.
4. **Mechanical Detent Motion & `48px` Tactile Ergonomics**:
   - Keep matte tiles grounded (zero hover lift, zero soft SaaS drop-shadows). Use `120ms` key press `scale(0.96)`, `150ms–200ms` mechanical slides (`cubic-bezier(0.4, 0, 0.2, 1)`), and `steps()` ticks for digital LEDs. Maintain `>= 48px` click areas on hardware keys and quick toggles.
5. **Clean-Room & Self-Contained**:
   - Zero `@/`, `@tonenote/`, or `@registry/` imports, zero proprietary Nothing logos/wordmarks, zero binary font files, full `zh`/`en` bilingual parity, and `0px` horizontal overflow at `390px` mobile width.
