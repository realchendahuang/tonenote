# Hand-Drawn Sketch & Paper Notebook — AI Coding Skill (`hand-drawn`)

Use this skill when building **indie creative tools, Excalidraw-style whiteboards, interactive brainstorm boards, study notebooks, and friendly human-warmth web apps** grounded in analog stationery and fineliner sketching.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Organic wobbly border geometry (`255px 15px 225px 15px / 15px 225px 15px 255px`), Warm Cream Paper (`#fcfaf2`) vs Slate Chalkboard (`#1c1e24`), Dot-Grid / Graph-Paper / Plain modes, four calibrated Highlighter Marker Swatches (`yellow`, `mint`, `coral`, `sky`), `-1.5deg/+1.5deg` masking-tape sticky notes, `2px` rounded icons, and pencil-bounce motion.
2. `tokens.css` — All `--skt-*` light/dark variables (`:root` + `.dark`), `.skt-paper-dots`, `.skt-paper-grid`, `.skt-paper-plain`, `.skt-wobble*`, `.skt-bounce`, and prefixed `@keyframes skt-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Wobbly borders, roughness levels, highlighter swatches, tape sticky notes, `2px` icons, pencil-bounce lab | `primitives.tsx` | `<SketchPaperSurface>`, `<SketchStickyNote>`, `<SketchButton>`, `<SketchHighlight>`, `<SketchUnderline>`, `<SketchArrow>`, `<SketchDoodle>`, `<SketchToggle>`, `<SketchIcon>` (`2px` round) |
| Indie notebook / whiteboard product landing page | `examples/landing.tsx` | Interactive 4-node sketchy SVG flow diagram with curved hand-drawn arrows, live highlighter color switcher, paper-mode selector, tilted masking-tape feature stickies |
| Interactive brainstorm whiteboard & sticky-note canvas | `examples/workspace.tsx` | Live add/check/recolor/delete masking-tape sticky notes, toggleable Dot-Grid / Graph-Paper / Plain paper, live roughness switcher (`Neat` / `Sketchy` / `Wild`) |
| Annotated study notebook, learning doc, personal wiki | `examples/content-or-chat.tsx` | Spiral notebook header, hand-drawn highlighter callout boxes, clickable margin doodles revealing handwritten tips, interactive checkable To-Do list with progress bar |
| Friendly paper-slip auth & pen/paper preference desk | `examples/auth-and-settings.tsx` | Taped paper-slip sign-in card with fineliner inputs, pen nib width + paper mode + highlighter swatch pickers, live-updating paper-slip preview |

---

## Step 3: Non-Negotiable Hand-Drawn Sketch Execution Rules

1. **Use Wobbly Organic Geometry + Hard Ink Offset Shadows**: Apply `.skt-wobble` (or roughness variants) with `2px` `--skt-stroke` borders and `3px 3px 0px` hard ink shadow — never generic blurry SaaS elevation.
2. **Always Pair Highlighter Fills with Paired `--skt-hl-*-ink` Tokens**: Ensures Butter Yellow, Mint, Coral, and Sky look vibrant on Cream Paper (`#fcfaf2`) AND maintain `> 8.5:1` chalk contrast on Slate Chalkboard (`#1c1e24`).
3. **Give Users Paper & Tactile Agency**: Let users toggle Dot-Grid / Graph-Paper / Plain surfaces, switch marker colors, and interact physically with sticky notes and checklists.
4. **Keep `2px` Rounded Felt-Tip Icons & Clean CJK**: Pair `Patrick Hand` / `Architects Daughter` Latin display strictly with `PingFang SC` / `Noto Sans SC` sans-serif for crisp modern Chinese.
5. **Respect `390px` Mobile Bounds on Tilted Notes**: Confine `-1.5deg` / `+1.5deg` sticky-note tilts inside padded grid cells with `min-w-0` and `overflow-x-hidden` on the root canvas.
