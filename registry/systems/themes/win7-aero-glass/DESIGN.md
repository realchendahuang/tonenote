# DESIGN.md — Win7 Aero Glass (`win7-aero-glass`)

> Architectural desktop glass design system inspired by **2009 Windows 7 Aero Glass Desktop Window Manager chrome** and the open-source **`khang-nd/7.css`** preservation project — crafted for bilingual (`zh` / `en`) translucent desktop shells, Libraries explorers, Windows Media players, desktop gadgets, UAC elevation dialogs, and Window Color personalization under the fictional identity **PrismGlass 7** (凌镜视窗 7).

---

## 1. Philosophy & Visual Thesis: Architectural Frosted Chrome & Specular Glass Precision

Windows 7 Aero Glass represents the zenith of **functional architectural translucency** in desktop operating systems. Unlike organic eco-art themes with floating soap bubbles (`frutiger-aero`) or opaque cobalt-and-beige plastic bevels (`winxp-luna`), Aero Glass treats every window frame as a **machined sheet of refractive architectural glass** suspended over a deep Sky-Aurora desktop:

1. **Curved Specular Titlebars & Diagonal-Glint Glass Frames (`.w7a-glass-window`, `.w7a-glass-titlebar`)**: Every window opens inside a crisp `7px`-rounded glass frame (`--w7a-radius-window`) composed of layered optical highlights: translucent sky-ice tint (`--w7a-glass-frame`), diagonal specular reflection streaks (`--w7a-glass-glint`), a curved top-half titlebar specular highlight band (`--w7a-glass-specular`), a razor-sharp `1px` inner white highlight rim (`--w7a-glass-inner-rim`), and a dark hairline perimeter (`--w7a-glass-border`) backed by `backdrop-filter: blur(12px)`.
2. **Top-Anchored Joined Caption Cluster with Glowing Ruby Close Button**: Rather than three isolated squares, Minimize, Maximize, and Close interlock flush along the top-right bevel of the glass frame as one cohesive metallic-glass capsule. The Close button (`--w7a-close-bg`) sits noticeably wider, rendered in deep split-gloss ruby crimson (`#c92a22`) that blooms with a radiant crimson hover aura (`--w7a-close-glow`).
3. **Crisp Opaque Client Well Inside Translucent Chrome (`.w7a-client-pane`)**: Aero Glass never sacrifices legibility by pouring blur beneath dense tables or documents. The outer shell refracts the wallpaper while the inner workspace snaps to an opaque, razor-sharp client canvas (`--w7a-bg-client`) framed by a subtle inner bevel (`--w7a-rule-strong`), topped by a cool metallic Explorer Command Bar (`--w7a-cmdbar-bg`).
4. **Split-Horizon Push Controls, Emerald Shimmer Progress & Raised Start Orb**: Push buttons (`--w7a-btn-bg`) split cleanly at `48%/52%` height from frosted white above to cool silver-blue below, warming into icy sky luminescence (`--w7a-btn-hover`) on pointer hover. Active operations drive an emerald progress bar (`--w7a-emerald`) crossed by a calm sweeping white specular highlight (`w7a-progress-sheen`), while the smoked Superbar (`.w7a-superbar`) hosts a slightly raised luminous Start Orb (`.w7a-start-orb`), hover Aero Peek thumbnail cards, and a right-edge Show Desktop glass sliver.
5. **Daylit Sky-Aurora Light × Midnight Slate Dark**: Switching to `.dark` faithfully mirrors Windows 7's iconic **Slate / Twilight Glass** personalization theme — smoked midnight sapphire frames with soft moonlight streaks, dark slate client wells (`#172333`), and glowing ice-cyan focus rims (`#68c4ff`) while preserving the iconic ruby close button.

---

## 2. Color & Surface Hierarchy (Daylit Sky Glass vs Midnight Slate Glass)

Every surface, ink tier, glass border, and semantic status token in `tokens.css` is calibrated for **>= 4.5:1 WCAG 2.1 AA contrast** across both Daylit Sky Glass (`:root`) and Midnight Slate Glass (`.dark`).

| Token (`tokens.css`)      | Light Mode (`:root` — Sky Aurora) | Dark Mode (`.dark` — Midnight Slate) | Desktop Glass & Surface Role                               |
| :------------------------ | :-------------------------------- | :----------------------------------- | :--------------------------------------------------------- |
| `--w7a-bg`                | `#dbe9f6`                         | `#0b121c`                            | Outer desktop page backdrop beneath glass stages           |
| `--w7a-bg-surface`        | `#eef4fa`                         | `#121c29`                            | Explorer sidebar panes, details footers, recessed strips   |
| `--w7a-bg-client`         | `#ffffff`                         | `#172333`                            | Crisp opaque window interior, file lists, dialog bodies    |
| `--w7a-bg-sunken`         | `#f5f8fc`                         | `#0f1722`                            | Input wells, progress tracks, search fields, preview wells |
| `--w7a-aurora-top`        | `#1a66b3`                         | `#07192d`                            | Upper desktop aurora wallpaper band                        |
| `--w7a-aurora-mid`        | `#3a92d8`                         | `#103252`                            | Luminous central aurora ribbon sweep                       |
| `--w7a-aurora-low`        | `#174c8c`                         | `#061321`                            | Lower desktop horizon behind smoked glass Superbar         |
| `--w7a-glass-frame`       | `rgba(154, 202, 240, 0.76)`       | `rgba(24, 42, 64, 0.84)`             | Translucent outer DWM glass border frame                   |
| `--w7a-glass-frame-solid` | `#b7d7f2`                         | `#1c314a`                            | Non-blur fallback & solid tint reference for glass chrome  |
| `--w7a-glass-specular`    | `radial-gradient(...)`            | `radial-gradient(...)`               | Curved top-half specular reflection band across titlebars  |
| `--w7a-glass-border`      | `#2f5f8c`                         | `#4d78a6`                            | Outer 1px refractive glass perimeter hairline              |
| `--w7a-glass-inner-rim`   | `rgba(255, 255, 255, 0.86)`       | `rgba(186, 224, 255, 0.36)`          | Crisp inner specular highlight edge around glass frame     |
| `--w7a-title-ink`         | `#0c1d30`                         | `#f0f7ff`                            | Window title caption ink anchored by `--w7a-title-halo`    |
| `--w7a-ink`               | `#111c29`                         | `#edf5ff`                            | Primary headings, Explorer filenames, form labels          |
| `--w7a-ink-secondary`     | `#2c3e52`                         | `#c5d6ea`                            | Dialog descriptions, metadata columns, gadget copy         |
| `--w7a-ink-muted`         | `#495d72`                         | `#93adc9`                            | Secondary hints, byte counts, breadcrumb separators        |
| `--w7a-accent`            | `#0c5ea8`                         | `#5cbfff`                            | Primary Aero azure borders, selected rows, focus rings     |
| `--w7a-accent-text`       | `#0a5296`                         | `#7ccdff`                            | High-contrast azure text, links, active breadcrumbs        |
| `--w7a-accent-soft`       | `#e2f1fc`                         | `#142f4a`                            | Soft selection wash, active badge surfaces                 |
| `--w7a-emerald`           | `#0b7a38`                         | `#34d67c`                            | Luminous progress bar fill & healthy drive bars            |
| `--w7a-emerald-text`      | `#09662f`                         | `#6ee8a4`                            | Verified status text & transfer completion readouts        |
| `--w7a-amber`             | `#a85600`                         | `#f5ae42`                            | Caution borders, sticky notes, paused progress accents     |
| `--w7a-amber-text`        | `#8a4600`                         | `#fbc670`                            | Warning labels, star ratings, sticky note headings         |
| `--w7a-ruby`              | `#c42318`                         | `#f56c63`                            | Ruby close accent, low-space drive bar, invalid outlines   |
| `--w7a-ruby-text`         | `#a11910`                         | `#ff9c94`                            | Accessible error alerts (`role="alert"`) on client panes   |
| `--w7a-rule`              | `#c5d4e4`                         | `#2c4057`                            | Subtle table rows, toolbar dividers, card hairlines        |
| `--w7a-rule-strong`       | `#89a3bd`                         | `#496787`                            | Client-well perimeter borders & recessed input frames      |
| `--w7a-focus`             | `#0c5ea8`                         | `#68c4ff`                            | Keyboard `focus-visible` ring across all controls          |

---

## 3. Typography & CJK Discipline

Aero Glass popularized crisp humanist UI typography engineered for ClearType subpixel rendering — open apertures, neutral vertical stems, and effortless density inside multi-column Explorer windows:

- **UI & Window Chrome Stack (`--w7a-font-ui`)**: `"Inter", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — captures the balanced humanist legibility of 2009 desktop glass UIs while keeping Simplified Chinese captions, Explorer folder trees, and dialog copy razor-sharp.
- **Telemetry & Path Mono (`--w7a-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — aligns `Libraries\Pictures\`, drive capacities, system tray clocks, and UAC certificate hashes cleanly across narrow columns.

| Role                        | Token             | Size / Line-Height    | Weight & Tracking         | Desktop Usage                                                    |
| :-------------------------- | :---------------- | :-------------------- | :------------------------ | :--------------------------------------------------------------- |
| **Desktop Hero Heading**    | `--w7a-font-ui`   | `20px–28px` / `1.2`   | `700`, `-0.02em`          | Media Player titles, UAC primary prompts, system banners         |
| **Window Titlebar Caption** | `--w7a-font-ui`   | `12px–13px` / `1.3`   | `600`, `0.01em`           | `.w7a-glass-titlebar` captions paired with `--w7a-title-halo`    |
| **Command Bar & Tabs**      | `--w7a-font-ui`   | `12px–13px` / `1.35`  | `500–600`, `0`            | `.w7a-cmdbar` actions, Libraries tree items, glass property tabs |
| **Client Body & Tables**    | `--w7a-font-ui`   | `12px–14px` / `1.5`   | `400–500`, `0`            | File lists, UAC prompts, personalization descriptions            |
| **Path & Tray Readout**     | `--w7a-font-mono` | `10.5px–12px` / `1.4` | `500–600`, `tabular-nums` | Breadcrumb paths, disk quotas, clock tray, hex previews          |

---

## 4. Layout Rhythm, Glass Framing & Mobile Safety

1. **Layered DWM Shell Architecture**: Anchor `.w7a-root` as the base canvas, render desktop showcases inside an aurora stage (`overflow-hidden rounded-[8px]`), float `.w7a-glass-window` containers with `7px` translucent glass padding surrounding the crisp `.w7a-client-pane`, and dock `.w7a-superbar` flush along the bottom rim.
2. **Command Bar + Split Pane + Details Footer**: File and data workspaces follow the authentic three-band Explorer rhythm: extended glass Back/Forward + breadcrumb/search strip → metallic `.w7a-cmdbar` strip → two-column navigation tree + scrollable file table (`overflow-x-auto`) → soft `--w7a-bg-surface` bottom details pane with thumbnail preview and metadata.
3. **Narrow-Viewport Responsive Discipline**: Every flex and grid child carries `min-w-0`; Explorer sidebars and desktop gadgets stack cleanly on narrow screens (`grid-cols-1 lg:grid-cols-12`); data tables sit inside `overflow-x-auto` wrappers; glass titlebars truncate long titles gracefully so the top-anchored caption cluster (`_ □ ×`) never wraps or clips.

---

## 5. Component Rules, Interactive States & DWM Compositor Motion

### Canonical Primitives (`primitives.tsx`)

- **Core Exports**: `AeroPrismOrb`, `AeroIcon`, `AeroWindow`, `AeroButton`, `AeroInput`, `AeroBadge`, `AeroProgressBar`, `AeroTabs`, `AeroToggle`, `AeroSuperbar`, `AeroAuroraBackdrop`.
- **1.75px Glass-Era Iconography (`AeroIcon`)**: `lucide-react` standardized at `1.85px` (`14px`), `1.75px` (`16px–18px`), and `1.6px` (`22px`) for crisp toolbar clarity over both translucent frost and white client panes.

### Interactive Control States

| Component                  | Default                                                                                 | Hover                                                                   | Active / Focus-Visible                            | Disabled / Loading / Error                                                                 |
| :------------------------- | :-------------------------------------------------------------------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| **`AeroButton` (Default)** | Split-gloss `--w7a-btn-bg`, `3px` radius, `1px` `--w7a-btn-border`, top inner highlight | `--w7a-btn-hover` icy sky radiance + `--w7a-btn-hover-border` (`110ms`) | Subtle inset press + `2px` `--w7a-focus` outline  | `disabled`: `opacity: 0.48`, `cursor-not-allowed`; `loading`: `aria-busy` + inline spinner |
| **`AeroButton` (Primary)** | Deep azure split-gloss `--w7a-btn-primary-bg` with `#ffffff` ink                        | `brightness(1.07)` + cool azure halo                                    | Crisp active detent + `2px` `--w7a-focus` outline | Full Light & Dark high-contrast legibility                                                 |
| **Caption Close (`×`)**    | Wide split-gloss ruby `--w7a-close-bg` flush-joined to `_` and `□`                      | `--w7a-close-hover` + `--w7a-close-glow` ruby aura                      | Immediate press feedback + focus outline          | Keeps high contrast white glyph in both modes                                              |
| **`AeroInput`**            | `--w7a-bg-sunken`, `1px` `--w7a-rule-strong`, `3px` radius                              | Border shifts to `--w7a-accent`                                         | `2px` `--w7a-focus` ring                          | `aria-invalid="true"`, `--w7a-ruby` border + `role="alert"` in `--w7a-ruby-text`           |
| **`AeroProgressBar`**      | Recessed track (`--w7a-bg-sunken`) + glossy emerald bar (`--w7a-emerald`)               | —                                                                       | Smooth width transition (`180ms`)                 | Animated `w7a-progress-sheen` beam; halts under `prefers-reduced-motion`                   |

### DWM Compositor Motion Scale

| Token              | Value                         | Motion Role                                                                          |
| :----------------- | :---------------------------- | :----------------------------------------------------------------------------------- |
| `--w7a-dur-glow`   | `110ms` with `--w7a-ease-dwm` | Split-gloss button cyan glow, ruby close aura, Start orb hover bloom                 |
| `--w7a-dur-reveal` | `180ms` with `--w7a-ease-dwm` | Tab panel switches, Start menu flyout, Explorer details updates                      |
| `--w7a-dur-window` | `220ms` with `--w7a-ease-dwm` | Translucent DWM window entrance (`w7a-window-appear`) and Aero Peek transitions      |
| `--w7a-dur-sheen`  | `2200ms linear infinite`      | Continuous white specular pulse across active progress meters (`w7a-progress-sheen`) |

---

## 6. WCAG 2.1 AA Contrast & Light/Dark Verification

All text, caption, badge, button, and error pairings are mathematically verified to exceed **4.5:1 WCAG 2.1 AA** (and **>= 3:1** for UI borders and icon glyphs) in both light and dark modes:

- **Light Mode (`:root` — Sky Aurora Glass)**:
  - `--w7a-ink` (`#111c29`) on `--w7a-bg-client` (`#ffffff`) = **`17.13:1`**; on `--w7a-bg-surface` (`#eef4fa`) = **`15.49:1`**; on `--w7a-bg` (`#dbe9f6`) = **`13.94:1`**.
  - `--w7a-ink-secondary` (`#2c3e52`) on `--w7a-bg-client` (`#ffffff`) = **`10.75:1`**; `--w7a-ink-muted` (`#495d72`) on `#ffffff` = **`6.74:1`** and on `#eef4fa` = **`6.09:1`**.
  - `--w7a-title-ink` (`#0c1d30`) on `--w7a-glass-frame-solid` (`#b7d7f2`) = **`11.53:1`**, reinforced by `--w7a-title-halo`.
  - Semantic text on `#ffffff` & soft tints: `--w7a-accent-text` (`#0a5296`) on `#e2f1fc` = **`6.85:1`**; `--w7a-emerald-text` (`#09662f`) on `#dff5e8` = **`6.48:1`**; `--w7a-amber-text` (`#8a4600`) on `#fcf0dc` = **`6.14:1`**; `--w7a-ruby-text` (`#a11910`) on `#fde8e6` = **`6.64:1`**.
  - Primary split-gloss button (`--w7a-btn-primary-ink: #ffffff`): every stop in `--w7a-btn-primary-bg` clears AA (`#1d75c9` = **`4.73:1`**, `#1261b0` = **`6.25:1`**, `#0a4e94` = **`8.30:1`**, `#125ea8` = **`6.58:1`**); ruby close cluster (`--w7a-close-ink: #ffffff`): `#c92a22` = **`5.29:1`** and `#a1170e` = **`7.95:1`**.
- **Dark Mode (`.dark` — Midnight Slate Glass)**:
  - `--w7a-ink` (`#edf5ff`) on `--w7a-bg-client` (`#172333`) = **`14.55:1`**; `--w7a-ink-secondary` (`#c5d6ea`) = **`10.89:1`**; `--w7a-ink-muted` (`#93adc9`) = **`6.92:1`**.
  - `--w7a-title-ink` (`#f0f7ff`) on `--w7a-glass-frame-solid` (`#1c314a`) = **`12.48:1`**.
  - Semantic text on dark soft badges: `--w7a-accent-text` (`#7ccdff`) on `#142f4a` = **`8.55:1`**; `--w7a-emerald-text` (`#6ee8a4`) on `#103324` = **`10.22:1`**; `--w7a-amber-text` (`#fbc670`) on `#362610` = **`9.68:1`**; `--w7a-ruby-text` (`#ff9c94`) on `#3c181a` = **`7.83:1`**.
  - Dark primary split-gloss button (`#ffffff`): every stop in `--w7a-btn-primary-bg` clears AA (`#1f74c4` = **`4.82:1`**, `#1360ad` = **`6.36:1`**, `#0c4d91` = **`8.45:1`**, `#135ca3` = **`6.80:1`**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** confuse Win7 Aero Glass with `frutiger-aero` eco-art or `winxp-luna` beige plastic — never scatter giant floating soap bubbles or revert to `#ece9d8` beige dialogs; preserve curved specular blue-glass titlebars, diagonal-glint frames (`7px` radius), crisp opaque client panes, and split-horizon buttons.
2. **DO NOT** omit the flush top-anchored caption cluster or replace the wider glowing ruby Close button (`--w7a-close-bg`) with generic macOS traffic-light dots.
3. **DO NOT** place pale gray text directly onto translucent glass without `--w7a-title-ink` and `--w7a-title-halo`, and never let translucent glass blur bleed behind dense data tables (always seat tables inside `.w7a-client-pane`).
4. **DO NOT** flatten split-gloss Aero buttons (`--w7a-btn-bg`) into generic single-color flat buttons or strip away the `1px` inner specular rim highlight.
5. **DO NOT** hardcode light-mode-only hex colors inside JSX scene surfaces or allow horizontal overflow in Explorer tables or Superbar layouts on narrow viewports.
6. **DO NOT** embed copyrighted Microsoft Windows logos, trademarked brand assets, or binary font files — always use `AeroPrismOrb` and `AeroAuroraBackdrop`.
