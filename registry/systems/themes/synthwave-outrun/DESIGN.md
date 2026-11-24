# DESIGN.md — SynthWave '84 Outrun Workstation (`synthwave-outrun`)

> Clean-room 1984 Outrun & studio synthesizer design movement inspired by **Robb Owen's MIT-licensed `robb0wen/synthwave-vscode`** — uniting deep twilight-indigo hardware canvases (`#262335` Twilight Indigo / `#1b1728` Deep Rack / `#241b2f` Synth Card / `#34294f` Elevated Deck), luminous Sunset Magenta (`#ff7edb`), Horizon Laser Cyan (`#36f9f6`), Chrome Gold (`#fede5d`), and Signal Mint (`#72f1b8`), paired with a crisp **Retro Sunset-Paper Light Mode** (`#fcf5ee` / `#f6ece2` with `#241938` deep twilight ink) inside the fictional **Solstice '84**（落日八四合成工作站）audio-code platform.

---

## 1. Philosophy & Visual Thesis: 1984 Outrun Twilight Chrome, Distinct from Pastel Mallsoft & Acid Cyberpunk

**SynthWave '84 Outrun** occupies a laser-sharp visual territory in retro-futurist culture. Unlike pastel 1990s shopping-mall Vaporwave (lavender cream, Roman busts, VHS static) or yellow-and-crimson chamfered dystopian Cyberpunk HUDs, 1984 Outrun is rooted in **analog polyphonic hardware synthesizers (Prophet / Juno / DX-era front panels), nocturnal coastal highways at dusk, chrome typography, and Robb Owen's iconic SynthWave '84 code editor palette**.

Instead of pitch `#000000` voids that cause halation fatigue during long studio sessions, the primary stage sits in saturated **twilight indigo (`#262335`)** framed by deeper `#1b1728` rack bays and elevated `#34294f` modulation decks. Neon light is treated like **physical backlit studio LEDs and horizon laser lines** — concentrated onto active indicators, syntax captures, segmented sunset chrome art, and focused controls rather than smeared as unreadable blur across prose.

When engineers switch to daylight studio conditions, **Retro Sunset-Paper (`:root`)** translates the warm dusk mood onto unbleached apricot-ivory studio print paper (`#fcf5ee`), recessed parchment wells (`#f3e6da`), and pure white album sheets (`#ffffff`) inked in deep twilight indigo (`#241938`). Every neon hue steps down into print-grade deep magenta (`#a81977`), deep horizon teal (`#095f73`), warm chrome ochre (`#854a06`), and studio emerald (`#0e694a`), maintaining the exact same emotional chord at full daylight legibility.

### Non-Negotiable Solstice '84 Outrun Laws

1. **Five-Tier Twilight Indigo Elevation (`deep` → `card` → `bg` → `surface` → `active`)**: Separate studio bays cleanly without relying on muddy drop shadows. Anchor recessed code monitors, MIDI wells, and input trays in `--syn-bg-deep` (`#1b1728` / `#f3e6da`), primary cards in `--syn-bg-card` (`#241b2f` / `#ffffff`), the outer field in `--syn-bg` (`#262335` / `#fcf5ee`), interactive hardware decks in `--syn-bg-surface` (`#34294f` / `#f6ece2`), and active rows or focused code lines in `--syn-bg-active` (`#3e315d` / `#ede0d4`).
2. **Perspective Horizon Sun-Grid as Architectural Signature**: The segmented sunset disc (`--syn-sun-top` → `--syn-sun-mid` → `--syn-sun-bot`) over a pure-CSS perspective grid floor (`--syn-grid-line`, `--syn-grid-horizon`) serves as an atmospheric focal stage (`<SynHorizonGrid>`), never as chaotic wallpaper behind body copy or data tables.
3. **Disciplined Neon Halo (Zero Text-Bloom Fatigue)**: In SynthWave '84, neon glow belongs on chrome borders (`--syn-glow-ring`), active LED dots, and decorative sun emblems — never as thick blurred `text-shadow` over paragraphs, form labels, or `12px` tabular numbers.
4. **Live 4-Channel Neon Switching**: Users switch the active workstation bus live among **Sunset Magenta** (`.syn-accent-magenta`), **Horizon Laser Cyan** (`.syn-accent-cyan`), **Chrome Gold** (`.syn-accent-gold`), and **Signal Mint** (`.syn-accent-mint`) without compromising contrast on buttons, badges, or focus rings in either polarity.
5. **Hardware-Inspired `6px` / `4px` Rack Geometry**: Maintain crisp `6px` rack plates (`--syn-radius-card`) and `4px` tactile push-buttons (`--syn-radius-ctrl`) outlined by `1px` `--syn-border` and `--syn-border-strong` seams — refusing oversized bubbly `24px` SaaS pillows or aggressive `45°` military chamfers.

---

## 2. Color & Surface Hierarchy: Twilight Indigo (`.dark`) & Sunset Paper (`:root`)

All visual tokens live exclusively under `--syn-*` inside `tokens.css`, paired with explicit `color-scheme: dark;` on `.dark` and `color-scheme: light;` on `:root`. Every surface, ink, button fill, and translucent soft badge combination has been mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`) across every elevation step — including worst-case badges rendered atop `--syn-bg-active`.

| Token (`tokens.css`)  | `.dark` Twilight Indigo (Default) | `:root` Retro Sunset Paper      | Workstation Role                                                 |
| :-------------------- | :-------------------------------- | :------------------------------ | :--------------------------------------------------------------- |
| `--syn-bg`            | `#262335` (Twilight Indigo)       | `#fcf5ee` (Sunset Paper)        | Primary viewport canvas (`.syn-root`)                            |
| `--syn-bg-deep`       | `#1b1728` (Deep Rack Night)       | `#f3e6da` (Recessed Apricot)    | Code monitor wells, input fields, header telemetry bars          |
| `--syn-bg-card`       | `#241b2f` (Synth Rack Card)       | `#ffffff` (Crisp Album Card)    | Primary `6px` `.syn-card` modules, license forms, patch specs    |
| `--syn-bg-surface`    | `#34294f` (Elevated Synth Deck)   | `#f6ece2` (Warm Paper Tray)     | Elevated `.syn-deck` controls, tab tracks, modulator panels      |
| `--syn-bg-active`     | `#3e315d` (Active Rail Highlight) | `#ede0d4` (Pressed Parchment)   | Focused code lines, hovered DSP rows, active patch selection     |
| `--syn-ink`           | `#f7f2ff` (Starlight White)       | `#241938` (Deep Twilight Ink)   | Primary display titles, code identifiers, active row labels      |
| `--syn-ink-sub`       | `#d7ccef` (Soft Dusk Lavender)    | `#3e2f59` (Plum Slate Subtext)  | Secondary body copy, synthesizer descriptions, settings notes    |
| `--syn-ink-muted`     | `#b7a9d6` (AA Horizon Mute)       | `#584875` (AA Dusk Slate)       | Line numbers, timestamps, code comments, helper captions         |
| `--syn-border`        | `#40345f` (Twilight Seam)         | `#decbbf` (Sunset Paper Rule)   | Card borders, DSP table grid hairlines, section dividers         |
| `--syn-border-strong` | `#5c4c85` (Chrome Rack Rail)      | `#bca2b5` (Pressed Control Rim) | Input frames, outlined buttons, active window borders            |
| `--syn-border-faint`  | `#31274a` (Subtle Rack Groove)    | `#ebdcd0` (Soft Paper Hairline) | Inner code-row separators and low-noise metadata dividers        |
| `--syn-magenta`       | `#ff7edb` (Sunset Magenta)        | `#d42b9a` (Print Magenta)       | Default neon channel ring, indicator dot & swatch marker         |
| `--syn-magenta-text`  | `#ff99e5` (AA Luminous Magenta)   | `#a81977` (AA Deep Magenta)     | Readable magenta syntax keywords, default channel badges & links |
| `--syn-magenta-fill`  | `#ff7edb` (w/ `#1b1728` ink)      | `#a81977` (w/ `#ffffff` ink)    | Solid magenta CTA fill paired with `--syn-on-magenta`            |
| `--syn-cyan`          | `#36f9f6` (Horizon Laser Cyan)    | `#0891b2` (Studio Cyan)         | Laser horizon highlight, oscillator channel dot & focus ring     |
| `--syn-cyan-text`     | `#36f9f6` (AA Laser Cyan)         | `#095f73` (AA Deep Horizon)     | Variables, DSP Hz readouts, cyan badge text, active telemetry    |
| `--syn-cyan-fill`     | `#36f9f6` (w/ `#1b1728` ink)      | `#095f73` (w/ `#ffffff` ink)    | Solid cyan CTA fill paired with `--syn-on-cyan`                  |
| `--syn-gold`          | `#fede5d` (Chrome Gold)           | `#b45309` (Sunset Ochre)        | Analog chorus channel ring, warm swatch marker & warning rim     |
| `--syn-gold-text`     | `#fede5d` (AA Chrome Gold)        | `#854a06` (AA Deep Ochre)       | Strings, numeric constants, BPM tags, warning labels             |
| `--syn-gold-fill`     | `#fede5d` (w/ `#1b1728` ink)      | `#854a06` (w/ `#ffffff` ink)    | Solid chrome-gold CTA fill paired with `--syn-on-gold`           |
| `--syn-mint`          | `#72f1b8` (Signal Mint)           | `#0f8a5f` (Studio Mint)         | Healthy bus indicator ring & fourth synth accent dot             |
| `--syn-mint-text`     | `#72f1b8` (AA Signal Mint)        | `#0e694a` (AA Deep Emerald)     | Function names, healthy DSP badges, verification checklists      |
| `--syn-mint-fill`     | `#72f1b8` (w/ `#1b1728` ink)      | `#0e694a` (w/ `#ffffff` ink)    | Solid mint CTA fill paired with `--syn-on-mint`                  |
| `--syn-coral-text`    | `#ff8a92` (AA Laser Coral)        | `#b01c2a` (AA Studio Crimson)   | Audio clipping alerts, validation errors, Anti-Slop redlines     |
| `--syn-violet-text`   | `#d4a8f2` (AA Twilight Violet)    | `#622bc4` (AA Royal Violet)     | GLSL uniforms, filter slopes, secondary metadata tags            |
| `--syn-accent-fill`   | `var(--syn-magenta-fill)`         | `var(--syn-magenta-fill)`       | Live-switchable CTA & active tab fill (`--syn-on-accent`)        |
| `--syn-accent-text`   | `var(--syn-magenta-text)`         | `var(--syn-magenta-text)`       | Live-switchable AA text highlight across all controls            |
| `--syn-accent-soft`   | `var(--syn-magenta-soft)`         | `var(--syn-magenta-soft)`       | Translucent badge, active chip, and ambient canvas tint          |

### Semantic Surface Pairing Guide

- **Primary Canvas & Rack Modules**: Place `.syn-card` (`--syn-bg-card`) and `.syn-deck` (`--syn-bg-surface`) atop `.syn-root` (`--syn-bg`). Reserve `--syn-bg-deep` for recessed monitor screens, input slots, and footer status bars so the interface mimics an illuminated hardware synth desk.
- **Channel Soft Badges**: `<SynBadge>` pairs `--syn-*-soft` (calibrated at `10%–14%` opacity) with `--syn-*-text` and a crisp `1px` `--syn-*-` rim so status chips look luminous in dark mode and editorial in light mode without ever failing legibility.
- **Decorative Horizon Tokens**: `--syn-grid-line`, `--syn-grid-horizon`, `--syn-sun-top`, `--syn-sun-mid`, `--syn-sun-bot`, and `--syn-glow-ring` are reserved strictly for `<SynHorizonGrid>` and chrome framing — never bind them as foreground text colors.

---

## 3. Typography & CJK Discipline: Oxanium Chrome Display × Plus Jakarta Sans × JetBrains Mono

SynthWave '84 balances bold 1980s synthesizer front-panel lettering with effortless bilingual studio clarity. Every font family declares explicit Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`) so mixed Chinese/English synth interfaces stay geometrically unified with zero Songti serif fallback bleed.

- **1984 Synth Display (`--syn-font-display`)**: `"Oxanium", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.syn-display`) — squared-off geometric corners evoke 1984 Roland/Yamaha synthesizer chassis lettering and retro-futurist cassette sleeves while remaining crisp down to `16px` card headers.
- **Studio Workstation Sans (`--syn-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — clean contemporary geometry with generous x-height for dense patch tables, filter explanations, and license calibration forms.
- **DSP & SynthWave Monospace (`--syn-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.syn-mono`, `font-variant-numeric: tabular-nums`) — enforces rock-steady vertical column alignment for frequencies (`440.0 Hz`), DSP latencies (`0.42 ms`), BPM counters (`118 BPM`), hex tokens (`#FF7EDB`), and GLSL/CSS code buffers.

| Typographic Role             | Font Variable        | Size / Leading                        | Weight    | Bilingual CJK Guidance                                            |
| :--------------------------- | :------------------- | :------------------------------------ | :-------- | :---------------------------------------------------------------- |
| **Horizon Hero H1**          | `--syn-font-display` | `clamp(2rem, 4.6vw, 3.4rem)` / `1.08` | `700–800` | Tight `-0.015em` Latin tracking; clean `1.14` leading for Chinese |
| **Rack Section Heading H2**  | `--syn-font-display` | `22px–28px` / `1.2`                   | `700`     | Pair with uppercase `--syn-font-mono` channel eyebrow (`11px`)    |
| **Module Card Title H3**     | `--syn-font-display` | `15px–17px` / `1.3`                   | `600–700` | Keep concise (≤ 2 lines); never apply heavy drop shadow to titles |
| **Workstation Body Copy**    | `--syn-font-ui`      | `13px–15px` / `1.68`                  | `400–500` | Always set `min-w-0` on parent flex/grid nodes for clean CJK wrap |
| **DSP Buffers & Patch Code** | `--syn-font-mono`    | `11.5px–12.5px` / `1.75`              | `400–600` | Strict `tabular-nums` + `overflow-x-auto` in `<SynRackMonitor>`   |
| **LED Status Pills & Tags**  | `--syn-font-mono`    | `10px–11px` / `1.3`                   | `600`     | Uppercase `tracking-[0.08em]`; use AA `--syn-*-text` foregrounds  |

### Bilingual Rhythm Guidelines

1. Never use all-caps letter-spacing (`tracking-[0.14em]`) on Chinese phrases; restrict wide tracking strictly to Latin telemetry tags (`SYNTH84`, `118 BPM`, `DSP OK`).
2. Keep technical identifiers (`synthwave84.css`, `horizonGrid.glsl`, `LPF 24dB`, `SOL84-*`) untranslated in monospace badges alongside clear Chinese prose labels.
3. Preserve comfortable `1.65–1.72` line-height on Chinese explanations so high-stroke characters breathe over `#262335` dark indigo and `#fcf5ee` sunset paper alike.

---

## 4. Layout Rhythm, Studio Rack Grid & `390px` Mobile Safety

Solstice '84 translates horizontal hardware synthesizer racks into responsive web layouts that collapse gracefully from `1200px` widescreen studio monitors down to `390px` mobile viewports with zero horizontal clipping.

1. **Disciplined `1200px` Studio Container**: Every scene centers inside `max-w-[1200px] mx-auto px-4 sm:px-8` over `.syn-root`'s restrained top-edge ambient wash (`--syn-accent-soft` and `--syn-cyan-soft`).
2. **Asymmetric 12-Column Workbench Splits**: Desktop views (`lg:grid-cols-12`, `gap-6`) pair 7-column patch matrices or GLSL/CSS shader monitors against 5-column modulation consoles, live `<SynHorizonGrid>` previews, or `solstice84.config.json` exporters. Below `1024px`, panels stack cleanly into single-column cards.
3. **Structured Rack Rhythm (`8px` Base Grid)**:
   - Major section spacing: `mb-10` to `mb-12` (`40px–48px`).
   - Card interior padding: `p-4 sm:p-5` (`16px–20px`) for tight studio instrument density without crowding.
   - Hardware control heights: `h-8` (`32px`) for compact rack switches and `h-10` (`40px`) for primary buttons and license inputs.
4. **`390px` & `540px` Zero-Overflow Safety Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid cell and flex container carries `min-w-0` so long CLI strings, shader paths, and JSON keys truncate or scroll inside their tray instead of stretching page width.
   - Multi-column DSP patch tables (`examples/workspace.tsx`) and `<SynRackMonitor>` code displays wrap wide content in `overflow-x-auto`.
   - `<SynChannelPicker>`, `<SynTabs>`, and top navigation bars use `flex-wrap` with balanced `gap-2` / `gap-3` spacing so controls stack cleanly at `390px`.

---

## 5. Component Rules, 7-State Boundaries & Horizon Motion

### Canonical Primitives (`primitives.tsx`)

- `<SynSunMark>`: Clean-room geometric Outrun segmented sun & laser horizon emblem constructed solely with `--syn-*` CSS variables.
- `<SynHorizonGrid>`: Pure-CSS perspective sun-grid showcase with configurable sunset disc, glowing horizon bar, live animated grid floor (`.syn-horizon-plane` + `.syn-horizon-cruise`), and reduced-motion pause support.
- `<SynIcon>`: Calibrated `1.7px` `lucide-react` wrapper (`xs: 14px / 1.8px`, `sm: 16px / 1.7px`, `md: 18px / 1.7px`, `lg: 22px / 1.6px`).
- `<SynChannelPicker>`: Accessible `role="radiogroup"` toggling `.syn-accent-magenta`, `.syn-accent-cyan`, `.syn-accent-gold`, and `.syn-accent-mint` live across the entire scene.
- `<SynRackMonitor>`: Recessed `--syn-bg-deep` studio code & DSP buffer monitor featuring rack status LEDs, line numbers, `--syn-bg-active` active row highlight, `overflow-x-auto` code lines, and bottom transport telemetry bar.
- `<SynButton>`, `<SynBadge>`, `<SynInput>`, `<SynToggle>`, `<SynTabs>`, `<SynLoader>`: Full 7-state hardware rack controls built on `6px` cards, `4px` controls, and `999px` indicator pills.

### Interactive 7-State Matrix

| Component       | Default                                                                          | Hover                                             | Active / Focus-Visible                                                     | Disabled / Loading / Error                                                            |
| :-------------- | :------------------------------------------------------------------------------- | :------------------------------------------------ | :------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **`SynButton`** | `4px` corner, `--syn-accent-fill` + `--syn-on-accent` (or `surface` / `outline`) | `92%` opacity / `--syn-accent` rim lift (`110ms`) | `2px` `--syn-accent` outline (`2px` offset) + crisp active press (`0.985`) | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<SynLoader>`   |
| **`SynInput`**  | `--syn-bg-deep` well, `1px` `--syn-border-strong`, `4px` radius                  | Rim lifts to `--syn-ink-muted`                    | `2px` `--syn-accent` focus ring (`2px` offset)                             | `error`: `--syn-coral` border + `aria-invalid` + `role="alert"` in `--syn-coral-text` |
| **`SynTabs`**   | `--syn-bg-surface` rack bar (`6px` radius), `1px` `--syn-border`                 | Inactive label shifts to `--syn-ink`              | Active tab fills `--syn-accent-fill` with `--syn-on-accent`                | Full ARIA `tablist` / `tab` / `aria-selected` semantics                               |
| **`SynToggle`** | Recessed `--syn-bg-deep` switch pill with `1px` `--syn-border-strong`            | Rim highlights `--syn-accent`                     | Checked track fills `--syn-accent-soft` + solid `--syn-accent-fill` thumb  | `110ms` detent travel (`--syn-ease-synth`)                                            |
| **`SynBadge`**  | `999px` pill, `1px` hue border + `--syn-*-soft` fill + `--syn-*-text` foreground | Static informational chip (`>= 4.85:1` contrast)  | Focusable only when wrapped inside interactive picker/filter buttons       | Error/clipping badges strictly consume `--syn-coral` / `--syn-coral-text`             |

### Outrun Horizon Motion Tokens

| Token               | Value                            | Role                                                                       |
| :------------------ | :------------------------------- | :------------------------------------------------------------------------- |
| `--syn-dur-detent`  | `110ms`                          | Hardware switch detents, toggle thumb snaps, table row hover highlights    |
| `--syn-dur-channel` | `200ms`                          | Live 4-channel neon cross-fades & Twilight Dark ↔ Sunset Paper transitions |
| `--syn-dur-slide`   | `300ms`                          | Rack telemetry & license confirmation slide-in (`.syn-rack-slide`)         |
| `--syn-dur-cruise`  | `6.4s`                           | Steady linear perspective horizon grid scroll (`.syn-horizon-cruise`)      |
| `--syn-ease-synth`  | `cubic-bezier(0.22, 1, 0.36, 1)` | Decisive analog hardware curve with smooth stop and zero overshoot         |

All continuous and triggered animations (`syn-horizon-cruise`, `syn-led-pulse`, `syn-orbit-spin`, `syn-rack-slide`) collapse cleanly to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Unmodified 1980s neon themes routinely fail contrast when raw `#fe4450` coral or `#ff7edb` magenta lands over elevated `#34294f` panels, or when luminous cyan (`#36f9f6`) and chrome gold (`#fede5d`) bleed into light mode. `synthwave-outrun` preserves Robb Owen's authentic twilight-indigo surfaces (`#262335`, `#1b1728`, `#241b2f`, `#34294f`) and vivid neon accents while introducing calibrated `-text`, `-fill`, and `-soft` tokens so **100% of foreground/background, button, and soft-badge pairings clear `>= 4.5:1` WCAG 2.1 AA in both modes** (and light/dark canvas luminance separation sits at `0.903`, far above the `0.20` polarity minimum):

- **Dark Mode (`.dark` — `#262335` Twilight / `#1b1728` Deep / `#241b2f` Card / `#34294f` Surface / `#3e315d` Active)**:
  - `--syn-ink` (`#f7f2ff`): **`13.90:1`** on `#262335`, **`15.92:1`** on `#1b1728`, **`15.01:1`** on `#241b2f`, **`12.12:1`** on `#34294f`, **`10.60:1`** on `#3e315d`.
  - `--syn-ink-sub` (`#d7ccef`): **`10.02:1`** on `#262335`, **`8.74:1`** on `#34294f`, **`7.64:1`** on `#3e315d`.
  - `--syn-ink-muted` (`#b7a9d6`): **`7.03:1`** on `#262335`, **`6.13:1`** on `#34294f`, **`5.36:1`** on `#3e315d`.
  - Calibrated `-text` accents on `#262335` / `#34294f` / `#3e315d`:
    - Sunset Magenta `#ff99e5`: **`7.96:1` / `6.94:1` / `6.07:1`** (soft badge on `#3e315d`: **`4.85:1`**)
    - Horizon Laser Cyan `#36f9f6`: **`11.67:1` / `10.18:1` / `8.90:1`**
    - Chrome Gold `#fede5d`: **`11.51:1` / `10.04:1` / `8.78:1`**
    - Signal Mint `#72f1b8`: **`10.91:1` / `9.51:1` / `8.32:1`**
    - Laser Coral `#ff8a92`: **`6.77:1` / `5.90:1` / `5.16:1`** (soft badge on `#3e315d`: **`4.51:1`**)
    - Twilight Violet `#d4a8f2`: **`7.77:1` / `6.78:1` / `5.93:1`** (soft badge on `#3e315d`: **`4.66:1`**)
  - Solid Rack Buttons (`--syn-on-accent: #1b1728` on `--syn-*-fill`): Magenta **`7.72:1`**, Cyan **`13.37:1`**, Gold **`13.19:1`**, Mint **`12.49:1`**, Coral **`6.63:1`**, Violet **`7.27:1`**.
- **Light Mode (`:root` — Retro Sunset Paper `#fcf5ee` Canvas / `#f3e6da` Deep / `#ffffff` Card / `#f6ece2` Surface / `#ede0d4` Active)**:
  - `--syn-ink` (`#241938`): **`15.29:1`** on `#fcf5ee`, **`16.52:1`** on `#ffffff`, **`14.17:1`** on `#f6ece2`, **`12.76:1`** on `#ede0d4`.
  - `--syn-ink-sub` (`#3e2f59`): **`11.07:1`** on `#fcf5ee`, **`10.26:1`** on `#f6ece2`, **`9.24:1`** on `#ede0d4`.
  - `--syn-ink-muted` (`#584875`): **`7.48:1`** on `#fcf5ee`, **`6.93:1`** on `#f6ece2`, **`6.24:1`** on `#ede0d4`.
  - Calibrated `-text` accents on `#fcf5ee` / `#f6ece2` / `#ede0d4`:
    - Deep Magenta `#a81977`: **`6.33:1` / `5.87:1` / `5.28:1`** (soft badge on `#ede0d4`: **`4.52:1`**)
    - Deep Horizon Cyan `#095f73`: **`6.71:1` / `6.22:1` / `5.60:1`** (soft badge on `#ede0d4`: **`4.85:1`**)
    - Deep Chrome Gold `#854a06`: **`6.52:1` / `6.05:1` / `5.44:1`** (soft badge on `#ede0d4`: **`4.74:1`**)
    - Deep Studio Mint `#0e694a`: **`6.19:1` / `5.74:1` / `5.17:1`** (soft badge on `#ede0d4`: **`4.50:1`**)
    - Deep Studio Coral `#b01c2a`: **`6.38:1` / `5.92:1` / `5.32:1`** (soft badge on `#ede0d4`: **`4.55:1`**)
    - Deep Royal Violet `#622bc4`: **`7.30:1` / `6.77:1` / `6.09:1`**
  - Solid Sunset-Paper Buttons (`#ffffff` on `--syn-*-fill`): Magenta **`6.84:1`**, Cyan **`7.25:1`**, Gold **`7.05:1`**, Mint **`6.69:1`**, Coral **`6.90:1`**, Violet **`7.89:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** collapse SynthWave '84 into generic pure `#000000` black or wash it into pastel 90s lavender mallsoft — its visual DNA is unmistakably **deep twilight indigo (`#262335` / `#1b1728` / `#34294f`)** illuminated by magenta, laser cyan, and chrome gold.
2. **DO NOT** place raw dark-mode neon hues (`#36f9f6`, `#fede5d`, `#ff7edb`, `#72f1b8`) directly as text on Sunset-Paper Light surfaces (`#fcf5ee` / `#ffffff`) — always consume semantic `--syn-*-text` and `--syn-*-fill` variables so polarity swaps stay effortlessly WCAG AA.
3. **DO NOT** smear heavy neon `text-shadow` bloom across body paragraphs, form labels, or `12px` DSP tables — reserve subtle glow strictly for chrome framing (`--syn-glow-ring`), active LED indicators, and the segmented horizon sun emblem.
4. **DO NOT** borrow aggressive `45°` cyberpunk acid-yellow chamfers or glitch-text corruption — Solstice '84 is clean 1984 hardware synthesizer engineering (`6px` rack cards, `4px` backlit triggers, steady horizontal cruise).
5. **DO NOT** hardcode dark-only or light-only hex literals inside React scenes (`primitives.tsx` or `examples/*.tsx`); every rendered color must resolve through `var(--syn-*)`.
6. **DO NOT** let wide GLSL shaders, patch tables, or CLI install strings overflow `390px` viewports — always pair `min-w-0` parent containers with `overflow-x-auto` wrappers on tables and code monitors.
7. **DO NOT** leave the perspective horizon grid scrolling when a user enables `prefers-reduced-motion: reduce`; always honor the media query pause rules in `tokens.css`.
