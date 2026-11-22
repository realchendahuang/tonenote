# Memphis Pop / 1980s Ettore Sottsass Geometry — AI Coding Skill (`memphis-pop`)

Use this skill when building bold, joyful **Memphis Pop & 1980s Postmodern** interfaces — featuring pure CSS Squiggle waves, Polka-dot fills, Terrazzo confetti, Zebra-stripe corner ribbons, crisp `2px` ink borders (`#181828` Light / `#f6f5ff` Dark), bright cream (`#fffcf2`) & vibrant night-indigo (`#171626`) canvases, chunky `2.25px` icons, and playful pop-bounce motion.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Pure CSS pattern craft, Light Bright Cream vs Dark Night-Indigo polarity, strict WCAG AA+ contrast locks (`#181828` on Yellow/Coral/Teal/Tangerine; `#ffffff` on Royal Pop `#2d4ae0` / Deep Berry `#c9184a`), `2.25px` iconography, and Anti-Slop redlines.
2. `tokens.css` — All `--mem-*` tokens across `:root` and `.dark` (`color-scheme: dark`), `.mem-pattern-polka`, `.mem-pattern-zebra`, `.mem-pattern-terrazzo`, `.mem-pattern-grid`, `.mem-card`, `.mem-pop-btn`, and prefixed keyframes (`mem-squiggle-flow`, `mem-pop-bounce`, `mem-tilt-float`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Pattern Explorer, Shape Composer, 2px ink cards, pop buttons, toggles, motion race | `primitives.tsx` | `<MemCard>`, `<MemButton>`, `<MemBadge>`, `<MemToggle>`, `<MemSquiggleDivider>`, `<MemZebraRibbon>`, `<MemShapeStamp>`, `<MemIcon>` (`2.25px`), live **Pattern Fill Explorer** & **Memphis Shape Composer** |
| Creative festival / pop-up exhibition hero, live pattern switcher | `examples/landing.tsx` | Animated squiggle wave dividers, interactive `Terrazzo / Polka / Zebra / Grid` hero poster switcher, zebra corner strip, 3 geometric exhibition pavilion cards |
| Design festival schedule & booth sticker board | `examples/workspace.tsx` | Stage filter pills, session bookmark counter, and interactive 6-stamp **Booth Sticker Passport Board** that unlocks a VIP Collector badge |
| Creator interview & pop-art quiz feed | `examples/content-or-chat.tsx` | Colorful creator Q&A spread with zebra pull-quote rails, live sticker reaction counters, and interactive 3-question 80s Memphis quiz |
| Ticket pass auth & pattern-theme customizer | `examples/auth-and-settings.tsx` | Perforated festival pass check-in with live badge preview, pattern/hue theme customizer, and chunky `<MemToggle>` preference switches |

---

## Step 3: Non-Negotiable Execution Rules

1. **Lock Color Contrast Strictly (>= 4.5:1)**: Always use `#181828` dark ink on Canary Yellow (`#ffd23f`), Coral Pop (`#ff4d6d`), Teal Mint (`#2ec4b6`), and Tangerine (`#ff8c42`). Use `#ffffff` white ink strictly on Royal Pop (`#2d4ae0`) and Deep Berry (`#c9184a`).
2. **Use Crisp `2px` Ink Outlines & Hard Offset Shadows**: Frame primary cards and controls with `border: 2px solid var(--mem-border)` and zero-blur offset shadows (`--mem-shadow-sm` / `--mem-shadow-md`).
3. **Confine Patterns to Graphic Zones**: Showcase pure CSS Polka, Zebra, Terrazzo, and Squiggle patterns in banners, corner ribbons, swatches, and framed backdrops while keeping reading text inside crisp solid paper cards.
4. **Responsive & Clean-Room Discipline**: Put `min-w-0` on every grid child for `0px` overflow at `390px`, use `inline-flex items-center gap-1.5` on every icon+text badge/button, never use Songti on CJK, and keep all SVG art clean-room.
