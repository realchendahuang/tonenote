# DESIGN.md — Memphis Pop / 1980s Ettore Sottsass Geometry (`memphis-pop`)

> Clean-room aesthetic movement specification for **Memphis Pop & 1980s Milan Postmodern Graphics** — celebrating joyful geometric collisions, pure CSS Squiggle/Polka/Zebra/Terrazzo patterns, crisp `2px` ink outlines, high-energy color blocking with strict WCAG AA+ contrast locks, and snappy pop-bounce physics.

---

## 1. Aesthetic Philosophy: Form Follows Fun, Anchored by Crisp Ink

Founded in Milan in 1981 by Ettore Sottsass and collaborators, the Memphis movement rebelled against sterile monochrome modernism by embracing bold laminates, playful squiggles, polka dots, terrazzo flecks, and exuberant color blocks. Translating Memphis into a disciplined modern UI system rests on **four concrete craft pillars**:

1. **Pure CSS Postmodern Graphic Patterns**:
   - **Squiggle Waves (`MemSquiggleDivider`)**: Hand-rhythmed SVG sinusoidal ribbons that visually divide editorial sections and exhibition hero bands with gentle horizontal drift.
   - **Polka Dots (`.mem-pattern-polka`)**: Two-tone offset `radial-gradient` dots in Ink and Coral Pop.
   - **Zebra-Stripe Corner Ribbons (`.mem-pattern-zebra`)**: Bold `-45deg` high-contrast black-and-cream (or cream-and-indigo) diagonal bands trimming card corners, ticket stubs, and quote rails.
   - **Terrazzo Confetti (`.mem-pattern-terrazzo`)**: Multi-layer CSS terrazzo speckle fills scattering Canary Yellow, Coral Pop, Teal Mint, Royal Pop, and Tangerine chips across poster panels.
2. **Crisp `2px` Ink Borders & Hard Offset Shadows**:
   - Every container, button, badge, and toggle wears a confident **`2px solid var(--mem-border)`** outline paired with unblurred offset shadows (`3px 3px 0` / `5px 5px 0`).
   - **Light Mode**: Bright exhibition cream (`#fffcf2`) with deep midnight ink (`#181828`) borders and hard ink offsets.
   - **Dark Mode**: Vibrant night-indigo (`#171626`) with elevated studio surfaces (`#222038`), crisp violet-white borders (`#f6f5ff`), and deep obsidian offset shadows (`#090814`) so every card still pops off the poster wall.
3. **High-Energy Palette with Zero Contrast Compromise**:
   - Bright 1980s pigments fail accessibility if paired carelessly with white text. Memphis Pop enforces an **immutable two-tier ink lock** across both Light and Dark modes.
4. **Joyful Geometric Stamps & Chunky `2.25px` Icons**:
   - Six clean-room SVG Memphis stamps (`squiggle`, `arch`, `zigzag`, `confetti`, `bowtie`, `burst`) pair with `2.25px` bold `lucide-react` icons so functional UI controls match the weight of `2px` ink frames.

---

## 2. Exact Color Token Architecture (WCAG AA+ Locked)

| Semantic Role        | Light Mode (Bright Cream)      | Dark Mode (Night Indigo) | Locked Text Ink & Contrast                            |
| :------------------- | :----------------------------- | :----------------------- | :---------------------------------------------------- |
| **Poster Canvas**    | `#fffcf2` (`--mem-bg`)         | `#171626`                | `#181828` (17.05:1 L) / `#f6f5ff` (16.47:1 D)         |
| **Card Surface**     | `#ffffff` (`--mem-surface`)    | `#222038`                | Crisp `2px` ink border (`#181828` L / `#f6f5ff` D)    |
| **Canary Yellow**    | `#ffd23f` (`--mem-yellow`)     | `#ffd23f`                | Strictly `#181828` dark ink (**12.12:1 AAA**)         |
| **Coral Pop**        | `#ff4d6d` (`--mem-coral`)      | `#ff4d6d`                | Strictly `#181828` dark ink (**5.44:1 AA**)           |
| **Teal Mint**        | `#2ec4b6` (`--mem-teal`)       | `#2ec4b6`                | Strictly `#181828` dark ink (**8.07:1 AAA**)          |
| **Tangerine**        | `#ff8c42` (`--mem-tangerine`)  | `#ff8c42`                | Strictly `#181828` dark ink (**7.57:1 AAA**)          |
| **Royal Pop Fill**   | `#2d4ae0` (`--mem-royal-fill`) | `#2d4ae0`                | Strictly `#ffffff` (`--mem-on-royal`, **6.63:1 AA+**) |
| **Royal Pop Accent** | `#3a5aff` (`--mem-royal`)      | `#3a5aff`                | Geometric badge fills, stamps & SVG strokes           |
| **Deep Berry**       | `#c9184a` (`--mem-berry`)      | `#c9184a`                | Strictly `#ffffff` white ink (**5.66:1 AA**)          |
| **Muted Meta Ink**   | `#555470` (`--mem-ink-muted`)  | `#a9a6cb`                | **7.08:1 (L)** / **6.76:1 (D)**                       |

- **Immutable Contrast Rule**: NEVER put `#ffffff` text on Canary Yellow, Teal Mint, Tangerine, or Coral Pop fills. Always use `#181828` dark ink on warm/bright fills, and `#ffffff` white ink exclusively on Royal Pop (`#2d4ae0`) and Deep Berry (`#c9184a`).

---

## 3. Expressive Typography & `2.25px` Poster Iconography

- **Display Font**: `"Bricolage Grotesque", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — exuberant geometric warmth for festival headlines paired with bold modern Chinese gothic (**zero Songti on CJK**).
- **UI & Editorial Sans**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`.
- **Ticket & Pattern Monospace**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for pass serial codes, showtimes, and CSS token chips.
- **Chunky Iconography (`MemIcon`, `2.25px`)**: Wraps `lucide-react` at `2.25px` stroke width (`2.35px` at `15px` tags) with `inline-flex items-center gap-1.5` on every icon+text pill and button.

---

## 4. Playful Pop-Bounce Motion Choreography

| Token               | Value                                      | Graphic Feel                                              |
| :------------------ | :----------------------------------------- | :-------------------------------------------------------- |
| `--mem-dur-press`   | `95ms` (`translate(2px, 2px)`, shadow `0`) | Crisp physical button click collapsing hard offset shadow |
| `--mem-dur-pop`     | `220ms cubic-bezier(0.2, 0.9, 0.3, 1)`     | Snappy hover lift (`translate(-2px, -2px)`)               |
| `--mem-dur-spring`  | `320ms cubic-bezier(0.34, 1.56, 0.64, 1)`  | Joyful 80s elastic pop-bounce on stickers & quiz wins     |
| `mem-squiggle-anim` | `4800ms ease-in-out infinite`              | Playful horizontal drift on squiggle wave dividers        |

- Honor `prefers-reduced-motion: reduce` by collapsing wave drift, tilt wobble, and pop-bounce animations cleanly.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** put white text on Canary Yellow (`#ffd23f`), Teal Mint (`#2ec4b6`), Tangerine (`#ff8c42`), or Coral Pop (`#ff4d6d`) — always lock `#181828` ink on those surfaces.
- **DO NOT** paint busy terrazzo or polka patterns directly behind small paragraph text — confine decorative patterns to hero frames, corner zebra ribbons, side swatches, and dedicated graphic strips while keeping prose inside crisp solid `2px`-bordered paper cards.
- **DO NOT** soften outlines into blurry drop shadows — authentic Memphis graphics demand razor-sharp `2px` ink borders and zero-blur offset geometry.
- **DO NOT** forget Dark Mode border polarity — flip `2px` borders from `#181828` to `#f6f5ff` over Night-Indigo (`#171626`) so geometry never vanishes in the dark.
