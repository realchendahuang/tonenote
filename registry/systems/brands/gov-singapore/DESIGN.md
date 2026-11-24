# DESIGN.md — Singapore Government Design System / SGDS (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from the **Singapore Government Design System (`github.com/GovTechSG/sgds`, `github.com/GovTechSG/sgds-web-component`, and `designsystem.tech.gov.sg`, MIT)** alongside companion Singapore public-sector accessibility conventions. Captures the unmistakable clarity of Asia's benchmark digital-government architecture: an expandable official Masthead verification strip, authoritative **Civic Crimson (`#C8102E` AA)** anchored by **Deep Civic Navy (`#1A2B49`)**, crisp `Inter` + Simplified Chinese typography, four-language inclusive civic navigation (`EN / 中文 / Bahasa / தமிழ்`), CivicPass QR digital-identity flows, and numbered public e-service steppers. All scenes demonstrate the fictional public agency **Meridian Civic Digital Services (狮城公共数字政务 · `services.meridiancivic.example`)** with zero official Singapore state crests, Merlion marks, Singpass trademarks, or `.gov.sg` domains.

---

## 1. Philosophy & Visual Thesis: Trustworthy Asian Digital-Civic Clarity

Public digital services operate under an unforgiving design mandate: unlike commercial consumer apps, citizens cannot opt out when applying for housing grants, renewing identity passes, checking healthcare subsidies, or verifying official notices. A single ambiguous link, low-contrast error message, or untrustworthy header creates immediate anxiety — particularly for elderly residents, low-vision users, and multilingual households accessing e-services on compact smartphones.

The Singapore Government Design System (SGDS) responds to this challenge with **warm institutional precision**: unmistakably authoritative without feeling cold or bureaucratic, fast and modern on mobile without drifting into decorative startup tropes.

Four core design principles anchor every surface, color token, and interactive component in this pack:

1. **Verifiable Trust Before Content (The Official Masthead)**: Every public portal and transactional e-service opens with a compact, unmistakable **Masthead Verification Strip** (`--sgv-masthead-bg` `#EDF0F5` Light / `#0A1220` Dark). Citizens immediately see the agency notice and can expand the two-column verification guide (`How to identify ▾`) to verify the official domain suffix and HTTPS padlock before typing personal data.
2. **Civic Crimson & Deep Civic Navy Dual Anchor**: Rather than relying exclusively on monochrome black or generic utility blue, SGDS derives institutional warmth and gravity from two disciplined colors:
   - **Civic Crimson (`--sgv-primary` `#C8102E` Light, `5.88:1` AA with `#FFFFFF`)**: Rationed strictly for decisive citizen commitments — launching CivicPass sign-in, advancing multi-step applications, submitting declarations, and highlighting active progress steps. In Dark mode, raw `#C8102E` sinks into navy surfaces, so text-bearing dark primaries calibrate smoothly to `#FF7B89` paired with deep crimson ink `#24060B` (`7.64:1` AAA).
   - **Deep Civic Navy (`--sgv-navy` `#1A2B49`, `14.13:1` AAA with `#FFFFFF`)**: Establishes calm institutional stature across hero banners, authority summary cards, navigation headings, and official verification strips.
   - **Civic Action Blue (`--sgv-link` `#0F5CA8` Light / `#6CB4FF` Dark)**: Separates informational hyperlinks and keyboard focus rings (`--sgv-focus`) cleanly from red validation errors and crimson CTAs.
3. **Four-Language Inclusive Hospitality**: Reflecting Singapore's multilingual society, digital public portals must accommodate English, Simplified Chinese (`中文`), Malay (`Bahasa`), and Tamil (`தமிழ்`) with equal dignity. Interfaces leave generous horizontal breathing room, avoid brittle fixed-width labels, and pair `Inter` (adopted in SGDS v3) with crisp Simplified Chinese sans fallbacks (`PingFang SC` / `Noto Sans SC`).
4. **Effortless Digital e-Services (CivicPass Pre-Fill & Steppers)**: Friction is removed through verified data pre-fill (clean-room CivicPass / MyData analog) and crystal-clear numbered steppers (`<SgdsStepper>`). Whenever validation errors arise, an explicit `role="alert"` top Error Summary banner lists every issue plainly so citizens never hunt blindly across long forms.

### Completing ToneNote's Five-Nation Civic Design Atlas

Positioning `gov-singapore` alongside the world's other four landmark public-sector design systems highlights its distinctive visual voice:

- **Versus GOV.UK**: GOV.UK emphasizes stark black `#0B0C0C` headers, `0px` corners, Transport/GDS sans, high-visibility `#FFDD00` focus blocks, and start-green `#0F7A52` buttons. SGDS introduces softer `6px`–`12px` card ergonomics, warm Civic Crimson (`#C8102E`) + Deep Civic Navy (`#1A2B49`), interactive QR digital-identity pre-fill, and multilingual navigation pills.
- **Versus USWDS Civic**: USWDS pairs Federal Blue (`#005EA2`), authoritative `Merriweather` serif headlines, `8px` left-bar site alerts, and `0px` square form fields. SGDS adopts a unified geometric sans hierarchy (`Inter` + `Noto Sans SC`), cleaner `6px` rounded controls, crimson-anchored steppers, and compact Asian mobile-first e-service cards.
- **Versus Digital Agency JP & France DSFR**: Japan's Digital Agency centers on `#0017C1` sea blue and Japanese grid typography; France's DSFR centers on Bleu France `#000091` and tricolore editorial discipline. SGDS brings Southeast Asia's signature multilingual e-government craft — Masthead verification, Civic Crimson + Deep Navy dignity, and rapid QR/stepper digital-service completion.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every neutral surface, Masthead band, Deep Civic Navy authority token, Civic Crimson action token, semantic advisory set, radius step, shadow, and motion variable in `tokens.css` is documented below across Light (`:root`, default) and Dark (`.dark`).

| Semantic Role                  | Token (`tokens.css`)                                                                  | Light (`:root` Default)                       | Dark (`.dark`)                                | Digital Public-Service & e-Service Usage                                                                                                                                                                             |
| :----------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Root Base Backdrop**         | `--sgv-bg`                                                                            | `#ffffff`                                     | `#0d1524`                                     | Primary document backdrop and sticky navigation header surface                                                                                                                                                       |
| **Application Civic Canvas**   | `--sgv-bg-canvas`                                                                     | `#f7f8fa`                                     | `#0d1524`                                     | Crisp off-white / deep night-navy canvas framing elevated e-service cards                                                                                                                                            |
| **Primary Card Surface**       | `--sgv-bg-surface`                                                                    | `#ffffff`                                     | `#131f35`                                     | Service directory cards, application forms, status tables, QR cards                                                                                                                                                  |
| **Elevated Plane / Inspector** | `--sgv-bg-elevated`                                                                   | `#ffffff`                                     | `#1b2a46`                                     | Active timeline drawers, highlighted summary cards, nested disclosure trays                                                                                                                                          |
| **Subtle Recessed Well**       | `--sgv-bg-subtle`                                                                     | `#eef1f5`                                     | `#18253d`                                     | Table header strips, language switcher tracks, QR framing wells, skeletons                                                                                                                                           |
| **Interactive Hover Well**     | `--sgv-bg-hover`                                                                      | `#e2e7ef`                                     | `#223352`                                     | Hovered table rows, secondary button hover state, subtle interactive rows                                                                                                                                            |
| **Official Masthead Strip**    | `--sgv-masthead-bg` / `--sgv-masthead-border`                                         | `#edf0f5` / `#d4dbe6`                         | `#0a1220` / `#223352`                         | Top agency verification banner and expandable domain/HTTPS guidance panel                                                                                                                                            |
| **Deep Civic Navy Band**       | `--sgv-navy` / `--sgv-navy-surface`                                                   | `#1a2b49` / `#24385c`                         | `#0a1220` / `#132038`                         | Institutional portal hero, authority cards, and Navy secondary action buttons                                                                                                                                        |
| **Navy Authority Inks & Soft** | `--sgv-ink-on-navy` / `--sgv-navy-muted` / `--sgv-navy-ink`                           | `#ffffff` / `#cbd5e1` / `#1a2b49`             | `#f1f5f9` / `#b6c5db` / `#bfdbfe`             | High-contrast text on Deep Navy heroes (`14.13:1` L / `17.11:1` D) and Navy badges                                                                                                                                   |
| **Navy Soft Surface & Border** | `--sgv-navy-soft` / `--sgv-navy-border`                                               | `#eef3fa` / `#b8cae4`                         | `#172742` / `#2c4470`                         | Institutional metadata pills, official verification badges, Navy framed cards                                                                                                                                        |
| **Civic Crimson Anchor**       | `--sgv-crimson-anchor`                                                                | `#c8102e`                                     | `#c8102e`                                     | Canonical brand swatch dot on Masthead and civic identity rulers                                                                                                                                                     |
| **Primary Civic Crimson Fill** | `--sgv-primary` / `--sgv-ink-on-primary`                                              | `#c8102e` / `#ffffff`                         | `#ff7b89` / `#24060b`                         | Primary CTA (`5.88:1` AA Light / `7.64:1` AAA Dark), active step circles                                                                                                                                             |
| **Primary Hover & Active**     | `--sgv-primary-hover` / `--sgv-primary-active`                                        | `#a60d26` / `#870a1e`                         | `#ff9aa5` / `#f26374`                         | Verified hover/press button states (`>= 7.76:1` L / `>= 6.16:1` D)                                                                                                                                                   |
| **Primary Inline & Soft Ink**  | `--sgv-primary-ink` / `--sgv-primary-ink-soft`                                        | `#b80f2a` / `#9b0c23`                         | `#ff8593` / `#ffa3ae`                         | Outline button labels, active step titles, soft crimson badge text                                                                                                                                                   |
| **Primary Soft & Hover Wash**  | `--sgv-primary-soft` / `--sgv-primary-soft-hover`                                     | `#fdf2f4` / `#fce4e8`                         | `#361119` / `#471722`                         | Soft crimson badges, active CivicPass callouts, outline hover tint                                                                                                                                                   |
| **Primary Crimson Borders**    | `--sgv-primary-border` / `--sgv-primary-border-strong`                                | `#f5b8c2` / `#c8102e`                         | `#7a2335` / `#ff7b89`                         | Subtle crimson banner borders and crisp `outline` CTA frames                                                                                                                                                         |
| **Action Link & Focus Blue**   | `--sgv-link` / `--sgv-link-hover` / `--sgv-focus`                                     | `#0f5ca8` / `#0b4682` / `#1a6fd1`             | `#6cb4ff` / `#93c9ff` / `#6cb4ff`             | Masthead disclosure links, inline statutory hyperlinks, dual-ring focus outline                                                                                                                                      |
| **Primary Content Ink**        | `--sgv-ink`                                                                           | `#1a202c`                                     | `#f1f5f9`                                     | Portal headings, form labels, citizen inputs, primary table columns                                                                                                                                                  |
| **Secondary Body Ink**         | `--sgv-ink-secondary`                                                                 | `#374151`                                     | `#cbd5e1`                                     | Service summaries, statutory declarations, Masthead explanatory text                                                                                                                                                 |
| **Muted Metadata Ink**         | `--sgv-ink-muted`                                                                     | `#4b5563`                                     | `#a3b3c9`                                     | Table column labels, field hints, receipt timestamps, step subtitles                                                                                                                                                 |
| **Disabled Control Ink**       | `--sgv-ink-disabled`                                                                  | `#94a3b8`                                     | `#64748b`                                     | Strictly reserved for inactive disabled buttons and non-readable chrome                                                                                                                                              |
| **Structural Borders**         | `--sgv-border` / `--sgv-border-subtle` / `--sgv-border-strong`                        | `#d0d7e2` / `#e3e8f0` / `#64748b`             | `#253756` / `#1c2b45` / `#62789c`             | Card edges, table row dividers, and sturdy accessible form field borders                                                                                                                                             |
| **Success Semantic Set**       | `--sgv-success` / `--sgv-success-soft` / `--sgv-success-ink` / `--sgv-success-border` | `#0d8a42` / `#ecfdf3` / `#0a6c32` / `#86efac` | `#34d399` / `#0b2a1c` / `#6ee7a0` / `#166534` | Approved applications, verified CivicPass sessions, completed steps                                                                                                                                                  |
| **Warning Semantic Set**       | `--sgv-warning` / `--sgv-warning-soft` / `--sgv-warning-ink` / `--sgv-warning-border` | `#d97706` / `#fffbeb` / `#8a4b08` / `#fcd34d` | `#f59e0b` / `#2f2108` / `#fcd34d` / `#854d0e` | Pending supplementary documents, scheduled maintenance notices                                                                                                                                                       |
| **Danger Semantic Set**        | `--sgv-danger` / `--sgv-danger-soft` / `--sgv-danger-ink` / `--sgv-danger-border`     | `#b41826` / `#fef2f2` / `#b41826` / `#fca5a5` | `#f87171` / `#381218` / `#fca5a5` / `#7f1d1d` | Top Error Summary callouts, `aria-invalid` field edges, expired tokens                                                                                                                                               |
| **Info Semantic Set**          | `--sgv-info` / `--sgv-info-soft` / `--sgv-info-ink` / `--sgv-info-border`             | `#0f71bb` / `#eff6ff` / `#0c548c` / `#93c5fd` | `#38bdf8` / `#0f2744` / `#7cc4fa` / `#1d4ed8` | Official policy announcements, processing guidelines, MyData pre-fill tips                                                                                                                                           |
| **Typography Stacks**          | `--sgv-font-sans` / `--sgv-font-mono`                                                 | `Inter` + CJK / `IBM Plex Mono`               | `Inter` + CJK / `IBM Plex Mono`               | SGDS v3 unified UI sans paired with tabular receipt and PassID monospace                                                                                                                                             |
| **Geometry, Shadows & Motion** | `--sgv-radius-xs` .. `--sgv-radius-pill` / `--sgv-shadow-xs` .. `--sgv-shadow-danger` | `4px`–`12px` / crisp navy shadows             | `4px`–`12px` / dark depth + focus ring        | Accessible form radius (`--sgv-radius-sm`, `--sgv-radius-md`, `--sgv-radius-lg`), focus (`--sgv-shadow-focus`, `--sgv-shadow-sm`), motion (`--sgv-dur-fast`, `--sgv-dur-base`, `--sgv-dur-step`, `--sgv-ease-civic`) |

---

## 3. Typography & CJK Discipline

SGDS v3 standardized on **Inter** (evolving from Lato in earlier SGDS versions) to deliver crisp legibility across mobile screens, high-density administrative dashboards, and bilingual public notices. Simplified Chinese copy uses modern system sans-serif fallbacks so headings, legal declarations, and status labels never clash with traditional serif faces.

- **Primary Civic Sans (`--sgv-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Open counters and tall x-height keep `12px` Masthead links, `14px` form inputs, and `28px` hero headlines crystal clear for older citizens and screen magnifiers.
- **Receipt & Statutory Monospace (`--sgv-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Always paired with `.sgv-tabular` (`font-variant-numeric: tabular-nums`) on case receipt codes (`MC-2026-84102`), masked PassID strings (`S****482K`), processing timelines (`3–5 working days`), and security audit timestamps.

| Typographic Role            | Font Stack        | Size / Weight       | Line Height | Tracking   | Digital Public-Service Usage                                              |
| :-------------------------- | :---------------- | :------------------ | :---------- | :--------- | :------------------------------------------------------------------------ |
| **Masthead Verification**   | `--sgv-font-sans` | `12px` / `500–600`  | `1.45`      | `0`        | Top official website identification strip and `How to identify` trigger   |
| **Portal Hero Headline**    | `--sgv-font-sans` | `24px–34px` / `700` | `1.2`       | `-0.025em` | Deep Civic Navy agency banner headline and service mission statement      |
| **Section & Step Title**    | `--sgv-font-sans` | `18px–22px` / `700` | `1.3`       | `-0.015em` | e-Service form title, case tracker heading, authentication card header    |
| **Card & Form Field Label** | `--sgv-font-sans` | `13px–15px` / `600` | `1.45`      | `0`        | Service directory card titles, explicit `<label>` headers, callout titles |
| **Body & Statutory Notice** | `--sgv-font-sans` | `14px` / `400–500`  | `1.62–1.68` | `0`        | Plain-language instructions, Masthead security notes, legal declarations  |
| **Receipts & PassID Mono**  | `--sgv-font-mono` | `11px–13px` / `500` | `1.45`      | `0.01em`   | Case reference IDs (`MC-2026-84102`), masked IDs, session IP timestamps   |

### Bilingual & Four-Language Civic Rules

1. **Multilingual Label Accommodation**: Malay (`Bahasa`) and Tamil (`தமிழ்`) strings can run 20–35% longer than English or Chinese equivalents. All language switcher pills, stepper step headers, and action buttons use `flex-wrap` and natural horizontal padding rather than fixed narrow widths.
2. **Readable Chinese Public Instructions**: Statutory declarations, grant eligibility rules, and error summaries in Simplified Chinese maintain `leading-relaxed` (`1.62–1.68`) with generous paragraph spacing (`space-y-3`) and zero italics.
3. **Clear Character Differentiation for IDs**: Case reference numbers, postal codes, and masked PassIDs render strictly in `--sgv-font-mono` with `.sgv-tabular` so `0` vs `O` and `1` vs `I` remain unambiguous over phone support calls.
4. **Explicit Required-Field Indicators**: Mark mandatory fields visibly (`*` in `--sgv-primary-ink`) alongside plain-language helper text rather than relying on placeholder text alone.

---

## 4. Layout Rhythm, Masthead Architecture & 390px Safety

Public portals must read smoothly on budget mobile handsets as cleanly as on desktop government workstations. SGDS pairs clear visual landmarks with resilient grid breakpoints.

### Structural Landmarks & Geometry

1. **Mandatory Top Masthead (`<SgdsMasthead>`)**: Anchored full-width at the very top of every page on `--sgv-masthead-bg` with a `1px` `--sgv-masthead-border` bottom edge. Displays the geometric crimson/navy verification dot, agency status statement, and underlined `--sgv-link` toggle (`How to identify ▾`) that expands smoothly to a two-column trust panel (Official domain verification + HTTPS padlock verification).
2. **Agency Navigation & Language Strip**: Sits directly below the Masthead on `--sgv-bg-surface` with `1px` `--sgv-border`. Houses `<CivicShieldMark>`, agency name, and compact four-language pills (`EN / 中文 / Bahasa / தமிழ்`) that wrap neatly on small phones without colliding with the brand mark.
3. **Approachable Civic Radius Ladder**:
   - `--sgv-radius-xs` (`4px`): Inline language tags, status micro-chips, receipt code badges.
   - `--sgv-radius-sm` (`6px`): Canonical default for `SgdsButton`, `SgdsInput`, and filter tabs — friendlier and more contemporary than stark `0px` corners while keeping unmistakable civic authority.
   - `--sgv-radius-md` (`8px`): Left-accented `<SgdsCallout>` notices, QR scanner frames, nested summary boxes.
   - `--sgv-radius-lg` (`12px`): Primary service directory cards, Deep Civic Navy hero blocks, and CivicPass verification panels.
   - `--sgv-radius-pill` (`9999px`): Strictly for `<SgdsSwitch>` tracks, numbered step circles, and status indicator dots.

### 390px & 540px Responsive Safety Contract

1. **Zero Horizontal Page Scroll**: Every root scene wrapper enforces `min-h-full w-full overflow-x-hidden`.
2. **Grid & Flex `min-w-0` Discipline**: Two-column Masthead disclosures, portal hero splits (`lg:grid-cols-12`), and application trackers set `min-w-0` on every child column so long case titles, URLs (`services.meridiancivic.example`), and receipt strings wrap or truncate cleanly without forcing horizontal overflow.
3. **Scrollable Tabular Registries**: Every application case table and CivicPass login audit table lives inside a dedicated `overflow-x-auto` container with crisp cell padding and `whitespace-nowrap` on receipt numbers and dates.
4. **Accessible Touch Targets**: Action buttons, step toggles, and filter controls stay `>= 36px` tall (`h-9` / `h-10` on primary CTAs) with `flex-wrap` and `gap-2.5` for effortless one-handed mobile tapping at `390px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`CivicShieldMark`**: Clean-room hexagonal civic shield emblem built on `--sgv-primary` and `--sgv-ink-on-primary` (zero official Singapore state crests or Merlion graphics).
- **`SgdsMasthead`**: Interactive expandable official agency trust strip with `aria-expanded` toggle revealing domain and HTTPS security verification guidance.
- **`SgdsLanguageBar`**: Inclusive four-language selector (`EN`, `中文`, `Bahasa`, `தமிழ்`) styled with accessible active states and zero overflow at `390px`.
- **`SgdsButton`**: Five authoritative variants — `primary` (Civic Crimson), `navy` (Deep Civic Navy authority), `secondary` (soft crimson wash), `outline` (crisp crimson border), and `ghost` (neutral link-weight toolbar trigger) — across `xs`, `sm`, `md`, and `lg` sizes with `loading` (`<SgdsSpinner>`), `disabled`, and `.sgv-focus` dual-ring outlines.
- **`SgdsStepper`**: Signature SGDS numbered step progress indicator showing completed emerald checks, active crimson current step, upcoming neutral steps, and explicit `"Step X of Y"` accessible readout.
- **`SgdsCallout`**: `4px` left-accented civic callout banner (`info`, `success`, `warning`, `danger`, `crimson`) wired with `role="alert"` on errors and `role="status"` on advisories.
- **`SgdsInput`, `SgdsSwitch`, `SgdsBadge`, `SgdsCard`, `SgdsSkeleton`**: Complete accessible public-service form and layout toolkit wired with explicit `<label>`, `aria-invalid`, `aria-describedby`, and `role="switch"`.

### Accessible Civic State Matrix

| Component                      | Default                                                                             | Hover                                                           | Active / Focus-Visible                                       | Disabled / Loading / Error                                                                |
| :----------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :----------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`SgdsButton` (`primary`)**   | `--sgv-primary` fill, `--sgv-ink-on-primary` ink, `6px` (`--sgv-radius-sm`)         | Shifts smoothly to `--sgv-primary-hover` (`100ms`, `.sgv-ctrl`) | `--sgv-primary-active` fill; `.sgv-focus` blue dual ring     | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<SgdsSpinner>`  |
| **`SgdsButton` (`navy`)**      | `--sgv-navy` (or `--sgv-navy-surface` Dark) fill, `--sgv-ink-on-navy` ink           | Deepens/lifts cleanly with crisp `--sgv-navy-border`            | Blue dual-ring `--sgv-shadow-focus`                          | Preserves `>= 11.8:1` AAA readability across Light and Dark polarities                    |
| **`SgdsButton` (`secondary`)** | `--sgv-primary-soft` bg, `1px` `--sgv-primary-border`, `--sgv-primary-ink-soft` ink | Deepens fill to `--sgv-primary-soft-hover`                      | `--sgv-shadow-focus` high-visibility focus outline           | Ideal for CivicPass pre-fill triggers and non-destructive secondary CTAs                  |
| **`SgdsButton` (`outline`)**   | Transparent bg, `1px` `--sgv-primary-border-strong`, `--sgv-primary-ink` label      | Washes interior softly with `--sgv-primary-soft`                | `--sgv-shadow-focus` outline                                 | Crisp hit target boundary for back-navigation and document downloads                      |
| **`SgdsInput`**                | `--sgv-bg-surface`, `1px` `--sgv-border-strong`, `--sgv-radius-sm`                  | Border sharpens smoothly toward `--sgv-ink`                     | `--sgv-focus` border + `--sgv-shadow-focus`                  | `.sgv-input-error` applies `--sgv-danger` border + `--sgv-shadow-danger` + `role="alert"` |
| **`SgdsMasthead`**             | Compact strip (`aria-expanded="false"`), underlined `--sgv-link` toggle             | Toggle shifts cleanly to `--sgv-link-hover`                     | Expands `sgv-step-panel` (`200ms`) with 2-column trust guide | Fully operable via keyboard `Enter` / `Space` with clear focus ring                       |

### Motion Choreography

| Token / Keyframe                    | Timing & Curve                                            | Civic Role                                                                   |
| :---------------------------------- | :-------------------------------------------------------- | :--------------------------------------------------------------------------- |
| `--sgv-dur-fast` + `.sgv-ctrl`      | `100ms` `--sgv-ease-civic` (`cubic-bezier(0.2, 0, 0, 1)`) | Decisive button, input border, and switch state transitions with zero bounce |
| `--sgv-dur-base`                    | `160ms` `--sgv-ease-civic`                                | Focus ring appearance and Masthead toggle indicator rotation                 |
| `--sgv-dur-step` + `sgv-step-panel` | `200ms` `--sgv-ease-civic`                                | Masthead verification guide reveal and e-service stepper step panel entrance |
| `sgv-spin` / `sgv-shimmer`          | `700ms` linear / `1400ms` ease-in-out                     | Verification submission spinner and e-service status skeleton placeholders   |

All transitions and keyframe animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)` for strict public-sector accessibility compliance.

---

## 6. WCAG 2.1 AA Contrast & Polarity Calibration

Every foreground/background pair across Light (`:root`, official Day mode) and Dark (`.dark`, Night mode) — including Civic Crimson buttons, Deep Civic Navy banners, Masthead verification strips, muted form hints on subtle surfaces, and semantic callouts — is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`), with most pairs exceeding AAA (`>= 7.0:1`).

### Exact Verified Light Polarity Ratios (`:root` — Official Civic Daylight)

- **Civic Crimson Primaries**:
  - `--sgv-ink-on-primary` (`#FFFFFF`) on `--sgv-primary` (`#C8102E`) = **`5.88:1` AA**
  - `--sgv-ink-on-primary` (`#FFFFFF`) on `--sgv-primary-hover` (`#A60D26`) = **`7.76:1` AAA**
  - `--sgv-ink-on-primary` (`#FFFFFF`) on `--sgv-primary-active` (`#870A1E`) = **`10.04:1` AAA**
  - `--sgv-primary-ink` (`#B80F2A`) on `#FFFFFF` = **`6.69:1` AA+**, on `#F7F8FA` = **`6.29:1` AA**, on `#EEF1F5` = **`5.90:1` AA**
  - `--sgv-primary-ink-soft` (`#9B0C23`) on `--sgv-primary-soft` (`#FDF2F4`) = **`7.76:1` AAA**, on `--sgv-primary-soft-hover` (`#FCE4E8`) = **`7.04:1` AAA**
- **Deep Civic Navy & Civic Action Blue**:
  - `--sgv-ink-on-navy` (`#FFFFFF`) on `--sgv-navy` (`#1A2B49`) = **`14.13:1` AAA**
  - `--sgv-navy-muted` (`#CBD5E1`) on `--sgv-navy` (`#1A2B49`) = **`9.52:1` AAA**
  - `--sgv-navy-ink` (`#1A2B49`) on `--sgv-navy-soft` (`#EEF3FA`) = **`12.68:1` AAA**
  - `--sgv-link` (`#0F5CA8`) on `#FFFFFF` = **`6.74:1` AA+**, on `#F7F8FA` = **`6.34:1` AA**, on `#EEF1F5` = **`5.95:1` AA**
- **Neutral Ink & Semantic Statuses**:
  - `--sgv-ink` (`#1A202C`) on `#FFFFFF` = **`16.32:1` AAA**, on `#F7F8FA` = **`15.36:1` AAA**, on `#EEF1F5` = **`14.40:1` AAA**, on `#E2E7EF` = **`13.14:1` AAA**
  - `--sgv-ink-muted` (`#4B5563`) on `#FFFFFF` = **`7.56:1` AAA**, on `#F7F8FA` = **`7.11:1` AAA**, on `#EEF1F5` = **`6.67:1` AA+**, on `#E2E7EF` = **`6.09:1` AA**
  - Success (`#0A6C32` on `#ECFDF3` = **`6.21:1` AA**), Warning (`#8A4B08` on `#FFFBEB` = **`6.55:1` AA**), Danger (`#B41826` on `#FEF2F2` = **`6.19:1` AA**), Info (`#0C548C` on `#EFF6FF` = **`7.25:1` AAA**).

### Exact Verified Dark Polarity Ratios (`.dark` — Night Civic Navy)

- **Why Dark Crimson Calibrates to `#FF7B89` + `#24060B`**: In Dark mode over `#0D1524` / `#131F35`, raw `#C8102E` loses visual separation (`2.91:1` against `#131F35`). Lifting `--sgv-primary` to luminous coral-crimson `#FF7B89` paired with `--sgv-ink-on-primary` `#24060B` achieves **`7.64:1` AAA** (hover `#FF9AA5` = **`9.42:1` AAA**, active `#F26374` = **`6.16:1` AA**), while `--sgv-primary-ink` (`#FF8593`) reads at **`7.85:1`** on `#0D1524`, **`7.08:1`** on `#131F35`, and **`6.16:1`** on `#1B2A46`.
- **Night Navy Neutral & Semantic Verification**:
  - `--sgv-ink` (`#F1F5F9`) on `#0D1524` = **`16.67:1` AAA**, on `#131F35` = **`15.03:1` AAA**, on `#1B2A46` = **`13.07:1` AAA**, on `#223352` = **`11.52:1` AAA**
  - `--sgv-ink-muted` (`#A3B3C9`) on `#0D1524` = **`8.57:1` AAA**, on `#131F35` = **`7.72:1` AAA**, on `#1B2A46` = **`6.72:1` AA+**, on `#223352` = **`5.92:1` AA**
  - `--sgv-link` (`#6CB4FF`) on `#0D1524` = **`8.36:1` AAA**, on `#131F35` = **`7.54:1` AAA**, on `#1B2A46` = **`6.55:1` AA**
  - Success (`#6EE7A0` on `#0B2A1C` = **`9.98:1` AAA**), Warning (`#FCD34D` on `#2F2108` = **`10.85:1` AAA**), Danger (`#FCA5A5` on `#381218` = **`8.73:1` AAA**), Info (`#7CC4FA` on `#0F2744` = **`7.99:1` AAA**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** omit the expandable official `<SgdsMasthead>` strip on citizen-facing public portals or replace it with promotional marketing banners — verified institutional identity comes first.
2. **NEVER** pair `#FFFFFF` text with Dark-mode `--sgv-primary` (`#FF7B89`, only `2.56:1`) or rely on raw `#F4333D` bright red for body text on white (`3.76:1` fails AA) — always use `--sgv-primary` + `--sgv-ink-on-primary` (`5.88:1` Light / `7.64:1` Dark) and `--sgv-primary-ink` (`6.69:1` Light / `7.85:1` Dark).
3. **NEVER** paint standard body hyperlinks in crimson red (citizens mistake red links for validation errors) — keep links strictly in Civic Action Blue (`--sgv-link` `#0F5CA8` Light / `#6CB4FF` Dark) with clear underline affordance.
4. **NEVER** inject elastic spring bounce, floating 3D card tilts, or flashy neon gradients into public e-services — maintain calm `100ms–200ms` `--sgv-ease-civic` transitions and full `prefers-reduced-motion` collapse.
5. **NEVER** build multi-step civic forms without explicit `<label>` elements, `aria-invalid`, and a top `role="alert"` Error Summary banner when fields fail validation.
6. **NEVER** hardcode literal polarity-breaking hex values inside interactive scenes or ship application status tables without `overflow-x-auto` and `min-w-0` container protection at `390px`.
7. **NEVER** render real Singapore state crests, national coats of arms, Merlion logos, Singpass trademarks, or real `.gov.sg` domains — keep every clean-room demo strictly under fictional **Meridian Civic Digital Services (`services.meridiancivic.example`)** and `<CivicShieldMark>`.
