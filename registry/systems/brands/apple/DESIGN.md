# DESIGN.md — Apple Tri-Register Design System & Liquid Glass (2026 Full-Spec)

> Unofficial clean-room study grounded in **Apple Human Interface Guidelines (`Color`, `Materials`, `Typography`, `SF Symbols`, `Motion`)**, **`apple.com`**, **`apple.com/os/ios/`**, and **`apps.apple.com/cn/iphone/today`**.

---

## 1. Tri-Register Architecture (How Apple Actually Ships Across OS & Web)

Apple does not mix marketing web accents with OS semantic colors, nor does it force Liquid Glass onto solid content lists. Its design language spans **three disciplined registers**:

1. **Apple HIG OS System Layer (iOS 26 / macOS Tahoe)**: Uses official HIG system semantic colors (`--apple-sys-blue: #007aff` light / `#0a84ff` dark, `--apple-grouped-bg: #f2f2f7` / `#000000`, `--apple-grouped-card: #ffffff` / `#1c1c1e`, `--apple-red: #ff3b30` / `#ff453a`, `--apple-orange: #ff9500` / `#ff9f0a`) paired with floating **Liquid Glass** chrome (`Regular` for legible toolbars/sheets, `Clear` + `35%` dimming scrim over bright imagery) and transient droplet toggles/sliders.
2. **Product Showcase Web (`apple.com` & `apple.com/os/ios/`)**: `44px` frosted global bar (`saturate(1.8) blur(20px)`), monumental bold display headlines, flat **`--apple-web-blue: #0071e3`** marketing pill CTAs (zero drop shadows; hover `#0077ed`), floating OS pill selectors, and solid opaque Bento cards (`#f5f5f7` light / `#1c1c1e` dark).
3. **Official Web Apps (`apps.apple.com/cn/iphone/today`)**: Calm `260px` flat sidebar (`#f5f5f7` light / **`#282828`** dark) separated by a `0.5px` keyline (`--apple-store-keyline`), solid System Blue sidebar symbols paired with a subtle neutral selected pill (`rgba(31,31,31,0.075)` light / `rgba(235,235,245,0.1)` dark), full-bleed editorial story cards with `.apple-protection-layer` bottom blur protection, and solid dual-column shelves (`#ffffff` light / **`#2b2b2b`** dark over `#151515` canvas) using quiet tinted `查看 / Get` pills (`.apple-get-tinted`).

---

## 2. Web Liquid Glass Engineering: Snell's Law Physics + Production Fallback

On the Web platform, Apple Liquid Glass combines **physical bezel refraction** with **cross-browser production resilience**:

### A. Procedural Snell's Law Convex Lens (`refraction="snell"` in Chromium)

- **Physics**: Models a smooth convex squircle bezel profile $f(d) = (1 - (1 - d)^4)^{1/4}$ near the container perimeter and solves **Snell–Descartes Law** ($n_1 = 1.0 \to n_2 = 1.5$) along the inward surface normal to compute exact pixel displacement vectors.
- **SVG Filter Chain**: Encodes normalized $(\Delta x, \Delta y)$ into an RG `<canvas>` displacement map (`R = 128 + dx·127`, `G = 128 + dy·127`) and feeds it to `<feDisplacementMap>` (with optional 3-channel RGB scale separation for subtle chromatic dispersion) + `<feGaussianBlur>`, applied via `backdrop-filter: url(#...)`.
- **Caching**: Regenerates the displacement map only when container dimensions, corner radius, or bezel thickness change — keeping drag interactions smooth.

### B. Universal Production Fallback (`apps.apple.com` + Safari / Firefox)

- Because `backdrop-filter: url(#svgFilter)` is currently Chromium-only, `LiquidGlassSurface` automatically falls back on Safari and Firefox to Apple's production multi-layer CSS optics:
  - **`Regular` Glass**: `blur(24px) saturate(1.9) brightness(1.06)` (light) / `brightness(1.12)` (dark) + dual-arc masked `1.25px` specular rim (`::before`).
  - **`Clear` Glass**: `blur(10px) saturate(2.0)` + `35%` dimming scrim (`rgba(0,0,0,0.35)`) over bright photography.
  - **App Store Protection Layer (`.apple-protection-layer`)**: `blur(34px) brightness(0.94) saturate(1.6) contrast(1.08)` with a top-to-bottom alpha mask protecting editorial headlines over vibrant artwork.

---

## 3. Exact Color Layering: HIG System vs. `apple.com` Marketing vs. App Store Web

| Layer & Semantic Token                                                 | Light Mode (`:root`)               | Dark Mode (`.dark`)                 | Provenance / Role                                             |
| :--------------------------------------------------------------------- | :--------------------------------- | :---------------------------------- | :------------------------------------------------------------ |
| **HIG System Blue (`--apple-sys-blue` / `--apple-blue`)**              | `#007aff`                          | `#0a84ff`                           | Official iOS/macOS HIG `systemBlue`                           |
| **HIG System Orange / Red (`--apple-orange` / `--apple-red`)**         | `#ff9500` / `#ff3b30`              | `#ff9f0a` / `#ff453a`               | Official iOS/macOS HIG `systemOrange` & `systemRed`           |
| **HIG Grouped Canvas & Card (`--apple-grouped-bg` / `-card`)**         | `#f2f2f7` / `#ffffff`              | `#000000` / `#1c1c1e`               | Official iOS/macOS grouped Settings polarity                  |
| **`apple.com` Marketing Blue (`--apple-web-blue`)**                    | `#0071e3` (`hover #0077ed`)        | `#0071e3` (`hover #0077ed`)         | Flat marketing pill CTAs on `apple.com`                       |
| **`apple.com` Marketing Orange / Red (`--apple-web-orange` / `-red`)** | `#f56300` / `#e30000`              | `#ff9f0a` / `#ff453a`               | Product showcase accents on `apple.com`                       |
| **App Store Canvas (`--apple-store-bg`)**                              | `#ffffff`                          | `#151515`                           | Live-measured `apps.apple.com` page background (`pageBg`)     |
| **App Store Sidebar (`--apple-store-sidebar`)**                        | `#f5f5f7`                          | `#282828`                           | Live-measured `apps.apple.com` nav sidebar (`navSidebarBG`)   |
| **App Store Shelf Card (`--apple-store-shelf`)**                       | `#ffffff`                          | `#2b2b2b`                           | Live-measured `apps.apple.com` opaque shelf (`opaqueShelfBG`) |
| **App Store Tinted Get Pill**                                          | `rgba(0,64,221,0.065)` / `#0058d0` | `rgba(255,255,255,0.1)` / `#409cff` | Live-measured `.get-button.gray` on `apps.apple.com`          |

---

## 4. Typography, Boundary States & Motion Choreography

- **Font Stack**: Native San Francisco first (`-apple-system, BlinkMacSystemFont, "SF Pro Display"` / `"SF Pro Text"`) falling back cleanly to `"Plus Jakarta Sans"` / `"Inter"` + `"PingFang SC"` / `"Noto Sans SC"` cross-platform, with `"SF Mono"` / `"JetBrains Mono"` for tabular figures. Never use Thin/Ultralight (`100`–`300`) weights.
- **Boundary States**:
  - **Loading**: `<ApplePillButton loading>` embeds `<AppleSpinner>` and sets `aria-busy="true"`; `<AppleSkeleton>` renders `10px`-radius muted placeholders.
  - **Validation Error**: `<AppleTextField error="..." />` applies `.apple-input-error` (`--apple-red` border + soft halo), `aria-invalid`, and crisp HIG red helper text.
  - **Focus Ring**: `.apple-focus:focus-visible` paints a `2px solid var(--apple-focus-ring)` ring.
- **Motion Tokens**:
  - `--apple-dur-get`: `140ms ease-out` (`apps.apple.com` `.get-button`).
  - `--apple-dur-snap`: `150ms cubic-bezier(0.28, 0.11, 0.32, 1)` (`apple.com` pills).
  - `--apple-dur-store`: `180ms cubic-bezier(0.04, 0.04, 0.12, 0.96)` (`apps.apple.com` transform).
  - `--apple-dur-nav`: `240ms cubic-bezier(0.4, 0, 0.6, 1)` (`apple.com` global nav).
  - `--apple-dur-spring`: `420ms` 18-pt `linear()` (`--apple-spring-fluid`).
  - `--apple-dur-sheet`: `520ms cubic-bezier(0.23, 1, 0.32, 1)` (HIG floating sheets).

---

## 5. Anti-Slop Redlines

- **DO NOT** conflate `apple.com` marketing blue (`#0071e3`) with iOS/macOS HIG `systemBlue` (`#007aff` / `#0a84ff`)—reference `--apple-web-blue` for marketing hero CTAs and `--apple-blue` / `--apple-sys-blue` for OS controls.
- **DO NOT** wrap App Store sidebars or content lists in frosted glass boxes or attach fake macOS traffic lights to web apps.
- **DO NOT** spam solid blue CTA buttons on every ranked row—use `.apple-get-tinted` inside solid shelves and `.apple-get-translucent` over artwork.
- **DO NOT** stack glass on glass, confuse `feTurbulence` noise wobble with real Snell's Law refraction, or omit the `35%` dimming scrim over bright daylight photography.
- **DO NOT** include proprietary Apple logos or trademarked app icons.
