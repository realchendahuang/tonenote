# DESIGN.md — Vintage Passport Stamp (`vintage-passport-stamp`)

> Clean-room historical security-print design system rooted in **Mid-Century Diplomatic Travel Booklets, Banknote Guilloché Security Line Engravings, Perforated Visa Stamps, and ICAO-Style Machine-Readable Zone (MRZ) Typography** — engineered for bilingual (`zh` / `en`) travel logs, event passbooks, international transit workspaces, certificate archives, and tactile editorial publications.

---

## 1. Philosophy & Visual Thesis: Security-Paper Tactility, Guilloché Precision & Ink-Pad Stamp Craft

Mid-century international passports represent a singular crossroads between bureaucratic precision and romantic mobility. Printed on high-cotton **security visa paper (`#F4F1E6`)** woven with razor-thin **guilloché rose-engine patterns**, each sewn page started as a disciplined blank ledger of numbered folios (`PAGE 14 · VISAS`) waiting to accumulate human history: slightly tilted **ink-pad teal (`#0D6666`)** arrival ovals, crisp **diplomatic burgundy (`#8E2036`)** transit octagons, **perforated visa stickers**, and a strict fixed-width **Machine-Readable Zone (`P<UTOTONENOTE<<...`)** anchoring the bottom margin in optical monospace.

**Vintage Passport Stamp (`vintage-passport-stamp`)** captures the unmistakable charm of authentic security printing without devolving into kitschy scrapbook clutter. Every surface retains calm cotton-paper legibility; guilloché security crosshatches (`.psp-guilloche-bg`) and sinusoidal ribbons (`PspGuillocheBand`) stay whisper-subtle so consular headings, bilingual endorsements, and border-entry tables command immediate clarity. When officers inspect booklets under dim customs booths, **UV Inspection Desk Mode (`.dark`)** shifts onto deep diplomatic leather (`#12181C` / `#192227`) illuminated by fluorescent security teal (`#5EEAD4`), UV burgundy rose (`#FF859C`), and gold-foil accents (`#E6BF6A`) — reproducing authentic ultraviolet passport verification while holding every text pair comfortably above WCAG 2.1 AA.

### Vintage Passport Stamp vs. Scrapbook Clutter & Generic Ticket UI (Mandatory Distinction)

| Dimension              | Vintage Passport Stamp (`vintage-passport-stamp`)                                                                                                                              | Generic Travel SaaS / Cluttered Scrapbook (Forbidden Here)                                         |
| :--------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **Emotional Register** | **Mid-century diplomatic poise, tactile security-print craft, cosmopolitan archive rigor**                                                                                     | Generic airline booking funnels, cartoon luggage clipart, or messy distressed grunge collages      |
| **Color Hierarchy**    | **Cotton security paper (`#f4f1e6`)**, **ink-pad teal (`#0d6666`)**, and **diplomatic burgundy (`#8e2036`)**, inverting cleanly to **UV leather (`#12181c`)** & `#5eead4`      | Loud primary rainbow stickers, sterile `#ffffff` plastic cards, or neon cyberpunk ticket gradients |
| **Security Craft**     | **Pure-SVG guilloché ribbons (`PspGuillocheBand`)**, **perforated stamp borders (`.psp-perforated`)**, **6 geometric ink stamps**, and **2-line MRZ bands (`.psp-mrz-strip`)** | Blurred `backdrop-blur-xl` cards, heavy drop shadows, or unreadable rotated background watermarks  |
| **Typographic Voice**  | **Embossed consular serif (`Libre Baskerville`)** + **mid-century form sans (`DM Sans`)** + **optical MRZ monospace (`IBM Plex Mono`, `P<UTOTONENOTE<<...`)** + CJK fallbacks  | Casual handwritten brush scripts or proportional numbers breaking 44-character MRZ alignment       |
| **Spatial Framing**    | **Numbered passport folios** with subtle `4px` rounded booklet corners (`--psp-radius-booklet`), perforated inserts, and fixed MRZ footers                                     | Pillowy `rounded-3xl` consumer cards with inconsistent margins and floating decorative badges      |

### Non-Negotiable Consular Security-Print Laws

1. **Guilloché Whispers, Ink Stamps Speak**: Security background line patterns (`.psp-guilloche-bg` and `PspGuillocheBand`) must remain low-opacity geometric filigree (`--psp-guilloche`) so consular body text and date stamps never lose figure-ground contrast.
2. **Ink-Pad Color Semantics**: Visa ink-pad teal (`--psp-teal`) governs arrivals, primary consular actions, active switches, and focus outlines; diplomatic burgundy (`--psp-burgundy`) marks high-priority diplomatic endorsements, departure stamps, and validation errors; customs cobalt (`--psp-cobalt`) denotes maritime/airmail port entries; embossed foil ochre (`--psp-ochre`) marks consular seals and special permits.
3. **Geometric Mode Encoding on Stamps**: Follow classic international border conventions — oval stamps denote primary entry (`oval-entry`), octagons denote diplomatic transit (`octagon-transit`), rectangles mark consular clearances (`rect-diplomatic`), circular rings mark airmail/airport posts (`round-airmail`), diamonds denote maritime ports (`diamond-maritime`), and hexagons denote customs checks (`hex-customs`).
4. **Honest Fixed-Width MRZ Bands**: Whenever rendering a Machine-Readable Zone (`.psp-mrz-strip` / `<PspMrzBand>`), enforce `.psp-mono` with wide character tracking (`0.14em`), uppercase filler chevrons (`<`), and explicit `overflow-x-auto` so `390px` phones display crisp optical code without wrapping breakage.
5. **Daylight Visa Paper & UV Inspection Polarity**: Light Mode (`:root`, default) reproduces tactile security cotton pages read at a daylight border counter; Dark Mode (`.dark`) shifts seamlessly to a dark leather UV verification desk (`#12181C`) with zero broken contrast.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Mid-Century Security Visa Paper (`:root`, default Light Mode)** and **Diplomatic Leather & UV Inspection Desk (`.dark`)** declare semantic tokens matching `tokens.css` verbatim, mathematically verified at `>= 5.21:1` WCAG 2.1 AA across every rendered surface, hover state, and soft stamp wash.

| Token                  | `:root` (Visa Paper Light)                                                   | `.dark` (UV Inspection Dark)                                           | Security-Print Material & Role                                               |
| :--------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| `--psp-bg`             | `#f4f1e6` (Cotton Security Visa Paper)                                       | `#12181c` (Midnight Diplomatic Leather)                                | Primary passport page canvas applied to `.psp-root`                          |
| `--psp-bg-surface`     | `#eae5d5` (Guilloché Endsheet Tint)                                          | `#192227` (Passport Folio Sleeve)                                      | Secondary endsheets, filter bars, and transit ledger headers                 |
| `--psp-bg-elevated`    | `#fbf9f2` (Stamp Folio Sheet)                                                | `#212c33` (UV Inspection Light-Box)                                    | Elevated booklet cards (`.psp-booklet`) and perforated stamp trays           |
| `--psp-bg-mrz`         | `#e5e0cf` (MRZ Optical Reading Strip)                                        | `#0d1316` (Optical MRZ Scanner Band)                                   | Dedicated bottom band for `P<UTOTONENOTE<<...` MRZ strips (`.psp-mrz-strip`) |
| `--psp-bg-recess`      | `#dfd9c6` (Recessed Perforation Tray)                                        | `#0b1013` (Recessed Stamp Pad Well)                                    | Recessed switch tracks, empty compartments, and loader slots (`.psp-recess`) |
| `--psp-ink`            | `#1b2124` (Consular Engraving Ink)                                           | `#f1efe7` (Security Fibre Ivory)                                       | Primary booklet headlines, port titles, and MRZ characters                   |
| `--psp-ink-secondary`  | `#333e43` (Diplomatic Entry Note Ink)                                        | `#ccd3d6` (Consular Dispatch Chalk)                                    | Visa terms, travel annotations, and bilingual descriptions                   |
| `--psp-ink-muted`      | `#4b585d` (Folio Micro-Print Ink)                                            | `#9eb0b7` (UV Micro-Print Silver)                                      | Page numbers, issue dates, and form hints (`>= 5.21:1` L / `>= 6.35:1` D)    |
| `--psp-on-ink`         | `#fbf9f2`                                                                    | `#12181c`                                                              | Inverse ink strictly paired with `--psp-ink` action buttons                  |
| `--psp-border`         | `#c5beab` (Security Micro-Rule)                                              | `#2e3d46` (UV Booklet Seam)                                            | Inner table dividers, stamp tray hairlines, and section rules                |
| `--psp-border-strong`  | `#6a6353` (Perforated Booklet Frame)                                         | `#586d7a` (Leather Folio Stitch)                                       | Outer `.psp-booklet` frames, `.psp-perforated` dashes, and input borders     |
| `--psp-guilloche`      | `rgba(13, 102, 102, 0.12)`                                                   | `rgba(94, 234, 212, 0.11)`                                             | Subtle security crosshatch & guilloché line tint (`.psp-guilloche-bg`)       |
| `--psp-accent`         | `#0d6666` (Visa Ink-Pad Teal)                                                | `#5eead4` (Fluorescent Visa Teal)                                      | Canonical primary brand accent alias for system exporters                    |
| `--psp-on-accent`      | `#fbf9f2`                                                                    | `#0b1013`                                                              | High-contrast foreground strictly paired with `--psp-accent`                 |
| `--psp-teal`           | `#0d6666` (Visa Ink-Pad Teal)                                                | `#5eead4` (Fluorescent Visa Teal)                                      | Primary CTA fill, arrival stamps, active toggles, and keyboard focus ring    |
| `--psp-teal-hover`     | `#094f4f` (Deep Consular Teal)                                               | `#7cf0de` (Bright UV Teal)                                             | Hover/active fill for primary teal actions                                   |
| `--psp-teal-text`      | `#0a5252` (AA Ink-Pad Teal Ink)                                              | `#76eedc` (AA UV Teal Ink)                                             | AA-verified teal stamp labels, links, and soft teal badges                   |
| `--psp-on-teal`        | `#fbf9f2`                                                                    | `#0b1013`                                                              | Foreground ink strictly paired with `--psp-teal` button fills                |
| `--psp-teal-soft`      | `rgba(13, 102, 102, 0.11)`                                                   | `rgba(94, 234, 212, 0.15)`                                             | Soft arrival-stamp wash on visa pages and active rows                        |
| `--psp-burgundy`       | `#8e2036` (Diplomatic Burgundy Stamp)                                        | `#ff859c` (UV Crimson Stamp Rose)                                      | Diplomatic endorsements, exit stamps, and validation error outlines          |
| `--psp-burgundy-hover` | `#6f1729`                                                                    | `#ffa1b3`                                                              | Hover/active tone for burgundy stamp buttons                                 |
| `--psp-burgundy-text`  | `#7a1a2d` (AA Burgundy Stamp Ink)                                            | `#ffa0b2` (AA UV Rose Ink)                                             | AA-verified `role="alert"` validation copy and soft burgundy badges          |
| `--psp-on-burgundy`    | `#fbf9f2`                                                                    | `#12181c`                                                              | Foreground ink strictly paired with `--psp-burgundy` fills                   |
| `--psp-burgundy-soft`  | `rgba(142, 32, 54, 0.11)`                                                    | `rgba(255, 133, 156, 0.16)`                                            | Soft burgundy ink wash for diplomatic tags and alert callouts                |
| `--psp-cobalt`         | `#23477a` (Customs Port Cobalt)                                              | `#8cb8f5` (Night Customs Cobalt)                                       | Maritime & airmail port stamps and secondary transit actions                 |
| `--psp-cobalt-hover`   | `#19365e`                                                                    | `#a6c8f8`                                                              | Hover/active tone for customs cobalt buttons                                 |
| `--psp-cobalt-text`    | `#1e3e6b` (AA Port Cobalt Ink)                                               | `#a2c6f7` (AA Night Cobalt Ink)                                        | AA-verified port-of-entry badges and cobalt text labels                      |
| `--psp-on-cobalt`      | `#fbf9f2`                                                                    | `#0b1013`                                                              | Foreground ink strictly paired with `--psp-cobalt` fills                     |
| `--psp-cobalt-soft`    | `rgba(35, 71, 122, 0.11)`                                                    | `rgba(140, 184, 245, 0.16)`                                            | Cool cobalt wash for port-of-call stamps                                     |
| `--psp-ochre`          | `#7a5314` (Embossed Foil Seal Gold)                                          | `#e6bf6a` (Gold-Leaf Cover Stamp)                                      | Consular seal highlights, gold foil editions, and transit warnings           |
| `--psp-ochre-hover`    | `#5e3f0d`                                                                    | `#f0cf86`                                                              | Hover/active tone for embossed ochre controls                                |
| `--psp-ochre-text`     | `#66440c` (AA Foil Ochre Ink)                                                | `#edcb80` (AA Gold-Leaf Ink)                                           | AA-verified foil labels and soft ochre stamps                                |
| `--psp-on-ochre`       | `#fbf9f2`                                                                    | `#12181c`                                                              | Foreground ink strictly paired with `--psp-ochre` fills                      |
| `--psp-ochre-soft`     | `rgba(122, 83, 20, 0.12)`                                                    | `rgba(230, 191, 106, 0.16)`                                            | Warm foil-gold wash for consular endorsement badges                          |
| `--psp-shadow-booklet` | `0 10px 24px -16px rgba(27, 33, 36, 0.24), 0 1px 3px rgba(27, 33, 36, 0.08)` | `0 14px 32px -16px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.44)` | Subtle stitched passport-folio elevation                                     |
| `--psp-shadow-recess`  | `inset 0 2px 5px rgba(27, 33, 36, 0.09)`                                     | `inset 0 2px 8px rgba(0, 0, 0, 0.56)`                                  | Shallow recessed stamp tray well (`.psp-recess`)                             |

---

## 3. Typography & CJK Discipline

Diplomatic passport printing harmonizes three crisp typographic registers: **embossed consular serif (`Libre Baskerville`)** for state titles and formal endorsements, **mid-century travel sans (`DM Sans`)** for structured international form entries, and **optical fixed-pitch monospace (`IBM Plex Mono`)** for Machine-Readable Zone strips (`P<UTOTONENOTE<<...`), date stamps (`18 APR 1962`), and ICAO port identifiers (`AUR`, `ZRH`, `TYO`).

| Role                        | Token / Class                     | Scale & Leading           | Weight & Tracking                          | Passport & Visa Usage                                                   |
| :-------------------------- | :-------------------------------- | :------------------------ | :----------------------------------------- | :---------------------------------------------------------------------- |
| **Consular Embossed Serif** | `--psp-font-serif` (`.psp-serif`) | `22px–40px` / `1.12–1.24` | `700`, classic book proportion             | Booklet headers, state preambles, port titles, italic endorsements      |
| **Diplomatic Form UI Sans** | `--psp-font-sans`                 | `13px–15px` / `1.58–1.66` | `400–600`, `0`                             | Transit explanations, visa remarks, filter controls, input descriptions |
| **MRZ & Date-Stamp Mono**   | `--psp-font-mono` (`.psp-mono`)   | `10px–13px` / `1.42`      | `500–700`, `0.10em–0.14em`, `tabular-nums` | MRZ rows (`P<UTOTONENOTE<<...`), passport IDs (`UTO-1962`), stamp dates |

### Exact Font Stacks (`tokens.css`)

- `--psp-font-serif`: `"Libre Baskerville", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--psp-font-sans`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--psp-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- Web fonts load strictly via `brand.json` Google Fonts URLs with `display=swap`; zero `@import` rules appear in `tokens.css` and zero local font binaries are included.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Bilingual Diplomatic Headers**: Like real multi-language diplomatic passports (`PASSPORT / 护照`), pair crisp Chinese serif headings (`奥雷亚共和国领事护照`) at `leading-[1.24]` with compact uppercase Latin consular sublines (`REPUBLIC OF AUREA · UTO-1962`).
2. **Optical MRZ Character Pitch**: Always render Machine-Readable Zone strings inside `.psp-mrz-strip` with `whitespace-nowrap`, `IBM Plex Mono`, and `overflow-x-auto` so the 2-line optical zone retains unbroken fixed character width across desktop and narrow phones.
3. **Stamp Date Discipline**: Format border-entry stamp dates concisely (`18 APR 1962` / `1962-04-18`) in `.psp-mono` uppercase so dates fit cleanly inside oval and octagonal SVG rings without colliding with port legends.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Sewn Booklet Framing (`.psp-booklet`)**: Primary visa pages sit inside `1px` `--psp-border-strong` frames with authentic `4px` rounded booklet corners (`--psp-radius-booklet: 4px`), pure-SVG `<PspGuillocheBand>` security strips, and optional `<PspMrzBand>` optical footers.
2. **Perforated Stamp Insets (`.psp-perforated`)**: Individual visa sheets and interactive stamp canvases adopt a `2px dashed` outer perforation border paired with an inset `1px` hairline (`outline-offset: -5px`), evoking tear-out consular revenue stamps and adhesive visa foils.
3. **Guilloché Backdrop Discipline (`.psp-guilloche-bg`)**: Page shells apply a subtle `30° / -30°` security crosshatch (`--psp-guilloche`) over `--psp-bg`, maintaining effortless readability across every form and transit ledger.
4. **Passport Spread Proportions**: Landing and stamp studio views compose on balanced `7 / 5` or `6 / 6` spreads (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) gutters, echoing an open double-page visa spread lying flat on a customs desk.
5. **390px & 540px Mobile Safety Guarantees**:
   - Every scene root renders `<div className="psp-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child specifies `min-w-0` so long port names, visa codes, and headings wrap cleanly without blowing out mobile width.
   - Multi-column port-of-entry tables wrap inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[560px]`), and MRZ strips also scroll horizontally inside their `.psp-mrz-strip` band so `390px` viewports stay completely locked.
   - All buttons, tabs, and ink-pad swatches use `flex-wrap` with `>= 34px–44px` hit areas.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`PspConsularSeal`**: Clean-room Republic of Aurea consular crest uniting a meridian globe, stylized laurel ring, and security rosette.
- **`PspIcon`**: Standardized `lucide-react` wrapper enforcing `--psp-icon-stroke` (`1.55px`) security-engraving stroke across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`PspGuillocheBand`**: Pure-SVG interwoven dual-wave banknote guilloché ribbon rendered in teal and burgundy security strokes.
- **`PspVisaStamp`**: Six clean-room pure-SVG rubber ink-pad stamps (`oval-entry`, `octagon-transit`, `rect-diplomatic`, `round-airmail`, `diamond-maritime`, `hex-customs`) parameterized by ink tone (`teal`, `burgundy`, `cobalt`, `ochre`), port name, date stamp, code, and authentic tilt angle.
- **`PspMrzBand`**: Authentic 2-line ICAO-style optical Machine-Readable Zone strip (`P<UTOTONENOTE<<...`) automatically normalizing names into uppercase `<`-padded 44-character lines.
- **`PspBookletFrame`**: Signature visa page container with folio header (`PAGE 14 · VISAS`), guilloché divider strip, optional `.psp-perforated` body inset, and clean booklet elevation.
- **`PspButton`**: Rounded `3px` (`--psp-radius-control`) consular control in six semantic variants (`teal`, `burgundy`, `cobalt`, `ochre`, `ink`, `paper`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`PspInput`**: Recessed security-form input with optional monospace prefix badge, `focus-visible` ink-pad teal outline, and `aria-invalid="true"` + `role="alert"` burgundy validation copy.
- **`PspBadge`**: Crisp `3px` port & visa stamp pill across six semantic tones (`teal`, `burgundy`, `cobalt`, `ochre`, `ink`, `paper`).
- **`PspTabs`, `PspSwitch` & `PspLoader`**: Tabbed visa-class bars with `2px` bottom teal indicators, recessed `.psp-recess` toggle switches, and a `1600ms` MRZ optical scanner sweep loader (`.psp-mrz-scan`).

### Seven-State Interaction Matrix

| Component       | Default                                                          | Hover                                 | Active / Focus-Visible                                                       | Disabled / Loading / Error                                                                        |
| :-------------- | :--------------------------------------------------------------- | :------------------------------------ | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`PspButton`** | `1px` `--psp-border-strong`, `3px` crisp booklet corner          | Deepens cleanly to `-hover` (`150ms`) | Decisive `1px` stamp press; `2px` `--psp-teal` outline (`2px` offset)        | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`PspInput`**  | `--psp-bg-elevated`, `1px` `--psp-border-strong`, recessed field | Border sharpens                       | `2px solid var(--psp-teal)` focus outline                                    | `error`: `--psp-burgundy` border + `role="alert"` message in `--psp-burgundy-text`                |
| **`PspSwitch`** | `.psp-recess` stamp track, `1px` `--psp-border-strong`           | Border shifts to `--psp-teal`         | Active track fills `--psp-teal`; fibre-ivory thumb glides smoothly (`260ms`) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`PspTabs`**   | `--psp-bg-surface`, `1px` `--psp-border`                         | Text deepens to `--psp-ink`           | Active tab lifts to `--psp-bg-elevated` with `2px` `--psp-teal` bottom bar   | `focus-visible`: `2px` `--psp-teal` outline                                                       |

### Rubber-Stamp Impression Motion (`--psp-ease-stamp`)

| Token             | Value                                            | Consular Behavior                                                                    |
| :---------------- | :----------------------------------------------- | :----------------------------------------------------------------------------------- |
| `--psp-dur-tap`   | `150ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Crisp ink-pad selection, button hover shifts, and focus outlines (`.psp-transition`) |
| `--psp-dur-stamp` | `260ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Decisive rubber-stamp strike impression (`.psp-stamp-press`) and switch glides       |
| `--psp-dur-page`  | `420ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Smooth passport folio page transition across visa spreads                            |

Under `@media (prefers-reduced-motion: reduce)`, every transition and animation (`.psp-transition`, `.psp-stamp-press`, `.psp-mrz-scan`) collapses to `0.01ms` with zero motion distortion.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across security cotton paper, MRZ optical strips, recessed stamp trays, alpha-composited visa badges, and dark UV inspection panels is mathematically verified at or above **WCAG 2.1 AA (`>= 5.21:1`)**:

- **Mid-Century Security Visa Paper (`:root`, Light Mode)**:
  - Primary consular ink `--psp-ink` (`#1b2124`) on `--psp-bg` (`#f4f1e6`) = **`14.40:1`** (AAA); secondary ink `--psp-ink-secondary` (`#333e43`) on `--psp-bg` = **`9.72:1`** (AAA).
  - Muted micro-print ink `--psp-ink-muted` (`#4b585d`) on `--psp-bg` (`#f4f1e6`) = **`6.51:1`** (AA+) and on recessed tray `--psp-bg-recess` (`#dfd9c6`) = **`5.21:1`** (AA+).
  - Ink-Pad Teal & Diplomatic Burgundy: `--psp-on-teal` (`#fbf9f2`) on `--psp-teal` (`#0d6666`) = **`6.41:1`**; `--psp-on-burgundy` (`#fbf9f2`) on `--psp-burgundy` (`#8e2036`) = **`8.27:1`**; both `--psp-teal-text` and `--psp-burgundy-text` clear **`>= 5.7:1`** even inside alpha-composited soft washes over recessed trays.
  - Supporting Inks: `--psp-on-cobalt` on `--psp-cobalt` (`#23477a`) = **`8.84:1`**; `--psp-on-ochre` on `--psp-ochre` (`#7a5314`) = **`6.48:1`**.
- **Diplomatic Leather & UV Inspection Desk (`.dark`, Dark Mode)**:
  - Security fibre ivory `--psp-ink` (`#f1efe7`) on `--psp-bg` (`#12181c`) = **`15.55:1`** (AAA).
  - Muted UV ink `--psp-ink-muted` (`#9eb0b7`) on `--psp-bg` (`#12181c`) = **`7.97:1`** (AAA) and on `--psp-bg-elevated` (`#212c33`) = **`6.35:1`** (AA+).
  - UV Fluorescent Accents: `--psp-on-teal` (`#0b1013`) on `--psp-teal` (`#5eead4`) = **`12.93:1`**; `--psp-on-burgundy` (`#12181c`) on `--psp-burgundy` (`#ff859c`) = **`7.75:1`** (`5.63:1` inside `--psp-burgundy-soft` over elevated); `--psp-on-cobalt` on `--psp-cobalt` = **`9.37:1`**; `--psp-on-ochre` on `--psp-ochre` = **`10.25:1`**.
- **Light/Dark Luminance Separation**: Security visa paper `#f4f1e6` (`L = 0.879`) vs. UV inspection desk `#12181c` (`L = 0.009`) achieves an unmistakable **`0.870`** polarity delta.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** clutter visa pages with chaotic tilted background watermarks or low-contrast scrapbook stickers behind body paragraphs — keep stamps framed inside dedicated visa cells or perforated panels with crisp breathing room.
2. **DO NOT** replace security-print craftsmanship with generic SaaS `rounded-3xl` glassy cards (`backdrop-blur`) or glowing cyber-ticket gradients — booklets use opaque security paper, `4px` corners (`--psp-radius-booklet`), and subtle guilloché hairlines.
3. **DO NOT** render Machine-Readable Zone bands (`P<UTOTONENOTE<<...`) in proportional sans-serif or break filler chevrons mid-line — always enforce `.psp-mrz-strip` (`IBM Plex Mono`, `tabular-nums`, `overflow-x-auto`).
4. **DO NOT** mix arbitrary neon ink colors outside the disciplined consular ink-pad canon (`--psp-teal`, `--psp-burgundy`, `--psp-cobalt`, `--psp-ochre`).
5. **DO NOT** hardcode polarity-breaking raw hex values in interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every stroke, stamp ring, and background surface through `--psp-*` CSS variables.
6. **DO NOT** omit `min-w-0` on booklet spread columns or `overflow-x-auto` on transit ledgers and MRZ strips — every screen must hold zero page-level horizontal scroll at `390px`.
7. **DO NOT** reproduce real national coats of arms, genuine passport serials, or biometric identifiers — construct every consular artifact clean-room under the fictional _Republic of Aurea (UTO-1962)_.
