# Nothing OS 3.0 Hardware Monochrome System — Executable AI Skill (`nothing-os`)

Use this skill when building OLED monochrome hardware dashboards, modular widget grids, voice recorders, IoT telemetry panels, or minimalist device controllers grounded in **Nothing OS 3.0** (`nothing.tech/pages/nothing-os-3`).

---

## 1. OS 3.0 Typography & Polarity Rules First

- **Default to Pure OLED Dark (`.dark`, `#000000`)**; Light Mode (`:root`, `#f4f4f4`) mirrors `nothing.tech` architectural spec sheets.
- **Strictly follow the OS 3.0 4-Font Discipline**:
  1. **`--nth-font-dot` (`Doto`) + `<DotMatrixDisplay />`**: ONLY for clocks, temperatures, percentages, Glyph titles, and hardware badges (NEVER dense body text, NEVER square 8-bit `Silkscreen`).
  2. **`--nth-font-sans` (`Inter` + `PingFang SC` / `Noto Sans SC`)**: Default readable OS 3.0 UI copy, settings, and transcripts.
  3. **`--nth-font-serif` (`IBM Plex Serif`, Latin accent only)**: Selective retro-digital display accent echoing Colophon's `NType 82` serif family (CJK falls back cleanly to sans-serif, zero Songti).
  4. **`--nth-font-mono` (`Space Mono` / `JetBrains Mono`)**: Uppercase firmware telemetry, dB/Hz figures, and timestamps (`tabular-nums`).

---

## 2. Verified Token Cheat-Sheet (`tokens.css`)

All custom properties below exist verbatim in `tokens.css`:

| Category            | Exact Variable Names                                                                                                      | Dark OLED (`.dark`)                        | Light Stone (`:root`)                      |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------- | :----------------------------------------- |
| **Surfaces**        | `--nth-bg`, `--nth-surface`, `--nth-surface-elevated`, `--nth-surface-pressed`                                            | `#000000`, `#111111`, `#1b1b1d`, `#262629` | `#f4f4f4`, `#ffffff`, `#e6e6e6`, `#d8d8dc` |
| **Inverted CTA**    | `--nth-invert-bg`, `--nth-invert-ink`                                                                                     | `#ffffff`, `#000000`                       | `#000000`, `#ffffff`                       |
| **Ink**             | `--nth-ink`, `--nth-ink-body`, `--nth-ink-secondary`, `--nth-ink-muted`                                                   | `#ffffff`, `#e4e4e7`, `#b2b2b8`, `#8c8c94` | `#000000`, `#1f1f22`, `#525256`, `#6e6e73` |
| **Signal Red**      | `--nth-signal`, `--nth-signal-hover`, `--nth-signal-pressed`, `--nth-signal-ink`                                          | `#d71921`, `#ef232b`, `#b81d13`, `#ffffff` | `#d71921`, `#ef232b`, `#b81d13`, `#ffffff` |
| **Radii & Targets** | `--nth-radius-md` (`8px`), `--nth-radius-tile` (`24px`), `--nth-radius-widget` (`28px`), `--nth-hit-min` (`48px`)         | Same across modes                          | Same across modes                          |
| **Motion**          | `--nth-dur-press` (`120ms`), `--nth-dur-snap` (`150ms`), `--nth-dur-slide` (`200ms`), `--nth-ease-step` (`steps(4, end)`) | Zero rubber-band bounce                    | Zero rubber-band bounce                    |

---

## 3. Core Primitives & Required Boundary States (`primitives.tsx`)

| Primitive                                           | Props / Variants                                                                                                                 | Mandatory Boundary States                                                                                                                 |
| :-------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| `NothingButton`                                     | `variant="solid" \| "outline" \| "ghost" \| "signal"`, `shape="pill" \| "key"`, `size="sm" \| "md" \| "lg"`, `loading?: boolean` | Mechanical `scale(0.96)` press, `focus-visible` 2px `--nth-signal` ring, `disabled` `opacity-45`, `loading` stepped spinner + `aria-busy` |
| `NothingSpinner` / `NothingSkeleton`                | `size?: number` / `rounded="pill" \| "key" \| "tile"`                                                                            | Discrete stepped LED loading & skeleton placeholders (reduced-motion safe)                                                                |
| `NothingInput`                                      | `label`, `hint`, `error`, standard `<input>` props                                                                               | `aria-invalid`, Signal Red `role="alert"` inline feedback, `focus-visible` 2px `--nth-signal` ring                                        |
| `DotMatrixDisplay` / `DotMatrixIcon`                | `value`, `dotSize`, `signalChars`, `kind`                                                                                        | Clean-room programmatic 5×7 & 7×7 circular LED SVG arrays                                                                                 |
| `NothingHardwareToggle` / `NothingSegmentedControl` | `role="switch"`, `role="tablist"`                                                                                                | Embedded `#d71921` active LED pip, 48px-friendly targets, `focus-visible` outline                                                         |
| `NothingWidgetTile` / `GlyphRingSimulator`          | `radius`, `pattern`                                                                                                              | Matte shadow-free hardware frames + interactive Glyph LED arc simulator                                                                   |

### Progressive Reference Lookup

- `examples/landing.tsx` — Radical monochrome hero, live Glyph simulator, industrial spec matrix.
- `examples/workspace.tsx` — Modular OS 3.0 widget grid (clock, weather, ANC EQ, battery rings, 48px quick toggles).
- `examples/content-or-chat.tsx` — Signal Red REC voice recorder, stepped bar waveform, Essential notes stream.
- `examples/auth-and-settings.tsx` — Flip-to-Glyph focus controls, Essential notification rules, tactile 4-digit PIN pad with error feedback.

---

## 4. Brand-Specific Do / Don't Anti-Patterns

- **DO** ration Signal Red (`#d71921`) strictly to live functional telemetry (REC dots, active toggle LEDs, Essential alerts, passcode error).
- **DON'T** use `#d71921` for decorative card backgrounds, multi-color gradients, or soft SaaS drop shadows.
- **DO** use `Doto` (`--nth-font-dot`) or `<DotMatrixDisplay />` for circular dot-matrix numerals and **`Inter`** (`--nth-font-sans`) for readable UI copy.
- **DON'T** load square 8-bit fonts like `Silkscreen`, or put hex codes / CSS pixel specs into end-user hardware marketing copy.

---

## 5. Host-App Integration Checklist

1. Import `tokens.css` and load `Doto`, `Inter`, `IBM Plex Serif`, `Space Mono`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json` `fontImportUrls`.
2. Apply `.dark` on the outer shell for pure `#000000` OLED default; keep `--nth-font-sans` (`Inter`) as the base body font.
3. Ensure every `<DotMatrixDisplay>` container uses `max-w-full` and grids use `min-w-0` so `390px` viewports have zero horizontal overflow.
4. Calibrate icons to `1.5px` via `<NothingIcon>` and maintain `>= 48px` hit targets on primary hardware keys.
