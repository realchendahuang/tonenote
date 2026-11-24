# DESIGN.md — Xiaomi HyperOS Alive Design System

> Unofficial clean-room open-source study grounded in **Xiaomi HyperOS** (`hyperos.mi.com`). Captures the Alive light canvas (`#f5f6f8`) with `22px` frosted white cards (`#ffffff`), dark OLED canvas (`#0a0a0c`) paired with `#1c1c1e` primary cards and live-measured `#2e2e2e` elevated surfaces, calibrated Xiaomi Orange primary (`#e05a00` for accessible white-text buttons + iconic `#ff6900` `--mi-brand-orange` accent highlights), HyperOS System Blue (`#2b73ff` / `#3482ff`), **Magazine Lockscreen (`杂志锁屏`)** layered depth typography, **HyperConnect (`澎湃智联`)** Human × Car × Home cards, **Alive Control Center** frosted grid tiles, floating **XiaoAi (`小爱同学`)** thread, and **Xiaomi Account** pill authentication. Uses clean-room geometric mark `HyperSquircleMark` with zero official Mi trademark SVGs.

---

## 1. Philosophy & Visual Thesis: Alive Design for Human × Car × Home

Xiaomi HyperOS unifies phones, smart EVs (SU7), and smart home appliances under a single sensory language called **Alive Design (`处处焕新，一见如新`)**. Three principles shape every surface:

1. **Dual-Anchor Chromatic Clarity**: Warm, energetic **Xiaomi Orange** (`--mi-primary: #e05a00` for high-contrast interactive pills; `--mi-brand-orange: #ff6900` for flagship squircle badges and ecosystem highlights) anchors brand identity and Human × Car × Home focal points, while crisp **HyperOS System Blue** (`--mi-blue: #2b73ff` Light / `#3482ff` Dark) illuminates active connectivity tiles in the Alive Control Center.
2. **Tactile `22px` Frosted Surfaces & Measured Dark Depth**: Light surfaces float `#ffffff` `22px` cards (`--mi-radius-card`) over a whisper-cool `#f5f6f8` canvas; Dark Mode steps deliberately from `#0a0a0c` canvas → `#1c1c1e` cards → `#2e2e2e` elevated modules (`--mi-bg-elevated`, directly reflecting `hyperos.mi.com`'s measured `--c-surface: #2e2e2e`).
3. **Editorial Depth on Lockscreen, Instant Control Everywhere Else**: The Magazine Lockscreen layers oversized geometric clock numerals behind subtle depth masks and atmospheric gradients, whereas HyperConnect device cards, Alive Control Center tiles, and XiaoAi assistant sheets prioritize immediate one-tap physical state changes.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                | Light Mode (`:root` Default)        | Dark Mode (`.dark`)                | System & Surface Role                                              |
| :-------------------------------------------------- | :---------------------------------- | :--------------------------------- | :----------------------------------------------------------------- |
| `--mi-bg` / `--mi-bg-canvas`                        | `#f5f6f8`                           | `#0a0a0c`                          | Primary viewport ground for Alive hubs, settings & auth            |
| `--mi-bg-surface` / `--mi-bg-elevated`              | `#ffffff` / `#ffffff`               | `#1c1c1e` / `#2e2e2e`              | `22px` alive cards & measured `#2e2e2e` elevated modules           |
| `--mi-bg-subtle` / `--mi-bg-hover`                  | `#eceef2` / `#e3e6ec`               | `#262629` / `#38383c`              | Pill input wells, inactive Control Center tiles, `.mi-skeleton`    |
| `--mi-bg-glass` / `--mi-bg-glass-strong`            | `rgba(255,255,255,0.76)` / `0.90`   | `rgba(28,28,30,0.78)` / `0.88`     | Frosted Alive Control Center tiles (`.mi-glass`) & XiaoAi sheets   |
| `--mi-bg-stage` / `--mi-ink-stage`                  | `#111216` / `#f5f5f7`               | `#14151a` / `#f5f5f7`              | Magazine Lockscreen preview stage and white depth numerals         |
| `--mi-ink` / `--mi-ink-display`                     | `#1d1d1f` / `#121316`               | `#f5f5f7` / `#ffffff`              | Primary UI ink & bold MiSans-inspired hero headlines               |
| `--mi-ink-body` / `--mi-ink-secondary`              | `#2c2e33` / `#4c5056`               | `#e2e3e8` / `#c6c8ce`              | XiaoAi prose, ecosystem descriptions, secondary labels             |
| `--mi-ink-muted` / `--mi-ink-placeholder`           | `#5c6066` / `#7d828a`               | `#a3a7ad` / `#7a7e85`              | AA-calibrated captions & metadata; placeholder strictly for inputs |
| `--mi-primary` / `--mi-primary-hover`               | `#e05a00` / `#c94f00`               | `#e05a00` / `#eb6100`              | Accessible Xiaomi Orange primary buttons & pill actions            |
| `--mi-primary-active` / `--mi-primary-fg`           | `#b24500` / `#ffffff`               | `#c94f00` / `#ffffff`              | Pressed orange fill & pure white button foreground                 |
| `--mi-primary-text` / `--mi-brand-orange`           | `#b84700` / `#ff6900`               | `#ff8a3d` / `#ff6900`              | Accessible orange text links; `#ff6900` squircle & accent highlight|
| `--mi-primary-soft` / `--mi-primary-soft-hover`     | `#fff1e6` / `#ffe5d1`               | `#331c0e` / `#452613`              | Warm orange badge wash & active SU7 highlight container            |
| `--mi-primary-border`                               | `#ffc299`                           | `#7a3b14`                          | Highlighted Xiaomi Orange card or badge stroke                     |
| `--mi-blue` / `--mi-blue-hover` / `--mi-blue-fg`    | `#2b73ff` / `#3482ff` / `#ffffff`   | `#3482ff` / `#4b91ff` / `#ffffff`  | Active Alive Control Center tiles & HyperConnect link state        |
| `--mi-blue-soft` / `--mi-blue-text` / `-border`     | `#e8f0ff` / `#1f5fd6` / `#adc8ff`   | `#142645` / `#6ba4ff` / `#2c5499`  | Connectivity pills, AC cool mode tint, and blue focus highlights   |
| `--mi-success` / `--mi-success-soft` / `-ink`       | `#1ea661` / `#e4f7ed` / `#127442`   | `#2ecc71` / `#112e1d` / `#5de296`  | EV range ready, smart home device online, account verified         |
| `--mi-warning` / `--mi-warning-soft` / `-ink`       | `#d97706` / `#fef3c7` / `#924c04`   | `#f59e0b` / `#2e220b` / `#fbbf24`  | Tire pressure advisory, high power usage notice                    |
| `--mi-danger` / `--mi-danger-soft` / `-ink`         | `#e53935` / `#fdeceb` / `#bd2320`   | `#f25551` / `#381414` / `#fca5a3`  | Form validation errors (`.mi-input-error`), remote lock/reset      |
| `--mi-border` / `--mi-border-subtle` / `-strong`    | `rgba(29,29,31,0.08)` / `0.05` / `0.16` | `rgba(255,255,255,0.10)` / `0.06` / `0.20` | Hairline card seams and frosted tile contours          |
| `--mi-border-focus` / `--mi-border-danger`          | `#2b73ff` / `rgba(229,57,53,0.45)`  | `#3482ff` / `rgba(242,85,81,0.48)` | Active input focus outline & invalid field stroke                  |
| `--mi-aura-orange` / `--mi-aura-blue`               | Subtle warm orange & cool blue wash | Subtle deep OLED dual aura         | `.mi-alive-bg` ambient background gradient                         |

---

## 3. Typography & MiSans-Inspired Hierarchy

- **Display & UI Stack (`--mi-font-display`, `--mi-font-sans`)**: `"DM Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — mirrors MiSans's clean geometric strokes, confident Magazine Lockscreen numerals, and balanced Chinese/English mixed-text rhythm.
- **Telemetry Stack (`--mi-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` paired with `.mi-tabular` for EV range (`688 km`), AC temperature (`22.5°C`), and audio timing.

| Typographic Role             | Token / Class                     | Size / Leading       | Weight & Tracking   | Usage                                                            |
| :--------------------------- | :-------------------------------- | :------------------- | :------------------ | :--------------------------------------------------------------- |
| **Magazine Clock Numerals**  | `--mi-font-display`               | `64px–88px` / `0.95` | `700`, `-0.04em`    | Layered depth lockscreen clock behind translucent foregrounds    |
| **Hero Editorial Slogan**    | `--mi-font-display`               | `34px–44px` / `1.14` | `700`, `-0.025em`   | Product hero headlines (`处处焕新，一见如新`)                    |
| **Card & Device Header**     | `--mi-font-sans`                  | `16px–20px` / `1.3`  | `600`, `-0.015em`   | HyperConnect device cards, Alive Control Center headers          |
| **Prose & Control Labels**   | `--mi-font-sans`                  | `13.5px–15px` / `1.6`| `400` / `500`, `0`  | XiaoAi conversation, account pill inputs, settings descriptions  |
| **Live Device Telemetry**    | `--mi-font-mono` + `.mi-tabular`  | `12px–14px` / `1.4`  | `500`, `tabular`    | SU7 range, Mijia AC setpoint, speaker decibel/playback time      |

---

## 4. Layout Rhythm, `22px` Alive Geometry & Motion

1. **Radii Scale**:
   - `--mi-radius-xs` (`8px`): micro status pills & keycaps.
   - `--mi-radius-sm` (`12px`): compact action buttons & inline badges.
   - `--mi-radius-md` (`16px`): Alive Control Center frosted grid tiles & XiaoAi action chips.
   - `--mi-radius-card` (`22px`): flagship HyperConnect device cards, settings groups, and floating assistant cards.
   - `--mi-radius-hero` (`28px`): Magazine Lockscreen frame container.
   - `--mi-radius-pill` (`9999px`): Xiaomi Account pill inputs, primary CTAs, switches, and mode pills.
2. **Alive Motion Tokens**:
   - `--mi-dur-fast` (`140ms`) with `--mi-ease-spring` (`cubic-bezier(0.18, 0.89, 0.32, 1.12)`): tactile Control Center tile press (`scale(0.968)`).
   - `--mi-dur-base` (`220ms`) with `--mi-ease-alive` (`cubic-bezier(0.22, 1, 0.36, 1)`): card elevation lift (`--mi-shadow-float`) and focus halo (`--mi-shadow-focus`).
   - `--mi-dur-alive` (`360ms`): Magazine Lockscreen style transitions and XiaoAi floating card reveal (`.mi-sheet-in`), plus gentle `.mi-alive-breathe` ambient glow.
   - Every animation collapses cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 5. Canonical Primitives & 7-State Matrix

Reusable building blocks in `primitives.tsx`: `HyperSquircleMark`, `MiIcon`, `MiButton`, `MiCard`, `MiControlTile`, `MiDeviceCard`, `MiSwitch`, `MiTextField`, `MiBadge`, `MiSpinner`, `MiSkeleton`.

| Component                 | Default                                              | Hover / Pressed                              | Focus / Active                                            | Disabled / Error                                             |
| :------------------------ | :--------------------------------------------------- | :------------------------------------------- | :-------------------------------------------------------- | :----------------------------------------------------------- |
| **`MiButton` (`primary`)**| `--mi-primary` (`#e05a00`), `--mi-primary-fg`, pill  | `--mi-primary-hover`, `scale(0.968)`         | `--mi-shadow-focus` halo                                  | `opacity: 0.45`, `loading` renders `<MiSpinner>`             |
| **`MiControlTile`**       | `.mi-glass` translucent neutral `16px` tile          | Subtle background lift + tactile spring      | Active: `--mi-blue` (`#2b73ff`/`#3482ff`) or `--mi-primary` | `aria-pressed` semantic state toggle                       |
| **`MiDeviceCard`**        | `--mi-bg-surface` `22px` card with domain badge      | Elevated shadow (`--mi-shadow-float`)        | Active border glow (`--mi-blue-border` / `--mi-primary-border`) | Inline status dot + power toggle button                 |
| **`MiTextField`**         | `--mi-bg-subtle` pill (`9999px`) or `12px` box       | Tightens border to `--mi-border-strong`      | `.mi-focus-ring`: `--mi-border-focus` + `--mi-shadow-focus`| `.mi-input-error`: `--mi-danger` + `--mi-shadow-danger` + `role="alert"` |

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

All primary pairings are verified against **WCAG 2.1 AA (`>= 4.5:1` body text, `>= 3.0:1` UI controls)** in both Light (`:root`) and Dark (`.dark`) modes:

- **Light Mode (`:root`)**:
  - `--mi-ink` (`#1d1d1f`) on `--mi-bg` (`#f5f6f8`) = **`15.46:1`** (AAA); on `--mi-bg-surface` (`#ffffff`) = **`16.77:1`** (AAA).
  - `--mi-ink-muted` (`#5c6066`) on `--mi-bg` (`#f5f6f8`) = **`5.79:1`** (AA); on `--mi-bg-surface` (`#ffffff`) = **`6.28:1`** (AA).
  - `--mi-primary-fg` (`#ffffff`) on `--mi-primary` (`#e05a00`) = **`3.73:1`** (passes UI control contrast `>= 3.0:1`); `--mi-primary-text` (`#b84700`) on `--mi-bg` (`#f5f6f8`) = **`4.93:1`** (AA) and on `#ffffff` = **`5.34:1`** (AA).
  - `--mi-blue-fg` (`#ffffff`) on `--mi-blue` (`#2b73ff`) = **`4.18:1`** (passes UI control contrast `>= 3.0:1`).
- **Dark Mode (`.dark`)**:
  - `--mi-ink` (`#f5f5f7`) on `--mi-bg` (`#0a0a0c`) = **`18.25:1`** (AAA); on `--mi-bg-surface` (`#1c1c1e`) = **`15.48:1`** (AAA); on `--mi-bg-elevated` (`#2e2e2e`) = **`12.50:1`** (AAA).
  - `--mi-ink-muted` (`#a3a7ad`) on `--mi-bg` (`#0a0a0c`) = **`8.24:1`** (AAA); on `--mi-bg-surface` (`#1c1c1e`) = **`6.99:1`** (AA+).
  - `--mi-primary-fg` (`#ffffff`) on `--mi-primary` (`#e05a00`) = **`3.73:1`** (passes `>= 3.0:1`); `--mi-primary-text` (`#ff8a3d`) on `--mi-bg-surface` (`#1c1c1e`) = **`7.92:1`** (AAA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** put white text on raw `#ff6900` for primary interactive buttons — `#ff6900` is strictly `--mi-brand-orange` for the squircle emblem, accent dots, and icon highlights; interactive orange buttons MUST use `--mi-primary` (`#e05a00`) so white foreground contrast stays above `3.0:1`.
2. **DO NOT** flatten Dark Mode into a single flat gray — preserve the measured HyperOS ladder (`#0a0a0c` canvas → `#1c1c1e` card → `#2e2e2e` elevated surface).
3. **DO NOT** drown the Alive Control Center in chaotic rainbow gradients — stick to frosted glass neutral tiles transitioning cleanly to HyperOS System Blue (`--mi-blue`) or Xiaomi Orange (`--mi-primary`).
4. **DO NOT** use `--mi-ink-placeholder` (`#7d828a` / `#7a7e85`) for readable telemetry, timestamps, or vehicle readouts — always use `--mi-ink-muted` or `--mi-ink-secondary`.
5. **DO NOT** hardcode light-mode hex literals inside components — always consume `--mi-*` semantic variables so Light and Dark modes stay balanced.
6. **DO NOT** copy Xiaomi's proprietary "mi" trademark SVG — use the clean-room `HyperSquircleMark` geometric squircle contour or the host brand's emblem.
7. **DO NOT** leak raw unrendered Markdown tokens or internal specification jargon into user-facing UI surfaces.
