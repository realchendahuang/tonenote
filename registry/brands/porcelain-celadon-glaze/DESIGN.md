# DESIGN.md — Porcelain Celadon Glaze (`porcelain-celadon-glaze`)

> Clean-room tactile-optical visual movement distilled from **fine Jingdezhen kaolin porcelain, Song Dynasty Ru-ware sky-blue glazes, Longquan thick celadon jade ceramics, and delicate ice-and-gold craquelure crackle networks** — realized across **Pale Jade-Porcelain Daylight (`:root` default: `#edf3f0` canvas / `#f9fcfb` vitrified kaolin cards / `#1b4d7a` kiln cobalt glaze)** and **Dark Kiln-Vitrine Gallery (`.dark`: `#121a18` dark kiln canvas / `#182421` illuminated plinths / `#7ec0f5` luminous cobalt)** inside the clean-room fictional conservation archive **Ru-Yao Celadon Vitrine**（景德青瓷器物馆 · `RYV-01`）.

---

## 1. Philosophy & Visual Thesis: Tactile Ceramic Glaze Optics, Distinct from Frosted Glass, Paper Editorial & Glossy Plastic

High-fired Song and Jingdezhen porcelain achieves an optical paradox rarely replicated in digital UI: a surface that is **hard yet unctuously soft**, **mineral yet luminous**, and **visually quiet yet rich with microscopic geological craft**. When iron-bearing glaze melts onto dense kaolin clay between `1,240 °C` and `1,310 °C` in a reduction kiln atmosphere (`Fe³⁺ → Fe²⁺`), microscopic suspended quartz crystals and trapped bubbles scatter incident light beneath a glassy `0.4 mm` silica skin. As the kiln cools, tiny differences in thermal contraction between clay body and glaze open gossamer **craquelure** (_kaipian_ / 开片) hairline networks — cool silver-ice fissures (_binglie_ / 冰裂) or warm iron-tinted golden threads (_jin-si_ / 金丝).

**Porcelain Celadon Glaze** translates those physical optical laws into a disciplined **tactile-optical** interface movement for museum archives, cultural registries, design ateliers, and serene knowledge tools. Within the broader tactile and optical families, Porcelain Celadon Glaze establishes a sharp, unmistakable visual territory:

- **Distinct from Spatial Vision Glass (`spatial-vision-glass`) & Frosted Glassmorphism**: Spatial glass relies on live translucent `backdrop-filter: blur(24px)` panes floating over blurred backdrops with neutral gray luminance and `28px` squircle windows. Porcelain Celadon Glaze is **vitrified, mineral, and opaque-translucent in light scatter rather than transparent blur** — its cards rest on solid kaolin porcelain (`--prc-bg-card`), lit from above by overhead museum vitrine cones (`--prc-vitrine-light`), accented along their top-left bevel by a crisp ceramic specular rim (`--prc-rim-specular`), and traced behind typography by delicate inline SVG craquelure hairlines (`<PrcCraquelureBackdrop>`).
- **Distinct from Parchment / Warm Editorial Paper & Japanese Washi**: Paper aesthetics lean on warm beige fiber noise, matte ink absorption, flat hairline rules, and organic rough edges. Porcelain Celadon Glaze is **cool pale jade-porcelain (`#edf3f0`)** rather than warm yellow paper, with a subtle top-left directional specular glaze reflection (`--prc-glaze-sheen`), turned `16px` wheel-thrown vessel geometry (`--prc-radius-card`), and saturated mineral accents — **Kiln Cobalt (`#1b4d7a` / `#7ec0f5`)**, **Longquan Celadon Jade (`#175b4b` / `#7fd8be`)**, **Jin-Si Ochre (`#744508` / `#ebc071`)**, and **Cinnabar Kiln Seal (`#942024` / `#f49398`)**.
- **Distinct from Skeuomorphic Glossy Web 2.0 Plastic & Neo-Claymorphism**: Plastic gloss uses heavy convex gel gradients, puffy inflated shadows, and high-saturation specular highlights that obscure copy. Porcelain Celadon Glaze confines specular shine strictly to a `1px` top-left rim (`--prc-rim-specular`) and an isolated ultra-soft directional glaze sheen (`--prc-glaze-sheen`) locked behind text (`isolation: isolate; z-index: -1; pointer-events: none;`), so every Chinese and English character remains effortless to read.
- **Distinct from Neo-Chinese Red-and-Gold Banquet Templates**: Rather than loud scarlet banners, saturated imperial yellow fills, or heavy ornamental cloud borders, **Ru-Yao Celadon Vitrine** honors Song literati restraint — pale celadon silence, sparing kiln-cobalt precision, a single square cinnabar kiln chop dot inside `<PrcKilnSealMark>`, and museum-grade archival typography.

### Five Non-Negotiable Porcelain Celadon Glaze Laws

1. **Pale Jade-Porcelain Daylight First (`#edf3f0`), Dark Kiln-Vitrine Second (`#121a18`)**: Light mode (`:root`) is the canonical gallery reading environment, modeling diffused northern skylight over pale Ru-ware celadon (`--prc-bg: #edf3f0`) and vitrified sweet-white kaolin cards (`--prc-bg-card: #f9fcfb`). Dark mode (`.dark`) shifts authentically into a low-lux conservation gallery vitrine (`--prc-bg: #121a18`, `--prc-bg-card: #182421`) where overhead museum spotlights illuminate luminous kiln-cobalt (`#7ec0f5`) and pale jade readouts without harsh neon bloom.
2. **Strictly Isolated Specular Sheen & Inline SVG Craquelure**: Decorative crackle lines (`--prc-crackle-line`, `--prc-crackle-gold`) and directional ceramic sheen (`--prc-glaze-sheen`) are optical atmosphere, never foreground competition. Every `.prc-vitrine-card` and `.prc-vitrine-active` establishes its own stacking context via `isolation: isolate` and places `::before` at `z-index: -1; pointer-events: none;`, while `<PrcCraquelureBackdrop>` sits strictly at `-z-10` beneath readable copy.
3. **Mineral Glaze Accent Discipline (Kiln Cobalt + Longquan Celadon + Sparing Cinnabar)**: Kiln Cobalt (`--prc-cobalt-fill`) governs primary actions, focus-visible rings, active tabs, and accession codes. Longquan Celadon Jade (`--prc-celadon-fill` / `--prc-celadon-text`) encodes healthy conservation telemetry (`48% RH`), verified inspections, and secondary triggers. Jin-Si Golden Ochre (`--prc-ochre-text`) marks thermal firing studies and conservation advisories. Cinnabar Kiln Seal (`--prc-cinnabar-text`) is strictly reserved for authentication chops and validation alerts (`role="alert"`).
4. **Classical Gallery Serif × Calm Museum Sans × Tabular Kiln Mono**: Pair sculpted editorial serifs (`Cormorant Garamond` + `Noto Serif SC`) for exhibition headlines and vessel names with unhurried geometric sans (`DM Sans` + `PingFang SC` / `Noto Sans SC`) for provenance notes and `IBM Plex Mono` (`tabular-nums`) for accession numbers (`RYV-101`), kiln temperatures (`1,285 °C`), and refractive indices (`1.53 nD`).
5. **Uncompromised WCAG 2.1 AA Legibility Across Every State (`>= 5.39:1`)**: Never fade active text with translucent `opacity-80` or `opacity-90` modifiers, and never reuse dark-mode luminous cobalt (`#7ec0f5`) as ink on pale celadon light cards. Every text token, filled button, hover fill, active table row, and alpha-composited soft badge achieves at least `5.39:1` mathematical contrast in both polarities.

---

## 2. Color & Surface Hierarchy: Pale Jade-Porcelain Daylight (`:root`) & Dark Kiln-Vitrine Gallery (`.dark`)

Every color, rim, shadow, typography, geometry, and motion variable in **Porcelain Celadon Glaze** is strictly namespaced under `--prc-*` inside `tokens.css`, with explicit `color-scheme: light;` declared on `:root` (default) and `color-scheme: dark;` declared on `.dark`. The five-step elevation ladder (`--prc-bg-deep` → `--prc-bg` → `--prc-bg-surface` → `--prc-bg-card` → `--prc-bg-active`) ensures clear physical separation between recessed display trays, gallery backdrops, secondary ceramic plinths, primary vitrine cards, and selected archive rows.

| Token (`tokens.css`)   | `:root` Pale Celadon Daylight (Default) | `.dark` Dark Kiln-Vitrine Gallery         | Tactile-Optical Ceramic Role                                        |
| :--------------------- | :-------------------------------------- | :---------------------------------------- | :------------------------------------------------------------------ |
| `--prc-bg`             | `#edf3f0` (Pale Jade-Porcelain)         | `#121a18` (Dark Kiln Vitrine)             | Root museum gallery canvas (`.prc-root`)                            |
| `--prc-bg-deep`        | `#e1ebe6` (Recessed Celadon Well)       | `#0b1110` (Obsidian Display Well)         | Recessed display trays, text inputs & JSON previews (`.prc-tray`)   |
| `--prc-bg-card`        | `#f9fcfb` (Vitrified Kaolin Porcelain)  | `#182421` (Illuminated Vitrine Plinth)    | Primary porcelain vitrine card (`.prc-vitrine-card`)                |
| `--prc-bg-surface`     | `#e6f0eb` (Celadon Plinth Deck)         | `#202f2b` (Elevated Dark Kiln Plinth)     | Secondary plinth panels, tab rails & switch tracks (`.prc-plinth`)  |
| `--prc-bg-active`      | `#d6e6df` (Selected Celadon Slate)      | `#273a35` (Focused Vitrine Specimen Row)  | Selected ledger row & pressed specimen plinth                       |
| `--prc-ink`            | `#11211d` (Deep Kiln Charcoal)          | `#eef6f3` (Moon-White Porcelain Ink)      | Primary serif headings, vessel names & metric readouts              |
| `--prc-ink-sub`        | `#293f39` (Celadon Slate Body)          | `#cce0d9` (Soft Celadon Copy)             | Conservation descriptions, provenance prose & table values          |
| `--prc-ink-muted`      | `#3b554e` (AA Archival Caption Slate)   | `#a5c4ba` (AA Moonlit Celadon Label)      | Helper captions, humidity units & table headers (`>= 6.26:1`)       |
| `--prc-border`         | `#bcd0c7` (Soft Glaze Seam)             | `#2e453f` (Dark Celadon Seam)             | Standard vitrine perimeter & archive table dividers                 |
| `--prc-border-strong`  | `#6f8e81` (Kiln Foot-Ring Rim)          | `#47685f` (Highlighted Foot-Ring Rim)     | Input frames, outlined buttons & switch boundaries                  |
| `--prc-border-faint`   | `#d8e5df` (Delicate Vitrine Rule)       | `#21332e` (Subtle Vitrine Rule)           | Interior plinth separators & table row hairlines                    |
| `--prc-rim-specular`   | `rgba(255, 255, 255, 0.94)`             | `rgba(218, 240, 232, 0.24)`               | Directional `1px` top-left ceramic glaze specular edge              |
| `--prc-crackle-line`   | `rgba(56, 86, 78, 0.16)`                | `rgba(176, 214, 202, 0.16)`               | Delicate silver-ice inline SVG craquelure crackle stroke            |
| `--prc-crackle-gold`   | `rgba(138, 102, 42, 0.2)`               | `rgba(235, 192, 113, 0.22)`               | Subtle golden-thread _jin-si_ inline SVG craquelure stroke          |
| `--prc-vitrine-light`  | Overhead daylight museum skylight cones | Overhead low-lux cobalt & jade spotlights | Root viewport ambient museum lighting gradient                      |
| `--prc-glaze-sheen`    | Soft diagonal white glaze sheen         | Subtle `6%` moonlit ceramic sheen         | Isolated `::before` directional specular gloss (`z-index: -1`)      |
| `--prc-shadow-vitrine` | Layered soft ceramic card shadow + rim  | Deep dark vitrine drop shadow + top rim   | Resting museum vitrine elevation shadow                             |
| `--prc-shadow-plinth`  | Cobalt-tinted elevated plinth shadow    | Illuminated active vitrine plinth shadow  | Emphasized `.prc-vitrine-active` elevation shadow                   |
| `--prc-cobalt`         | `#1b4d7a` (Jingdezhen Kiln Cobalt)      | `#7ec0f5` (Luminous Vitrine Cobalt)       | Primary focus-visible outline, active border & SVG medallion stroke |
| `--prc-cobalt-text`    | `#154168` (AA Deep Kiln Cobalt Ink)     | `#95ccf8` (AA Sky Kiln Cobalt Ink)        | Readable cobalt links, accession codes & soft badges (`>= 5.42:1`)  |
| `--prc-cobalt-fill`    | `#1b4d7a` (w/ `#f7fbf9` ink)            | `#7ec0f5` (w/ `#0b1419` ink)              | Primary kiln cobalt button & active tab fill (`--prc-on-cobalt`)    |
| `--prc-cobalt-hover`   | `#143c60` (Deepened Cobalt Hover)       | `#9cd1fa` (Brightened Cobalt Hover)       | Solid high-contrast hover state for primary buttons (`>= 10.91:1`)  |
| `--prc-on-cobalt`      | `#f7fbf9` (Porcelain White)             | `#0b1419` (Deep Kiln Void)                | Guaranteed foreground ink on `--prc-cobalt-fill`                    |
| `--prc-cobalt-soft`    | `rgba(27, 77, 122, 0.1)`                | `rgba(126, 192, 245, 0.13)`               | Translucent cobalt glaze wash for badges & selected outlines        |
| `--prc-celadon`        | `#175b4b` (Longquan Celadon Jade)       | `#7fd8be` (Luminous Ru-Ware Jade)         | Secondary celadon rim, humidity beacon & medallion petals           |
| `--prc-celadon-text`   | `#124d3f` (AA Deep Longquan Ink)        | `#94e3cc` (AA Luminous Jade Ink)          | Nominal conservation status, RH readouts & verified banners         |
| `--prc-celadon-fill`   | `#175b4b` (w/ `#f7fbf9` ink)            | `#7fd8be` (w/ `#0b1714` ink)              | Secondary Longquan celadon action fill (`--prc-on-celadon`)         |
| `--prc-celadon-hover`  | `#11473a` (Deepened Celadon Hover)      | `#9ee4cf` (Brightened Celadon Hover)      | Solid high-contrast hover state for celadon buttons (`>= 10.13:1`)  |
| `--prc-on-celadon`     | `#f7fbf9` (Porcelain White)             | `#0b1714` (Deep Kiln Jade Ink)            | Guaranteed foreground ink on `--prc-celadon-fill`                   |
| `--prc-celadon-soft`   | `rgba(23, 91, 75, 0.1)`                 | `rgba(127, 216, 190, 0.13)`               | Translucent celadon badge wash                                      |
| `--prc-ochre`          | `#744508` (Jin-Si Kiln Ochre)           | `#ebc071` (Luminous Jin-Si Gold)          | Thermal study rim & oxidation atmosphere marker                     |
| `--prc-ochre-text`     | `#693e06` (AA Deep Jin-Si Ochre)        | `#f2cf8c` (AA Warm Jin-Si Gold)           | Conservation study advisory copy & golden-thread badges             |
| `--prc-ochre-fill`     | `#744508` (w/ `#ffffff` ink)            | `#ebc071` (w/ `#151109` ink)              | Ochre swatch & thermal study solid fill (`--prc-on-ochre`)          |
| `--prc-ochre-hover`    | `#5c3605` (Deepened Ochre Hover)        | `#f4d498` (Brightened Gold Hover)         | Solid high-contrast ochre hover state                               |
| `--prc-on-ochre`       | `#ffffff` (Pure Porcelain White)        | `#151109` (Dark Kiln Earth)               | Guaranteed foreground ink on `--prc-ochre-fill`                     |
| `--prc-ochre-soft`     | `rgba(116, 69, 8, 0.1)`                 | `rgba(235, 192, 113, 0.13)`               | Translucent ochre advisory wash                                     |
| `--prc-cinnabar`       | `#942024` (Cinnabar Kiln Seal)          | `#f49398` (Vitrine Cinnabar Rose)         | Error input perimeter & kiln seal chop square                       |
| `--prc-cinnabar-text`  | `#881b1f` (AA Deep Cinnabar Ink)        | `#fbadb1` (AA Soft Cinnabar Ink)          | Accessible `role="alert"` diagnostics & invalid passkey messages    |
| `--prc-cinnabar-fill`  | `#942024` (w/ `#ffffff` ink)            | `#f49398` (w/ `#180b0c` ink)              | Cinnabar kiln seal solid fill (`--prc-on-cinnabar`)                 |
| `--prc-cinnabar-hover` | `#78181b` (Deepened Cinnabar Hover)     | `#fcaeb2` (Brightened Rose Hover)         | Solid high-contrast cinnabar hover state                            |
| `--prc-on-cinnabar`    | `#ffffff` (Pure Porcelain White)        | `#180b0c` (Deep Seal Ink)                 | Guaranteed foreground ink on `--prc-cinnabar-fill`                  |
| `--prc-cinnabar-soft`  | `rgba(148, 32, 36, 0.1)`                | `rgba(244, 147, 152, 0.13)`               | Translucent cinnabar alert badge wash                               |
| `--prc-accent`         | `var(--prc-cobalt-fill)`                | `var(--prc-cobalt-fill)`                  | Canonical primary accent export bridge (`--prc-on-accent`)          |
| `--prc-on-accent`      | `var(--prc-on-cobalt)`                  | `var(--prc-on-cobalt)`                    | Canonical primary foreground export bridge                          |

### Surface Layering & Optical Pairing Discipline

- **Gallery Canvas → Vitrified Card → Secondary Plinth → Recessed Tray**: Mount primary narrative and workbench panels inside `.prc-vitrine-card` (`--prc-bg-card`) directly atop `.prc-root` (`--prc-bg` + `--prc-vitrine-light`). Place grouped sub-modules, vessel cards, and inspection sidebars inside `.prc-plinth` (`--prc-bg-surface`). Carve text inputs, archive data tables, optical vessel diagrams, and JSON vitrine configuration outputs downward into `.prc-tray` (`--prc-bg-deep`).
- **Directional Overhead Specular Rim**: Every `.prc-vitrine-card` applies `--prc-border` around its bottom-right edge while lifting `border-top-color` and `border-left-color` to `--prc-rim-specular`, reinforced by an internal `inset 1px 1px 0` specular highlight inside `--prc-shadow-vitrine`. This single directional cue turns flat green-gray boxes into tactile glazed ceramic slabs catching overhead museum light.
- **Separation of Structural Fill vs. Readable Ink Tokens**: Always bind text labels, accession numbers, links, and badge copy to `--prc-cobalt-text`, `--prc-celadon-text`, `--prc-ochre-text`, or `--prc-cinnabar-text`. Reserve `--prc-cobalt`, `--prc-celadon`, `--prc-ochre`, and `--prc-cinnabar` for borders, SVG strokes, status dots, and solid fills paired with `--prc-on-cobalt` / `--prc-on-celadon` / `--prc-on-ochre` / `--prc-on-cinnabar`.

---

## 3. Typography & CJK Discipline: Cormorant Garamond × DM Sans × IBM Plex Mono

Classical Song exhibition placards balance **high-contrast literary serif titles** with **unobtrusive modern explanatory prose** and **precision archival numbering**. **Porcelain Celadon Glaze** implements this triad using five curated Google Fonts declared in `brand.json` (`fontImportUrls`, zero `@import` inside `tokens.css`) backed by explicit Simplified Chinese system and web fallbacks:

- **Curatorial Display Serif (`--prc-font-display`)**: `"Cormorant Garamond", "Noto Serif SC", "Songti SC", "STSong", Georgia, serif` (`.prc-display`). Cormorant Garamond's sculpted terminals and delicate hairline modulation echo wheel-thrown ceramic rims and incised Song petals, harmonizing gracefully with `Noto Serif SC` / `Songti SC` for Chinese exhibition titles such as `景德青瓷器物馆` and `天青冰裂葵口洗`.
- **Museum Archive UI Sans (`--prc-font-ui`)**: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Clean geometric proportions and open counters keep provenance descriptions, conservation logs, toggle labels, and mobile form controls completely legible at `12px–15px` in both daylight and dark kiln-vitrine lighting.
- **Kiln Telemetry & Accession Monospace (`--prc-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.prc-mono`, `font-variant-numeric: tabular-nums`). Locks accession codes (`RYV-101`, `RYV-115`), firing temperatures (`1,245 °C`, `1,285 °C`), optical refractive indices (`1.53 nD`), relative humidity (`48% RH`), and vitrine JSON keys into aligned vertical columns that never jitter during slider interaction.

| Typographic Role              | Font Variable        | Size / Leading            | Weight    | Bilingual CJK & Museum Placard Guidance                                        |
| :---------------------------- | :------------------- | :------------------------ | :-------- | :----------------------------------------------------------------------------- |
| **Exhibition Hero H1**        | `--prc-font-display` | `30px–42px` / `1.12`      | `600–700` | Tight `-0.01em` Latin tracking; natural `0` tracking for Simplified Chinese    |
| **Vitrine Section Header H2** | `--prc-font-display` | `20px–28px` / `1.22`      | `600–700` | Always anchor above with uppercase `--prc-font-mono` archive eyebrow           |
| **Vessel Specimen Title H3**  | `--prc-font-display` | `18px–22px` / `1.28`      | `600–700` | Keep concise (`<= 2` lines); pair Chinese器型 with authentic English rendering |
| **Conservation Body & Notes** | `--prc-font-ui`      | `13px–15px` / `1.62–1.68` | `400–500` | Cap prose blocks at `56ch`; enforce `min-w-0` on flex/grid parents             |
| **Form & Plinth Labels**      | `--prc-font-ui`      | `12px–13.5px` / `1.4`     | `600`     | Bind to `--prc-ink` for primary labels and `--prc-ink-muted` for helper hints  |
| **Kiln Metrics & Accession**  | `--prc-font-mono`    | `11px–15px` / `1.4`       | `500–600` | Strict `tabular-nums`; reserve `tracking-[0.12em]` strictly for uppercase tags |
| **Vitrine Config JSON**       | `--prc-font-mono`    | `11.5px` / `1.65`         | `400–500` | Always render inside `.prc-tray overflow-x-auto` so narrow viewports stay safe |

### Bilingual Ceramic Nomenclature & CJK Guardrails

1. **Preserve Serif Weight `>= 600` on Display Headings**: Cormorant Garamond features refined hairline cross-strokes; setting display headings to `600` or `700` ensures stroke contrast remains luminous over `--prc-bg-card` in both Daylight and Dark Kiln-Vitrine modes without sparkling or breaking up on standard-DPI screens.
2. **Scoped Uppercase Tracking Only**: Restrict wide letter-spacing (`tracking-[0.1em]` to `tracking-[0.12em]`) to short uppercase Latin archive codes (`RYV-01`, `KILN GLAZE SWATCH BAR`, `CURATOR KILN PASSKEY`). Never apply artificial wide tracking to Simplified Chinese titles, tabs, or buttons.
3. **Never Dim Body or Metadata Text with Opacity**: Avoid `opacity-80`, `opacity-85`, or `opacity-90` on any readable text element. Communicate hierarchy strictly through the calibrated three-tier ink tokens (`--prc-ink`, `--prc-ink-sub`, `--prc-ink-muted`) so minimum contrast never drops unpredictably across surfaces.

---

## 4. Layout Rhythm, Museum Vitrine Grid & `390px` Mobile Safety

A museum vitrine creates reverence through **generous breathing margins**, **asymmetric focal framing** (editorial narrative paired beside a physical artifact study), and **disciplined elevation tiers** that collapse seamlessly from `1200px` gallery screens down to `390px` mobile phones.

1. **Centered Exhibition Stage (`max-w-[1160px]` to `max-w-[1180px]`)**: Wrap every scene inside `.prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9` with a centered column (`mx-auto max-w-[1160px] space-y-6`). Ambient vitrine ceiling light (`--prc-vitrine-light`) softly frames the porcelain cards rather than pressing containers flush against viewport boundaries.
2. **Asymmetric 12-Column Gallery Splits**: At desktop widths (`lg:grid-cols-12 gap-6`), pair 7-column or 8-column primary exhibition copy, interactive glaze benches, and conservation tables alongside 5-column or 4-column vessel inspection plinths and curatorial note streams. Below `1024px`, columns stack vertically in natural reading order with zero squeezed text.
3. **Turned Porcelain Radius Progression (`20px` → `16px` → `10px` → `999px`)**:
   - Outer exhibition stage frames: `--prc-radius-vitrine` (`20px`)
   - Primary vitrine porcelain cards (`.prc-vitrine-card`, `.prc-vitrine-active`): `--prc-radius-card` (`16px`)
   - Secondary ceramic plinths, recessed trays, inputs, buttons, and tabs: `--prc-radius-ctrl` (`10px`)
   - Conservation status badges, toggle tracks, and icon medallions: `--prc-radius-pill` (`999px`)
4. **Hairline Ceramic Crown Rule**: `<PrcVitrineCard>` tops every vitrine frame with a `2px` mineral glaze hairline transitioning from `--prc-cobalt` through `--prc-celadon` to `transparent` (when active) or `--prc-border-strong` through `--prc-border-faint` to `transparent` (when resting), echoing the subtle rim pooling of thick celadon glaze along a bowl's lip.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every CSS Grid column and flex child carrying titles, accession codes, or inputs declares `min-w-0` so long bilingual vessel names and email addresses wrap or truncate safely.
   - Multi-column conservation ledgers (`examples/workspace.tsx`) wrap `<table className="w-full min-w-[600px] ...">` inside an explicit `.prc-tray overflow-x-auto` wrapper.
   - Live JSON vitrine lighting snapshots (`examples/auth-and-settings.tsx`) render inside `<pre className="prc-tray prc-mono overflow-x-auto ...">` inside a `min-w-0` parent.
   - `<PrcTabs>`, `<PrcGlazeSwatchBar>`, badge rows, and header controls all use `flex-wrap` or responsive grid columns (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`) so every touch target remains comfortable at `390px`.

---

## 5. Component Rules, 7-State Boundaries & Unhurried Vitrine Motion

### Canonical Tactile-Optical Primitives (`primitives.tsx`)

- `<PrcKilnSealMark>`: Clean-room octagonal porcelain & kiln-cobalt lotus medallion accented by a single cinnabar kiln chop square — built 100% with `--prc-*` custom properties so it adapts cleanly across Daylight and Dark Kiln-Vitrine modes.
- `<PrcCraquelureBackdrop>`: Delicate inline SVG crackle-glaze hairline mesh supporting `variant="ice" | "gold" | "mixed"`, wired to `--prc-crackle-line` and `--prc-crackle-gold` with `pointer-events-none select-none aria-hidden="true"`.
- `<PrcVitrineCard>`: Signature ceramic showcase card (`.prc-vitrine-card` / `.prc-vitrine-active`) pairing the `2px` glaze rim crown, isolated `::before` directional specular glaze sheen (`isolation: isolate; z-index: -1;`), and optional background `<PrcCraquelureBackdrop>` at `-z-10`.
- `<PrcGlazeSwatchBar>`: Interactive six-glaze ceramic firing bar spanning Ru-Yao Sky (`1,240 °C`), Kaolin White (`1,310 °C`), Kiln Cobalt (`1,285 °C`), Longquan Jade (`1,270 °C`), Jin-Si Ochre (`1,220 °C`), and Cinnabar Seal (`780 °C`) with accessible `aria-pressed` selection.
- `<PrcIcon>`: Calibrated `lucide-react` wrapper locked to `--prc-icon-stroke` (`1.55px` default; `xs: 14px / 1.65px`, `sm: 16px / 1.55px`, `md: 18px / 1.5px`, `lg: 22px / 1.45px`).
- `<PrcButton>`, `<PrcBadge>`, `<PrcInput>`, `<PrcToggle>`, `<PrcTabs>`, `<PrcSpinner>`: Complete 7-state accessible control suite honoring keyboard focus outlines, `aria-busy`, `aria-invalid`, `aria-describedby`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Interactive Matrix

| Component       | Default                                                                                                                    | Hover                                                                                   | Focus-Visible & Active                                                                  | Selected / Loading / Disabled / Error                                                                                    |
| :-------------- | :------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **`PrcButton`** | `10px` ceramic radius (`cobalt` = `--prc-cobalt-fill`, `celadon` = `--prc-celadon-fill`, `outline` = `--prc-bg-card`)      | Solid `--prc-cobalt-hover` / `--prc-celadon-hover` or `--prc-bg-surface` lift (`150ms`) | `2px` `--prc-cobalt` outline (`2px` offset) + calm `active:scale-[0.985]` tactile press | `selected`: `--prc-cobalt-soft` + `--prc-cobalt-text`; `loading`: `aria-busy` + `<PrcSpinner>`; `disabled`: `opacity-45` |
| **`PrcInput`**  | Recessed `--prc-bg-deep` tray, `1px` `--prc-border-strong`, `10px` radius                                                  | Perimeter elevates cleanly to `--prc-cobalt`                                            | `2px` `--prc-cobalt` focus-visible ring (`2px` offset)                                  | `error`: `--prc-cinnabar` rim + `aria-invalid="true"` + `role="alert"` message in `--prc-cinnabar-text`                  |
| **`PrcTabs`**   | `.prc-plinth` segmented rail (`--prc-bg-surface` + `--prc-border`)                                                         | Inactive tab text rises from `--prc-ink-sub` to `--prc-ink`                             | Selected tab fills `--prc-cobalt-fill` with `--prc-on-cobalt` ink (`role="tab"`)        | Full `role="tablist"` & `aria-selected` semantics; wraps gracefully on `390px` screens                                   |
| **`PrcToggle`** | Recessed `--prc-bg-surface` capsule track with `--prc-border-strong` & `--prc-ink-muted` thumb                             | Track rim highlights crisply on focus/hover                                             | Checked track fills `--prc-cobalt-fill` with `--prc-on-cobalt` thumb gliding `20px`     | `disabled`: `opacity-45 cursor-not-allowed`; strictly `role="switch"` + `aria-checked`                                   |
| **`PrcBadge`**  | `999px` pill (`--prc-radius-pill`), `1px` calibrated border + soft glaze tint + `--prc-*-text` (`>= 5.39:1` AA everywhere) | Non-interactive archival metadata label                                                 | Inherits parent focus ring when nested inside triggers                                  | Alert & error statuses strictly map to `--prc-cinnabar` / `--prc-cinnabar-soft` / `--prc-cinnabar-text`                  |

### Unhurried Museum Vitrine Motion Tokens

| Token               | Value                            | Role                                                                      |
| :------------------ | :------------------------------- | :------------------------------------------------------------------------ |
| `--prc-dur-fast`    | `150ms`                          | Ceramic rim hover lift, button hover shift, and switch thumb glide        |
| `--prc-dur-base`    | `260ms`                          | Light/Dark gallery cross-fade, plinth selection, and tab transitions      |
| `--prc-dur-glaze`   | `420ms`                          | Unhurried `6px` vitrine card entrance settle (`.prc-vitrine-settle`)      |
| `--prc-dur-beam`    | `6.4s`                           | Quiet conservation humidity beacon breath (`.prc-glaze-breath`)           |
| `--prc-ease-glaze`  | `cubic-bezier(0.22, 1, 0.36, 1)` | Poised deceleration without elastic bounce, echoing turned ceramic weight |
| `--prc-icon-stroke` | `1.55`                           | Default porcelain stroke weight across `lucide-react` gallery controls    |

All prefixed keyframes (`prc-vitrine-settle`, `prc-glaze-breath`, `prc-kiln-spin`) and `.prc-root` / `.prc-transition` durations collapse cleanly to `0.01ms` and single iteration inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Pale Jade-Porcelain Daylight (`:root`, default)** and **Dark Kiln-Vitrine Gallery (`.dark`)** — have been mathematically verified against WCAG 2.1 AA (`>= 4.5:1` for normal copy, badges, and buttons) across every surface tier including worst-case active table rows (`--prc-bg-active`), solid hover fills, and alpha-composited translucent soft badges. The global minimum contrast ratio across all tested combinations is **`5.39:1`**.

| Pairing                                                                        | `:root` Pale Celadon Daylight Ratio            | `.dark` Dark Kiln-Vitrine Ratio                | Grade      |
| :----------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--prc-ink`) on Canvas (`--prc-bg`)                               | `#11211d` on `#edf3f0` → **14.84:1**           | `#eef6f3` on `#121a18` → **16.11:1**           | Pass (AAA) |
| Primary Ink (`--prc-ink`) on Card (`--prc-bg-card`)                            | `#11211d` on `#f9fcfb` → **16.16:1**           | `#eef6f3` on `#182421` → **14.55:1**           | Pass (AAA) |
| Primary Ink (`--prc-ink`) on Active Row (`--prc-bg-active`)                    | `#11211d` on `#d6e6df` → **12.90:1**           | `#eef6f3` on `#273a35` → **10.97:1**           | Pass (AAA) |
| Secondary Ink (`--prc-ink-sub`) on Active Row (`--prc-bg-active`)              | `#293f39` on `#d6e6df` → **8.71:1**            | `#cce0d9` on `#273a35` → **8.74:1**            | Pass (AAA) |
| Muted Ink (`--prc-ink-muted`) on Canvas (`--prc-bg`)                           | `#3b554e` on `#edf3f0` → **7.20:1**            | `#a5c4ba` on `#121a18` → **9.44:1**            | Pass (AAA) |
| Muted Ink (`--prc-ink-muted`) on Active Row (`--prc-bg-active`)                | `#3b554e` on `#d6e6df` → **6.26:1**            | `#a5c4ba` on `#273a35` → **6.43:1**            | Pass (AA+) |
| Kiln Cobalt CTA (`--prc-on-cobalt` on `--prc-cobalt-fill`)                     | `#f7fbf9` on `#1b4d7a` → **8.42:1**            | `#0b1419` on `#7ec0f5` → **9.52:1**            | Pass (AAA) |
| Kiln Cobalt Hover (`--prc-on-cobalt` on `--prc-cobalt-hover`)                  | `#f7fbf9` on `#143c60` → **10.91:1**           | `#0b1419` on `#9cd1fa` → **11.45:1**           | Pass (AAA) |
| Longquan Celadon CTA (`--prc-on-celadon` on `--prc-celadon-fill`)              | `#f7fbf9` on `#175b4b` → **7.64:1**            | `#0b1714` on `#7fd8be` → **10.87:1**           | Pass (AAA) |
| Longquan Celadon Hover (`--prc-on-celadon` on `--prc-celadon-hover`)           | `#f7fbf9` on `#11473a` → **10.13:1**           | `#0b1714` on `#9ee4cf` → **12.60:1**           | Pass (AAA) |
| Kiln Cobalt Soft Badge (`--prc-cobalt-text` on `--prc-cobalt-soft` / active)   | `#154168` on `10%` over `#d6e6df` → **7.03:1** | `#95ccf8` on `13%` over `#273a35` → **5.42:1** | Pass (AA+) |
| Celadon Soft Badge (`--prc-celadon-text` on `--prc-celadon-soft` / active)     | `#124d3f` on `10%` over `#d6e6df` → **6.51:1** | `#94e3cc` on `13%` over `#273a35` → **6.05:1** | Pass (AA+) |
| Jin-Si Ochre Soft Badge (`--prc-ochre-text` on `--prc-ochre-soft` / active)    | `#693e06` on `10%` over `#d6e6df` → **6.12:1** | `#f2cf8c` on `13%` over `#273a35` → **6.11:1** | Pass (AA+) |
| Cinnabar Alert Badge (`--prc-cinnabar-text` on `--prc-cinnabar-soft` / active) | `#881b1f` on `10%` over `#d6e6df` → **6.20:1** | `#fbadb1` on `13%` over `#273a35` → **5.39:1** | Pass (AA+) |

### Polarity Separation & Cover Contrast Guarantee

- **Light vs. Dark Canvas Luminance Separation**: Pale Jade-Porcelain Light (`#edf3f0`, `L = 0.884`) vs. Dark Kiln-Vitrine (`#121a18`, `L = 0.009`) achieves a **`0.875` relative luminance delta** (far exceeding the `0.20` minimum separation threshold), guaranteeing unmistakable day/night gallery polarity.
- **Standalone Cover Artwork Verification**: Every text pair rendered inside `cover.tsx` uses direct hex values verified well above `4.5:1` (`#3b554e` on `#edf3f0` = `7.20:1`, `#11211d` on `#f9fcfb` = `16.16:1`, `#154168` on `#f9fcfb` = `10.02:1`, `#124d3f` on `#f9fcfb` = `9.32:1`, `#881b1f` on `#f9fcfb` = `9.05:1`, `#f7fbf9` on `#1b4d7a` = `8.42:1`).
- **Zero Hardcoded Polarity Literals in Scenes**: Neither `primitives.tsx` nor any file under `examples/` hardcodes raw `#edf3f0`, `#121a18`, `bg-white`, or `text-black` classes; every foreground, surface, rim, and icon adapts exclusively through `--prc-*` CSS variables.

---

## 7. Anti-Slop Redlines & Ceramic Authenticity Guardrails

Guard against these seven anti-patterns that reduce **Porcelain Celadon Glaze** into generic mint SaaS, noisy glassmorphism, or kitsch tourist chinoiserie:

1. **NO Unisolated Glaze Overlays Painting Over Text**: Never attach a `::before` or `::after` ceramic sheen or SVG craquelure layer without `isolation: isolate` on the parent and `z-index: -1; pointer-events: none;` on the overlay. Specular glaze light must always sit behind foreground typography and interactive targets.
2. **NO Translucent Opacity Dimming on Active Text**: Never apply `opacity-80`, `opacity-85`, or `opacity-90` to text, captions, tab counts, or hovered buttons. Use explicit AA semantic tokens (`--prc-ink-sub`, `--prc-ink-muted`, `--prc-cobalt-hover`, `--prc-celadon-hover`) so legibility stays mathematically guaranteed across both light and dark vitrines.
3. **NO Heavy Craquelure Noise or Muddy Raster Textures**: Keep `<PrcCraquelureBackdrop>` sparse, crisp, and low-opacity (`--prc-crackle-line` and `--prc-crackle-gold`) using clean inline SVG geometry. Heavy dark crackle grids or tiled JPEG ceramic backgrounds break visual calm and degrade reading comfort.
4. **NO Neon Mint, Saturated Cyan, or Banquet Red-Gold Clichés**: Celadon is subtle mineral jade (`#edf3f0` / `#175b4b`), never electric mint (`#00ffaa`). Reserve Cinnabar (`--prc-cinnabar-fill`) sparingly for kiln seal marks and error states — never paint whole hero banners in imperial red or metallic gold gradients.
5. **NO Cross-Polarity Accent Leaks**: Never render Dark Kiln-Vitrine sky cobalt (`#7ec0f5`) or luminous jade (`#7fd8be`) as foreground text on Pale Celadon Light cards (`#f9fcfb`), where contrast drops below `2.1:1`. Always resolve foreground colors through `--prc-cobalt-text` and `--prc-celadon-text`.
6. **NO Clipped Tables or Horizontal Document Overflow at `390px`**: Always keep `.prc-root` constrained with `overflow-x-hidden`, give every grid/flex wrapper `min-w-0`, and wrap archive specimen tables and JSON lighting profiles in `overflow-x-auto`.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Statements**: Keep every custom property strictly under `--prc-*`, every utility class under `.prc-*`, every keyframe under `prc-*`, and declare all Google Fonts solely inside `brand.json` (`fontImportUrls`).
