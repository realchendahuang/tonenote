# DESIGN.md — Punk Zine (`punk-zine`)

> Clean-room DIY Xerox photocopier & underground print aesthetic rooted in **1970s–90s punk fanzines, basement gig flyers, ransom-note cut-and-paste typography, and independent cassette distro catalogs** — crafted for bilingual (`zh` / `en`) editorial zines, event walls, and catalog workspaces under the original clean-room collective **STATIC // ZINE #09 (噪点影印社)**.

---

## 1. Aesthetic Doctrine: Copy-Shop Anarchy with Legible Discipline

Punk Zine channels the raw energy of **late-night coin-op photocopiers, masking tape, scissors, and safety pins**, while enforcing modern accessibility and responsive engineering. Anti-design attitude lives in **rotated cut-out strips (`-1.5deg` / `+1deg`)**, **translucent masking-tape corner strips**, **halftone xerox grain overlays**, and **jagged dashed scissor coupons** — never at the expense of contrast or keyboard accessibility.

### Non-Negotiable Copy-Shop Laws

1. **Recycled Newsprint & Pitch Toner Dual Canvas**: Light Mode (`:root`) prints onto raw recycled newsprint (`#efeae0`) and aged copy stock (`#e3dccd`) with stark photocopier black (`#0e0e0e`). Dark Mode (`.dark`) flips to pitch toner ink (`#111010` / `#1c1a19`) with bleached newsprint text (`#f3eee3`) and bright safety-pin magenta (`#ff4da6`) ink shadows.
2. **Pure-CSS Masking-Tape Corners & Xerox Grain**: Cards and flyer posters are pinned to the wall using pure-CSS translucent parchment tape (`.zne-tape-strip`) and covered in multi-scale halftone toner dots (`.zne-xerox-grain`) — zero external image dependencies.
3. **Rotated Cut-Out Strips (`-1.5deg` / `+1deg`)**: Headlines and callouts behave like clipped newsprint strips pasted slightly off-axis (`.zne-tilt-left`, `.zne-tilt-right`), while multi-line reading prose and form fields remain dead-level for comfortable reading.
4. **Jagged Dashed Cut-Out Coupons**: Merch tickets, RSVP slips, and distro offers use `2px dashed` scissor borders (`.zne-coupon`) paired with hard `3px 3px 0` offset toner shadows (`--zne-shadow-hard`).

---

## 2. High-Contrast Copy-Shop Color Architecture

All text pairings strictly meet or exceed **>= 4.5:1 WCAG AA contrast**. Highlighter Acid Yellow (`#f4e409`) is ALWAYS backed by stark black (`#0e0e0e`) ink when used as a fill, and shifts to darkened olive-ink (`--zne-acid-text: #595000`) whenever printed as bare text on light newsprint.

| Token                | Light Mode (Recycled Newsprint) | Dark Mode (Pitch Toner Ink)  | Zine Role                                      |
| :------------------- | :------------------------------ | :--------------------------- | :--------------------------------------------- |
| `--zne-bg`           | `#efeae0` (Raw Newsprint)       | `#111010` (Pitch Toner Ink)  | Primary wall & zine spread canvas              |
| `--zne-bg-surface`   | `#e3dccd` (Aged Copy Stock)     | `#1c1a19` (Photocopier Bed)  | Secondary distro trays & toolbars              |
| `--zne-bg-elevated`  | `#faf6ec` (Crisp Bond Cut-Out)  | `#262321` (Dark Card Stock)  | Pinned flyer cards, coupons, forms             |
| `--zne-bg-cutout`    | `#0e0e0e` (Stark Toner Black)   | `#f3eee3` (Bleached Paper)   | Inverted cut-out headline strip                |
| `--zne-ink`          | `#0e0e0e` (Photocopier Black)   | `#f3eee3` (Newsprint White)  | Display headlines, borders (> 15:1)            |
| `--zne-ink-muted`    | `#4d4840` (Faded Copy Gray)     | `#aba498` (Toner Dust Gray)  | Press numbers, run counts (> 6.6:1)            |
| `--zne-magenta`      | `#d90467` (Safety-Pin Magenta)  | `#ff4da6` (Fluoro Pink Ink)  | Primary stamp CTA & shadow accent              |
| `--zne-magenta-text` | `#a80350` (Deep Stamp Magenta)  | `#ff78bc` (Bright Zine Pink) | AA+ accent tags & section stamps               |
| `--zne-acid`         | `#f4e409` (Acid Highlighter)    | `#f4e409` (Acid Highlighter) | Highlight strips (always with `--zne-on-acid`) |
| `--zne-error-text`   | `#a30b24` (Stamp Crimson)       | `#ff8596` (Alert Rose)       | Accessible form validation copy                |

---

## 3. Typography Stack: Ransom-Note Block × Typewriter Mono

- **Cut-Out Display (`--zne-font-display`)**: `"Archivo Black", "Space Grotesk", "PingFang SC", "Noto Sans SC", sans-serif` — blocky heavy uppercase headlines designed to look clipped from headline sheets and pasted onto inverted black/magenta/acid strips.
- **Zine Body Sans (`--zne-font-ui`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — assertive geometric clarity for bilingual distro tables and gig schedules.
- **Typewriter & Copy-Run Mono (`--zne-font-mono` / `--zne-font-typewriter`)**: `"IBM Plex Mono"` and `"Special Elite"` — authentic typewriter edge-bleed feel for issue serials (`STATIC // ZINE #09`), hand-numbered runs (`042/150`), and scissor coupon stubs.

---

## 4. `2.2px` Marker Iconography & Xerox Collage Plates

- **Chunky Stencil Icons (`ZneIcon`)**: `lucide-react` calibrated to `2.2px` stroke width (`2.3px` at `14px`, `2.2px` at `16px–18px`, `2.1px` at `22px`) so icons carry the weight of a permanent felt-tip marker and hold solid against halftone backgrounds.
- **High-Contrast Xerox Flyer Plates (`ZneFlyerPlate`)**: Four original cut-out vector illustrations (_Basement Amp_, _Safety-Pin Star_, _C-60 Bootleg Tape_, _Toner Jam Burst_) built strictly with `--zne-*` variables so light newsprint and pitch toner dark mode invert cleanly.

---

## 5. Stepped Photocopier Motion & Anti-Slop Redlines

| Token             | Value                                  | Purpose                                           |
| :---------------- | :------------------------------------- | :------------------------------------------------ |
| `--zne-dur-snap`  | `90ms cubic-bezier(0.2, 0.9, 0.3, 1)`  | Tactile button slam into hard offset shadow       |
| `--zne-dur-stamp` | `160ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Rubber-stamp masthead entrance (`zne-stamp-slam`) |
| `--zne-dur-tilt`  | `240ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Subtle flyer hover straightening                  |

- **Anti-Slop Redlines**: Never place acid-yellow text on light paper without a black fill strip, never use soft blurred SaaS drop shadows or rounded pill cards, never rotate long reading paragraphs, and always apply `overflow-x-hidden` + `min-w-0` so tilted cut-out elements stay completely clean at `390px`.
