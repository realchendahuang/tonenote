# DESIGN.md — Claude Editorial & Product System (2026 Measured Spec)

> Unofficial clean-room study grounded in live inspection of `claude.com/product/overview`, `claude.com/pricing`, `claude.com/product/claude-code`, `www.anthropic.com`, and `platform.claude.com/docs`, enriched with craft, design-system, and UX-writing discipline from Anthropic's open-source `frontend-design`, `brand-guidelines`, and `knowledge-work-plugins/design` repositories.

---

## 1. Visual Philosophy & The Three Official Registers

Anthropic's design system rejects clinical tech sterility (pure `#ffffff` / `#000000` glare, cold Tailwind `slate-*` grays, and neon purple-blue gradients). Every neutral sits on a single warm yellow-taupe axis from `#faf9f5` (Parchment 050) to `#141413` (Charcoal 950).

Crucially, live inspection reveals **three distinct registers** sharing one token foundation—do not blend them carelessly:

| Register                          | Live Reference                                               | Canvas & Polarity                                                                                                                                                                | Display Serif Weight                                           | Signature Visual Traits                                                                                                                                                                               |
| :-------------------------------- | :----------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A · Product Dark**              | `claude.com/product/*`, `claude.com/pricing`                 | Deep warm charcoal `#141413` alternating with `#1a1918`, `#1f1e1d`, `#262624` full-bleed bands (`96px–200px` vertical rhythm)                                                    | **`500`** (`line-height: 1.1`, `letter-spacing: normal`)       | Two-tier header with breadcrumb bar; pure pastel stacked cards (Peach / Heather / Cactus) carrying crisp white `0.5px` floating composers; ultra-subtle sky halo on top pricing tier                  |
| **B · Editorial Parchment**       | `www.anthropic.com`                                          | Warm paper `#faf9f5` + `#f5f4ed` cards + full-bleed `#141413` accordion footer                                                                                                   | **`400`** (often paired inline with a bold sans lead sentence) | Centered wordmark flanked by `28px` pill nav controls; `4px` sharp-corner editorial collage/film media (`--claude-radius-media`); horizontal hairline metadata rows (`Model details` / `System card`) |
| **C · Agent & Reading Workspace** | `claude.ai`, Claude Code desktop, `platform.claude.com/docs` | Light `#faf9f5` / App Dark **`#262624`** (`--cld-bg-app-dark` via `.cld-surface-app-dark`, vs `#141413` on `claude.com` marketing) with recessed sidebar (`#f5f4ed` / `#1f1e1d`) | **`400`** in chat prose; **`300`** in platform docs H1         | `60ch–68ch` centered prose column; `Pinned / Scheduled / Recents` sidebar groups; collapsible reasoning & tool-call traces (`0fr → 1fr`); split Artifact / Diff preview                               |

### Marketing Dark (`#141413`) vs. Product App Dark (`#262624`)

- **`claude.com` Marketing Dark (default `.dark` `--claude-bg`)**: Deep espresso charcoal `#141413` (`--claude-gray-950`) alternating with `#1a1918` / `#262624` full-bleed editorial bands.
- **`claude.ai` Product App Dark (`.dark .cld-surface-app-dark`)**: Applies `--cld-bg-app-dark: #262624` (`--claude-gray-800`) to the main conversation & agent canvas, stepping sidebar chrome to `#1f1e1d` (`--claude-gray-850`) and elevated cards/composers to `#30302e` (`--claude-gray-750`) for long-session reading comfort.

---

## 2. Exact 21-Step Warm Neutral Scale & Polarity-Aware Pastels

### Warm Neutral Scale (`--claude-gray-*`)

| Token                | Hex       | Typical Role                                                            |
| :------------------- | :-------- | :---------------------------------------------------------------------- |
| `--claude-gray-000`  | `#ffffff` | Crisp elevated inputs/floating stages in light mode; switch thumbs      |
| `--claude-gray-050`  | `#faf9f5` | **Primary Light Canvas**; primary ink and primary CTA fill in Dark mode |
| `--claude-gray-100`  | `#f5f4ed` | Light recessed cards, sidebar chrome, editorial nav pills               |
| `--claude-gray-150`  | `#f0eee6` | Subtle nested blocks, user chat bubbles (light), tab tracks             |
| `--claude-gray-200`  | `#e8e6dc` | Tertiary light borders, muted `stone` secondary buttons                 |
| `--claude-gray-250`  | `#dedcd1` | Secondary border step                                                   |
| `--claude-gray-300`  | `#d1cfc5` | Strong light borders and input dividers                                 |
| `--claude-gray-400`  | `#b0aea5` | Primary light border / muted captions                                   |
| `--claude-gray-450`  | `#9c9a92` | Secondary metadata & placeholders in dark mode                          |
| `--claude-gray-500`  | `#87867f` | Faint metadata in light mode; muted eyebrows                            |
| `--claude-gray-600`  | `#5e5d59` | Tertiary body captions in light mode                                    |
| `--claude-gray-650`  | `#4d4c48` | Secondary button resting ink (light); secondary border (dark)           |
| `--claude-gray-700`  | `#3d3d3a` | Secondary dark button fill; dark hover border                           |
| `--claude-gray-750`  | `#30302e` | **Primary Dark Hairline Border**; tertiary dark buttons                 |
| `--claude-gray-800`  | `#262624` | Full-bleed dark alternating band; elevated dark popovers & cards        |
| `--claude-gray-850`  | `#1f1e1d` | Standard dark card surface                                              |
| `--claude-gray-900`  | `#1a1918` | Dark sidebar / recessed panel / code blocks                             |
| `--claude-gray-950`  | `#141413` | **Primary Dark Canvas**; primary ink and primary CTA fill in Light mode |
| `--claude-gray-1000` | `#000000` | Recessed dark-mode text input well (`--claude-input-bg`)                |

### Terracotta & Polarity-Paired Editorial Swatches

- **Clay / Terracotta**: `--claude-clay: #d97757` (editorial accent & icon highlights), `--claude-clay-hover: #c6613f` (**mandatory fill for text-bearing clay buttons to preserve WCAG AA contrast with `#ffffff` text**), `--claude-clay-dark: #c46849` (`:focus-visible` ring on `claude.com`).
- **Light ↔ Dark Pastel Pairing Rule** (measured from `claude.com --theme-brand-*`):
  - **Peach / Clay**: `#ebc9b7` (light surface) ↔ `#d97757` (dark inverse)
  - **Heather / Plum**: `#cbcadb` (light surface) ↔ `#827dbd` (dark inverse)
  - **Cactus / Mineral**: `#bcd1ca` (light surface) ↔ `#629987` (dark inverse)
- **Extended Publication Accents** (for research covers, charts, and semantic badges):
  - Oat `#e3dacc`, Sky `#6a9bcc` (`interactive: #90c3f6`), Olive `#788c5d`, Fig `#c46686`, Coral `#ebcece`, Iris `#dfdbfd` (`deep: #4a3aa7`), Periwinkle `#cde2fb` (`deep: #184f95`, `interactive: #154c92`), Error `#bf4d43`, Switch Blue `#2c84db`.

---

## 3. Fluid Typography Scale & Weight Discipline

Never default to heavy `700` serif headings. Match weight to register:

| Role                                 | Token / Size                       | Line-Height  | Weight          | Tracking  | Register Usage                                        |
| :----------------------------------- | :--------------------------------- | :----------- | :-------------- | :-------- | :---------------------------------------------------- |
| **Product Hero (`Display 1`)**       | `--claude-display-1` (`42px–72px`) | `1.1`        | **`500`**       | `normal`  | `claude.com/product/*` centered hero statements       |
| **Page Title (`Display 2`)**         | `--claude-display-2` (`36px–64px`) | `1.1`        | **`500`**       | `normal`  | `Pricing`, `Claude Code` page titles                  |
| **Section Heading (`Headline 1–2`)** | `34px–52px`                        | `1.2`        | **`500`**       | `normal`  | Product bands, FAQ, feature chapters                  |
| **Editorial Statement**              | `32px–44px`                        | `1.22`       | **`400`**       | `-0.01em` | `anthropic.com` mission prose & long headlines        |
| **Developer Docs Display**           | `44px–52px`                        | `1.1`        | **`300`**       | `normal`  | `platform.claude.com` technical entry pages           |
| **Card Title (`Headline 5–6`)**      | `18px–22px` (Sans)                 | `1.3`        | `500`–`600`     | `-0.01em` | Announcement cards, modal headers, panel titles       |
| **Reading Prose**                    | `15px–17px` (Serif or Sans)        | `1.6`–`1.72` | `400`           | `0`       | Strictly cap at `60ch–68ch` (`--claude-measure-body`) |
| **Primary / Secondary Buttons**      | `13px–15px` (Sans)                 | `1.2`        | **`480`–`500`** | `0`       | Sentence case, crisp alignment, zero ALL-CAPS         |
| **Code & Tabular Metrics**           | `12px–14px` (Mono)                 | `1.5`        | `400`–`500`     | `0`       | Code blocks, diffs, pricing figures (`tabular-nums`)  |

### Official CJK Fallback Discipline & Font Lineage (Measured from `platform.claude.com` & `claude.ai`)

Anthropic evolved from retail **Styrene** + **Tiempos / Galaxie Copernicus** to bespoke variable optical families (**Anthropic Serif**, **Anthropic Sans**, **Anthropic Mono**), while Anthropic's open-source `anthropics/skills` brand guidelines specify `Poppins` + `Lora` for automated office documents. ToneNote maps Anthropic Serif/Sans/Mono to `Newsreader` + `Inter` + `JetBrains Mono` to match live web optics. Live inspection of Anthropic's serif stack on `platform.claude.com` and `claude.ai` (external reference: font-anthropic-serif) confirms that Anthropic **explicitly falls back CJK characters to clean modern sans-serif** (`"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC"`)—**never** system Songti (`Songti SC` / `STSong` / `SimSun`). Always keep `"PingFang SC", "Noto Sans SC", "Microsoft YaHei"` immediately after Latin serifs so Chinese titles stay crisp across `300`, `400`, and `500` weights instead of degrading into stiff legacy Songti.

---

## 4. Surface Grammar, Spacing Rhythm & Media Framing

1. **Step-Shifted Flatness & Full-Bleed Bands**:
   - Build hierarchy through warm stone steps (`050 → 100 → 150` light; `950 → 900 → 850 → 800` dark) and `1px` borders, not drop shadows.
   - Reserve `--claude-shadow-md` (`0 4px 20px rgba(0,0,0,0.05)`) strictly for floating bottom composers, overlays, and product UI mockups lifted over pastel stages.
2. **Radius Hierarchy (Do Not Use One Uniform Radius)**:
   - Editorial photography & collage covers: **`4px`** (`--claude-radius-media`) — crisp and publication-grade.
   - App controls, inputs, primary buttons: **`8px`** (`--claude-radius-md`).
   - Cards & code containers: **`12px–16px`** (`--claude-radius-lg` / `xl`).
   - Floating composers & showcase stages: **`16px–24px`** (`--claude-radius-xl` / `2xl`).
   - Editorial nav pills (`anthropic.com`) & compact status badges: **`9999px`** (`--claude-radius-pill`).
3. **Media & Artwork Grammar**:
   - Pair dark charcoal or warm parchment canvases with **solid pastel blocks** (`oat`, `peach`, `heather`, `cactus`) accented by restrained single-stroke geometric or organic line art—never multi-stop glossy gradients.

---

## 5. Component States & Accessibility Matrix (WCAG 2.1 AA)

| Component                 | Default                                                                                                | Hover                                                  | Active / Focus-Visible                                                                           | Disabled / Error                                                                            |
| :------------------------ | :----------------------------------------------------------------------------------------------------- | :----------------------------------------------------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Primary CTA**           | `#141413` on `#faf9f5` (inverted in dark), weight `480/500`                                            | `opacity: 0.9` (`60ms`)                                | `.claude-spring-press` (`scale(0.985)`), `2px` `--claude-focus` outline (`2px` offset)           | `disabled` (`opacity: 0.45`) · `loading` (`aria-busy`, inline calm spinner)                 |
| **Secondary (`stone`)**   | `#e8e6dc` / `#4d4c48` (light); `#3d3d3a` / `#faf9f5` (dark)                                            | Text deepens to `#141413` (light) / subtle lift (dark) | Spring press + focus ring                                                                        | `disabled` (`opacity: 0.45`) · `loading` spinner                                            |
| **Clay Action (Send)**    | `#c6613f` fill, `#ffffff` icon/label                                                                   | `#ba5b3c`                                              | Spring press + focus ring                                                                        | Falls back to `--claude-bg-subtle` + faint icon when empty; `loading` spinner while sending |
| **Switch**                | Track `--claude-switch-bg`, white thumb                                                                | Subtle track contrast shift                            | Primary ON: `#141413` (light) / `#73726c` (dark); Secondary ON: `#2c84db` (`--claude-switch-on`) | `aria-checked`, keyboard `Space`/`Enter`                                                    |
| **Text Input / Composer** | `#ffffff` (light) / `#000000` (marketing dark) / `#30302e` (app dark) + `1px` `--claude-border-strong` | Border shifts to `--claude-border-primary`             | Border shifts to `--claude-clay-dark` + `:focus-visible` outline                                 | `aria-invalid`, error border `--claude-error` (`#bf4d43`) + actionable hint below           |
| **Loading Skeleton**      | `.claude-skeleton` (`--claude-bg-subtle`)                                                              | —                                                      | Calm `1800ms` opacity breathe (`0.45 ↔ 0.85`), disabled under `prefers-reduced-motion`           | Never use neon shimmers or `animate-ping`                                                   |

- Maintain `>= 4.5:1` contrast for all body text and `>= 3:1` for interactive borders and large headings.
- Every animated utility (`claude-spring-press`, `claude-accordion-panel`) must respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. Motion Choreography & Physics

Claude's motion system feels like **heavy warm paper settling on a desk**—immediate, damped, tactile, never bouncy or theatrical.

### Measured Timing & Easing Ladder

| Layer                      | Duration                                 | Curve / Primitive                           | Intended Surface                                                                 |
| :------------------------- | :--------------------------------------- | :------------------------------------------ | :------------------------------------------------------------------------------- |
| **Color & Focus Shift**    | `60ms` (`--claude-dur-fast`)             | `--claude-ease-out-quart`                   | Button hover opacity, border emphasis, icon color transitions                    |
| **Tactile Press**          | `120ms` (`--claude-dur-snap`)            | `--claude-btn-spring` (`15-pt linear()`)    | `.claude-spring-press` (`scale(0.985) translateY(0.5px)`), segmented buttons     |
| **Spring Toggle**          | `180ms`                                  | `--claude-btn-spring`                       | `.claude-switch-thumb` physical settle on `ClaudeSwitch`                         |
| **Disclosure & Tab Slide** | `220ms` (`--claude-dur-disclosure`)      | `--claude-ease-out-quart`                   | `.claude-accordion-panel` (`0fr → 1fr`), `.claude-tab-indicator` sliding pill    |
| **Stream & Toast Reveal**  | `260ms–280ms` (`--claude-dur-toast`)     | `--claude-ease-out-quart` / `ease-out-expo` | `.claude-stream-line` (`4px` rise), `.claude-toast-enter` (`8px` settle)         |
| **Major Stage Switch**     | `450ms` (`--claude-dur-slow`)            | `--claude-ease-out-expo`                    | Workflow role switch, drawer stage reveals                                       |
| **Calm Reasoning Pulse**   | `2400ms–3200ms` (`--claude-dur-breathe`) | `--claude-ease-in-out-power2`               | `.claude-thinking-pulse` status dot, `.claude-ray-orbit` active reasoning emblem |

### Motion Restraint Rules (From Anthropic's `frontend-design`)

- **Animate user-triggered state transitions only** (clicking a button, toggling a switch, sliding tabs, expanding thought/tool traces, sending a prompt, receiving a streamed paragraph or toast).
- **Reduced motion is mandatory**: Every transition and `@keyframes` utility drops to `1ms` / `animation: none` under `@media (prefers-reduced-motion: reduce)`.
- **Motion Anti-Slop**: NEVER add scroll-triggered `fade-in-up` to every landing section, NEVER bounce-lift cards on hover (`hover:-translate-y-2`), and NEVER use Tailwind's frantic `animate-ping` or spinning neon borders for loading states.

---

## 7. Iconography & Editorial Line Art

Default `2px` icons look blunt beside `Newsreader` 400/500 serifs and `1px` warm stone borders. Claude separates functional UI icons from editorial spot artwork under strict stroke discipline:

### Functional UI Icons (`ClaudeIcon` + `lucide-react`)

| Size Token         | Pixel  | Stroke Width | Typical Usage                                                              |
| :----------------- | :----- | :----------- | :------------------------------------------------------------------------- |
| `--claude-icon-xs` | `14px` | **`1.65px`** | Inline metadata, disclosure chevrons, terminal trace bullets, tight badges |
| `--claude-icon-sm` | `16px` | **`1.5px`**  | Buttons, sidebar nav items, composer toolbar, chat feedback actions        |
| `--claude-icon-md` | `18px` | **`1.5px`**  | Standalone icon buttons, top-level navigation controls                     |
| `--claude-icon-lg` | `20px` | **`1.5px`**  | Modal headers, empty states, feature callout anchors                       |

- **Geometry**: Always use round linecaps and round linejoins (`lucide-react` defaults match cleanly once `strokeWidth` is dialed down to `1.5`).
- **Active State Rule**: Signal selection or focus via **quiet ink/clay color shifts** (`--claude-ink-muted → --claude-ink` or `--claude-clay`) and subtle `--claude-bg-subtle` backing—do **not** swap icons into heavy filled blobs or colorful gradient squares.
- **No Generic AI Cliché Icons**: Avoid stamping `Sparkles` (`✨`) onto every AI button or thinking disclosure; use the clean-room `WarmRayMark` emblem or plain functional verbs instead.

### Editorial Spot Illustrations (`1.35px` Single-Stroke Geometry)

- For pricing tiers, feature callouts, and empty states, pair **flat solid pastel surfaces** (`oat`, `peach`, `heather`, `cactus`, `periwinkle`) with restrained **`1.35px` monochrome single-stroke geometric line art** (`TierGrowthMark`, `ClaudeEditorialGlyph`, `OrganicScribbleArt`).
- Never mix filled isometric 3D icons, multi-color gradients, or thick cartoon outlines into Claude interfaces.

---

## 8. Voice & UX Copywriting Standards

Grounded in Anthropic's open-source `frontend-design` and `ux-copy` skills:

- **User perspective over system internals**: Write "Notifications" instead of "Webhook config", "Save changes" instead of "Submit".
- **Active voice & verb consistency**: A button labeled "Approve patch" yields a status reading "Patch approved".
- **Errors guide, never apologize**: Follow `What happened + Why + How to fix` (e.g., _"Enter a valid work or personal email address to receive a sign-in link."_ — no _"Oops! Sorry, something went wrong!"_).
- **Empty states invite action**: Explain what belongs there and offer one clear next step.
- **Calm sentence case**: Plain verbs, zero exclamation marks, zero marketing hype.

---

## 9. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** use cold Tailwind `slate-*` / `zinc-*` grays or stark `#ffffff` / `#000000` main page canvases.
2. **DO NOT** italicize, bold, or recolor a single phrase inside a display headline for fake emphasis (e.g., avoid `Question what's next with <em>quiet clarity</em>`). Set the entire headline in calm, upright `500` or `400` serif.
3. **DO NOT** stamp tracked-out `ALL-CAPS` monospace eyebrow labels above every heading, join metadata with decorative middle dots (`FIELD NOTE · 014`), add non-sequential numbers (`01 / 02 / 03`), or append `→` to every button.
4. **DO NOT** fill decorative hero/auth cards with multi-stop pastel gradients (`linear-gradient(oat, cactus, peach)`). Use flat solid pastel blocks (`oat`, `peach`, `heather`, `cactus`) with subtle single-stroke geometry or crisp product UI frames.
5. **DO NOT** flood pages with giant `#d97757` terracotta CTAs. Primary buttons remain ink/paper; reserve `#c6613f` / `#d97757` strictly for active send controls, subtle focal markers, and active status accents.
6. **DO NOT** render display serifs at `font-weight: 700` or compress tracking below `-0.02em`.
7. **DO NOT** leave UI icons at chunky default `strokeWidth={2}`, wrap icons in glossy gradient tiles, or stamp `✨ Sparkles` on every AI action.
8. **DO NOT** attach scroll-triggered slide-up animations to page sections or bouncy vertical hover-lifts to cards; keep motion grounded in direct user actions.
