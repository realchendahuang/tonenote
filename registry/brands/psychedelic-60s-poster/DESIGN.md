# DESIGN.md — Psychedelic 60s Poster (`psychedelic-60s-poster`)

> Clean-room historical visual movement design system celebrating **1967 San Francisco Fillmore & Avalon Ballroom rock concert posters — swirling Art-Nouveau-meets-60s organic curves, WCAG-calibrated Saturated Plum, Marigold, and Peacock Teal ink duotones, and vintage perforated concert ticket-stub cards** — engineered for bilingual (`zh` / `en`) music festivals, archival poster presses, independent vinyl labels, cultural event platforms, and expressive editorial interfaces.

---

## 1. Philosophy & Visual Thesis: 1967 Fillmore Organic Curves, Calibrated Ink Duotones & Vintage Concert Ticket Stubs

During the 1967 San Francisco Summer of Love, weekly rock concerts at the **Fillmore Auditorium** and **Avalon Ballroom** birthed one of the most exuberant graphic revolutions of the twentieth century. Poster artists **Wes Wilson**, **Victor Moscoso**, **Bonnie MacLean**, and **Stanley Mouse** rediscovered 1890s Vienna Secession and **Art Nouveau** botanical scrollwork, then inflated those sinuous curves into pulsing sunburst arches, undulating serpentine ribbons, and bold offset-lithograph **ink duotones** printed onto tactile cream rag poster stock and hand-numbered perforated concert admission stubs.

Historical psychedelic posters deliberately pushed optical vibration to the edge of illegibility — pairing colliding complementary hues of equal luminance. For real software and bilingual reading interfaces, raw colliding neons fail accessibility immediately. **Psychedelic 60s Poster (`psychedelic-60s-poster`)** solves that tension with surgical discipline: it preserves every drop of 1967 San Francisco chromatic soul through **WCAG 2.1 AA–calibrated ink duotones** anchored on two atmospheric surfaces:

1. **Warm Cream Concert Poster Rag (`:root`, Default Light)**: Sun-warmed cream lithograph paper (`#fcf6e8` / `#f3e9d2` / `#fffbf0`) inked in deep aubergine (`#24112e`), **Saturated Plum (`#681a78`)**, **Fillmore Marigold (`#945600`)**, **Peacock Teal (`#0b686e`)**, and **Electric Rose (`#a81d4f`)** — delivering rich analog saturation while keeping every single button, badge, and prose pair strictly above **`4.86:1` WCAG AA** (and primary text at **`16.31:1` AAA**).
2. **Velvet Midnight Fillmore Ballroom (`.dark`, Official Dark)**: Deep plum-velvet auditorium walls (`#140d1e` / `#1d132b` / `#271a38`) illuminated by stage-light cream (`#fdf6e7`) and glowing nocturnal duotones — **Luminous Plum (`#e48fff`)**, **Nocturnal Marigold (`#ffc845`)**, **Peacock Teal (`#5ae5eb`)**, and **Electric Rose (`#ff85b3`)** — every pair verified **`>= 6.07:1`**!

### Psychedelic 60s Poster vs. Art Nouveau & Vaporwave (Mandatory Distinction)

Because 1967 Fillmore posters borrow sinuous curves from the 1890s and share musical nostalgia with later decades, clear design boundaries protect `psychedelic-60s-poster` from visual drift:

| Dimension                | Psychedelic 60s Poster (`psychedelic-60s-poster`)                                                                                                                      | Art Nouveau (`art-nouveau` — Separate)                                | Vaporwave (`vaporwave` — Separate)                                         |
| :----------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :------------------------------------------------------------------------- |
| **Historical Lineage**   | **1967 San Francisco Fillmore & Avalon Ballroom** offset rock posters & perforated admission stubs                                                                     | 1890s Paris & Vienna Belle Epoque botanical metalwork & Mucha posters | 1980s–90s VHS mall nostalgia, early 3D wireframes & pastel cyber-nostalgia |
| **Chromatic Grammar**    | **Bold ink duotones**: Saturated Plum (`#681a78` / `#e48fff`), Marigold (`#945600` / `#ffc845`), Peacock Teal (`#0b686e` / `#5ae5eb`) on warm cream or velvet midnight | Muted antique gold, sage celadon, parchment ivory, and dusty rose     | Hot magenta, electric cyan, CRT scanlines, and sunset horizon grids        |
| **Structural Signature** | **Swirling sunburst waves, arched `18px` poster frames**, `2.5px` litho ink borders, and **notched perforated ticket-stub cards**                                      | Whiplash iris stems, gilded ornamental frames, and delicate hairlines | Isometric perspective grids, Roman busts, and bevelled Windows 95 chrome   |
| **Typography Voice**     | **Expressive soft-serif `Fraunces`** (echoing 1967 billowing display lettering) + `DM Sans` + stamped **`Space Mono`** stub serials                                    | Ornamental calligraphic Art Nouveau display serif + classical prose   | Wide stretched sans-serifs, fullwidth Japanese kana, and pixelated UI      |
| **Print Craft Cues**     | **Bill numbers (`SBP-67-04`), `ADMIT ONE` tear perforations**, concentric sunburst rings, and duotone plate swaps                                                      | Botanical lithograph filigree and brass corner flourishes             | Digital VHS tracking distortion and chromatic aberration                   |

### Non-Negotiable Psychedelic 60s Poster Laws

1. **Authentic Duotone Vibrance With Zero WCAG Compromise**: Never place medium orange text on medium purple backgrounds where luminance collides (`< 4.5:1`). Pair Saturated Plum (`--psy-plum`), Fillmore Marigold (`--psy-marigold`), and Peacock Teal (`--psy-teal`) against crisp warm cream (`--psy-bg-elevated`) in Light Mode or deep velvet (`--psy-bg`) in Dark Mode, and strictly use `--psy-on-plum`, `--psy-on-marigold`, `--psy-on-teal`, and `--psy-on-rose` tokens on solid ink fills.
2. **Swirling Organic Curves Meet Readable Containers**: Express 1967 Fillmore exuberance through arched `18px` poster frames (`.psy-poster-frame`), sinuous SVG wave dividers (`PsyWaveDivider`), concentric sunburst backdrops (`.psy-sunburst-wash`), and pure-SVG concert posters (`PsyPosterPlate`) — while keeping long-form copy, tables, and form inputs crisp and flat inside solid paper/velvet planes.
3. **Vintage Concert Ticket-Stub Craft (`.psy-ticket-stub`)**: Signature metadata cards, collector passes, and show admission rows feature punched semicircular side notches, dashed tear-off perforations, stamped `Space Mono` serials (`ADMIT ONE · NO. 0674`), and solid offset teal/marigold shadows.
4. **Expressive Soft-Serif Display (`Fraunces`)**: Anchor exhibition headlines and concert bills in bold `Fraunces` (`700`–`900`) paired with `Noto Serif SC` for Chinese display headings so curved terminals feel unmistakably hand-inked yet stay 100% crisp at `390px` mobile width.
5. **Tactile Offset Lithograph Shadows Over Glass Blur**: Never apply translucent frosted glass (`backdrop-blur`) or diffuse SaaS shadows. Elevate cards with bold `2.5px` borders (`--psy-border-width`) and crisp zero-blur duotone offset shadows (`--psy-shadow-card`, `--psy-shadow-stub`).

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Warm Cream Concert Poster Rag (`:root`, default Light Mode)** and **Velvet Midnight Fillmore Ballroom (`.dark`)** maintain complete semantic parity under the strict `--psy-*` prefix. Every token row below matches `tokens.css` verbatim with zero drift:

| Token                  | `:root` (Warm Poster Cream)                                                | `.dark` (Velvet Midnight Ballroom)  | Lithograph Ink & UI Role                                     |
| :--------------------- | :------------------------------------------------------------------------- | :---------------------------------- | :----------------------------------------------------------- |
| `--psy-bg`             | `#fcf6e8` (Warm Cream Rag)                                                 | `#140d1e` (Velvet Midnight)         | Primary page canvas (`.psy-root`)                            |
| `--psy-bg-surface`     | `#f3e9d2` (Aged Concert Stock)                                             | `#1d132b` (Ballroom Balcony)        | Secondary filter trays, bill headers, and table heads        |
| `--psy-bg-elevated`    | `#fffbf0` (Fresh Poster Sheet)                                             | `#271a38` (Stage-Lit Card Plane)    | Framed `.psy-poster-frame`, `.psy-ticket-stub`, and inputs   |
| `--psy-bg-recess`      | `#e7dac0` (Recessed Press Bed)                                             | `#0c0713` (Backstage Shadow Well)   | Recessed empty vaults, switch tracks, and loader wells       |
| `--psy-bg-band`        | `#f4e6f7` (Plum Duotone Wash)                                              | `#2d1b44` (Deep Plum Stage Band)    | Tinted header arch band for featured poster frames           |
| `--psy-ink`            | `#24112e` (Deep Aubergine Ink)                                             | `#fdf6e7` (Stage-Light Cream)       | Primary headlines, poster titles, and bold ink outlines      |
| `--psy-ink-secondary`  | `#3d224a` (Program Body Plum)                                              | `#e2d4ec` (Soft Lavender Cream)     | Concert essays, venue descriptions, and ledger prose         |
| `--psy-ink-muted`      | `#5a3d66` (Muted Ink Stamp)                                                | `#bca8cc` (Muted Velvet Chalk)      | Ticket serials, print-run notes, and helper hints            |
| `--psy-on-ink`         | `#fffbf0`                                                                  | `#140d1e`                           | Inverse foreground strictly inside solid `--psy-ink` blocks  |
| `--psy-border`         | `#cbbca0` (Rag Ledger Rule)                                                | `#4d3566` (Inner Velvet Seam)       | Table row rules and subtle secondary divisions               |
| `--psy-border-strong`  | `#24112e` (2.5px Litho Outline)                                            | `#e48fff` (2.5px Luminous Plum)     | Outer `.psy-poster-frame` and `.psy-ticket-stub` borders     |
| `--psy-wave-plum`      | `rgba(104, 26, 120, 0.11)`                                                 | `rgba(228, 143, 255, 0.14)`         | Concentric plum sunburst wash channel (`.psy-sunburst-wash`) |
| `--psy-wave-marigold`  | `rgba(148, 86, 0, 0.12)`                                                   | `rgba(255, 200, 69, 0.14)`          | Concentric marigold ripple channel (`.psy-sunburst-wash`)    |
| `--psy-wave-teal`      | `rgba(11, 104, 110, 0.11)`                                                 | `rgba(90, 229, 235, 0.13)`          | Organic peacock teal backdrop wash (`.psy-ripple-rings`)     |
| `--psy-accent`         | `#681a78` (Saturated Plum)                                                 | `#e48fff` (Luminous Plum)           | Canonical primary brand accent alias for system exports      |
| `--psy-on-accent`      | `#fffbf0`                                                                  | `#140d1e`                           | High-contrast ink strictly paired with `--psy-accent`        |
| `--psy-plum`           | `#681a78` (Saturated Plum)                                                 | `#e48fff` (Luminous Plum)           | Primary duotone CTA fill and active switch track             |
| `--psy-plum-hover`     | `#51125e` (Deep Plum Hover)                                                | `#ecb0ff` (Bright Plum Hover)       | Hover/active press fill for plum controls                    |
| `--psy-plum-text`      | `#681a78` (AAA Plum Text Ink)                                              | `#eaa6ff` (AAA Night Plum Ink)      | Verified plum headlines, links, and active badges            |
| `--psy-on-plum`        | `#fffbf0`                                                                  | `#140d1e`                           | Foreground ink strictly paired with `--psy-plum` fills       |
| `--psy-plum-soft`      | `rgba(104, 26, 120, 0.11)`                                                 | `rgba(228, 143, 255, 0.16)`         | Translucent plum ink tint for poster colorway chips          |
| `--psy-marigold`       | `#945600` (Fillmore Marigold)                                              | `#ffc845` (Nocturnal Marigold)      | Signature marigold CTA fill and sunburst callout blocks      |
| `--psy-marigold-hover` | `#784500` (Deep Marigold)                                                  | `#ffd670` (Bright Marigold)         | Hover/active state fill for marigold actions                 |
| `--psy-marigold-text`  | `#854d00` (AA Marigold Ink)                                                | `#ffd15c` (AAA Night Marigold)      | Verified marigold labels, show dates, and badges             |
| `--psy-on-marigold`    | `#fffbf0`                                                                  | `#140d1e`                           | Foreground ink strictly paired with `--psy-marigold` fills   |
| `--psy-marigold-soft`  | `rgba(148, 86, 0, 0.12)`                                                   | `rgba(255, 200, 69, 0.16)`          | Warm marigold ink tint for collector edition badges          |
| `--psy-teal`           | `#0b686e` (Peacock Teal)                                                   | `#5ae5eb` (Luminous Peacock)        | Peacock teal CTA fill, focus ring, and verified stub accent  |
| `--psy-teal-hover`     | `#085257` (Deep Peacock)                                                   | `#80edf2` (Bright Peacock)          | Hover/active press fill for peacock teal actions             |
| `--psy-teal-text`      | `#0a5e63` (AA Peacock Ink)                                                 | `#72eaf0` (AAA Night Peacock)       | Verified peacock links, admission stamps, and status tags    |
| `--psy-on-teal`        | `#fffbf0`                                                                  | `#140d1e`                           | Foreground ink strictly paired with `--psy-teal` fills       |
| `--psy-teal-soft`      | `rgba(11, 104, 110, 0.11)`                                                 | `rgba(90, 229, 235, 0.16)`          | Soft peacock wash for confirmed ticket-stub chips            |
| `--psy-rose`           | `#a81d4f` (Electric Rose)                                                  | `#ff85b3` (Nocturnal Rose)          | Sold-out badge fill and form validation error border         |
| `--psy-rose-hover`     | `#87163f` (Deep Rose)                                                      | `#ffa3c6` (Bright Rose)             | Hover/active fill for electric rose actions                  |
| `--psy-rose-text`      | `#961946` (AAA Rose Ink)                                                   | `#ff99bf` (AAA Night Rose)          | Verified rose alerts (`role="alert"`) and error banners      |
| `--psy-on-rose`        | `#fffbf0`                                                                  | `#140d1e`                           | Foreground ink strictly paired with `--psy-rose` fills       |
| `--psy-rose-soft`      | `rgba(168, 29, 79, 0.11)`                                                  | `rgba(255, 133, 179, 0.16)`         | Translucent rose wash for archival sold-out badges           |
| `--psy-shadow-card`    | `5px 5px 0 #681a78`                                                        | `5px 5px 0 #ffc845`                 | Bold duotone offset shadow for `.psy-poster-frame` cards     |
| `--psy-shadow-control` | `3px 3px 0 #24112e`                                                        | `3px 3px 0 #5ae5eb`                 | Tactile press shadow for buttons and curved pills            |
| `--psy-shadow-stub`    | `5px 5px 0 #0b686e`                                                        | `5px 5px 0 #5ae5eb`                 | Signature peacock-offset shadow for `.psy-ticket-stub` cards |
| `--psy-font-display`   | `"Fraunces", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", serif`    | Same                                | Expressive organic 1967 poster display serif                 |
| `--psy-font-sans`      | `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Same                                | Crisp concert schedule copy and UI controls                  |
| `--psy-font-mono`      | `"Space Mono", ui-monospace, "SF Mono", Menlo, monospace`                  | Same                                | Stamped concert ticket serials and litho specs               |
| `--psy-radius-card`    | `18px`                                                                     | `18px`                              | Arched organic poster frame radius                           |
| `--psy-radius-control` | `12px`                                                                     | `12px`                              | Supple button, input, and ticket-stub corner radius          |
| `--psy-radius-pill`    | `999px`                                                                    | `999px`                             | Curved badge medallion and switch pill geometry              |
| `--psy-border-width`   | `2.5px`                                                                    | `2.5px`                             | Bold hand-inked lithograph perimeter stroke                  |
| `--psy-icon-stroke`    | `2`                                                                        | `2`                                 | Organic balanced `lucide-react` stroke weight                |
| `--psy-dur-press`      | `140ms`                                                                    | `140ms`                             | Tactile ticket press and control transition                  |
| `--psy-dur-ink`        | `260ms`                                                                    | `260ms`                             | Duotone colorway toggle and filter update                    |
| `--psy-dur-bloom`      | `420ms`                                                                    | `420ms`                             | Poster plate organic bloom entrance (`.psy-poster-bloom`)    |
| `--psy-ease-swirl`     | `cubic-bezier(0.22, 0.88, 0.34, 1)`                                        | `cubic-bezier(0.22, 0.88, 0.34, 1)` | Fluid organic deceleration curve                             |

---

## 3. Typography & CJK Discipline

1967 Fillmore concert bills unite billowing hand-lettered curves with clearly stamped admission metadata so festival lineups stay magnetic without losing readability on modern screens.

| Role                            | Token / Utility                       | Scale & Leading           | Weight & Tracking                          | Concert Poster Usage                                                              |
| :------------------------------ | :------------------------------------ | :------------------------ | :----------------------------------------- | :-------------------------------------------------------------------------------- |
| **Fillmore Soft-Serif Display** | `--psy-font-display` (`.psy-display`) | `24px–48px` / `1.04–1.16` | `700–900`, `-0.015em`                      | Headliner banners, ballroom titles, and arched poster headers                     |
| **Concert Program Sans**        | `--psy-font-sans`                     | `13px–15px` / `1.58–1.68` | `500–700`, `0`                             | Show notes, venue addresses, filter controls, and forms                           |
| **Ticket Serial Mono**          | `--psy-font-mono` (`.psy-mono`)       | `10px–13px` / `1.42`      | `400–700`, `0.08em–0.12em`, `tabular-nums` | Admission numbers (`ADMIT ONE · NO. 0674`), bill codes (`SBP-67-04`), doors times |

### Exact Font Stacks (`tokens.css`)

- `--psy-font-display`: `"Fraunces", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", serif`
- `--psy-font-sans`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--psy-font-mono`: `"Space Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All Google Fonts load through `brand.json` (`display=swap`); `tokens.css` includes zero `@import url(...)` statements and zero bundled binary fonts.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Rich CJK Serif Display Pairing**: Chinese Fillmore headlines (`旧金山日冕舞厅`, `迷幻双色调套印工坊`) pair naturally with `Noto Serif SC` `700`–`900` at `leading-[1.22]`, harmonizing with `Fraunces` organic curves while keeping multi-stroke characters razor crisp.
2. **Stamped Ticket-Stub Numerals**: Always format bill numbers (`SBP-67-04`), admission prices (`$3.50 ADV`), dates (`JUNE 16–18, 1967`), and edition runs (`1ST PRINT · 500`) inside `.psy-mono` (`tabular-nums`) for clean vertical column rhythm across bilingual concert ledgers.
3. **Curved Hierarchy Restraint**: Limit expressive serif display styling to headings and poster plates; keep body paragraphs, table values, and form labels in `DM Sans` + `Noto Sans SC` for zero eye strain.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Arched Poster Panels & Sinuous Wave Dividers**: Compose major showcase sections inside `.psy-poster-frame` (`18px` radius, `2.5px` litho outline, `--psy-shadow-card`), punctuated by `<PsyWaveDivider />` pure-SVG art-nouveau wave bands rather than flat sterile hairlines.
2. **Perforated Vintage Concert Ticket Stubs**: Render show passes, collector summaries, and RSVP previews inside `<PsyTicketStub />`, featuring punched left/right circular ticket notches (`border-dashed` inner tear rule) that collapse smoothly into stacked two-zone layouts on narrow viewports.
3. **Atmospheric Outer Washes, Opaque Reading Surfaces**: Confine `.psy-sunburst-wash` and `.psy-ripple-rings` to the outer `.psy-root` canvas while locking every reading panel onto opaque `--psy-bg-elevated` or `--psy-bg-surface`.
4. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="psy-root min-h-full w-full overflow-x-hidden">`, guaranteeing `5px` offset shadows never trigger horizontal document scroll.
   - Every flex/grid column declares `min-w-0` so bold `Fraunces` headlines and serial stamps wrap gracefully inside `390px` viewports.
   - Multi-column 1967 concert bill ledgers wrap inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[620px]`).
   - Button clusters use `flex-wrap` and `min-h-9`–`min-h-11` hit targets with generous `gap-2` spacing so offset shadows never overlap on touch screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`PsyBallroomMark`**: Clean-room Sunburst Ballroom Press (`SBP-67`) organic arched sun-and-peacock crest uniting Saturated Plum, Fillmore Marigold, and Peacock Teal ink layers.
- **`PsyIcon`**: Standardized `lucide-react` wrapper calibrated at `2.0px` (`--psy-icon-stroke`) across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`).
- **`PsyWaveDivider`**: Pure-SVG Art-Nouveau-meets-60s undulating duotone wave ribbon with centered concert bill label and sunburst dots.
- **`PsyTicketStub`**: Signature vintage 1967 Fillmore perforated concert ticket-stub card featuring semicircular notched edges, dashed tear-off perforation, stamped `ADMIT ONE` serial, show billing, venue, and price.
- **`PsyPosterPlate`**: Six clean-room 1967 San Francisco SVG concert poster plates (`fillmore-sunburst`, `peacock-mandala`, `serpentine-waves`, `electric-lotus`, `cosmic-archway`, `ticket-crest`) supporting live duotone ink pairing (`plum-marigold`, `plum-teal`, `teal-marigold`) and adjustable concentric sunburst rings (`3` / `5` / `7`).
- **`PsyPosterFrame`**: Signature `18px`-arched `2.5px`-bordered poster panel with header band tone (`cream`, `surface`, `band`, `plum`, `teal`), bill number, duotone label, and `--psy-shadow-card`.
- **`PsyButton`**: Supple `12px`-rounded `2.5px`-bordered litho button in seven variants (`plum`, `marigold`, `teal`, `rose`, `ink`, `cream`, `ghost`), three sizes (`sm`, `md`, `lg`), tactile press collapse (`translate(2px, 2px)`), and `loading` state (`aria-busy="true"`).
- **`PsyInput`, `PsyBadge`, `PsyTabs`, `PsySwitch` & `PsyLoader`**: Warm rag inputs with accessible `role="alert"` Electric Rose validation banners, pill-medallion duotone badges, rounded arched tab bars, organic pill switches, and a `1450ms` ink-flow proof bar (`.psy-ink-flow`).

### Seven-State Interaction Matrix

| Component       | Default                                                              | Hover                                          | Active / Focus-Visible                                                            | Disabled / Loading / Error                                                                 |
| :-------------- | :------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **`PsyButton`** | `2.5px` `--psy-border-strong`, `12px` radius, `--psy-shadow-control` | Shifts smoothly (`140ms`) with richer ink tone | Snaps `translate(2px, 2px)` collapsing shadow; `2px` `--psy-teal` outline         | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + spinner |
| **`PsyInput`**  | `--psy-bg-elevated`, `2.5px` `--psy-border-strong`, `12px` radius    | Subtle border emphasis                         | `2px solid var(--psy-teal)` focus outline (`2px` offset)                          | `error`: `aria-invalid`, `--psy-rose` border, `role="alert"` in `--psy-rose-text`          |
| **`PsySwitch`** | `.psy-recess` pill track, `2.5px` `--psy-border-strong`              | Border locks `--psy-plum`                      | Active track blooms `--psy-plum`; circular medallion thumb glides (`140ms`)       | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                          |
| **`PsyTabs`**   | `--psy-bg-surface`, `2.5px` `--psy-border-strong`, `12px` radius     | Label shifts to `--psy-ink`                    | Active tab fills `--psy-plum` with `--psy-on-plum` ink (`10.12:1` / `8.74:1` AAA) | `focus-visible`: `2px` `--psy-teal` outline                                                |

### Fluid Organic Bloom Motion (`--psy-ease-swirl`)

| Token             | Value                                            | Printmaking Behavior                                                              |
| :---------------- | :----------------------------------------------- | :-------------------------------------------------------------------------------- |
| `--psy-dur-press` | `140ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Tactile button press and pill-switch glide (`.psy-transition`)                    |
| `--psy-dur-ink`   | `260ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Duotone ink swap, bill filter updates, and ticket selection                       |
| `--psy-dur-bloom` | `420ms` with `cubic-bezier(0.22, 0.88, 0.34, 1)` | Gentle organic scale-and-lift bloom (`.psy-poster-bloom`) when unveiling a poster |

All transitions and animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every ink/paper and velvet/stage-light combination — including saturated Plum, Marigold, Peacock Teal, and Electric Rose across solid fills, hovers, soft badges, and recessed stubs — is mathematically verified via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Warm Cream Concert Poster Rag (`:root`, Light Mode)**:
  - Primary aubergine ink `--psy-ink` (`#24112e`) on `--psy-bg` (`#fcf6e8`) = **`16.31:1`** (AAA); `--psy-on-ink` (`#fffbf0`) on `--psy-ink` = **`17.00:1`** (AAA).
  - Muted ink `--psy-ink-muted` (`#5a3d66`) on `--psy-bg` (`#fcf6e8`) = **`8.49:1`** (AAA), and even on the darkest light recess `--psy-bg-recess` (`#e7dac0`) = **`6.62:1`** (AA+).
  - **Saturated Plum (`#681a78`)**: `--psy-on-plum` (`#fffbf0`) on `--psy-plum` = **`10.12:1`** (AAA; **`12.71:1`** hover); `--psy-plum-text` on `--psy-bg` = **`9.71:1`** (AAA), and inside `--psy-plum-soft` badge over `--psy-bg-surface` = **`7.16:1`** (AAA).
  - **Fillmore Marigold (`#945600`)**: `--psy-on-marigold` (`#fffbf0`) on `--psy-marigold` = **`5.66:1`** (AA+; **`7.66:1`** hover); `--psy-marigold-text` (`#854d00`) on `--psy-bg` = **`6.37:1`**, and inside `--psy-marigold-soft` over `--psy-bg-surface` = **`4.86:1`** (AA).
  - **Peacock Teal (`#0b686e`) & Electric Rose (`#a81d4f`)**: `--psy-on-teal` on `--psy-teal` = **`6.31:1`** (**`8.62:1`** hover; **`5.33:1`** inside soft badge); `--psy-on-rose` on `--psy-rose` = **`6.88:1`** (**`9.16:1`** hover; **`5.78:1`** inside soft badge).
- **Velvet Midnight Fillmore Ballroom (`.dark`, Dark Mode)**:
  - Stage-light cream `--psy-ink` (`#fdf6e7`) on `--psy-bg` (`#140d1e`) = **`17.64:1`** (AAA); muted chalk `--psy-ink-muted` (`#bca8cc`) on lightest dark card `--psy-bg-elevated` (`#271a38`) = **`7.44:1`** (AAA).
  - **Nocturnal Duotone Triad**: `--psy-on-plum` (`#140d1e`) on `--psy-plum` (`#e48fff`) = **`8.74:1`** (AAA; **`7.16:1`** inside soft badge); `--psy-on-marigold` on `--psy-marigold` (`#ffc845`) = **`12.30:1`** (AAA; **`8.60:1`** inside soft badge); `--psy-on-teal` on `--psy-teal` (`#5ae5eb`) = **`12.51:1`** (AAA; **`8.75:1`** inside soft badge); `--psy-on-rose` on `--psy-rose` (`#ff85b3`) = **`8.37:1`** (AAA; **`6.73:1`** inside soft badge).
- **Light/Dark Polarity Luminance Separation**: Warm Cream Rag `#fcf6e8` (`L = 0.924`) vs. Velvet Midnight `#140d1e` (`L = 0.005`) delivers an unmistakable **`0.919`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** pair colliding equal-luminance neons (e.g., bright orange text directly on purple, or lime on magenta) — every single ink pairing in `psychedelic-60s-poster` MUST hold `>= 4.5:1` WCAG 2.1 AA contrast across both Light and Dark polarity.
2. **DO NOT** strip away organic 1967 curve character into flat sterile corporate boxes — embrace `18px` arched poster frames (`.psy-poster-frame`), undulating SVG wave dividers (`PsyWaveDivider`), concentric sunburst washes, and perforated vintage ticket stubs (`.psy-ticket-stub`).
3. **DO NOT** use blurry glassmorphism (`backdrop-blur`), neon glow text shadows that smear small typography, or endlessly spinning dizzying kaleidoscope backgrounds — keep motion measured (`--psy-ease-swirl`) and readable.
4. **DO NOT** conflate 1967 Fillmore rock posters with quiet 1890s gold-and-sage `art-nouveau` or 1980s neon-grid `vaporwave` — anchor every layout in Saturated Plum, Marigold, and Peacock Teal lithograph ink duotones and stamped ticket-stub serials.
5. **DO NOT** hardcode raw light/dark polarity hex colors inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every border, wave wash, stub notch, and poster ink channel through `--psy-*` CSS custom properties.
6. **DO NOT** use opaque text-dimming shortcuts (`opacity-75` / `opacity-80`) on active metadata text — rely on calibrated `--psy-ink-secondary` and `--psy-ink-muted` tokens verified `>= 6.62:1`.
7. **DO NOT** omit `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex columns, or `overflow-x-auto` on concert bill tables — duotone offset shadows must never break `390px` mobile viewports.
