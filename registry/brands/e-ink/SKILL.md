# E-Ink Paper — AI Coding Skill (`e-ink`)

Use this skill when building **calm-computing, sunlit-legible E-Ink & digital paper interfaces** inspired by Kindle, reMarkable, and Daylight DC-1: strict 16-level achromatic grayscale, zero drop shadows, zero gradients, zero blurs, crisp `1px`/`2px` carbon borders, and authentic toggleable `180ms` monochrome refresh flashes.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Strict 16-level grayscale discipline, warm matte E-Paper (`#eeece6` / `#f7f5f0` / `#141413`) & Night Inverted (`#161615` / `#1e1e1c` / `#e8e6e0`) tokens, zero-Songti typography rules, Bayer dithering, and `Regal GC16` vs `Fast A2` refresh physics.
2. `tokens.css` — Scoped `--ink-*` tokens (`:root` + `.dark` with `color-scheme`), 16-level ramp (`--ink-g0`–`--ink-g15`), `.ink-dither-*`, `.ink-paper-{ruled,dot,grid}`, and `@keyframes ink-regal-flash`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Refresh Flash engine, 16-level grayscale & Bayer dither lab, monochrome primitives | `primitives.tsx` | `<EInkRefreshSurface>`, `<EInkStatusBar>`, `<EInkButton>`, `<EInkSegmented>`, `<EInkSwitch>`, `<EInkBadge>`, `<EInkIcon>`, Regal 180ms vs Fast A2 Refresh Lab |
| Calm hardware showcase, editorial landing, monochrome library | `examples/landing.tsx` | E-reader status bar (`300 PPI · 6 WKS`), interactive frame with real 180ms page-turn flash, 4 monochrome doctrine pillars, dithered library shelf |
| Distraction-free note tablet, sketch pad, template switcher | `examples/workspace.tsx` | Live `Ruled / Dot / Grid / Blank` paper template switching with refresh flash, monochrome stylus tools (`0.5mm / Calligraphy / 2B / Highlight`), inline note entries |
| Long-form book reader, reading studio, annotations | `examples/content-or-chat.tsx` | Multi-page book reader with live `Aa` drawer (Font Size, Leading, Margins, Alignment), clickable monochrome highlights/notes, and 180ms page-turn inversion blink |
| Hardware settings, frontlight warmth, refresh engine, passcode | `examples/auth-and-settings.tsx` | Battery-sipping multi-week telemetry, frontlight luminance/warmth paper preview, Regal/Balanced/A2 refresh radio cards, flat monochrome PIN & sync auth |

---

## Step 3: Non-Negotiable E-Ink Execution Rules

1. **Zero Hue, Zero Shadow, Zero Blur, Zero Smooth Gradient**: Keep every surface strictly achromatic across `--ink-bg`, `--ink-page`, `--ink-surface`, and `--ink-g0`–`--ink-g15`. Use solid `1px`/`1.5px`/`2px` carbon borders and Bayer dot dithering instead of shadows or colors.
2. **Invert Polarity for Active State**: Selected buttons, tabs, highlights, and toggles switch instantaneously (`0ms`) to solid `--ink-primary` fill with `--ink-on-solid` text/icon.
3. **Wire Real Toggleable 180ms Refresh Flashes**: Use `<EInkRefreshSurface>` on page turns, template changes, and explicit `Full Refresh` triggers, always providing an accessible `Flash ON/OFF` switch and respecting `prefers-reduced-motion`.
4. **Enforce Zero-Songti CJK Readability**: Use `--ink-font-book` (`"Newsreader", "PingFang SC", "Noto Sans SC", sans-serif`) for literary reading copy and `--ink-font-sans` (`"Inter", "PingFang SC", "Noto Sans SC", sans-serif`) for all interface controls.
5. **Keep Layouts Still & 390px Overflow-Free**: Never add hover scale-lifts, bouncing springs, or infinite background animations; apply `min-w-0` on every grid child and `inline-flex items-center gap-1.5` on icon+text controls.
