# DESIGN.md — Frutiger Aero (`frutiger-aero`)

> Clean-room aesthetic movement system channeling **2004–2013 Humanist Eco-Tech Optimism** — luminous cerulean skies, crystal aqua water, fresh meadow greens, signature **50% curved specular gel sheen**, diagonal Aero glass reflection streaks, buoyant soap bubbles, and a calibrated **bioluminescent ocean-aurora Dark Mode** with strict WCAG 2.1 AA readability.

---

## 1. Philosophy & Visual Thesis: Optimistic Aqua Gloss & Living Light

Frutiger Aero imagined digital computing as sunlit, clean, ecological, and tactile. Rather than sterile monochrome boxes or dark cyberpunk neon, interfaces behave like **curved water droplets, crystal glass lenses, and living sunlit aquariums**:

1. **Curved 50% Specular Gel Sheen (`.frt-gel-aqua`, `.frt-gel-meadow`, `.frt-gel-pearl`, `.frt-orb-sheen`)**:
   - Every glossy button, orb, and interactive pill is sculpted from **three optical layers**:
     1. A **two-zone equatorial gradient** splitting cleanly around `49%–51%` vertical height (`#0ea5e9 → #0369a1 | #075985 → #0284c7` for Aqua; `#10b981 → #047857 | #065f46 → #059669` for Meadow).
     2. A **curved top specular reflection arc** (`::before`, `height: 48%`, `--frt-sheen-top → --frt-sheen-equator`) hugging the upper hemisphere.
     3. An **inner bottom caustic bounce glow** (`inset 0 -5px 12px var(--frt-caustic-aqua)` / `var(--frt-caustic-meadow)`) simulating sunlight refracting through liquid gel.
2. **Translucent Aero Glass Window Frames (`.frt-aero-window`, `.frt-aero-card`)**:
   - Combine `backdrop-filter: blur(18px) saturate(165%)`, crisp white inner rim highlights (`inset 0 1px 0 rgba(255,255,255,0.72)`), **diagonal glass-glare reflection streaks** (`122deg` multi-band `--frt-glare-band`), outer aqua perimeter rings (`--frt-glass-outer-ring`), and soft **emerald-blue drop shadows** (`--frt-shadow-aero`).
3. **Buoyant Pure-CSS Bubbles (`.frt-bubble`)**:
   - Multi-layered radial gradients render iridescent soap and water spheres that drift gently behind glass chrome (`pointer-events: none` inside strictly `overflow-hidden` shells).
4. **Live Gloss Intensity Control (`--frt-gloss-opacity`)**:
   - Modifiers `.frt-gloss-full` (`1`), `.frt-gloss-soft` (`0.55`), and `.frt-gloss-flat` (`0`) dial top specular arc opacity smoothly so designers can tune gloss fidelity or compare Aero Glass against flat UI side by side.

---

## 2. Color & Surface Hierarchy: Sky & Meadow Light vs Bioluminescent Dark

Glossy nostalgia often fails usability when pale white text sits carelessly over bright cyan. `frutiger-aero` solves both polarities cleanly with deep navy ink in Light Mode and luminous ice-white ink over deep bioluminescent ocean glass in `.dark`:

| Token (`tokens.css`)                            | Light Mode (`:root` — Sky & Meadow)                 | Dark Mode (`.dark` — Ocean Aurora)                 | Optical & Surface Role                                       |
| :---------------------------------------------- | :-------------------------------------------------- | :------------------------------------------------- | :----------------------------------------------------------- |
| `--frt-bg`                                      | `#eef9ff`                                           | `#061a29`                                          | Base cloud-white / deep ocean canvas                         |
| `--frt-sky-top` / `--frt-sky-mid`               | `#c7ecff` / `#eef9ff`                               | `#041320` / `#061a29`                              | Upper & mid stops of atmospheric `.frt-root` backdrop        |
| `--frt-meadow-low`                              | `#d6fbe9`                                           | `#0a2f3a`                                          | Lower eco-botanical / abyssal turquoise backdrop stop        |
| `--frt-accent` / `--frt-accent-deep`            | `#00a8ff` / `#0277bd`                               | `#22d3ee` / `#0284c7`                              | Cerulean highlight & high-contrast aqua core                 |
| `--frt-aqua`                                    | `#22d3ee`                                           | `#38e8ff`                                          | Crystal water sheen accents & equalizer mid-band             |
| `--frt-meadow` / `--frt-meadow-deep`            | `#34d399` / `#047857`                               | `#34d399` / `#059669`                              | Eco-botanical vitality highlights & deep emerald core        |
| `--frt-ink`                                     | `#082f49`                                           | `#eef9ff`                                          | Primary headings, glass panel prose, gauge values            |
| `--frt-ink-secondary`                           | `#0f4c6b`                                           | `#c8ecff`                                          | Subheadings, media track subtitles, card descriptions        |
| `--frt-ink-muted`                               | `#1f5c7a`                                           | `#8cd4f5`                                          | Captions, wizard step hints, telemetry units                 |
| `--frt-ink-on-gel`                              | `#ffffff`                                           | `#ffffff`                                          | White text strictly over `.frt-gel-aqua` / `.frt-gel-meadow` |
| `--frt-gel-text-shadow`                         | `0 1px 2px rgba(0, 40, 80, 0.5)`                    | `0 1px 3px rgba(2, 24, 42, 0.72)`                  | Subtle crisp drop-shadow anchoring white gel labels          |
| `--frt-glass-bg` / `--frt-glass-strong`         | `rgba(244,252,255,0.72)` / `rgba(255,255,255,0.84)` | `rgba(12,49,72,0.72)` / `rgba(14,58,84,0.84)`      | Translucent `.frt-aero-window` & `.frt-aero-card` fills      |
| `--frt-glass-bar`                               | `rgba(214, 243, 255, 0.78)`                         | `rgba(9, 41, 62, 0.82)`                            | Aero titlebars, floating docks, wizard header strips         |
| `--frt-glass-border` / `--frt-glass-outer-ring` | `rgba(255,255,255,0.88)` / `rgba(0,132,199,0.28)`   | `rgba(125,226,255,0.36)` / `rgba(34,211,238,0.25)` | Double inner highlight & outer refractive glass rim          |
| `--frt-glare-band`                              | `rgba(255, 255, 255, 0.42)`                         | `rgba(186, 238, 255, 0.15)`                        | Diagonal `122deg` / `130deg` Aero glass glare streaks        |
| `--frt-sheen-top` / `--frt-sheen-equator`       | `rgba(255,255,255,0.8)` / `0.14`                    | `rgba(255,255,255,0.68)` / `0.1`                   | Top & equatorial stops of curved 50% specular arc            |
| `--frt-caustic-aqua` / `--frt-caustic-meadow`   | `rgba(125,249,255,0.65)` / `rgba(134,239,172,0.65)` | `rgba(56,232,255,0.72)` / `rgba(52,211,153,0.72)`  | Bottom internal liquid caustic bounce light                  |
| `--frt-well-bg` / `--frt-well-border`           | `rgba(255,255,255,0.88)` / `rgba(2,132,199,0.26)`   | `rgba(7,30,46,0.85)` / `rgba(125,211,252,0.32)`    | Crisp translucent input wells & gauge tracks                 |
| `--frt-ok` / `--frt-ok-fill`                    | `#047857` / `#047857`                               | `#6ee7b7` / `#059669`                              | Purity optimal status text & progress fills                  |
| `--frt-err` / `--frt-err-soft`                  | `#be123c` / `rgba(190,18,60,0.1)`                   | `#fda4af` / `rgba(253,164,175,0.14)`               | Validation errors & water/air alert callouts                 |
| `--frt-flat-btn`                                | `#0369a1`                                           | `#0284c7`                                          | Flat comparison button fill for Gloss-vs-Flat labs           |

---

## 3. Typography & Humanist Clarity

- **Display Stack (`--frt-font-display`)**: `"Plus Jakarta Sans", "Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif` — open humanist counters and gentle rounded terminals echoing 2000s humanist OS UIs across Latin and CJK (**zero legacy Songti**).
- **UI & Telemetry Stack (`--frt-font-ui`)**: `"Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif` with `font-variant-numeric: tabular-nums` enforced globally on `.frt-root` for air/water purity gauges, wattage counters, and media scrub timers.

| Role                       | Token                | Size / Leading       | Weight & Tracking     | Usage                                                 |
| :------------------------- | :------------------- | :------------------- | :-------------------- | :---------------------------------------------------- |
| **Sky OS Hero Headline**   | `--frt-font-display` | `32px–52px` / `1.12` | `700–800`, `-0.025em` | Showcase banners, glass desktop hero headers          |
| **Window & Panel Title**   | `--frt-font-display` | `16px–20px` / `1.3`  | `600–700`, `-0.015em` | `.frt-aero-window` titlebars, wizard step headers     |
| **Gauge & Purity Readout** | `--frt-font-display` | `24px–36px` / `1.15` | `700`, `tabular-nums` | Live `FrtPurityGauge` percentages, eco-home telemetry |
| **Body & Glass Controls**  | `--frt-font-ui`      | `13px–15px` / `1.55` | `400–600`, `0`        | Form labels, card prose, `.frt-gel-aqua` pill labels  |
| **Badge & Dock Captions**  | `--frt-font-ui`      | `11px–12px` / `1.35` | `500–600`, `0.02em`   | Floating Aero dock labels, equalizer frequencies      |

---

## 4. Layout Rhythm, Glass Layering & `390px` Mobile Discipline

1. **Layered Atmospheric Shell (`FrtShell`)**: Place `.frt-root` as the atmospheric sky-to-meadow (or deep ocean-aurora) canvas, suspend `<FrtBubbleField />` strictly inside an `overflow-hidden pointer-events-none` background layer, and float `.frt-aero-window` chrome (`--frt-radius-window: 18px`) above it with generous `20px–28px` breathing margins.
2. **Nested Glass Restraint**: Inside an `.frt-aero-window`, step nested sections into higher-opacity `.frt-aero-card` surfaces (`--frt-radius-card: 14px`, `--frt-glass-strong`) so text readability remains rock-solid over animated bubbles. Reserve `--frt-radius-pill` (`9999px`) for gel buttons, dock badges, and purity progress tracks.
3. **Responsive Grid & `390px` Safety**: Use `1 → 2 → 3` column glass tile grids (`gap-4` / `gap-5`) with `min-w-0` on every grid child. Never let floating bubbles, wide dock bars, or mirrored media covers expand past `390px` viewports — apply `overflow-hidden` on bubble stages and `overflow-x-auto` on horizontal docks when needed.

---

## 5. Component Rules, Interactive States & Buoyant Motion

### Canonical Primitives & `2px` Glossy Orb Iconography

- **Primitives**: `FrtShell`, `FrtBubbleField`, `FrtAeroWindow`, `FrtGlassCard`, `FrtGelButton`, `FrtGlossyOrb`, `FrtPurityGauge`, `FrtInput`, `FrtLoader`, and `FrtGlossToolbar`.
- **Glossy Orb Icons (`FrtGlossyOrb`)**: Clean-room 3D luminous glass spheres (Aqua, Meadow, Sky, Amber, Coral, Violet, Pearl, Aurora) combining `.frt-orb-sheen` (curved 50% specular cap) with crisp `2px` rounded-cap `lucide-react` symbols (`14px` pills, `16px` toolbars, `20px–24px` orbs/docks) grounded by a subtle drop shadow.

### Component State Matrix

| Component                          | Default                                                                             | Hover                                                          | Active / Focus-Visible                                                                | Disabled / Loading / Error                                                              |
| :--------------------------------- | :---------------------------------------------------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------- |
| **`FrtGelButton` (Aqua / Meadow)** | `.frt-gel-aqua` / `.frt-gel-meadow`, `9999px` pill, curved 50% sheen + caustic glow | `translateY(-1px) scale(1.015)` + `brightness(1.04)` (`180ms`) | `translateY(0.5px) scale(0.975)`; `2px` `--frt-accent-deep` / `--frt-aqua` focus ring | `disabled`: `opacity: 0.5`, pointer none; `loading`: `<FrtLoader>` (`.frt-ripple-spin`) |
| **`FrtGelButton` (Pearl)**         | `.frt-gel-pearl` translucent frosted gel pill, `--frt-ink` label                    | Soft lift (`scale(1.015)`)                                     | Soft press squash (`scale(0.975)`) + focus outline                                    | Full Light & Dark `.dark .frt-gel-pearl` parity                                         |
| **`FrtInput`**                     | `--frt-well-bg`, `1px` `--frt-well-border`, `14px` radius                           | Border brightens to `--frt-accent-deep` / `--frt-aqua`         | Focus glow ring (`2px` `--frt-accent`)                                                | `aria-invalid="true"`, `--frt-err` border + `--frt-err-soft` wash + `role="alert"`      |
| **`FrtPurityGauge`**               | Pill track `--frt-track-bg` filled with `.frt-gel-aqua` / `.frt-gel-meadow`         | —                                                              | Smooth `320ms` `--frt-ease-water` liquid level fill                                   | Stationary under `prefers-reduced-motion`                                               |

### Buoyant Water-Suspension Motion Ladder

| Token               | Duration & Curve                                                    | Optical Purpose                                                              |
| :------------------ | :------------------------------------------------------------------ | :--------------------------------------------------------------------------- |
| `--frt-dur-press`   | `180ms` with `--frt-ease-gel` (`cubic-bezier(0.34, 1.45, 0.64, 1)`) | Tactile gel pill hover lift (`scale(1.015)`) & press squash (`scale(0.975)`) |
| `--frt-dur-glass`   | `320ms` with `--frt-ease-water` (`cubic-bezier(0.22, 1, 0.36, 1)`)  | Aero glass panel focus, tab switches, liquid gauge updates                   |
| `--frt-dur-shimmer` | `680ms` with `--frt-ease-water`                                     | Triggered diagonal glass glare sweep (`.frt-glare-sweep`)                    |
| `--frt-dur-bubble`  | `7200ms ease-in-out infinite`                                       | Gentle floating soap-bubble suspension (`.frt-bubble-float`)                 |

Under `@media (prefers-reduced-motion: reduce)`, `.frt-bubble-float`, `.frt-glare-sweep`, `.frt-droplet-bar`, and `.frt-ripple-spin` halt cleanly (`animation: none`).

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every readable surface, gel button, and semantic indicator is mathematically verified to exceed **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI borders & icons)** across both bright sky Light Mode and bioluminescent Dark Mode:

- **Light Mode (Sky & Meadow `:root`)**:
  - `--frt-ink` (`#082f49`) on `--frt-bg` (`#eef9ff`) = **`12.97:1`** (AAA); `--frt-ink-secondary` (`#0f4c6b`) = **`8.66:1`**; `--frt-ink-muted` (`#1f5c7a`) = **`6.84:1`**.
  - Semantic text on `#eef9ff`: `--frt-ok` (`#047857`) = **`5.13:1`**; `--frt-err` (`#be123c`) = **`5.88:1`**.
  - Solid Gel Buttons (`--frt-ink-on-gel: #ffffff`): `.frt-gel-aqua` center fill `#0369a1` = **`5.93:1`** and `.frt-gel-meadow` center fill `#047857` = **`5.48:1`**, further reinforced by `--frt-gel-text-shadow`.
- **Dark Mode (Ocean Aurora `.dark`)**:
  - `--frt-ink` (`#eef9ff`) on `--frt-bg` (`#061a29`) = **`16.53:1`**; `--frt-ink-secondary` (`#c8ecff`) = **`14.23:1`**; `--frt-ink-muted` (`#8cd4f5`) = **`10.82:1`**.
  - Semantic text on `#061a29`: `--frt-ok` (`#6ee7b7`) = **`11.60:1`**; `--frt-err` (`#fda4af`) = **`9.35:1`**.
- **Critical Gel vs. Glass Polarity Rule**: Never place `--frt-ink-on-gel` (`#ffffff`) over pale `--frt-aqua` (`#22d3ee`), `--frt-meadow` (`#34d399`), or translucent Light `.frt-aero-card` glass — always use `--frt-ink` on Light glass and reserve white text exclusively for calibrated deep-core `.frt-gel-aqua` / `.frt-gel-meadow` buttons and `--frt-hero-band`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** place `#ffffff` (`--frt-ink-on-gel`) text directly over pale cyan (`#22d3ee`), sky cloud (`#eef9ff`), or translucent Light glass — always use `--frt-ink` (`#082f49`) on Light glass and reserve white labels for calibrated `.frt-gel-aqua` / `.frt-gel-meadow` pills with `--frt-gel-text-shadow`.
2. **DO NOT** fake Frutiger Aero with flat single-stop Tailwind gradients — authentic Aero controls require the **two-zone equatorial gradient**, **curved 50% top specular reflection arc (`::before`)**, and **inner bottom caustic bounce glow**.
3. **DO NOT** animate glossy glare sweeps continuously across dense body paragraphs or live purity readouts — trigger `.frt-glare-sweep` sparingly on showcase badges only.
4. **DO NOT** let floating `.frt-bubble` spheres escape container bounds or break `390px` mobile viewports — keep `<FrtBubbleField />` strictly inside `overflow-hidden pointer-events-none` wrappers and put `min-w-0` on every grid child.
5. **DO NOT** allow Simplified Chinese copy to fall back to Songti serif — keep humanist sans stacks (`Plus Jakarta Sans`, `Inter`, `Noto Sans SC`, `PingFang SC`) clean across every screen.
6. **DO NOT** embed copyrighted 2000s stock wallpapers or trademarked Vista / Windows / MSN logos — build clean-room procedural landscapes and `FrtGlossyOrb` marks.
