# DESIGN.md — Aurora Glassmorphism (`aurora-glass`)

> Clean-room aesthetic movement system crafting **Soft Luminous Ambient Aurora Ribbons & Multi-Plane Frosted Translucent Panels** — slow-drifting `blur(64px)` atmospheric ribbons in Violet (`#7c3aed`), Teal (`#06b6d4`), Rose (`#ec4899`), and Indigo (`#4f46e5`) resting strictly behind clean `22px` frosted glass panels with subtle `1px` top and side refractive rim highlights across **Midnight Aurora Dark (`#070a18`)** and **Airy Light Frost (`#f2f5ff`)**.

---

## 1. Atmospheric Aurora Glass Philosophy (Distinct from Liquid Lens & Wet Gel)

Aurora Glassmorphism stands apart from both physical optical lensing and glossy 2000s wet gel:

1. **Ambient Blurred Aurora Ribbons (`blur(64px)`)**:
   - Four deeply diffused mesh orbs drift slowly behind the interface (`pointer-events: none` inside an `overflow-hidden` canvas container). They paint atmospheric warmth and depth without ever putting hard shapes or busy noise behind readable text.
2. **Multi-Plane Frosted Glass (`backdrop-filter: blur(22px) saturate(145%)`)**:
   - Unlike glossy gel buttons, Aurora surfaces are **matte, weightless, and tranquil**. Spatial hierarchy is communicated through three subtle translucency tiers (`.aur-glass-subtle`, `.aur-glass-base`, `.aur-glass-elevated`), an optional diagonal refraction veil (`.aur-prism-edge`), and whisper-thin **`1px` top & side luminous rims** (`--aur-rim-top`, `--aur-rim-side`, `--aur-rim-bottom`).
3. **Live Aurora Mood Architecture**:
   - Interfaces adapt live across three atmospheric presets — **Boreal Teal** (`.aur-mood-boreal`), **Cosmic Violet** (`.aur-mood-cosmic`), and **Dawn Rose** (`.aur-mood-dawn`) — while keeping every foreground button and ink token locked to WCAG AA+ contrast.
4. **Airy Light Frost Parity**:
   - In Light Mode, Aurora Glassmorphism never turns muddy or gray. It shifts to `#f2f5ff` / `#ffffff` frost panels glowing softly over pastel aurora blooms (`14%–26%` opacity) anchored by crisp `#111827` charcoal ink.

---

## 2. Dual-Polarity Token Table & WCAG AA Readability

Frosted glass fails accessibility when low-opacity panels sit over bright neon orbs. `aurora-glass` calibrates translucent fill densities and foreground inks to exceed `4.5:1` AA across all moods:

| Semantic Token        | Midnight Dark (`.dark` · Default) | Airy Light Frost (`:root`)  | Contrast Role                                |
| :-------------------- | :-------------------------------- | :-------------------------- | :------------------------------------------- |
| `--aur-bg`            | `#070a18`                         | `#f2f5ff`                   | Deep zenith / light frost canvas             |
| `--aur-bg-alt`        | `#0c1229`                         | `#f8faff`                   | Lower atmospheric canvas gradient stop       |
| `--aur-glass-subtle`  | `rgba(14, 21, 44, 0.48)`          | `rgba(255, 255, 255, 0.62)` | Secondary grouping wells & calm rails        |
| `--aur-glass-bg`      | `rgba(16, 24, 50, 0.64)`          | `rgba(255, 255, 255, 0.76)` | Primary `22px` frosted glass panel           |
| `--aur-glass-strong`  | `rgba(20, 30, 62, 0.78)`          | `rgba(255, 255, 255, 0.88)` | Elevated controls, inputs & floating dialogs |
| `--aur-rim-top`       | `rgba(255, 255, 255, 0.28)`       | `rgba(255, 255, 255, 0.96)` | Signature `1px` luminous top rim             |
| `--aur-ink`           | `#f8fafc`                         | `#111827`                   | Headings & primary copy (`> 14.5:1` AAA)     |
| `--aur-ink-secondary` | `#cbd5e1`                         | `#334155`                   | Prose & secondary cards (`> 9.5:1` AAA)      |
| `--aur-ink-muted`     | `#94a3b8`                         | `#475569`                   | Captions & metadata (`> 5.7:1` AA+)          |
| `--aur-accent-ink`    | `#a5b4fc`                         | `#4338ca`                   | Indigo highlights (`8.5:1` / `8.2:1`)        |
| `--aur-teal-ink`      | `#67e8f9`                         | `#0e7490`                   | Boreal teal accents (`11.4:1` / `5.2:1`)     |
| `--aur-rose-ink`      | `#f9a8d4`                         | `#be185d`                   | Dawn rose accents (`9.0:1` / `5.9:1`)        |
| `--aur-ok`            | `#6ee7b7`                         | `#047857`                   | Positive status & clear-sky confirmations    |
| `--aur-err`           | `#fda4af`                         | `#be123c`                   | Validation errors & storm warnings           |

> **Solid CTA Rule**: Primary `.aur-btn-aurora` gradients anchor on rich deep tones (`#0e7490 → #0f766e`, `#4f46e5 → #6d28d9`, `#be185d → #6d28d9`) so `#ffffff` white ink exceeds **5.3:1 AA** across all three Aurora Moods in both Light and Dark mode.

---

## 3. Airy Geometric Typography & 1.5px Ethereal Iconography

- **Display (`--aur-font-display`)**: `"Plus Jakarta Sans", "Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` — clean, open, buoyant letterforms across Latin and Simplified Chinese (**zero Songti fallback**).
- **UI & Prose (`--aur-font-ui`)**: `"Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif` — high x-height legibility over translucent frosted layers.
- **Telemetry Mono (`--aur-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` with `tabular-nums` for geomagnetic indices, viewing windows, and sensor readouts.
- **1.5px Ethereal Iconography (`AurIcon`)**: Render `lucide-react` icons at `strokeWidth={1.5}` so strokes feel atmospheric and luminous rather than heavy. Always pair icon+text badges and buttons with `inline-flex items-center gap-1.5`.

---

## 4. Weightless Drift Motion & Boundary State Discipline

| Token             | Value                                   | Role                                                                       |
| :---------------- | :-------------------------------------- | :------------------------------------------------------------------------- |
| `--aur-dur-lift`  | `200ms cubic-bezier(0.16, 1, 0.3, 1)`   | Soft `-1.5px` hover float, `0.985` active settle, luminous rim brightening |
| `--aur-dur-mood`  | `320ms cubic-bezier(0.22, 1, 0.36, 1)`  | Smooth color transition across Boreal / Cosmic / Dawn moods                |
| `--aur-dur-drift` | `12000ms ease-in-out infinite`          | Slow ambient movement of `blur(64px)` aurora ribbons behind panels         |
| `.aur-skeleton`   | `1800ms var(--aur-ease-drift) infinite` | Frosted translucent shimmer for async loading placeholders                 |

- **Keyboard Focus**: Every interactive button, segmented tab, switch, and input exposes a visible `2px` `--aur-accent-ink` `:focus-visible` outline with `2px` offset.
- **Validation & Async States**: Form errors switch input borders to `--aur-err-border` over `--aur-err-soft` with `aria-invalid="true"` and `role="alert"` helper copy; async actions render `<AurSpinner />` or `<AurSkeleton />` without jarring layout shift.

---

## 5. Anti-Slop Redlines & Accessibility Guardrails

- **DO NOT** reduce frosted card opacity below `55%` in Light Mode or `45%` in Dark Mode when holding dense body copy; provide a **High-Frost / Reduce Transparency** toggle in user preferences.
- **DO NOT** add wet 50% top-half white gel caps or glossy drop bubbles — keep Aurora panels matte-frosted with clean `1px` top & side luminous rims.
- **DO NOT** place skin-switcher toolbars or CSS spec copy (`22px blur`, `WCAG AA`) inside end-user product UI screens — keep optics tuning exclusively in design documentation and the Primitives Lab.
- **DO NOT** let blurred aurora orbs widen the document scroll width — strictly wrap `<AurAuroraField />` inside `pointer-events-none absolute inset-0 overflow-hidden` and place `min-w-0` on every grid child for `0px` mobile overflow.
