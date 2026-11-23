# DESIGN.md — daisyUI Semantic Tailwind Architecture (PetalKit Studio Spec)

> Unofficial 100% clean-room design system study inspired by **daisyUI** (`saadeghi/daisyui`, MIT license) — GitHub's most-starred semantic component system for Tailwind CSS. Built around four expressive semantic color roles (`primary` electric violet-indigo, `secondary` magenta-coral, `accent` aqua-mint, `neutral` deep charcoal), a clean three-tier `base-100 / base-200 / base-300` surface ladder, modular `box / field / selector` corner geometry, playful tactile toggles and badges, pure-CSS browser & terminal code mockups, and instant live semantic role switching. All scenes operate inside the fictional clean-room developer platform **PetalKit Studio** (`花瓣组件工坊`) with zero daisyUI trademarks or official illustrations.

---

## 1. Philosophy & Visual Thesis: Semantic Roles Over Utility Soup

Modern utility-first CSS unlocked unprecedented layout speed, yet raw shade-numbered markup (`bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950 border-slate-200 dark:border-slate-700`) quickly devolves into brittle, repetitive class soup that breaks whenever a product introduces a second theme or switches polarity. The **daisyUI Semantic Architecture** resolves this tension by lifting visual intent one level higher—replacing hardcoded palette shades with a compact, universal grammar of **semantic roles** and **structural component archetypes**:

1. **Four Expressive Semantic Pillars (`primary` / `secondary` / `accent` / `neutral`)**: Instead of collapsing every interface into monotonous monochrome grey plus one timid blue link, daisyUI treats color semantics as an energetic, expressive toolkit. Electric violet-indigo (`--dsy-primary`) anchors primary actions and active navigation; magenta-coral (`--dsy-secondary`) highlights secondary workflows, marketing callouts, and creative badges; aqua-mint (`--dsy-accent`) energizes live highlights, code prompts, and positive highlights; and deep charcoal (`--dsy-neutral`) frames terminal mockups, dark inverse pills, and sturdy chrome. Every single role carries a mathematically calibrated foreground pair (`--dsy-ink-on-*`), soft tint backdrop (`--dsy-*-soft`), and high-contrast inline text token (`--dsy-*-ink`) so expressiveness never degrades legibility.
2. **Clean Three-Tier Base Ladder (`base-100` / `base-200` / `base-300`)**: Depth comes from three calm, predictable neutral surfaces rather than heavy drop-shadow towers. In Light Mode (`:root`, default), pure crisp white (`--dsy-base-100: #ffffff`) hosts cards and interactive editors, cool alabaster (`--dsy-base-200: #f3f4f8`) anchors the page canvas and recessed panels, and soft mist (`--dsy-base-300: #e6e8f0`) defines skeleton placeholders, segmented tracks, and muted chips. In Dark Mode (`.dark`), surfaces shift into daisyUI's iconic deep slate-navy trio (`--dsy-base-100: #1d232a`, `--dsy-base-200: #191e24`, `--dsy-base-300: #15191e`) with elevated popovers stepping cleanly to `--dsy-surface-elevated: #262e38`.
3. **Tactile, Joyful Pure-CSS Component Primitives**: Where enterprise toolkits often feel austere and clinical, daisyUI celebrates developer joy through tactile craftsmanship: thick bordered toggle switches with snappy thumb travel, crisp `scale(0.97)` button press feedback, solid/soft/outline pill badges, macOS-style browser window mockups, `$`-prefixed dark terminal code mockups, and expressive left/right chat bubbles. Every component feels cohesive and immediately interactive without bloated JavaScript runtimes.
4. **Modular Corner Grammar & Live Semantic Re-Skinning**: By separating structural box radii (`--dsy-radius-box: 12px`), interactive field/button radii (`--dsy-radius-field: 8px`), and chunky selector/toggle radii (`--dsy-radius-selector: 16px`), an entire workspace can shift character—from playful rounded studio cards to taut developer toolbars—or swap its dominant semantic role across `primary`, `secondary`, `accent`, and `neutral` in a single state toggle while maintaining 100% WCAG 2.1 AA contrast across both Light and Dark polarities.

---

## 2. Color & Surface Hierarchy (`:root` Crisp Light + `.dark` Deep Slate Base-100)

Every base surface tier, semantic color role, state feedback pair, code-mockup plate, border, and focus halo is defined symmetrically across Light Mode (`:root`, default) and Dark Mode (`.dark`). All 32 semantic token groups below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                                       | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                     | Semantic Tailwind Component Role                                                           |
| :------------------------------------------------------------- | :------------------------------------ | :-------------------------------------- | :----------------------------------------------------------------------------------------- |
| `--dsy-bg`                                                     | `#f3f4f8`                             | `#15191e`                               | Root viewport backdrop aligning to Light `base-200` and Dark `base-300`                    |
| `--dsy-surface` / `--dsy-base-100`                             | `#ffffff`                             | `#1d232a`                               | Primary card containers, workspace editors, active tabs, and browser mockup body           |
| `--dsy-base-200`                                               | `#f3f4f8`                             | `#191e24`                               | Secondary sidebar wells, recessed filter toolbars, stat tile bands, input backgrounds      |
| `--dsy-base-300`                                               | `#e6e8f0`                             | `#15191e`                               | Deepest base step for segmented tracks, inactive pill trays, dividers, and skeletons       |
| `--dsy-surface-elevated`                                       | `#f3f4f8`                             | `#262e38`                               | Elevated dark popovers, nested cards, hoverable option tiles, and modal sheets             |
| `--dsy-surface-hover`                                          | `#dce0ec`                             | `#2e3744`                               | Pointer hover state for ghost buttons, inactive segmented pills, and data table rows       |
| `--dsy-surface-code`                                           | `#1e232e`                             | `#12161b`                               | Persistent high-contrast terminal code mockup frame (`mockup-code`)                        |
| `--dsy-ink-code` / `--dsy-ink-code-muted`                      | `#ecf0f6` / `#9aa6b5`                 | `#ecf0f6` / `#9aa6b5`                   | Crisp command text and line-prefix markers inside `--dsy-surface-code` terminal frames     |
| `--dsy-ink`                                                    | `#181d27`                             | `#ecf0f6`                               | Primary base-content ink for headings, stat figures, active tab labels, and body copy      |
| `--dsy-ink-secondary`                                          | `#3b4254`                             | `#c2cbd6`                               | Secondary component descriptions, documentation prose, and table secondary values          |
| `--dsy-ink-muted`                                              | `#535b6e`                             | `#9aa6b5`                               | Eyebrow labels, timestamps, metadata denominators, and helper hints (all >= `4.87:1`)      |
| `--dsy-primary` / `--dsy-primary-hover`                        | `#4f39f6` / `#4028db`                 | `#8a7dff` / `#9f94ff`                   | Signature electric violet-indigo primary CTA, active switch track, and brand focus         |
| `--dsy-ink-on-primary`                                         | `#ffffff`                             | `#0f0d24`                               | High-contrast content ink paired with `--dsy-primary` (`6.46:1` Light / `5.85:1` Dark)     |
| `--dsy-primary-soft` / `--dsy-primary-ink`                     | `rgba(79, 57, 246, 0.1)` / `#3f28d4`  | `rgba(138, 125, 255, 0.16)` / `#ada4ff` | Soft primary badges, active filter pills, inline links, and chat highlight chips           |
| `--dsy-primary-border`                                         | `rgba(79, 57, 246, 0.34)`             | `rgba(138, 125, 255, 0.44)`             | Outline primary button frames and active semantic card borders                             |
| `--dsy-secondary` / `--dsy-secondary-hover`                    | `#c81e6b` / `#a81759`                 | `#ff66ad` / `#ff85be`                   | Expressive magenta-coral secondary actions, toggle accent, and featured component tags     |
| `--dsy-ink-on-secondary`                                       | `#ffffff`                             | `#240715`                               | Content foreground paired with `--dsy-secondary` (`5.45:1` Light / `6.95:1` Dark)          |
| `--dsy-secondary-soft` / `--dsy-secondary-ink`                 | `rgba(200, 30, 107, 0.1)` / `#ad185c` | `rgba(255, 102, 173, 0.16)` / `#ff8cc2` | Soft magenta-coral pills, secondary alert washes, and semantic role indicator labels       |
| `--dsy-secondary-border`                                       | `rgba(200, 30, 107, 0.34)`            | `rgba(255, 102, 173, 0.44)`             | Outline secondary button edges and featured semantic highlight borders                     |
| `--dsy-accent` / `--dsy-accent-hover`                          | `#007a6c` / `#006358`                 | `#2dd4bf` / `#52e2cf`                   | Calibrated aqua-mint CTA fill, active accent toggle track, and highlight pills             |
| `--dsy-accent-brand`                                           | `#00c4ad`                             | `#2dd4bf`                               | Purely decorative aqua-mint graphic dots, chart strokes, and swatch indicators (non-text)  |
| `--dsy-ink-on-accent`                                          | `#ffffff`                             | `#04231f`                               | Content foreground paired with `--dsy-accent` (`5.25:1` Light / `8.92:1` Dark)             |
| `--dsy-accent-soft` / `--dsy-accent-ink`                       | `rgba(0, 122, 108, 0.11)` / `#00695d` | `rgba(45, 212, 191, 0.16)` / `#5eead4`  | Soft aqua-mint badges, live ready indicators, and terminal prompt highlights               |
| `--dsy-accent-border`                                          | `rgba(0, 122, 108, 0.34)`             | `rgba(45, 212, 191, 0.44)`              | Outline accent buttons and subtle interactive card accents                                 |
| `--dsy-neutral` / `--dsy-neutral-hover`                        | `#1e232e` / `#2e3545`                 | `#2e3744` / `#3b4656`                   | Deep charcoal neutral CTA, dark navigation pills, and sturdy monochrome controls           |
| `--dsy-ink-on-neutral`                                         | `#f8fafc`                             | `#f4f7fb`                               | High-contrast light ink inside `--dsy-neutral` controls (`15.03:1` Light / `11.19:1` Dark) |
| `--dsy-neutral-soft` / `--dsy-neutral-ink`                     | `rgba(30, 35, 46, 0.09)` / `#1e232e`  | `rgba(220, 227, 236, 0.11)` / `#dce3ec` | Neutral soft badges, keyboard shortcut chips, and tag counts                               |
| `--dsy-neutral-border`                                         | `rgba(30, 35, 46, 0.28)`              | `rgba(220, 227, 236, 0.28)`             | Outline neutral buttons and grounded secondary chip borders                                |
| `--dsy-info` / `--dsy-info-ink` / `--dsy-ink-on-info`          | `#0369a1` / `#075985` / `#ffffff`     | `#56b8ff` / `#7cc8ff` / `#051c2e`       | Documentation tips, Tailwind v4 migration notes, and informational alert banners           |
| `--dsy-success` / `--dsy-success-ink` / `--dsy-ink-on-success` | `#157a44` / `#116638` / `#ffffff`     | `#3ed98a` / `#66e6a3` / `#052213`       | Passing WCAG AA badges, verified builds, published theme confirmations                     |
| `--dsy-warning` / `--dsy-warning-ink` / `--dsy-ink-on-warning` | `#9a5b00` / `#824c00` / `#ffffff`     | `#f5b841` / `#facb6b` / `#241602`       | Deprecated class notices, preview theme advisories, and contrast threshold cautions        |
| `--dsy-error` / `--dsy-error-ink` / `--dsy-ink-on-error`       | `#c81e38` / `#ad1930` / `#ffffff`     | `#ff7285` / `#ff99a7` / `#29050b`       | Destructive actions, failed token validations, `role="alert"` form errors                  |
| `--dsy-border` / `--dsy-border-strong` / `--dsy-border-focus`  | `#d8dce8` / `#b8c0d4` / `#4f39f6`     | `#2c3542` / `#435063` / `#8a7dff`       | Card hairlines, interactive input strokes, and vivid keyboard focus borders                |
| `--dsy-divider`                                                | `rgba(24, 29, 39, 0.1)`               | `rgba(236, 240, 246, 0.1)`              | Soft horizontal row separators inside stat groups, menus, and token ledgers                |
| `--dsy-shadow-card` / `--dsy-shadow-focus`                     | Crisp lift + `4px` `#4f39f6` halo     | Deep obsidian lift + `4px` `#8a7dff`    | Subtle tactile separation and unmistakable double-offset keyboard focus ring               |

---

## 3. Typography & CJK Discipline

Developer component documentation must feel welcoming and approachable at hero scale while remaining razor-sharp inside dense token tables, terminal mockups, and bilingual Chinese/English UI labels:

- **Primary Expressive UI Sans (`--dsy-font-sans`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. `Plus Jakarta Sans` contributes warm geometric apertures and energetic `700`/`800` display headlines that match daisyUI's friendly, colorful persona, while `Inter` and `"PingFang SC" / "Noto Sans SC" / "Hiragino Sans GB"` ensure crisp alignment across Chinese descriptions, badge text, and button copy.
- **Terminal Mockup & Token Spec Mono (`--dsy-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Used inside `DsyMockupCode` terminal blocks (`$ pnpm add -D daisyui`), semantic class names (`btn-primary`, `rounded-box`), WCAG contrast ratio readouts (`6.46:1`), and theme CSS variable tables.
- **Bilingual Rhythm & CJK Readability**: Compact Latin semantic role pills (`PRIMARY`, `BASE-100`, `RADIUS-BOX`) track cleanly at `10px–11px` with `0.08em–0.12em` letter-spacing, whereas Simplified Chinese documentation explanations, alert guidance, and chat bubble messages breathe at `13px–14px` with `line-height: 1.6` so dense mixed-script sentences stay effortless to scan.
- **Strict Tabular Readouts (`.dsy-tabular`)**: Every component count, bundle-size KPI (`0 kB JS`), contrast ratio cell, and live theme stat tile MUST carry `.dsy-tabular` (`font-variant-numeric: tabular-nums`) so toggling semantic roles or corner presets never introduces horizontal layout jitter.

| Type Role                           | Font Token        | Size / Line-Height   | Weight    | Semantic Component System Application                                         |
| :---------------------------------- | :---------------- | :------------------- | :-------- | :---------------------------------------------------------------------------- |
| **Hero Display Headline**           | `--dsy-font-sans` | `26px–38px` / `1.08` | `700–800` | Studio hero titles (`Build with semantic roles, not class soup`)              |
| **Stat Tile Value**                 | `--dsy-font-sans` | `24px–30px` / `1.12` | `800`     | `DsyStat` KPI readouts (`65+`, `0 kB`, `35 Themes`, `4.5:1+`)                 |
| **Card & Section Title**            | `--dsy-font-sans` | `15px–18px` / `1.3`  | `700`     | Component group headings, mockup window headers, settings section titles      |
| **UI Body & Chat Copy**             | `--dsy-font-sans` | `13px–14px` / `1.6`  | `400–500` | Component guidelines, chat bubble messages, toggle descriptions, alert bodies |
| **Semantic Tag / Terminal Snippet** | `--dsy-font-mono` | `11px–12px` / `1.45` | `500–600` | `$ npm i daisyui`, `--dsy-primary`, `rounded-field`, `6.46:1 AA`              |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Three-Tier Visual Separation (`base-100` on `base-200`, tracks in `base-300`)**: Structure pages by placing `--dsy-base-100` cards directly over `--dsy-bg` (`base-200` Light / `base-300` Dark), using `--dsy-base-200` (Light) or `--dsy-surface-elevated` (Dark) for nested callouts and stat strips, and reserving `--dsy-base-300` for recessed segmented rails and skeletons.
2. **Modular Corner Architecture**: Honor daisyUI's three distinct radius tiers across every scene:
   - `--dsy-radius-box` (`12px`): Cards, alerts, browser & terminal mockups, chat containers, and panels.
   - `--dsy-radius-field` (`8px`): Buttons, inputs, select triggers, and tab items.
   - `--dsy-radius-selector` (`16px`) / `--dsy-radius-pill` (`9999px`): Chunky toggle tracks, role-switcher pills, and status badges.
   - Control heights lock predictably to `--dsy-control-h-sm` (`32px`), `--dsy-control-h` (`40px`), and `--dsy-control-h-lg` (`48px`).
3. **Interactive Split & Bento Rhythm**: Pair live control panels (role switchers, radius selectors, state toggles) alongside immediate preview stages (`DsyMockupWindow` + `DsyMockupCode` + live card preview) in balanced `lg:grid-cols-12` grids (`5 / 7` or `4 / 8`) with generous `gap-4 sm:gap-6` breathing room.
4. **390px & 540px Mobile Overflow Safety**:
   - Every scene wrapper sets `overflow-x-hidden`; every grid column and flex container carries `min-w-0` so terminal commands, role badges, and Chinese titles never force horizontal overflow.
   - All token contrast matrices, component catalogs, and changelog tables wrap cleanly inside `overflow-x-auto` containers with `min-w-[540px]` inner tables and `whitespace-nowrap` numeric columns.
   - Semantic role switcher bars and button showcases use `flex-wrap` or responsive `grid-cols-2 sm:grid-cols-4` grids so every control remains >= `36px` tall and comfortably tappable on `390px` viewports.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark & Icons**: `PetalMark` (four-petal rounded-square geometric mark colored by `--dsy-primary`, `--dsy-secondary`, `--dsy-accent`, and `--dsy-neutral` — zero daisyUI flower logo) and `DsyIcon` wrapping `lucide-react` at `1.85px` rounded strokes (`xs:14px`, `sm:16px`, `md:18px`, `lg:20px`).
- **Expressive Semantic Controls**:
  - `DsyButton`: Supports all semantic roles (`primary`, `secondary`, `accent`, `neutral`, `info`, `success`, `warning`, `error`) × 4 tactile treatments (`solid`, `soft`, `outline`, `ghost`) × 3 heights (`sm: 32px`, `md: 40px`, `lg: 48px`) with `.dsy-ctrl`, `.dsy-press` (`scale(0.97)`), `.dsy-focus`, and embedded `DsySpinner` loading state.
  - `DsyRoleSwitcher`: Signature live semantic theme-role switcher letting users pick `primary` (Indigo), `secondary` (Magenta), `accent` (Aqua), or `neutral` (Charcoal) and dynamically re-theme live preview cards, buttons, toggles, and alerts using 100% `--dsy-*` CSS tokens!
  - `DsyToggle`: Chunky daisyUI-style tactile switch (`role="switch"`, `aria-checked`) with thick semantic border, animated inner thumb glide (`--dsy-dur-toggle` + `--dsy-ease-spring`), and explicit ON/OFF badge text.
  - `DsyBadge`: Compact rounded pill (`--dsy-radius-pill`) across all 8 semantic roles in `solid`, `soft`, or `outline` variants.
  - `DsyMockupWindow` & `DsyMockupCode`: Signature browser chrome frame (with decorative 3-dot semantic header bar and URL pill) and dark terminal code frame (`--dsy-surface-code`) featuring `$` / `>` prefixes and semantic highlight lines.
  - `DsyChatBubble`: Expressive start/end conversation bubbles colored by semantic role with speaker header, timestamp, and delivery status footer.
  - `DsyStat`, `DsyCard`, `DsyAlert`, `DsyInput`, and `DsySkeleton`: Full 7-state primitive suite including `aria-invalid` + `role="alert"` validation diagnostics.

### 7-State Interactive Boundary Matrix

| Component                  | Default                                                                           | Hover                            | Focus-Visible                                              | Active / Selected                                                        | Disabled / Loading / Error                                                    |
| :------------------------- | :-------------------------------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------- | :----------------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`DsyButton` Solid**      | `--dsy-{role}` + `--dsy-ink-on-{role}` (`>= 5.25:1` across all 8 roles)           | `--dsy-{role}-hover` (`140ms`)   | `.dsy-focus`: `--dsy-border-focus` + `--dsy-shadow-focus`  | `.dsy-press` tactile `scale(0.97)` detent                                | `opacity-45 cursor-not-allowed`; `loading` renders `DsySpinner` + `aria-busy` |
| **`DsyButton` Soft**       | `--dsy-{role}-soft` + `--dsy-{role}-ink` (`>= 4.69:1` even on `base-300`)         | Stronger role border + tint lift | Double-offset focus halo (`--dsy-shadow-focus`)            | Crisp press detent, zero layout shift                                    | Maintains `--dsy-control-h` height lock                                       |
| **`DsyToggle` Switch**     | Chunky pill track in `--dsy-base-300` + bordered thumb (`--dsy-border-strong`)    | `--dsy-border-focus` rim tint    | `.dsy-focus` double-offset ring around track               | Track fills `--dsy-{role}` + thumb springs across (`200ms`)              | `aria-checked`, explicit ON/OFF status text (never color-only)                |
| **`DsyRoleSwitcher` Pill** | `--dsy-base-200` pill with colored role dot + `--dsy-ink-secondary`               | `--dsy-surface-hover` (`140ms`)  | `.dsy-focus` ring inside switcher rail                     | Solid `--dsy-{role}` fill + `--dsy-ink-on-{role}` label                  | `aria-pressed="true"`, live preview updates instantaneously via CSS vars      |
| **`DsyInput`**             | `--dsy-base-100` / `--dsy-base-200` + `1px` `--dsy-border` (`--dsy-radius-field`) | `--dsy-border-strong`            | `.dsy-focus:focus-within` violet-indigo double-offset halo | Caret active in `--dsy-ink`                                              | `.dsy-input-error` (`--dsy-error` + `--dsy-shadow-error`) + `role="alert"`    |
| **`DsyMockupCode`**        | `--dsy-surface-code` + `--dsy-ink-code` + `--dsy-radius-box`                      | Copy button lifts on hover       | `.dsy-focus` on inline copy button                         | Highlighted output line tints `--dsy-accent-soft` / `--dsy-primary-soft` | Always `overflow-x-auto` so long CLI lines never break `390px` frames         |

### Snappy Tactile Motion Choreography

| Token               | Value                               | Choreography Role                                                                       |
| :------------------ | :---------------------------------- | :-------------------------------------------------------------------------------------- |
| `--dsy-dur-fast`    | `140ms`                             | Button hover tint, badge transition, and `.dsy-press` `scale(0.97)` tactile compression |
| `--dsy-dur-toggle`  | `200ms`                             | Chunky `DsyToggle` thumb travel and semantic role switcher activation                   |
| `--dsy-dur-panel`   | `240ms`                             | `.dsy-pop-in` entrance for live preview cards, chat bubbles, and mockup tab panels      |
| `--dsy-ease-pop`    | `cubic-bezier(0.22, 1, 0.36, 1)`    | Crisp exponential ease-out for surfaces, panels, and color transitions                  |
| `--dsy-ease-spring` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | Subtle playful overshoot strictly confined to toggle thumbs and button press release    |

All transitions and prefixed keyframes (`dsy-pop-in`, `dsy-spin`, `dsy-shimmer`) collapse to `0.01ms` and `1` iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Expressive multi-color design systems frequently stumble on bright accent buttons (`aqua-mint` or `coral` with white text) or muted captions over `base-300` containers. Every rendered foreground/background pair in this system is mathematically verified to exceed **WCAG 2.1 AA (`>= 4.5:1`)** across both Light Mode (`:root`, default) and Dark Mode (`.dark`):

- **Light Mode (`:root`, Default Crisp Base Ladder) Surface & Ink Contrast**:
  - `--dsy-ink` (`#181d27`) on `--dsy-base-100` (`#ffffff`) = **`16.88:1`** (AAA); on `--dsy-base-200` (`#f3f4f8`) = **`15.36:1`**; on `--dsy-base-300` (`#e6e8f0`) = **`13.80:1`**; on `--dsy-surface-hover` (`#dce0ec`) = **`12.80:1`**.
  - `--dsy-ink-secondary` (`#3b4254`) on `--dsy-base-100` = **`10.03:1`**; on `--dsy-base-300` = **`8.20:1`**.
  - `--dsy-ink-muted` (`#535b6e`) on `--dsy-base-100` (`#ffffff`) = **`6.80:1`**; on `--dsy-base-200` (`#f3f4f8`) = **`6.18:1`**; on `--dsy-base-300` (`#e6e8f0`) = **`5.56:1`**; on `--dsy-surface-hover` (`#dce0ec`) = **`5.15:1`**.
- **Dark Mode (`.dark`, Signature Deep Slate `#1d232a` Base Ladder) Surface & Ink Contrast**:
  - `--dsy-ink` (`#ecf0f6`) on `--dsy-bg` / `--dsy-base-300` (`#15191e`) = **`15.43:1`** (AAA); on `--dsy-base-200` (`#191e24`) = **`14.66:1`**; on `--dsy-base-100` (`#1d232a`) = **`13.85:1`**; on `--dsy-surface-elevated` (`#262e38`) = **`12.00:1`**.
  - `--dsy-ink-secondary` (`#c2cbd6`) on `--dsy-surface-elevated` (`#262e38`) = **`8.37:1`**.
  - `--dsy-ink-muted` (`#9aa6b5`) on `--dsy-bg` (`#15191e`) = **`7.14:1`**; on `--dsy-base-100` (`#1d232a`) = **`6.41:1`**; on `--dsy-surface-elevated` (`#262e38`) = **`5.55:1`**; on `--dsy-surface-hover` (`#2e3744`) = **`4.87:1`**.
- **Four Core Semantic Roles & Feedback Buttons (Both Polarities)**:
  - **Light Solid CTAs**: `--dsy-primary` (`#4f39f6` + `#ffffff` = **`6.46:1`**, hover `#4028db` = **`8.25:1`**); `--dsy-secondary` (`#c81e6b` + `#ffffff` = **`5.45:1`**, hover = **`7.16:1`**); `--dsy-accent` (`#007a6c` + `#ffffff` = **`5.25:1`**, hover = **`7.18:1`**); `--dsy-neutral` (`#1e232e` + `#f8fafc` = **`15.03:1`**).
  - **Dark Solid CTAs**: `--dsy-primary` (`#8a7dff` + `#0f0d24` = **`5.85:1`**, hover = **`7.39:1`**); `--dsy-secondary` (`#ff66ad` + `#240715` = **`6.95:1`**, hover = **`8.38:1`**); `--dsy-accent` (`#2dd4bf` + `#04231f` = **`8.92:1`**, hover = **`10.38:1`**); `--dsy-neutral` (`#2e3744` + `#f4f7fb` = **`11.19:1`**).
  - **Feedback States**: Light `--dsy-info` (`5.93:1`), `--dsy-success` (`5.39:1`), `--dsy-warning` (`5.43:1`), `--dsy-error` (`5.68:1`); Dark `--dsy-info` (`8.00:1`), `--dsy-success` (`9.24:1`), `--dsy-warning` (`9.92:1`), `--dsy-error` (`7.14:1`).
- **Alpha-Composited Soft Badges & Role Chips (Worst-Case Elevated Backdrops)**:
  - Light soft pills composited over worst-case `--dsy-base-300` (`#e6e8f0`): `--dsy-primary-ink` (`6.01:1`), `--dsy-secondary-ink` (`4.82:1`), `--dsy-accent-ink` (`4.69:1`), `--dsy-neutral-ink` (`10.87:1`), `--dsy-info-ink` (`5.32:1`), `--dsy-success-ink` (`5.01:1`), `--dsy-warning-ink` (`4.94:1`), `--dsy-error-ink` (`4.97:1`).
  - Dark soft pills composited over worst-case `--dsy-surface-elevated` (`#262e38`): `--dsy-primary-ink` (`4.98:1`), `--dsy-secondary-ink` (`5.07:1`), `--dsy-accent-ink` (`6.64:1`), `--dsy-neutral-ink` (`7.88:1`), `--dsy-info-ink` (`5.55:1`), `--dsy-success-ink` (`6.25:1`), `--dsy-warning-ink` (`6.41:1`), `--dsy-error-ink` (`5.32:1`).
- **Light/Dark Polarity Luminance Separation**: Light canvas `#f3f4f8` (`L=0.903`) vs Dark canvas `#15191e` (`L=0.011`) yields a `0.892` relative luminance separation with clean, unmistakable polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on luminous pastel or mint accent buttons (`#00c4ad` or `#2dd4bf` + `#ffffff` fails WCAG AA catastrophically at `~2.1:1`) — always bind button text to `--dsy-ink-on-accent` (`#ffffff` on `#007a6c` Light, `#04231f` on `#2dd4bf` Dark) and restrict `--dsy-accent-brand` strictly to decorative non-text dots.
2. **NEVER** scatter hardcoded hex literals (`#4f39f6`, `#ffffff`, `#1d232a`) or Tailwind palette shades (`bg-purple-600`, `text-slate-500`) inside interactive TSX scenes — route 100% of surfaces, inks, and role switches through `--dsy-*` CSS tokens so Light/Dark polarity and live semantic role swaps never fracture.
3. **NEVER** strip away daisyUI's tactile personality into sterile 0px black-and-white wireframes — preserve modular corner tiers (`--dsy-radius-box`, `--dsy-radius-field`, `--dsy-radius-selector`), chunky toggles, expressive multi-role badges, and browser/terminal mockups.
4. **NEVER** pile all four semantic fills (`primary`, `secondary`, `accent`, `error`) onto competing primary CTAs in the same form card — assign one clear dominant role per action group while using soft badges and subtle toggles for secondary semantic cues.
5. **NEVER** use heavy neon glassmorphic backdrop blurs or glowing box shadows that imitate HeroUI obsidian glow — daisyUI stays clean, opaque, crisp, and grounded on its solid `base-100 / base-200 / base-300` ladder.
6. **NEVER** omit `overflow-x-auto` on token matrices, contrast tables, or terminal code mockups, and never omit `.dsy-tabular` on numeric metrics or contrast ratios.
7. **NEVER** include official daisyUI trademarks, flower logos, or third-party theme copyrights — always render the clean-room `PetalMark` glyph and fictional **PetalKit Studio** (`花瓣组件工坊`).
