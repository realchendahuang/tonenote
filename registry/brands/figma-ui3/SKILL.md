# Figma UI3 Precision Design-Tool Craft — AI Coding Skill (`figma-ui3`)

Use this skill when building collaborative canvas editors, compact property inspectors, token/variable managers, and spatial creative tools grounded in **Figma UI3** (`#1e1e1e` infinite dot-grid canvas, floating `13px`-radius `240px` `#2c2c2c` panels, bottom island tool dock, `28px` scrubbable inputs, `#0d99ff` Selection Blue, and `#9747ff` Component Purple).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Floating panel over dot-grid canvas model, strict `#0d99ff` Selection Blue vs `#9747ff` Component Purple semantics, compact `28px` / `11px–12px` tabular inspector ergonomics, `1.25px` tool iconography, and Anti-Slop redlines.
2. `tokens.css` — All `--fig-*` Dark (default) & Light tokens, `.fig-canvas-grid`, `.fig-panel`, `.fig-dock`, `.fig-input-well`, `.fig-variant-box`, `.fig-snap`, and `.fig-pin-pop`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Compact `28px` scrubbable inputs, floating bottom tool dock, Selection vs Component frames, multiplayer cursors, `1.25px` icons, `120ms` motion lab | `primitives.tsx` | `<FigmaSelectionFrame>` (with `8px` corner handles & dimension pill), `<FigmaToolDock>`, `<FigmaScrubInput>`, `<FigmaLayerGlyph>`, `<FigmaMultiplayerCursor>`, `<FigmaButton>`, `<FigmaIcon>` (`1.25px`), 4-track `120ms` Motion Lab |
| Spatial canvas landing hero with interactive selectable artboard & live radius/fill controls | `examples/landing.tsx` | Infinite `.fig-canvas-grid` hero stage, selectable artboard toggling Selection Blue vs Component Purple, floating live property mini-inspector, bottom island tool dock, gliding multiplayer cursors |
| Full mini-design editor with Layer Tree, live Canvas Selection & right-side Inspector | `examples/workspace.tsx` | Floating `240px` Left Layer Tree (`Frame`, `❖ Component`, `◇ Instance`, eye visibility), interactive Canvas nodes, floating `240px` Right Inspector modifying real X/Y/Radius/Opacity/Fill live |
| Multiplayer design critique & pinned canvas comment threads | `examples/content-or-chat.tsx` | Numbered clickable Comment Pins (`1`, `2`, `3`) on canvas with `.fig-pin-pop`, floating Comment Sidebar (`All / Open / Resolved` filter, Resolve toggle, live reply composer) |
| Design System Variables/Tokens Publish modal & team workspace SSO auth | `examples/auth-and-settings.tsx` | Compact UI3 Variables table with Light/Dark columns, editable color & radius tokens, Publish diff CTA, plus floating Team SSO sign-in panel |

---

## Step 3: Non-Negotiable Figma UI3 Execution Rules

1. **Preserve strict dual-accent semantics**: Use `#0d99ff` Selection Blue for standard frames, `8px` handles, primary buttons, and active tools; reserve `#9747ff` Component Purple strictly for Master Components (`❖`), Variant sets (`.fig-variant-box`), Instances (`◇`), and Variable badges.
2. **Keep inspector chrome instrument-compact**: Use `28px`-tall `.fig-input-well` inputs with `11.5px` tabular numerals and floating `13px`-radius `.fig-panel` chrome (`240px` wide on desktop, stacked cleanly with `min-w-0` on `390px` mobile).
3. **Pair every selection frame with real `8px` handles & dimension pills**: Use `<FigmaSelectionFrame>` to render `1.5px` crisp outlines, four white-filled `8px` corner squares, top-left frame label, and bottom-center live dimensions.
4. **Calibrate icons to `1.25px` & motion to `120ms`**: Use `<FigmaIcon>` (`strokeWidth={1.25}`) and `.fig-snap` (`120ms cubic-bezier(0.2, 0, 0, 1)`) without sluggish fades or rubbery bounce on controls.
5. **Maintain Light Mode parity & clean-room assets**: Ensure crisp inversion onto `#f5f5f5` canvas / `#ffffff` floating panels, zero proprietary Figma logos, and zero Songti CJK fonts.
