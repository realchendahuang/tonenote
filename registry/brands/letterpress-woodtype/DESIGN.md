# DESIGN.md — Letterpress Woodtype (`letterpress-woodtype`)

> Clean-room historical print-editorial design system rooted in **19th-Century Broadside Letterpress Posters, End-Grain Woodtype Specimen Books (Hamilton Wood Type & Printing Museum / St Bride Library traditions), and Two-Color Carbon-and-Crimson Platen Presswork** — engineered for bilingual (`zh` / `en`) editorial publications, type foundries, cultural broadsides, archival specimen catalogs, and tactile interactive composing tools.

---

## 1. Philosophy & Visual Thesis: Relief Impression, Heavy Egyptian Slab Woodtype & Crimson Colophon Discipline

Nineteenth-century jobbing print shops solved a monumental visual communication challenge before photography or electric signage existed: how to command attention across a crowded railway station, theatre lobby, or town square using only hand-carved end-grain pearwood and rock-maple type blocks, brass rules, cast-iron composing chases, carbon lampblack ink, and heavy dampened cotton rag sheets. Rather than relying on soft blurs or synthetic gradients, master compositors built visual hierarchy through dramatic **scale contrast**, **tightly justified line lockups**, **ornamental crimson colophon rules (`#A8201A`)**, and the unmistakable physical **deboss bite** of a cast-iron platen striking thick cotton stock (`#F5EFE2`).

Every printed broadside was physically locked into a rigid steel **chase** with wooden furniture and quoins; nothing could float arbitrarily in mid-air because gravity and platen pressure demanded structural integrity. When translated to modern interfaces, **Letterpress Woodtype (`letterpress-woodtype`)** replaces fragile, weightless SaaS cards with authoritative **double-ruled chase containers (`.ltp-chase`)**, recessed **California Job Case specimen wells (`.ltp-deboss`)**, tabular pica-and-point metadata (`12-LINE PICA · 144 PT`), and bold two-pass typography pairing **Carbon Press Ink (`#1A1613`)** with **Crimson Colophon Rules (`#A8201A`)**. When pressroom work extends past dusk, **Nocturnal Iron Press Mode (`.dark`)** shifts onto an inked cast-iron press bed (`#181512` / `#221E1A`) illuminated by warm cotton-proof cream (`#F3ECE0`) and vermilion proof-lamp crimson (`#FF7870`) — preserving the tactile gravity of the foundry without harsh pure-black glare.

### Letterpress Woodtype vs. Generic Flat SaaS & Retro Kitsch (Mandatory Distinction)

| Dimension              | Letterpress Woodtype (`letterpress-woodtype`)                                                                                                                                | Generic SaaS / Overcooked Vintage Kitsch (Forbidden Here)                                               |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| **Emotional Register** | **Tactile print-foundry authority, Victorian broadside clarity, dignified mechanical precision**                                                                             | Soft gradient startup dashboards, distressed grunge clipart, or noisy fake-rust textures                |
| **Color Hierarchy**    | **Debossed cotton rag (`#f5efe2`)**, **carbon press ink (`#1a1613`)**, and **crimson colophon rules (`#a8201a`)**, shifting to **iron press bed (`#181512`)** & `#ff7870`    | Neon purple/cyan SaaS gradients, pure `#ffffff` sterile sheets, or washed-out low-contrast sepia blurs  |
| **Structural Craft**   | **2px iron chase borders (`.ltp-chase`)**, **double crimson colophon rules (`.ltp-colophon-rule`)**, **recessed type-tray wells (`.ltp-deboss`)**, and `2px` trimmed corners | Pillowy `rounded-3xl` cards, translucent `backdrop-blur-xl` glass sheets, or bouncy cartoon shadows     |
| **Typographic Voice**  | **Heavy slab woodtype (`Alfa Slab One`)** + **transitional specimen serif (`Libre Baskerville`)** + **tabular pica monospace (`IBM Plex Mono`)** + CJK Song/Ming fallbacks   | Homogeneous geometric sans everywhere with no display-to-caption rhythm or misaligned proportional data |
| **Ornamentation**      | **Clean-room pure-SVG woodcut plates (`LtpSpecimenPlate`)**, printer's diamonds (`★`, `¶`, `✦`), and calibrated pica measures                                                | Heavy raster noise overlays, illegible script fonts, or decorative clutter obscuring body copy          |

### Non-Negotiable Print-Foundry Laws

1. **Physical Lockup Over Floating Weightlessness**: Every content module behaves as a locked galley form inside a `2px` `--ltp-rule` iron chase or a recessed `.ltp-deboss` woodtype compartment. Avoid arbitrary floating elements detached from the broadside column grid.
2. **Two-Pass Ink Discipline (Carbon + Crimson)**: Carbon press ink (`--ltp-ink`) carries primary broadside authority while crimson colophon ink (`--ltp-crimson`) acts as the rare, ceremonial second press pass — reserved for colophon double rules, primary actions, active keyboard focus rings, and validation alerts. Secondary workshop inks (`--ltp-ochre`, `--ltp-slate`, `--ltp-verdigris`) classify hardwood stocks, proof editions, and verified lockups without drowning the rag sheet in rainbow noise.
3. **Debossed Tactility Without Legibility Loss**: Subtle cotton-rag ruling (`.ltp-rag-bg`) and shallow letterpress impression shadows (`--ltp-shadow-deboss`, `--ltp-text-deboss`) convey physical relief while keeping every single body line, caption, and table cell crisp at `>= 5.14:1` WCAG 2.1 AA contrast.
4. **Honest Typographic Measure & Pica Accounting**: Every specimen sheet declares its foundry folio (`AWB-1884`), line measure (`24 PICAS`), body height (`12-LINE PICA · 144 PT`), and paper gram weight (`450 GSM`) in aligned tabular monospace (`.ltp-mono`).
5. **Dual-Polarity Pressroom Fidelity**: Daylight Cotton Rag (`:root`, default) reproduces hand-dampened 450gsm broadsides inspected under north foundry skylights; Nocturnal Iron Press (`.dark`) shifts seamlessly to an oiled cast-iron bed (`#181512`) with zero inverted polarity traps.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Debossed Cotton Rag Broadside (`:root`, default Light Mode)** and **Nocturnal Iron Press Bed (`.dark`)** declare a complete semantic token architecture. Every single token below matches `tokens.css` verbatim and has been mathematically audited across all surfaces, recessed compartments, button hover states, and alpha-composited badge washes.

| Token                   | `:root` (Cotton Rag Light)                                                         | `.dark` (Iron Press Dark)                                                       | Foundry Material & Role                                                       |
| :---------------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------------------------------------ | :---------------------------------------------------------------------------- |
| `--ltp-bg`              | `#f5efe2` (Debossed Cotton Rag)                                                    | `#181512` (Inked Iron Press Bed)                                                | Primary broadside canvas applied to `.ltp-root`                               |
| `--ltp-bg-surface`      | `#ebe2d0` (Specimen Tray Rag)                                                      | `#221e1a` (Woodtype Composing Galley)                                           | Secondary margin strips, filter shelves, and specimen headers                 |
| `--ltp-bg-elevated`     | `#fbf8f0` (Proof Sheet Stock)                                                      | `#2c2722` (Lamp-Lit Proof Tray)                                                 | Elevated chase cards (`.ltp-chase`), modals, and proof preview plates         |
| `--ltp-bg-recess`       | `#e2d7c1` (Debossed Chase Well)                                                    | `#110e0c` (Deep Roller Ink Well)                                                | Recessed type compartments (`.ltp-deboss`), empty states, and switch channels |
| `--ltp-bg-wood`         | `#efe5cf` (End-Grain Pearwood)                                                     | `#27211b` (Oiled Pearwood Cabinet)                                              | California Job Case tray backdrop and woodblock specimen bands                |
| `--ltp-ink`             | `#1a1613` (Carbon Press Ink)                                                       | `#f3ece0` (Cotton Proof Cream)                                                  | Primary broadside display headlines, body titles, and ledger cells            |
| `--ltp-ink-secondary`   | `#383029` (Lead Type Body Ink)                                                     | `#d4c8b6` (Specimen Lead Chalk)                                                 | Editorial essays, foundry descriptions, and specimen annotations              |
| `--ltp-ink-muted`       | `#54493e` (Colophon Footnote Ink)                                                  | `#b3a490` (Pressroom Caliper Ash)                                               | Pica gauges, point sizes, folio dates, and secondary labels (`>= 6.08:1`)     |
| `--ltp-on-ink`          | `#fbf8f0`                                                                          | `#181512`                                                                       | Inverse foreground strictly paired with `--ltp-ink` CTA slabs                 |
| `--ltp-border`          | `#cbbda6` (Hairline Furniture Rule)                                                | `#443b33` (Iron Galley Seam)                                                    | Internal specimen grid dividers, table row hairlines, and tray partitions     |
| `--ltp-border-strong`   | `#6e6050` (Brass Column Rule)                                                      | `#78695b` (Burnished Brass Rule)                                                | Secondary rule framing, input borders, and sub-chase boxes                    |
| `--ltp-rule`            | `#3b322b` (Heavy Iron Chase Rule)                                                  | `#c4b59f` (Luminous Galley Rule)                                                | Signature `2px` outer broadside border on `.ltp-chase` frames                 |
| `--ltp-grain`           | `rgba(56, 48, 41, 0.08)`                                                           | `rgba(243, 236, 224, 0.06)`                                                     | Delicate cotton-rag fibre and horizontal baseline ruling (`.ltp-rag-bg`)      |
| `--ltp-accent`          | `#a8201a` (Crimson Colophon)                                                       | `#ff7870` (Vermilion Proof Lamp)                                                | Canonical primary accent alias for external token exporters                   |
| `--ltp-on-accent`       | `#fbf8f0`                                                                          | `#181512`                                                                       | High-contrast foreground strictly paired with `--ltp-accent`                  |
| `--ltp-crimson`         | `#a8201a` (Crimson Colophon Rule)                                                  | `#ff7870` (Vermilion Proof Lamp)                                                | Primary action fill, double colophon rules, focus outlines, and error frames  |
| `--ltp-crimson-hover`   | `#871813` (Deep Cinnabar Press)                                                    | `#ff948d` (Bright Proof Vermilion)                                              | Hover/pressed fill for crimson primary controls (`9.12:1` Light)              |
| `--ltp-crimson-text`    | `#941b16` (AA Colophon Rubric Ink)                                                 | `#ff928b` (AA Lamp Rubric Ink)                                                  | AA-verified rubric links, inline alerts (`role="alert"`), and soft badges     |
| `--ltp-on-crimson`      | `#fbf8f0`                                                                          | `#181512`                                                                       | Foreground ink strictly paired with `--ltp-crimson` button fills              |
| `--ltp-crimson-soft`    | `rgba(168, 32, 26, 0.11)`                                                          | `rgba(255, 120, 112, 0.16)`                                                     | Soft rubric badge tint and active broadside colophon wash                     |
| `--ltp-ochre`           | `#7c4f13` (Burnished Pearwood)                                                     | `#e6b35c` (Brass Composing Rule)                                                | Hardwood stock badge fill, woodblock highlights, and edition stamps           |
| `--ltp-ochre-hover`     | `#613c0c`                                                                          | `#f0c478`                                                                       | Hover/active tone for ochre woodblock controls                                |
| `--ltp-ochre-text`      | `#69410d` (AA Pearwood Ink)                                                        | `#eec173` (AA Brass Rule Ink)                                                   | AA-verified wood-stock labels and soft ochre badges                           |
| `--ltp-on-ochre`        | `#fbf8f0`                                                                          | `#181512`                                                                       | Foreground ink strictly paired with `--ltp-ochre` fills                       |
| `--ltp-ochre-soft`      | `rgba(124, 79, 19, 0.12)`                                                          | `rgba(230, 179, 92, 0.16)`                                                      | Warm pearwood specimen tag wash                                               |
| `--ltp-slate`           | `#27485c` (Prussian Proof Blue)                                                    | `#87bede` (Steel Engraving Blue)                                                | Secondary editorial proof button fill and technical specification stamps      |
| `--ltp-slate-hover`     | `#1c3647`                                                                          | `#a1cde8`                                                                       | Hover/active tone for Prussian proof slate controls                           |
| `--ltp-slate-text`      | `#213f52` (AA Prussian Ink)                                                        | `#9ccae6` (AA Steel Proof Ink)                                                  | AA-verified technical notes, folio metadata links, and slate badges           |
| `--ltp-on-slate`        | `#fbf8f0`                                                                          | `#181512`                                                                       | Foreground ink strictly paired with `--ltp-slate` fills                       |
| `--ltp-slate-soft`      | `rgba(39, 72, 92, 0.11)`                                                           | `rgba(135, 190, 222, 0.16)`                                                     | Cool Prussian ink wash for archival specification tags                        |
| `--ltp-verdigris`       | `#255941` (Pressroom Copper Green)                                                 | `#78cfa0` (Patina Lockup Green)                                                 | Verified galley lockup fill and ready-to-print status actions                 |
| `--ltp-verdigris-hover` | `#1b4431`                                                                          | `#92dbb4`                                                                       | Hover/active tone for verified lockup buttons                                 |
| `--ltp-verdigris-text`  | `#1f4d38` (AA Copper Green Ink)                                                    | `#8cd8af` (AA Patina Green Ink)                                                 | AA-verified press-ready indicators and soft verdigris badges                  |
| `--ltp-on-verdigris`    | `#fbf8f0`                                                                          | `#181512`                                                                       | Foreground ink strictly paired with `--ltp-verdigris` fills                   |
| `--ltp-verdigris-soft`  | `rgba(37, 89, 65, 0.11)`                                                           | `rgba(120, 207, 160, 0.16)`                                                     | Soft copper-patina tint for verified press status chips                       |
| `--ltp-shadow-sheet`    | `0 10px 22px -16px rgba(26, 22, 19, 0.28), 0 1px 2px rgba(26, 22, 19, 0.1)`        | `0 14px 30px -16px rgba(0, 0, 0, 0.72), 0 2px 5px rgba(0, 0, 0, 0.45)`          | Crisp broadside sheet depth without soft SaaS halo blur                       |
| `--ltp-shadow-deboss`   | `inset 0 2px 5px rgba(26, 22, 19, 0.14), inset 0 -1px 0 rgba(255, 252, 244, 0.75)` | `inset 0 2px 7px rgba(0, 0, 0, 0.62), inset 0 -1px 0 rgba(243, 236, 224, 0.08)` | Physical relief impression inset for `.ltp-deboss` type compartments          |
| `--ltp-text-deboss`     | `0 1px 0 rgba(255, 252, 244, 0.72)`                                                | `0 1px 0 rgba(0, 0, 0, 0.65)`                                                   | Subtle letterpress bite highlight along display headlines (`.ltp-display`)    |

---

## 3. Typography & CJK Discipline

Victorian broadsides celebrated deliberate typographic contrast: towering **heavy Egyptian slab woodtype** headlines locked immediately above crisp **transitional book-serif** subtitles, utilitarian **archival UI sans** press notes, and strictly aligned **tabular monospace** pica-and-point specifications. Mixing four calibrated voices produces authentic specimen-book cadence while keeping long-form copy and mobile viewports effortlessly legible.

| Role                       | Token / Class                         | Scale & Leading           | Weight & Tracking                        | Foundry Usage                                                        |
| :------------------------- | :------------------------------------ | :------------------------ | :--------------------------------------- | :------------------------------------------------------------------- |
| **Heavy Slab Woodtype**    | `--ltp-font-display` (`.ltp-display`) | `26px–48px` / `1.02–1.14` | `400` (natural ultra), `0.01em`          | Broadside banner headlines, giant specimen sorts (`W`, `&`, `12-PT`) |
| **Specimen Book Serif**    | `--ltp-font-serif` (`.ltp-serif`)     | `16px–24px` / `1.35–1.55` | `400–700`, italic supported              | Colophon prefaces, foundry subheads, italic presswork inscriptions   |
| **Pressroom Catalog Sans** | `--ltp-font-sans`                     | `13px–15px` / `1.60–1.68` | `400–600`, `0`                           | Specimen commentary, filter labels, validation hints, form controls  |
| **Pica & Point Monospace** | `--ltp-font-mono` (`.ltp-mono`)       | `10px–13px` / `1.40`      | `400–700`, `0.08em–0.14em`, tabular-nums | Pica measures (`24 PICAS`), heights (`144 PT`), serials (`AWB-1884`) |

### Exact Font Stacks (`tokens.css`)

- `--ltp-font-display`: `"Alfa Slab One", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--ltp-font-serif`: `"Libre Baskerville", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--ltp-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--ltp-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- Web fonts load strictly through `brand.json` Google Fonts URLs with `display=swap`; zero `@import` directives exist inside `tokens.css`, and zero local binary font assets are shipped.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **CJK Display Balance**: Because `Alfa Slab One` carries dense Latin stroke weight, pair Chinese broadside headlines (e.g., `阿尔德维奇木活字铅印大展`) with `Noto Serif SC` bold and `leading-[1.24]` so intricate Song/Ming strokes retain crisp counters and never crowd vertical space.
2. **Tabular Type-Foundry Numerals**: Always apply `.ltp-mono` (`font-variant-numeric: tabular-nums`) to pica line heights (`12-LINE`), point measurements (`144 PT`), paper weights (`450 GSM`), and stock counts (`188 / 240 SORTS`) so bilingual inventory tables align cleanly across columns.
3. **Rule-Framed Catchwords & Tracking**: Reserve uppercase tracking (`0.12em–0.16em`) for brief Latin folio stamps (`AWB-1884 · SHEET 14`) while keeping Chinese tags at natural `0.04em–0.08em` spacing.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Iron Chase Framing (`.ltp-chase`)**: Every primary broadside card, specimen catalog panel, and pressroom calibration block locks inside a `2px` `--ltp-rule` border with `2px` trimmed corners (`--ltp-radius-chase: 2px`), optional corner registration marks, and a crimson double colophon header rule (`.ltp-colophon-rule`).
2. **Cotton-Rag Baseline Texture (`.ltp-rag-bg`)**: Page roots layer an ultra-subtle `24px` horizontal baseline grain (`--ltp-grain`) over `--ltp-bg`, giving broadsides the tactile cadence of mould-made cotton paper while keeping luminance contrast untouched.
3. **California Job Case Grid Rhythm**: Type specimen compartments inside the composing workbench arrange into clean responsive trays (`grid-cols-2 sm:grid-cols-4` or `grid-cols-3 sm:grid-cols-6`) separated by crisp `1px` `--ltp-border` wood partitions and recessed `.ltp-deboss` wells.
4. **Broadside Column Proportions**: Desktop landing and composing workbench views compose on `7 / 5` or `8 / 4` grids (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) furniture gutters so primary woodcut plates and live proof sheets receive generous breathing room beside their colophon specification rail.
5. **390px & 540px Mobile Safety Guarantees**:
   - Every view root declares `<div className="ltp-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child carries `min-w-0` so wide slab woodtype titles, long pica spec codes, and bilingual captions wrap cleanly without causing viewport overflow.
   - Multi-column woodtype fount ledgers sit inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[580px]`), keeping horizontal scroll isolated strictly inside the ledger frame.
   - Toolbar groups, specimen filters, and button rows use `flex-wrap` with `>= 36px–44px` tap targets so controls remain effortless on `390px` touch screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`LtpFoundryMark`**: Clean-room Aldwych Woodtype & Broadside Foundry emblem uniting an iron composing chase, crimson colophon diamond, and bracketed slab `A` woodcut sort.
- **`LtpIcon`**: Standardized `lucide-react` wrapper enforcing `--ltp-icon-stroke` (`1.6px`) boxwood-engraving weight across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`LtpBroadsideRule`**: Ornamental 19th-century crimson colophon double rule with centered printer's fleuron diamonds (`✦`) and tabular caption strip.
- **`LtpSpecimenPlate`**: Six clean-room pure-SVG 19th-century print-foundry plates (`broadside-poster`, `woodtype-case`, `colophon-seal`, `platen-press`, `ornament-fleuron`, `point-scale-gauge`) responsive to live crimson-rule and deboss modes.
- **`LtpChaseFrame`**: Signature iron-chase broadside card displaying folio code (`AWB-1884 · SHEET 14`), pica measure (`24 PICAS`), corner registration ticks, crimson colophon rule, and debossed or rag header band.
- **`LtpTypeTrayCell`**: Interactive California Job Case woodtype compartment displaying an oversized slab glyph, point body size, stock count, and pressed deboss highlight when selected.
- **`LtpButton`**: Trimmed `2px` (`--ltp-radius-control`) pressroom control in six semantic variants (`crimson`, `ink`, `ochre`, `slate`, `verdigris`, `rag`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`LtpInput`**: Debossed specification/form input with optional monospace prefix badge, `focus-visible` crimson outline, and `aria-invalid="true"` + `role="alert"` validation banner in `--ltp-crimson-text`.
- **`LtpBadge`**: Crisp `2px` foundry proof stamp across six semantic tones (`crimson`, `ochre`, `slate`, `verdigris`, `ink`, `rag`).
- **`LtpTabs`, `LtpSwitch` & `LtpLoader`**: Tabbed galley switches with `2px` bottom crimson ink rules, recessed woodblock toggle switches, and a `1500ms` ink-roller sweep progress bar (`.ltp-roller-pass`).

### Seven-State Interaction Matrix

| Component       | Default                                                              | Hover                                | Active / Focus-Visible                                                         | Disabled / Loading / Error                                                                        |
| :-------------- | :------------------------------------------------------------------- | :----------------------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`LtpButton`** | `1px` `--ltp-border-strong`, `2px` trimmed block corner              | Shifts crisply to `-hover` (`150ms`) | `translate-y-[1px]` platen press; `2px` `--ltp-crimson` outline (`2px` offset) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`LtpInput`**  | `--ltp-bg-elevated`, `1px` `--ltp-border-strong`, debossed inner rim | Border strengthens to `--ltp-rule`   | `2px solid var(--ltp-crimson)` focus outline                                   | `error`: `--ltp-crimson` border + `role="alert"` message in `--ltp-crimson-text`                  |
| **`LtpSwitch`** | `.ltp-deboss` recessed track, `1px` `--ltp-border-strong`            | Border shifts to `--ltp-crimson`     | Active track fills `--ltp-crimson`; rag-cream woodblock thumb glides (`260ms`) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`LtpTabs`**   | `--ltp-bg-surface`, `1px` `--ltp-border`                             | Label deepens to `--ltp-ink`         | Active tab lifts to `--ltp-bg-elevated` with `2px` `--ltp-crimson` bottom rule | `focus-visible`: `2px` `--ltp-crimson` outline                                                    |

### Mechanical Platen Press Motion (`--ltp-ease-platen`)

| Token              | Value                                            | Pressroom Behavior                                                                          |
| :----------------- | :----------------------------------------------- | :------------------------------------------------------------------------------------------ |
| `--ltp-dur-stamp`  | `150ms` with `cubic-bezier(0.24, 0.84, 0.32, 1)` | Tactile type-sort selection, button impression press, and border shifts (`.ltp-transition`) |
| `--ltp-dur-galley` | `260ms` with `cubic-bezier(0.24, 0.84, 0.32, 1)` | Galley tab changes, chase inspection drawers, and switch block glides                       |
| `--ltp-dur-proof`  | `420ms` with `cubic-bezier(0.24, 0.84, 0.32, 1)` | Fresh proof-sheet platen strike reveal (`.ltp-proof-strike`)                                |

Under `@media (prefers-reduced-motion: reduce)`, every transition and keyframe (`.ltp-transition`, `.ltp-proof-strike`, `.ltp-roller-pass`) collapses immediately to `0.01ms` with zero looping motion.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pairing across debossed cotton rag sheets, pearwood type trays, recessed chase wells, alpha-composited badge washes, and nocturnal iron press plates is mathematically verified at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Debossed Cotton Rag Broadside (`:root`, Light Mode)**:
  - Primary carbon press ink `--ltp-ink` (`#1a1613`) on `--ltp-bg` (`#f5efe2`) = **`15.69:1`** (AAA); secondary ink `--ltp-ink-secondary` (`#383029`) on `--ltp-bg` = **`11.29:1`** (AAA).
  - Muted colophon ink `--ltp-ink-muted` (`#54493e`) on `--ltp-bg` (`#f5efe2`) = **`7.64:1`** (AAA); even on the deepest debossed recess `--ltp-bg-recess` (`#e2d7c1`) = **`6.14:1`** (AA+).
  - Crimson Colophon Rule: `--ltp-on-crimson` (`#fbf8f0`) on `--ltp-crimson` (`#a8201a`) = **`6.86:1`** (`9.12:1` on `--ltp-crimson-hover`); `--ltp-crimson-text` (`#941b16`) on `--ltp-bg` = **`7.55:1`** and **`5.14:1`** even when composited inside `--ltp-crimson-soft` over `--ltp-bg-recess`.
  - Supporting Foundry Inks: `--ltp-on-ochre` on `--ltp-ochre` = **`6.63:1`**; `--ltp-on-slate` on `--ltp-slate` = **`9.13:1`**; `--ltp-on-verdigris` on `--ltp-verdigris` = **`7.66:1`**.
- **Nocturnal Iron Press Bed (`.dark`, Dark Mode)**:
  - Cotton proof cream `--ltp-ink` (`#f3ece0`) on `--ltp-bg` (`#181512`) = **`15.49:1`** (AAA).
  - Muted caliper ink `--ltp-ink-muted` (`#b3a490`) on `--ltp-bg` (`#181512`) = **`7.47:1`** (AAA) and on `--ltp-bg-elevated` (`#2c2722`) = **`6.08:1`** (AA+).
  - Vermilion Proof Lamp & Workshop Accents: `--ltp-on-crimson` (`#181512`) on `--ltp-crimson` (`#ff7870`) = **`7.08:1`**; `--ltp-crimson-text` (`#ff928b`) on `--ltp-bg-elevated` = **`6.85:1`** (`5.25:1` inside `--ltp-crimson-soft` over elevated); `--ltp-on-ochre` on `--ltp-ochre` = **`9.50:1`**; `--ltp-on-slate` on `--ltp-slate` = **`9.05:1`**; `--ltp-on-verdigris` on `--ltp-verdigris` = **`9.73:1`**.
- **Light/Dark Luminance Separation**: Light cotton rag `#f5efe2` (`L = 0.866`) vs. nocturnal press bed `#181512` (`L = 0.008`) maintains a decisive **`0.859`** polarity separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** reduce Letterpress Woodtype to a generic SaaS template with `rounded-2xl` / `rounded-3xl` floating cards, frosted glass `backdrop-blur`, or neon purple/blue glow gradients — every panel locks cleanly inside a `2px` iron chase (`.ltp-chase`) or debossed tray (`.ltp-deboss`).
2. **DO NOT** smear unreadable distressed grunge or heavy halftone noise behind small body copy — cotton-rag texture (`.ltp-rag-bg`) must remain whisper-faint so carbon press ink maintains its crisp `> 11:1` reading clarity.
3. **DO NOT** flood the broadside with more than one dominant display accent at once — carbon ink (`--ltp-ink`) sets the foundation and crimson (`--ltp-crimson`) provides the disciplined second press pass; keep ochre, slate, and verdigris strictly semantic.
4. **DO NOT** set pica line heights, point sizes, or foundry shelf codes in proportional sans-serif — always enforce `.ltp-mono` (`tabular-nums`) so specimen ledgers line up to the exact point.
5. **DO NOT** hardcode raw polarity-breaking hex values inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`) — route every surface, border, SVG fill, and text color through `--ltp-*` CSS custom properties so Light Rag and Nocturnal Press Bed swap without visual failure.
6. **DO NOT** drop `min-w-0` on broadside grid columns or `overflow-x-auto` on pica inventory tables — every specimen sheet must stay clean and free of page-level horizontal scroll at `390px`.
7. **DO NOT** copy trademarked museum scans or proprietary font binaries — compose every visual clean-room via `LtpSpecimenPlate` under the fictional _Aldwych Woodtype & Broadside Foundry (AWB-1884)_.
