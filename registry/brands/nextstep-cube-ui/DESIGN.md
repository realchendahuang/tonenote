# DESIGN.md — NeXTSTEP Cube UI (`nextstep-cube-ui`)

> Clean-room computing-history design system celebrating the **iconic 1989 NeXTSTEP / NeXTcube workstation graphical environment** — engineered from the legendary **2-bit MegaPixel 4-shade architectural grayscale (`#ffffff` Pure White / `#d6d6d6` Architectural Light Gray / `#8a8a8a` Mid-Tone Shadow Gray / `#000000` Pure Black)** paired with **Obsidian Magnesium-Cube Display PostScript Dark (`#141417` / `#1e1e23` / `#28282f`)**, **chiseled 3D bevel buttons with `↵` Return glyphs**, **right-docked `64×64` square application tiles**, **stacked floating vertical titlebar menus**, and **horizontal Miller Columns** inside the fictional workstation OS **MonolithStep 3.3**（立方步进工作站 3.3 · `MS-89`）.

---

## 1. Philosophy & Visual Thesis: 1989 Architectural 4-Shade Grayscale & Display PostScript Rigor, Distinct from Classic Mac 1-Bit & Retro OS (Win95)

When Steve Jobs unveiled the matte-black die-cast magnesium **NeXT Computer** in October 1988 and shipped **NeXTSTEP 1.0** in September 1989, the workstation stood out like a Bauhaus sculpture in a sea of beige boxes. Its `17-inch` `1120×832` **MegaPixel Display** rendered exactly **four shades of pure neutral gray** — white, light gray, dark gray, and black — driven end-to-end by **Display PostScript**, ensuring that on-screen typography and vector curves matched `400 DPI` laser printer output down to the point.

Instead of mimicking paper clutter or noisy rainbow palettes, NeXTSTEP treated software chrome like **machined architectural stone and aluminum**:

- **Pure Black Active Titlebars (`#000000`)** crowned active windows with centered white neo-grotesque typography (`21.00:1`), flanked on the left by a square **Miniaturize (`▀`)** button and on the right by a square **Close (`×`)** button. Inactive windows immediately surrendered visual weight by shifting their titlebars to mid-gray (`#8a8a8a` with `#000000` ink at `6.08:1`).
- **Stacked Floating Vertical Menus** banished the fixed horizontal menu bar completely. Every application pinned a compact vertical command stack (`Info`, `File`, `Edit`, `View`, `Windows`, `Services`, `Hide`, `Quit`) beneath a solid black application title tile in the top-left corner, letting submenus tear off into independent floating panels anywhere on screen.
- **Docked `64×64` Square Application Tiles** lined the right edge of the desktop like engraved metal plaques — each `64×64` square bevel tile hosted an iconic isometric workstation glyph (`Workspace`, `Terminal`, `Mail`, `Interface Builder`, `PostScript Preview`, `Recycler`) with a three-dot (`...`) running state indicator.
- **Chiseled 3D Bevels & Return-Key Buttons** carved light directly out of the 4-shade palette: `2px` pure white along the top and left edges, `2px` dark gray along the bottom and right edges, a crisp `1px` black perimeter, and an unmistakable bent **Return arrow (`↵`)** stamped inside the default dialog action.

**NeXTSTEP Cube UI** is sharply distinct from neighboring `retro-computing` movements:

- **Distinct from Classic 1-Bit Mac OS (`classic-mac-1bit`)**: System 1–6 is strictly binary 1-bit (`#ffffff` / `#000000`) with `2×2` pixel dithering, horizontal top menu bars, 6-stripe titlebars, and rounded double-outlined OK pills. NeXTSTEP Cube UI is **4-shade chiseled architectural grayscale** (`#ffffff`, `#d6d6d6`, `#8a8a8a`, `#000000`), `0px` orthogonal corners, solid black active titlebars, stacked floating vertical menus, right-docked `64×64` square tiles, and Display PostScript smoothness.
- **Distinct from Retro OS (`retro-os` / Win95)**: Windows 95 adopted beveled gray buttons six years later, but paired them with teal `#008080` desktops, royal-blue horizontal titlebars, bottom Start taskbars, and top horizontal File/Edit menus. NeXTSTEP keeps **100% architectural grayscale purity** (`#d6d6d6` desktop, `#000000` active titlebars), replaces the taskbar with right-docked `64×64` square tiles, replaces horizontal menus with floating vertical stacks, and pioneered **Miller Columns** (`NSBrowser`) years before macOS Finder inherited them.
- **Distinct from Amiga Workbench 1.3 (`amiga-workbench-13`)**: Workbench 1.3 is flat, high-chroma 4-color (`#0055aa` blue + `#ff8822` orange) with top-right overlapping depth gadgets and `3.5"` floppy metaphors. NeXTSTEP Cube UI is **austere sculpted monochrome** engineered for university research labs, Tim Berners-Lee's WorldWideWeb browser, and Pixar/Objective-C workstations.

### Five Non-Negotiable MonolithStep 3.3 Workstation Laws

1. **Four-Shade Architectural Light Default × Obsidian Magnesium Cube Dark**: `:root` (default) honors the iconic 1989 MegaPixel Display (`#d6d6d6` architectural desktop, `#e4e4e4` raised window body, `#ffffff` pure paper wells & top-left bevel highlights, `#8a8a8a` mid-gray shadows & inactive titlebars, `#000000` active titlebars & primary ink). `.dark` shifts cleanly into the matte-black magnesium NeXTcube shell (`#141417` obsidian canvas, `#1e1e23` card wells, `#28282f` machined bevels, `#f4f4f6` Display PostScript white ink).
2. **No Horizontal Menu Bar — Stacked Floating Vertical Menus (`<NxtFloatingMenu>`)**: Anchor workstation navigation in a vertical command stack crowned by a pure-black title cap, with right-pointing submenu triangles (`▸`) that expand adjacent tear-off panels cleanly on desktop and collapse cleanly on narrow screens.
3. **True `64×64` Docked Square App Tiles (`<NxtDockTile>`)**: Represent core workstation apps inside crisp `64px × 64px` chiseled square bevel plaques (`.nxt-dock-tile`) with clear selected/running states and keyboard focus outlines.
4. **Honest 3D Chiseled Bevels (`.nxt-bevel-raised` & `.nxt-bevel-sunken`)**: Every clickable button and tile uses sharp `2px` top-left light / bottom-right dark bevels (`0px` corner radius, zero blur) that invert to sunken relief when pressed or active; inputs, Miller Columns, and PostScript canvases sit inside `.nxt-bevel-sunken` frames.
5. **Dual-Mode Display Precision (`Mono 2-Bit` × `NeXTdimension Cobalt`)**: Default to authentic 2-bit architectural monochrome (`.nxt-mode-mono`), while allowing users to switch live into **NeXTdimension Color Accent** (`.nxt-mode-dimension`, introducing AA-calibrated PostScript Cobalt `#17428c` / `#7eb6ff`) with `>= 4.57:1` WCAG 2.1 AA contrast across every surface and badge.

---

## 2. Color & Surface Hierarchy: 4-Shade Architectural Gray (`:root`) & Obsidian Cube Dark (`.dark`)

All visual tokens live strictly under the `--nxt-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` (default) and `color-scheme: dark;` on `.dark`. Every token in the ledger below corresponds 1-to-1 with `tokens.css` and clears `>= 4.57:1` WCAG 2.1 AA across all surface elevations and soft washes.

| Token (`tokens.css`)          | `:root` 4-Shade Gray (Default)   | `.dark` Obsidian Cube Dark        | MonolithStep 3.3 Role                                             |
| :---------------------------- | :------------------------------- | :-------------------------------- | :---------------------------------------------------------------- |
| `--nxt-bg`                    | `#d6d6d6` (Architectural Gray)   | `#141417` (Obsidian Cube Shell)   | Primary workstation desktop backdrop (`.nxt-root`)                |
| `--nxt-bg-deep`               | `#c4c4c4` (Recessed Well Gray)   | `#0c0c0e` (Deep Magnesium Void)   | Scrollbar gutters, sunken toolbars & recessed metadata wells      |
| `--nxt-bg-card`               | `#ffffff` (MegaPixel Pure White) | `#1e1e23` (Obsidian Panel Well)   | Sunken document sheets, text inputs & PostScript artboards        |
| `--nxt-bg-surface`            | `#e4e4e4` (Machined Aluminum)    | `#28282f` (Brushed Slate Bevel)   | Raised `.nxt-window` body, `.nxt-bevel-raised` & `.nxt-dock-tile` |
| `--nxt-bg-active`             | `#bdbdbd` (Selected Column Gray) | `#33333c` (Selected Obsidian Row) | Active Miller Column items, pressed states & table selections     |
| `--nxt-gray-mid`              | `#8a8a8a` (Chiseled Mid-Gray)    | `#4e4e58` (Magnesium Mid-Slate)   | Canonical 3rd gray shade: inactive chrome, divider & shadow face  |
| `--nxt-ink`                   | `#000000` (Pure PostScript Ink)  | `#f4f4f6` (Luminous White Ink)    | Primary headlines, menu commands, active column entries           |
| `--nxt-ink-sub`               | `#1f1f1f` (Charcoal Body Ink)    | `#d8d8df` (Silver Subtext Ink)    | Secondary prose, Objective-C annotations & preference notes       |
| `--nxt-ink-muted`             | `#3a3a3a` (AA Technical Gray)    | `#b2b2bc` (AA Pewter Muted Ink)   | Byte sizes, PostScript point coordinates & helper labels          |
| `--nxt-border`                | `#666666` (Drafting Mid-Rule)    | `#4e4e5a` (Machined Slate Rule)   | Interior table gridlines, Miller column separators                |
| `--nxt-border-strong`         | `#000000` (Hard 1px Outer Ink)   | `#060608` (Obsidian Perimeter)    | Crisp `1px` outer window frame & bevel perimeter outline          |
| `--nxt-border-faint`          | `#b3b3b3` (Subtle Column Rule)   | `#2c2c34` (Subtle Row Hairline)   | Quiet horizontal separators between directory list entries        |
| `--nxt-bevel-light`           | `#ffffff` (Pure Specular Top)    | `#525260` (Machined Top Rim)      | Top & left `2px` chiseled 3D light highlight                      |
| `--nxt-bevel-dark`            | `#525252` (Deep Bevel Chamfer)   | `#070709` (Obsidian Bottom Rim)   | Bottom & right `2px` chiseled 3D shadow edge                      |
| `--nxt-bevel-shadow`          | `#8a8a8a` (Inner Bevel Step)     | `#111115` (Inner Magnesium Step)  | Inner `1px` bevel relief inset shadow                             |
| `--nxt-titlebar-bg`           | `#000000` (Pure Black Active)    | `#000000` (Obsidian Black Active) | Signature active window & floating menu title header              |
| `--nxt-titlebar-ink`          | `#ffffff` (Pure White Title)     | `#f4f4f6` (Crisp White Title)     | Centered titlebar text, miniaturize & close gadget strokes        |
| `--nxt-titlebar-inactive-bg`  | `#8a8a8a` (Mid-Gray Inactive)    | `#363640` (Recessed Inactive)     | Unfocused window titlebar strip (`>= 6.08:1`)                     |
| `--nxt-titlebar-inactive-ink` | `#000000` (Pure Black Inactive)  | `#e2e2ea` (Silver Inactive Ink)   | Guaranteed AA foreground atop inactive window titlebars           |
| `--nxt-shadow-window`         | `2px 2px 0px #000000`            | `3px 3px 0px #050507`             | Crisp zero-blur architectural window drop edge                    |
| `--nxt-mono`                  | `#000000` (2-Bit Ink Accent)     | `#f4f4f6` (Obsidian White Accent) | Default 2-Bit MegaPixel focus outline & swatch dot                |
| `--nxt-mono-fill`             | `#000000` (w/ `#ffffff` ink)     | `#e6e6eb` (w/ `#0c0c0e` ink)      | Solid primary workstation CTA & active tab (`--nxt-on-mono`)      |
| `--nxt-cobalt`                | `#17428c` (PostScript Cobalt)    | `#7eb6ff` (Luminous Cobalt)       | NeXTdimension accent rim, vector axis & coordinate highlight      |
| `--nxt-cobalt-text`           | `#14397a` (AA Deep Cobalt)       | `#96c4ff` (AA Bright Cobalt)      | Readable cobalt badges, vector labels & active class links        |
| `--nxt-cobalt-fill`           | `#17428c` (w/ `#ffffff` ink)     | `#7eb6ff` (w/ `#0c0c0e` ink)      | Solid NeXTdimension mode CTA fill paired with `--nxt-on-cobalt`   |
| `--nxt-emerald`               | `#175e3a` (Mach Status Green)    | `#72d6a0` (Luminous Emerald)      | Authenticated NetInfo session & healthy Mach kernel rim           |
| `--nxt-emerald-text`          | `#0f4429` (AA Deep Emerald)      | `#8ee0b4` (AA Soft Emerald)       | Verified NetInfo login badges & active daemon indicators          |
| `--nxt-crimson`               | `#9c1a1a` (Alert Crimson)        | `#ff8c8c` (Luminous Coral Alert)  | Invalid NetInfo credential border & error badge outline           |
| `--nxt-crimson-text`          | `#851414` (AA Deep Crimson)      | `#ffa8a8` (AA Alert Rose)         | Accessible `role="alert"` error copy & warning tags               |
| `--nxt-accent-fill`           | `var(--nxt-mono-fill)`           | `var(--nxt-mono-fill)`            | Live-switchable CTA & active tab fill (`--nxt-on-accent`)         |
| `--nxt-accent-text`           | `var(--nxt-mono-text)`           | `var(--nxt-mono-text)`            | Live-switchable AA text highlight across all workstation views    |

### Architectural Material Pairing Guide

- **Raised Controls vs. Sunken Wells**: Never place a flat unframed white card directly on `#d6d6d6` desktop gray. Frame every panel in `.nxt-window` (`--nxt-bg-surface`), sculpt buttons and `64×64` dock tiles with `.nxt-bevel-raised`, and recess document text, PostScript artboards, Miller lists, and inputs inside `.nxt-bevel-sunken` (`--nxt-bg-card`).
- **Four-Shade Titlebar Discipline**: Keep active window headers pure `#000000` with `#ffffff` / `#f4f4f6` centered labels (`21:1`), and reserve `#8a8a8a` (`--nxt-titlebar-inactive-bg`) exclusively for unfocused windows so users read Z-order hierarchy instantaneously across complex multi-window layouts.
- **Restrained NeXTdimension Color**: Even when `.nxt-mode-dimension` is active, 90% of the viewport remains pure 4-shade architectural gray; PostScript Cobalt (`--nxt-cobalt-fill` / `--nxt-cobalt-text`) enters cleanly on focus outlines, active selections, and Display PostScript axes.

---

## 3. Typography & CJK Discipline: Inter × Source Serif 4 × IBM Plex Mono

NeXTSTEP was the first commercial operating system built around **Display PostScript** — meaning crisp outlined **Helvetica**, **Times**, and **Ohlfs/Courier** fonts rendered seamlessly on screen at any scale and matched `400 DPI` laser printouts identically. **MonolithStep 3.3** captures that typographic heritage using three open-source Google Fonts paired with explicit Simplified Chinese system and web fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Architectural UI Neo-Grotesque (`--nxt-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Delivers crisp, authoritative centered black window titlebars, stacked floating vertical menu items, chiseled bevel button labels, and Miller Column paths without ornamental distraction.
- **Display PostScript Editorial Serif (`--nxt-font-serif`)**: `"Source Serif 4", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", Georgia, serif` (`.nxt-serif`). Renders Digital Librarian manuals, PostScript print specimens, and italicized workstation pull quotes with genuine laser-typeset elegance.
- **Objective-C & PostScript Monospace (`--nxt-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", monospace` (`.nxt-mono`, `font-variant-numeric: tabular-nums`). Aligns Objective-C `[NSWindow makeKeyAndOrderFront:self]` brackets, Display PostScript coordinate matrices (`scale`, `rotate`, `moveto`), `defaults write` shell lines, and bundle byte sizes cleanly.

| Typographic Role              | Font Variable      | Size / Leading                          | Weight    | Bilingual CJK Guidance                                                 |
| :---------------------------- | :----------------- | :-------------------------------------- | :-------- | :--------------------------------------------------------------------- |
| **Workstation Hero H1**       | `--nxt-font-ui`    | `clamp(1.75rem, 4vw, 2.85rem)` / `1.12` | `700`     | Tight `-0.025em` Latin neo-grotesque tracking; open `1.18` CJK leading |
| **Centered Black Titlebar**   | `--nxt-font-ui`    | `12px` / `1.2`                          | `700`     | Strictly centered between left Miniaturize & right Close bevel boxes   |
| **Floating Vertical Menu**    | `--nxt-font-ui`    | `12px` / `1.25`                         | `600`     | Left-aligned label + right-aligned `▸` submenu triangle                |
| **PostScript Specimen Serif** | `--nxt-font-serif` | `15px–20px` / `1.5`                     | `600`     | Reserved for WYSIWYG PostScript canvas proofs & manual excerpts        |
| **Inspector & Miller Prose**  | `--nxt-font-ui`    | `13px–14.5px` / `1.65`                  | `400–500` | Pair with `min-w-0` containers so CJK annotations wrap effortlessly    |
| **Objective-C & PS Code**     | `--nxt-font-mono`  | `11.5px–12.5px` / `1.7`                 | `400–600` | Strict `tabular-nums`; always wrap inside `overflow-x-auto` wells      |
| **Chiseled Button & Badge**   | `--nxt-font-mono`  | `11px–12px` / `1.2`                     | `700`     | Crisp uppercase or title-case with `↵` glyph on default actions        |

### Bilingual Architectural Conventions

1. Keep classic NeXTSTEP path conventions and Objective-C / PostScript symbols (`/LocalApps`, `/NextLibrary/Frameworks`, `NSBrowser`, `AppKit`, `Display PostScript`, `defaults write`, `NetInfo`) verbatim in `--nxt-font-mono` beside concise Simplified Chinese architectural explanations (`悬浮纵排菜单`, `64×64 停靠瓷砖`, `Miller 多列浏览`).
2. Keep window titlebar text centered and concise so left miniaturize (`▀`) and right close (`×`) bevel buttons never crowd CJK or Latin titles on `390px` screens.
3. Preserve generous `1.65` line height on Chinese prose inside `.nxt-bevel-sunken` document panels so high-contrast black-on-white and white-on-obsidian text reads like fine laser-printed documentation.

---

## 4. Layout Rhythm, Floating Menus, `64×64` Dock & `390px` Mobile Safety

NeXTSTEP desktops used a distinct **tri-zone spatial composition**: stacked floating vertical menus on the top-left, active architectural windows in the center, and a column of `64×64` docked square application tiles along the right edge. **MonolithStep 3.3** translates that signature geometry cleanly across `390px` mobile screens, `540px` tablets, and `1200px` desktop monitors:

1. **Disciplined `1200px` Architectural Workspace**: Every scene mounts inside `max-w-[1200px] mx-auto px-4 sm:px-8` over `.nxt-root` (`min-h-full w-full overflow-x-hidden`).
2. **Tri-Zone Desktop Composition (`examples/landing.tsx`)**:
   - **Left Column (`lg:col-span-3`)**: Interactive `<NxtFloatingMenu>` vertical command stack with solid black header (`Workspace`) and live tear-off submenu expansion.
   - **Center Stage (`lg:col-span-7`)**: Flagship `<NxtWindow>` with centered black titlebar, active/inactive toggle, Display PostScript coordinate readout, and chiseled `↵` default actions.
   - **Right Dock Rail (`lg:col-span-2`)**: Iconic column of `64×64` square `<NxtDockTile>` plaques (wrapping cleanly into a neat horizontal/grid dock strip below `1024px` so mobile screens stay balanced!).
3. **Miller Column & Split Inspector Grids**:
   - `examples/workspace.tsx` lays out a scrollable 3-column horizontal **Miller Column Browser** (`overflow-x-auto`) above a split 8-column Objective-C bundle catalog table and 4-column chiseled File Inspector.
   - `examples/content-or-chat.tsx` pairs a 7-column interactive **Display PostScript** SVG coordinate canvas against a 5-column **Interface Builder** palette & `.m`/`.ps` source inspector.
4. **Zero Horizontal Overflow at `390px` & `540px`**:
   - Root container applies `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child enforces `min-w-0` so long filesystem paths (`/NextLibrary/Documentation/PostScript`) never break page width.
   - Multi-column Miller browser panels, Objective-C bundle tables, and `defaults write` previews sit inside dedicated `overflow-x-auto` containers.
   - `<NxtTabs>`, `<NxtModePicker>`, and the mobile dock tile rail use `flex-wrap` for clean touch layout at `390px`.

---

## 5. Component Rules, 7-State Boundaries & Machined Motion

### Canonical Primitives (`primitives.tsx`)

- `<NxtCubeMark>`: Clean-room isometric black-cube workstation emblem built strictly from `var(--nxt-*)` variables (never copying trademarked Paul Rand lettering).
- `<NxtWindow>`: Authentic NeXTSTEP window shell with centered `#000000` active titlebar (or `#8a8a8a` mid-gray inactive bar), top-left square **Miniaturize** bevel button, top-right square **Close** bevel button, `.nxt-window` outer frame, and recessed bottom resize bar.
- `<NxtFloatingMenu>`: Iconic NeXTSTEP **stacked floating vertical menu** capped by a solid black title tile; clicking any row with a submenu triangle (`▸`) opens a live tear-off command preview panel (`.nxt-menu-slide`).
- `<NxtDockTile>`: True `64×64` square chiseled dock plaque (`.nxt-dock-tile`) hosting a crisp workstation glyph, short label, and authentic three-dot (`•••`) running indicator when active.
- `<NxtButton>`: Chiseled 3D bevel button (`.nxt-bevel-raised`) supporting `default` (architectural beveled gray), `primary` (high-contrast solid fill + optional `↵` Return key badge), `sunken`, and `danger`, with depressed bevel active state and full loading/disabled semantics.
- `<NxtBadge>`, `<NxtInput>`, `<NxtToggle>`, `<NxtTabs>`, `<NxtModePicker>`, `<NxtIcon>`, `<NxtLoader>`: Complete 7-state architectural workstation controls.

### Interactive 7-State Matrix

| Component       | Default                                                                       | Hover                                         | Active / Focus-Visible                                              | Disabled / Loading / Error                                                                |
| :-------------- | :---------------------------------------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------ | :---------------------------------------------------------------------------------------- |
| **`NxtButton`** | `.nxt-bevel-raised`, `0px` square corners, `2px` white/dark 3D chamfer        | Surface brightens cleanly (`75ms` machined)   | Bevel inverts to sunken relief + `2px` `--nxt-accent` focus outline | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<NxtLoader>`       |
| **`NxtInput`**  | `.nxt-bevel-sunken` on `--nxt-bg-card`, `0px` corners, crisp inner shadow     | Outer rim shifts cleanly toward `--nxt-ink`   | `2px` `--nxt-accent` focus outline (`2px` offset)                   | `error`: `--nxt-crimson` border + `aria-invalid` + `role="alert"` in `--nxt-crimson-text` |
| **`NxtTabs`**   | Recessed `--nxt-bg-deep` architectural strip, `1px` `--nxt-border-strong`     | Inactive tab text lifts to `--nxt-ink`        | Active tab fills `--nxt-accent-fill` with `--nxt-on-accent` ink     | Complete ARIA `tablist` / `tab` / `aria-selected` keyboard navigation                     |
| **`NxtToggle`** | Chiseled bevel box housing recessed indicator well (`0px` geometry)           | Frame sharpens to `--nxt-border-strong`       | Checked box stamps solid `--nxt-accent-fill` square + checkmark     | `75ms` crisp mechanical switch (`--nxt-ease-machined`)                                    |
| **`NxtBadge`**  | `0px` architectural plaque, `1px` `--nxt-*` border + `--nxt-*-soft` + `-text` | Static technical stamp (`>= 4.57:1` contrast) | Focusable only inside interactive Miller/catalog filters            | NetInfo login errors strictly consume `--nxt-crimson` / `--nxt-crimson-text`              |

### Machined Workstation Motion Tokens

| Token                 | Value                             | Role                                                          |
| :-------------------- | :-------------------------------- | :------------------------------------------------------------ |
| `--nxt-dur-press`     | `75ms`                            | Instant chiseled 3D bevel depression & button inversion       |
| `--nxt-dur-menu`      | `150ms`                           | Floating vertical submenu tear-off reveal (`.nxt-menu-slide`) |
| `--nxt-dur-vector`    | `240ms`                           | Display PostScript vector matrix rotation & scale updates     |
| `--nxt-ease-machined` | `cubic-bezier(0.2, 0.85, 0.3, 1)` | Taut precision-machined deceleration with zero playful bounce |

All keyframes (`nxt-menu-slide`, `nxt-disc-spin`) reduce automatically to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Architectural grayscale interfaces often stumble when light-gray labels are placed on mid-gray bevels (`#8a8a8a`) or when thin dark bevel borders disappear on black screens. `nextstep-cube-ui` preserves the iconic 4-shade NeXTSTEP palette (`#ffffff`, `#d6d6d6`, `#8a8a8a`, `#000000`) and obsidian magnesium-cube dark (`#141417`, `#1e1e23`, `#28282f`) while calibrating every foreground, muted caption, inactive titlebar, button fill, and soft badge so **100% of Light and Dark pairings clear `>= 4.57:1` WCAG 2.1 AA** (with a light/dark background luminance separation of `0.665`, more than triple the `0.20` minimum):

- **Light Mode (`:root` — 4-Shade Architectural Gray `#d6d6d6` Desktop / `#ffffff` Paper Well / `#e4e4e4` Raised Bevel / `#c4c4c4` Deep Well / `#bdbdbd` Active)**:
  - `--nxt-ink` (`#000000`): **`14.45:1`** on `#d6d6d6`, **`21.00:1`** on `#ffffff`, **`16.51:1`** on `#e4e4e4`, **`11.96:1`** on `#c4c4c4`, **`11.07:1`** on `#bdbdbd`.
  - `--nxt-ink-sub` (`#1f1f1f`): **`11.40:1`** on `#d6d6d6`, **`8.74:1`** on `#bdbdbd`.
  - `--nxt-ink-muted` (`#3a3a3a`): **`7.80:1`** on `#d6d6d6`, **`11.34:1`** on `#ffffff`, **`5.98:1`** on `#bdbdbd`.
  - Active Black Titlebar (`#ffffff` on `#000000`): **`21.00:1`** (AAA); Inactive Mid-Gray Titlebar (`#000000` on `#8a8a8a`): **`6.08:1`** (AA!).
  - Calibrated `-text` hues on `#d6d6d6` / worst-case soft badge over `#bdbdbd`:
    - Pure Mono `#000000`: **`14.45:1`** on `#d6d6d6` (soft badge on `#bdbdbd`: **`9.45:1`**).
    - PostScript Cobalt `#14397a`: **`7.92:1`** on `#d6d6d6` (soft badge on `#bdbdbd`: **`5.41:1`**).
    - Mach Emerald `#0f4429`: **`7.79:1`** on `#d6d6d6` (soft badge on `#bdbdbd`: **`5.32:1`**).
    - Alert Crimson `#851414`: **`6.29:1`** on `#d6d6d6` (soft badge on `#bdbdbd`: **`4.57:1`**).
  - Solid Workstation Buttons (`--nxt-on-*` on `--nxt-*-fill`): Monochrome **`21.00:1`** (`#ffffff` on `#000000`), Cobalt **`9.81:1`** (`#ffffff` on `#17428c`), Emerald **`7.89:1`** (`#ffffff` on `#175e3a`), Crimson **`7.94:1`** (`#ffffff` on `#9c1a1a`).
- **Dark Mode (`.dark` — Obsidian Magnesium Cube `#141417` Desktop / `#0c0c0e` Deep / `#1e1e23` Card / `#28282f` Raised / `#33333c` Active)**:
  - `--nxt-ink` (`#f4f4f6`): **`16.92:1`** on `#141417`, **`14.79:1`** on `#1e1e23`, **`12.82:1`** on `#28282f`, **`10.97:1`** on `#33333c`.
  - `--nxt-ink-sub` (`#d8d8df`): **`13.17:1`** on `#141417`, **`8.54:1`** on `#33333c`.
  - `--nxt-ink-muted` (`#b2b2bc`): **`8.93:1`** on `#141417`, **`6.77:1`** on `#28282f`, **`5.79:1`** on `#33333c`.
  - Active Obsidian Titlebar (`#f4f4f6` on `#000000`): **`19.15:1`**; Inactive Slate Titlebar (`#e2e2ea` on `#363640`): **`9.04:1`**.
  - Calibrated `-text` hues on `#141417` / worst-case soft badge over `#33333c`:
    - Mono Light `#f4f4f6`: **`16.92:1`** on `#141417` (soft badge on `#33333c`: **`7.18:1`**).
    - Luminous Cobalt `#96c4ff`: **`10.46:1`** on `#141417` (soft badge on `#33333c`: **`5.29:1`**).
    - Luminous Emerald `#8ee0b4`: **`11.82:1`** on `#141417` (soft badge on `#33333c`: **`5.97:1`**).
    - Alert Rose `#ffa8a8`: **`10.02:1`** on `#141417` (soft badge on `#33333c`: **`5.31:1`**).
  - Solid Cube Buttons (`--nxt-on-*` on `--nxt-*-fill`): Monochrome **`15.88:1`** (`#0c0c0e` on `#e6e6eb`), Cobalt **`9.68:1`**, Emerald **`11.09:1`**, Crimson **`5.98:1`** (`#ffffff` on `#b82020`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** install a horizontal top menu bar across the screen — NeXTSTEP's spatial identity rests on **stacked floating vertical titlebar menus** (`<NxtFloatingMenu>`) and **right-docked `64×64` square app tiles** (`<NxtDockTile>`).
2. **DO NOT** replace NeXTSTEP's iconic **pure black active titlebar** (`#000000` + `#ffffff`) with Windows 95 navy gradients (`#000080`) or translucent macOS frosted blur — the black titlebar on `#d6d6d6` architectural gray is sacred.
3. **DO NOT** round window corners (`rounded-xl`, `rounded-full` buttons) or soften chiseled `2px` 3D bevels into blurred neumorphic pillows — NeXTSTEP surfaces are strictly `0px` machined orthogonals with hard `1px` black framing.
4. **DO NOT** place light-gray text (`#8a8a8a`) on `#d6d6d6` backgrounds (`2.2:1` failure); reserve `#8a8a8a` exclusively for non-text bevel shadows, scrollbar tracks, and inactive titlebars carrying crisp `#000000` black text (`6.08:1`).
5. **DO NOT** hardcode dark or light polarity hex literals inside React scene files (`primitives.tsx` or `examples/*.tsx`); consume exclusively `var(--nxt-*)` tokens.
6. **DO NOT** let horizontal 3-column Miller Browsers, Objective-C bundle tables, or PostScript buffers overflow `390px` viewports — pair `overflow-x-hidden` on `.nxt-root` with `min-w-0` grid cells and `overflow-x-auto` scroll containers.
7. **DO NOT** animate bevel controls with bouncy spring overshoots or ignore `prefers-reduced-motion` on submenu tear-off slides and optical-disc loaders.
