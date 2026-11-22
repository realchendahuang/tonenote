# DESIGN.md — Apple Tri-Register Design System & Liquid Glass (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`apps.apple.com/cn/iphone/today`** (538 measured CSS tokens), **`apple.com`**, **`apple.com/os/ios/`**, and **Apple Human Interface Guidelines (`Materials`, `Color`, `Typography`, `SF Symbols`, `Motion`)**.

---

## 1. Tri-Register Architecture (How Apple Actually Ships Across Web & OS)

Apple does not force Liquid Glass onto every surface. Its real design language spans **three disciplined registers**:

1. **Product Showcase Web (`apple.com` & `apple.com/os/ios/`)**: `44px` frosted global bar (`saturate(1.8) blur(20px)`), monumental bold display headlines, flat `#0071e3` `980px`-radius pill CTAs (zero drop shadows), floating OS pill selectors, and solid opaque Bento cards (`#f5f5f7` light / `#1c1c1e` dark).
2. **Official Web Apps (`apps.apple.com/cn/iphone/today`)**: Calm `260px` flat sidebar (`#f5f5f7` light / `#1f1f21` dark) separated by a `0.5px` keyline (`--apple-store-keyline`), **solid System Blue sidebar symbols** paired with a **subtle neutral selected pill** (`rgba(31,31,31,0.075)` light / `rgba(235,235,245,0.1)` dark — never a blinding full-width blue slab), compact `26px/700` page titles and `13–14px` dense UI rows, full-bleed editorial story cards with `.apple-protection-layer` bottom blur protection, and solid dual-column shelves (`#ffffff` light / `#242426` dark on `#151515` canvas) using quiet tinted `查看 / Get` pills (`.apple-get-tinted`).
3. **HIG Liquid Glass Controls (Floating Chrome & Media Overlays)**: Optical lensing surfaces (`Regular` for legible chrome, `Clear` + `35%` dimming scrim over bright imagery) and transient droplet toggles/sliders that refract light strictly above opaque content layers.

---

## 2. Web Liquid Glass Engineering: Snell's Law Physics + Production Fallback

On the Web platform, true Apple Liquid Glass combines **physical bezel refraction** with **cross-browser production resilience**:

### A. Procedural Snell's Law Convex Lens (`refraction="snell"` in Chromium)
- **Physics**: Models a smooth convex squircle bezel profile $f(d) = (1 - (1 - d)^4)^{1/4}$ near the container perimeter and solves **Snell–Descartes Law** ($n_1 = 1.0 \to n_2 = 1.5$) along the inward surface normal to compute exact pixel displacement vectors.
- **SVG Filter Chain**: Encodes normalized $(\Delta x, \Delta y)$ into an RG `<canvas>` displacement map (`R = 128 + dx·127`, `G = 128 + dy·127`) and feeds it to `<feDisplacementMap>` (with optional 3-channel RGB scale separation for subtle optical chromatic dispersion) + `<feGaussianBlur>`, applied via `backdrop-filter: url(#...)`.
- **Caching**: Regenerates the displacement map only when the container's width, height, corner radius, or bezel thickness changes — keeping drag interactions at a smooth 60fps.

### B. Universal Production Fallback (`apps.apple.com` + Safari / Firefox)
- Because `backdrop-filter: url(#svgFilter)` is currently Chromium-only, `LiquidGlassSurface` automatically falls back on Safari and Firefox to Apple's production multi-layer CSS optics:
  - **`Regular` Glass**: `blur(24px) saturate(1.9) brightness(1.06)` (light) / `brightness(1.12)` (dark) + dual-arc masked `1.25px` specular rim (`::before`).
  - **`Clear` Glass**: `blur(10px) saturate(2.0)` + `35%` dimming scrim (`rgba(0,0,0,0.35)`) over bright photography.
  - **App Store Protection Layer (`.apple-protection-layer`)**: Measured verbatim on `apps.apple.com` — `blur(34px) brightness(0.94) saturate(1.6) contrast(1.08)` with a smooth top-to-bottom alpha mask protecting editorial headlines over vibrant artwork.
  - **App Store Translucent Pill (`.apple-get-translucent`)**: `saturate(1.8) blur(10px)` over `rgba(255,255,255,0.25)`.

---

## 3. Exact System Color Palette (Apple Web + App Store + HIG)

| Role | Light Mode | Dark Mode | Source / Usage |
| :--- | :--- | :--- | :--- |
| **Showcase Canvas** | `#ffffff` (`--apple-bg`) | `#000000` | `apple.com` & OLED Settings canvas |
| **App Store Canvas** | `#ffffff` (`--apple-store-bg`) | `#151515` | Measured `--pageBg` on `apps.apple.com` |
| **App Store Sidebar** | `#f5f5f7` (`--apple-store-sidebar`) | `#1f1f21` | `260px` calm flat sidebar (`0.5px` keyline) |
| **App Store Shelf Card** | `#ffffff` (`--apple-store-shelf`) | `#242426` | Ranked list shelves (`--opaqueShelfBG`) |
| **Grouped Settings Card** | `#ffffff` (`--apple-grouped-card`) | `#1c1c1e` | Solid inset rows on `#f5f5f7` / `#000000` |
| **Sidebar Selected Pill** | `rgba(31, 31, 31, 0.075)` | `rgba(235, 235, 245, 0.1)` | Measured `--navSidebarSelectedState` |
| **Tinted Get Pill** | `rgba(0,64,221,0.065)` / `#0058d0` | `rgba(255,255,255,0.1)` / `#409cff` | Measured `.get-button.gray` on `apps.apple.com` |
| **System Blue CTA** | `#0071e3` (`hover #0077ed`) | `#0a84ff` (`hover #409cff`) | Primary pills & active sidebar symbols |
| **10 HIG Semantic Hues** | Blue, Green `#34c759`, Orange `#f56300`, Red `#e30000`, Indigo `#5856d6`, Purple `#af52de`, Pink `#ff2d55`, Teal `#30b0c7`, Cyan `#32ade6`, Yellow `#ffcc00` | Adaptive bright OLED equivalents | System toggles, status icons, app badges |

---

## 4. Typography & Concentric Geometry Rules

- **Font Stack**: Native San Francisco first (`-apple-system, BlinkMacSystemFont, "SF Pro Display"` / `"SF Pro Text"`) falling back cleanly to `"Plus Jakarta Sans"` / `"Inter"` + `"PingFang SC"` / `"Noto Sans SC"` cross-platform, with `"SF Mono"` / `"JetBrains Mono"` for tabular figures.
- **Weights**: Strictly **Regular (`400`)**, **Medium (`500`)**, **Semibold (`600`)**, and **Bold (`700`)**. Never use Thin/Ultralight (`100`–`300`).
- **Two Real Scales**:
  - *Showcase (`apple.com`)*: Hero `44px–64px / 1.06` (`700`, `-0.028em`), Body `17px / 25px` (`400`).
  - *Web App (`apps.apple.com`)*: Page Large Title `26px / 32px` (`700`, `-0.5px`), Section Title `20–22px` (`700`), App Lockup Title `14–15px` (`600`), Dense Body/Metadata `12–13px` (`400`).
- **Concentric Corner Formula**: `R_outer = R_inner + Padding`.

---

## 5. Motion Choreography (Apple.com + App Store + SwiftUI Fluid Springs)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--apple-dur-get` | `140ms ease-out` | Measured `.get-button` background & press settle on `apps.apple.com` |
| `--apple-dur-snap` | `150ms cubic-bezier(0.28, 0.11, 0.32, 1)` | Live `apple.com` OS pill hover & press deceleration |
| `--apple-dur-store` | `180ms cubic-bezier(0.04, 0.04, 0.12, 0.96)` | Measured transform snap curve on `apps.apple.com` |
| `--apple-dur-nav` | `240ms cubic-bezier(0.4, 0, 0.6, 1)` | Live `apple.com` GlobalNav opacity & color transitions |
| `--apple-dur-spring` | `420ms` 18-pt `linear()` (`--apple-spring-fluid`) | Sliding glass segmented pill & transient droplet snap (~5% settle) |
| `--apple-dur-sheet` | `520ms cubic-bezier(0.23, 1, 0.32, 1)` | Live HIG floating sheet & drawer entrance |

- Honor `prefers-reduced-motion: reduce` by collapsing spring displacements into crisp cross-fades.

---

## 6. SF Symbols Semantics & Concentric Squircle Iconography

- **Optical Stroke (`AppleIcon` over `lucide-react`)**: `1.75px` standard (`16px` / `18px`), `1.9px` at `14px` micro nav, `1.6px` at `22px` Control Center tiles, round caps matched to SF Pro Medium.
- **Context-Aware Active Fill**:
  - *App Store Web Sidebar*: Category symbols stay solid System Blue (`--apple-blue`), while selection is signaled by the quiet neutral capsule (`--apple-store-nav-selected`).
  - *Tab Bars & Docks*: Inactive symbols are crisp outlines (`--apple-ink-secondary`); active symbols flip to `fill="currentColor"` in System Blue (`--apple-blue`).
- **Clean-Room Concentric Squircles (`AppleSquircleGlyph`)**: Rounded superellipse proportion tiles (`rounded-[26%]`) with luminous system gradients — zero Apple logos or copyrighted app icons.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** wrap App Store sidebars or content lists in floating frosted glass boxes or slap fake macOS red/yellow/green traffic lights onto web apps.
- **DO NOT** paint sidebar selected rows with blinding `#0071e3` full-width blocks in web store layouts — use Apple's subtle neutral pill (`--apple-store-nav-selected`) + solid blue SF symbols.
- **DO NOT** spam solid `#0071e3` CTA buttons on every list row — use quiet `.apple-get-tinted` pills on solid shelves and `.apple-get-translucent` pills over artwork.
- **DO NOT** confuse random `feTurbulence` noise wobble with real Liquid Glass — use true Snell's Law convex bezel displacement (`refraction="snell"`) with clean CSS `backdrop-filter` fallback.
- **DO NOT** stack glass on glass, apply blur to plain text cards, use Thin/Ultralight weights, or omit the `35%` dark scrim over bright photography.
