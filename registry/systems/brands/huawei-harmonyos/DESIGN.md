# DESIGN.md — HarmonyOS Design System

> Unofficial clean-room open-source study grounded in **Huawei HarmonyOS Design** (`developer.huawei.com/consumer/cn/design/` and `harmonyos.com`). Captures the snowy-gray `#f1f3f5` canvas paired with pure `#ffffff` `24px` continuous superellipse cards in Light Mode, pure OLED `#000000` canvas with `#191a1c` / `#26282b` elevated cards in Dark Mode, signature Cosmic Blue (`#0a59f7` Light / `#317af7` Dark / `#5291ff` Dark Accent Text), Super Device (`超级终端`) spatial orbital hubs, expandable Live View (`实况窗`) capsules, rounded vertical Control Center sliders, and `2x2` / `2x4` Service Widgets (`万能卡片`). Uses clean-room geometric mark `HarmonyRingMark` with zero Huawei petal or official HarmonyOS trademark assets.

---

## 1. Philosophy & Visual Thesis: One as All, All as One

HarmonyOS Design is built around **spatial calm, optical continuity, and seamless multi-device orchestration**. Instead of decorating screens with hard borders or heavy shadows, the system creates visual order through three foundational principles:

1. **Snowy-Gray Ground & Pure Superellipse Islands**: Light interfaces never float white cards directly on white. They rest crisp `#ffffff` `24px` superellipse containers (`--hm-radius-card`) on a calm snowy-gray `#f1f3f5` ground (`--hm-bg-canvas`), while Dark Mode flips to pure OLED `#000000` with `#191a1c` primary cards and `#26282b` elevated modules.
2. **Cosmic Blue Signal Restraint (`#0a59f7` / `#317af7`)**: Cosmic Blue serves as the unambiguous beacon of live connectivity — lighting up active Super Device orbital nodes, connected audio/display beams, active Control Center tiles, primary pill buttons, and switches without overwhelming content cards.
3. **Glanceable Distributed Primitives**: Complex multi-device tasks collapse into tactile, high-density OS modules: **Live View (`实况窗`)** dark capsules for ongoing flights/rides/navigation, **Super Device (`超级终端`)** magnetic rings for one-tap device handoff, **Service Widgets (`万能卡片`)** for direct card-level actions, and rounded vertical sliders for immediate hardware control.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                | Light Mode (`:root` Default)        | Dark Mode (`.dark`)                | System & Surface Role                                              |
| :-------------------------------------------------- | :---------------------------------- | :--------------------------------- | :----------------------------------------------------------------- |
| `--hm-bg` / `--hm-bg-canvas`                        | `#f1f3f5`                           | `#000000`                          | Primary viewport canvas, grouped settings ground, hub backdrop     |
| `--hm-bg-surface` / `--hm-bg-elevated`              | `#ffffff` / `#ffffff`               | `#191a1c` / `#26282b`              | `24px` continuous superellipse cards, widgets, elevated panels     |
| `--hm-bg-subtle` / `--hm-bg-hover`                  | `#e6e9ed` / `#dfe3e8`               | `#26282b` / `#313438`              | Vertical slider wells, inactive tiles, hover states, `.hm-skeleton`|
| `--hm-bg-glass` / `--hm-bg-glass-strong`            | `rgba(255,255,255,0.78)` / `0.92`   | `rgba(25,26,28,0.78)` / `0.90`     | Frosted Control Center layer (`.hm-glass`) and floating sheets     |
| `--hm-bg-capsule` / `--hm-ink-capsule`              | `#181a1c` / `#f2f4f7`               | `#191a1c` / `#f2f4f7`              | Live View (`实况窗`) dark capsule fill and crisp high-contrast ink |
| `--hm-ink` / `--hm-ink-display`                     | `#181a1c` / `#111316`               | `#f2f4f7` / `#ffffff`              | Primary system UI ink & hero display headings                      |
| `--hm-ink-body` / `--hm-ink-secondary`              | `#2b2e33` / `#4a4e56`               | `#dcdfe5` / `#c2c6ce`              | Card body copy, settings values, assistant prose                   |
| `--hm-ink-muted` / `--hm-ink-placeholder`           | `#5a5e66` / `#7a808a`               | `#a6abb2` / `#7a808a`              | AA-calibrated captions & timestamps; placeholder strictly for inputs|
| `--hm-primary` / `--hm-primary-hover`               | `#0a59f7` / `#074cd6`               | `#317af7` / `#4387f9`              | Cosmic Blue primary CTAs, active tiles, connected Super Device hubs|
| `--hm-primary-active` / `--hm-primary-fg`           | `#0640b8` / `#ffffff`               | `#246be5` / `#ffffff`              | Pressed primary state & crisp pure white foreground                |
| `--hm-primary-text` / `--hm-primary-border`         | `#0a59f7` / `#adc8fc`               | `#5291ff` / `#2e5499`              | Interactive links, active labels, selected widget rings            |
| `--hm-primary-soft` / `--hm-primary-soft-hover`     | `#e6effe` / `#d6e5fe`               | `#14233f` / `#1b3056`              | Soft Cosmic Blue pill tint & highlighted orbital chip backdrop     |
| `--hm-orbit-glow` / `--hm-orbit-ring`               | `rgba(10,89,247,0.16)` / `0.24`     | `rgba(49,122,247,0.24)` / `0.30`   | Super Device concentric orbital rings and active connection aura   |
| `--hm-success` / `--hm-success-soft` / `-ink`       | `#22a06b` / `#e3f6ee` / `#14724a`   | `#34c786` / `#112c20` / `#5ce0a3`  | Battery healthy state, active sync badge, verified device trust    |
| `--hm-warning` / `--hm-warning-soft` / `-ink`       | `#d97706` / `#fef3c7` / `#9a4e05`   | `#f59e0b` / `#2e210b` / `#fbbf24`  | Boarding call alerts, roaming notices, bandwidth throttling        |
| `--hm-danger` / `--hm-danger-soft` / `-ink`         | `#e84026` / `#fdece9` / `#c12912`   | `#f2604b` / `#381713` / `#fca599`  | Validation errors (`.hm-input-error`), disconnect/sign-out actions |
| `--hm-border` / `--hm-border-subtle` / `-strong`    | `rgba(24,26,28,0.08)` / `0.05` / `0.16` | `rgba(255,255,255,0.09)` / `0.05` / `0.18` | Hairline grouped list dividers and card boundaries        |
| `--hm-border-focus` / `--hm-border-danger`          | `#0a59f7` / `rgba(232,64,38,0.45)`  | `#5291ff` / `rgba(242,96,75,0.48)` | Active focus perimeter & invalid field indicator                   |
| `--hm-horizon-top` / `--hm-horizon-side`            | Soft Cosmic Blue atmospheric aura   | Deep OLED Cosmic Blue horizon aura | `.hm-horizon` top ambient backdrop                                 |

---

## 3. Typography & HarmonyOS Sans Geometry

- **Display & UI Stack (`--hm-font-display`, `--hm-font-sans`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — captures the open, balanced geometric legibility of HarmonyOS Sans across Chinese and Latin UI labels.
- **Telemetry & Countdown Stack (`--hm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` paired with `.hm-tabular` for Live View countdowns, gate numbers, transfer speeds, and slider percentages.

| Typographic Role             | Token / Class                     | Size / Leading       | Weight & Tracking   | Usage                                                            |
| :--------------------------- | :-------------------------------- | :------------------- | :------------------ | :--------------------------------------------------------------- |
| **System Hero Headline**     | `--hm-font-display`               | `32px–44px` / `1.16` | `700`, `-0.025em`   | Overview hero titles and Super Device stage headings             |
| **Section / Card Title**     | `--hm-font-sans`                  | `18px–22px` / `1.3`  | `600`, `-0.015em`   | Grouped settings page titles, Service Widget headers             |
| **Grouped Row & Body Copy**  | `--hm-font-sans`                  | `14px–15px` / `1.55` | `500` / `400`, `0`  | Settings list labels, assistant dialogue, device subtitles       |
| **Live View & Pill Labels**  | `--hm-font-sans`                  | `12px–13px` / `1.35` | `500`, `0.01em`     | Live View capsule text, status pills, quick control badges       |
| **Numeric Telemetry**        | `--hm-font-mono` + `.hm-tabular`  | `12px–14px` / `1.4`  | `500`, `tabular`    | Slider %, flight ETA, audio bitrate, battery level               |

---

## 4. Layout Rhythm, Superellipse Geometry & Motion

1. **Continuous Curvature Scale**:
   - `--hm-radius-xs` (`8px`): tiny keycaps and inline chips.
   - `--hm-radius-sm` (`12px`): input fields and compact list buttons.
   - `--hm-radius-md` (`16px`): Control Center quick toggles and icon containers.
   - `--hm-radius-lg` (`20px`): vertical brightness/volume slider wells and inner Service Widget tiles.
   - `--hm-radius-card` (`24px`): flagship continuous superellipse cards, grouped settings containers, and `2x2` / `2x4` Service Widgets.
   - `--hm-radius-pill` (`9999px`): Live View capsules, primary buttons, switches, and Super Device circular device nodes.
2. **Elevation Restraint**: Light cards rely on luminance separation (`#ffffff` over `#f1f3f5`) plus whisper-soft `--hm-shadow-card` (`0 2px 12px rgba(24,26,28,0.04)`). Floating Live View overlays and Control Center sheets step up to `--hm-shadow-float` and `.hm-glass`.
3. **Gravitational Spring Motion**:
   - `--hm-dur-fast` (`150ms`) with `--hm-ease-spring` (`cubic-bezier(0.2, 0.9, 0.2, 1)`): tactile tile press (`scale(0.968)`), switch thumb glide.
   - `--hm-dur-base` (`240ms`): Live View capsule expansion (`.hm-capsule-expand`), slider track interpolation, focus ring (`--hm-shadow-focus`).
   - `--hm-dur-orbit` (`380ms`): Super Device magnetic docking animation with `--hm-shadow-orbit` and gentle `.hm-orbit-pulse` (`2.2s`).
   - All motion collapses cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 5. Canonical Primitives & Interactive States

Core reusable components in `primitives.tsx`: `HarmonyRingMark`, `HmIcon`, `HmButton`, `HmCard`, `HmLiveCapsule`, `HmVerticalSlider`, `HmServiceWidget`, `HmSwitch`, `HmTextField`, `HmBadge`, `HmSpinner`, `HmSkeleton`.

| Component                 | Default                                              | Hover / Pressed                              | Focus / Active                                            | Disabled / Error                                             |
| :------------------------ | :--------------------------------------------------- | :------------------------------------------- | :-------------------------------------------------------- | :----------------------------------------------------------- |
| **`HmButton` (`primary`)**| `--hm-primary` fill, `--hm-primary-fg`, pill/sm      | `--hm-primary-hover`, `scale(0.968)`         | `--hm-shadow-focus` outline ring                          | `opacity: 0.45`, `loading` renders `<HmSpinner>`             |
| **`HmLiveCapsule`**       | `--hm-bg-capsule` pill, live dot + short telemetry   | Subtle scale & border lift                   | Expands smoothly (`.hm-capsule-expand`) to rich Live Card | Respects `aria-expanded` & keyboard Enter/Space toggle       |
| **`HmVerticalSlider`**    | `--hm-bg-subtle` `20px` track, `--hm-bg-surface` fill| Pointer/keyboard vertical scrub              | `--hm-primary` accent icon + live percentage readout      | `role="slider"`, `aria-valuemin/max/now`, arrow-key support  |
| **`HmTextField`**         | `--hm-bg-subtle` well, `1px` `--hm-border`           | Tightens border to `--hm-border-strong`      | `.hm-focus-ring`: `--hm-border-focus` + `--hm-shadow-focus`| `.hm-input-error`: `--hm-danger` + `--hm-shadow-danger` + `role="alert"` |

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every primary foreground/surface pairing is verified against **WCAG 2.1 AA (`>= 4.5:1` body text, `>= 3.0:1` UI components)** across both Light and Dark polarities:

- **Light Mode (`:root`)**:
  - `--hm-ink` (`#181a1c`) on `--hm-bg` (`#f1f3f5`) = **`15.49:1`** (AAA); on `--hm-bg-surface` (`#ffffff`) = **`17.34:1`** (AAA).
  - `--hm-ink-muted` (`#5a5e66`) on `--hm-bg` (`#f1f3f5`) = **`5.76:1`** (AA); on `--hm-bg-surface` (`#ffffff`) = **`6.45:1`** (AA).
  - `--hm-primary-fg` (`#ffffff`) on `--hm-primary` (`#0a59f7`) = **`5.55:1`** (AA); `--hm-primary-text` (`#0a59f7`) on `--hm-bg-surface` (`#ffffff`) = **`5.55:1`** (AA).
- **Dark Mode (`.dark`)**:
  - `--hm-ink` (`#f2f4f7`) on `--hm-bg` (`#000000`) = **`19.06:1`** (AAA); on `--hm-bg-surface` (`#191a1c`) = **`15.69:1`** (AAA); on `--hm-bg-elevated` (`#26282b`) = **`13.38:1`** (AAA).
  - `--hm-ink-muted` (`#a6abb2`) on `--hm-bg` (`#000000`) = **`9.08:1`** (AAA); on `--hm-bg-surface` (`#191a1c`) = **`7.47:1`** (AAA).
  - `--hm-primary-fg` (`#ffffff`) on `--hm-primary` (`#317af7`) = **`4.01:1`** (passes UI control contrast `>= 3.0:1`); `--hm-primary-text` (`#5291ff`) on `--hm-bg-surface` (`#191a1c`) = **`5.82:1`** (AA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** put white cards on a pure white `#ffffff` background in Light Mode — HarmonyOS relies on `#f1f3f5` snowy-gray canvas contrast behind `24px` `#ffffff` continuous superellipse cards.
2. **DO NOT** replace OLED `#000000` dark canvas with muddy warm browns or neon cyberpunk purple gradients — keep Dark Mode crisp (`#000000` → `#191a1c` → `#26282b`) with focused Cosmic Blue signals (`#317af7` / `#5291ff`).
3. **DO NOT** use sharp `2px–4px` boxy corners on system cards, widgets, or grouped settings — respect `--hm-radius-card` (`24px`) for top-level cards and `--hm-radius-lg` (`20px`) for Control Center sliders.
4. **DO NOT** use `--hm-ink-placeholder` (`#7a808a`) for readable captions, device status, or timestamps — always use `--hm-ink-muted` or `--hm-ink-secondary`.
5. **DO NOT** hardcode light-mode hex literals inside components — always bind semantic `--hm-*` tokens so Dark Mode flips seamlessly.
6. **DO NOT** copy Huawei's proprietary petal trademark or official HarmonyOS wordmark SVGs — use `HarmonyRingMark` or the host product's own geometric mark.
7. **DO NOT** cram unformatted raw Markdown markers or technical audit jargon into rendered UI screens; keep all visible labels crisp, idiomatic, and user-facing.
