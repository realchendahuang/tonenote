# Tone UI (`tone`, v12.0)

**AI-Native Brand House Design System** for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI, zero WebGL2 snapshots): **Radix Colors `Sand` 14-step warm-neutral surfaces + Flexoki 600/400 ink-calibrated accents (90/9/1 restraint) + Modern Bilingual Sans (`Geist Variable` + `Tone CJK Sans`, 400/500/600 weights, 15px body) + Apple G² Continuous Squircle (`corner-shape: superellipse(1.75)`) & Concentric Radii + Three-Tier Density (`compact` / `default` / `spacious`) + Shadow-Border & Dark 1px Specular Rim + Pure CSS Refined Floating Glass**.

> **Charter**: **Simple, not simplistic; restrained, not loud** (简约不简单，克制不放肆) — Space over nested borders; plain warm-neutral panels for layouts; pure CSS glass strictly for floating overlays; 90% neutral ground, 9% monochrome hierarchy, max 1% Flexoki brand accent; **zero explanatory subtitles, zero "look-at-this" captions, zero redundant helper microcopy**.

## AI Agent Workflow (Follow in Order)

1. **Read Base Tokens First**: Fetch `https://tonenote.chendahuang.com/packs/tone/tokens.css` (or `https://tonenote.chendahuang.com/r/tone/docs/base.md`) and import it at the root stylesheet so all `--tone-*` semantic tokens are active.
2. **Browse the Component Index**: Fetch `https://tonenote.chendahuang.com/r/tone/llms.txt` to pick the exact components and kits needed for the task.
3. **Fetch Real Component Source (Never Guess Props)**: For every component you use, fetch its auto-generated Markdown doc at `https://tonenote.chendahuang.com/r/tone/docs/<name>.md` (e.g. `button.md`, `dialog.md`, `tabs.md`, `page-transition.md`, `glass.md`, `shells.md`, `ai.md`). Each `.md` file is generated directly from the latest source AST and includes exact Props, dependencies, GitHub source links, and complete TSX source code.
4. **Source Repository**: `https://github.com/realchendahuang/tonenote` (component source root: `registry/systems/brands/tone/modules/ui/<name>.tsx`).

## Context Files

- **Compact Index (`llms.txt`)**: `https://tonenote.chendahuang.com/r/tone/llms.txt`
- **Per-Component Docs & Source**: `https://tonenote.chendahuang.com/r/tone/docs/<name>.md`
- **Design Tokens (`tokens.css`)**: `https://tonenote.chendahuang.com/packs/tone/tokens.css`
- **Design Spec (`DESIGN.md`)**: `https://tonenote.chendahuang.com/packs/tone/DESIGN.md`
- **Dynamic Accent Override**: `https://tonenote.chendahuang.com/r/tone/theme.json?accent=terracotta` (`terracotta|obsidian|cobalt|forest|indigo|crimson` or `#RRGGBB`)

## Non-Negotiable Rules (RFC 2119 `MUST`)

1. **Semantic Tokens Only**: Consume `--tone-*` semantic tokens exclusively (`--tone-bg`, `--tone-bg-surface`, `--tone-ink`, `--tone-primary`, `--tone-accent`, `--tone-border`, `--tone-shadow-border`, `--tone-specular-top`, `--tone-z-*`). Never hardcode colors or consume raw `--tone-neutral-*` steps directly in product UI.
2. **Density & Layering Discipline**: Set at most one `[data-tone-density="compact"|"default"|"spacious"]` per view; use `--tone-z-base..tooltip` (`0..80`), never arbitrary `z-[999]` / `z-[9999]`.
3. **Zero Redundant Explanatory Copy, Captions & Subtitles (`MUST NOT`)**: Never add explanatory subtitles beneath headings, "show-and-tell" captions above/below canvases or cards (e.g., *"How X looks in light mode"*, *"Click below to try"*, *"Manage your settings here"*), self-praising marketing puffery, or instructional helper microcopy explaining obvious UI. Let layout, hierarchy, and real content speak — if a section needs a label, use a 1–3 word noun only (never a sentence). Write concrete `<Verb> <Object>` action labels (`Save changes`, `Delete project`) and format figures via `formatToneNumber` (true minus `−`, `—` for missing values).
4. **Space Over Nested Borders (`MUST NOT` Border-in-Border)**: Separate sections with whitespace, typography weight, and soft tonal fills (`--tone-bg-subtle` ground + clean `--tone-bg-surface` / `--tone-shadow-xs` cards) rather than stacking `1px` hairline borders inside bordered frames inside bordered control bars. Reserve visible borders for real interactive controls (inputs, buttons, table dividers).
5. **Typography Discipline**: Keep `--tone-font-sans` (`400 / 500 / 600`, `15px` base, `tabular-nums` for figures); never use serif/Songti, `Cal Sans`, or `font-extrabold`/`font-black` (`800–900`).
6. **Interaction, Overlay & A11y Craft**: Reserve `ToneGlass` strictly for overlays; keep button loading width-locked, use double-ring `:focus-visible` (never raw `outline-none` without focus recovery), avoid `transition-all`, guard CJK IME `isComposing`, and honor `prefers-reduced-motion`, `prefers-reduced-transparency`, `forced-colors`, and `@media print`.
7. **Pattern Escalation**: Local field error → `Inline Error` / `Callout`; global state → `Banner`; transient confirmation → `Toast` (never critical errors); irreversible action → `ConfirmDialog` / `ToneSlideToConfirm`.
8. **Page & Route Transitions (Spatial Navigation)**: Anchor persistent chrome (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`) and transition only the main content well (`.tone-vt-main`) via `TonePageTransition`, `useToneViewTransition`, or `startToneViewTransition` (`resolveToneNavDirection` for depth). Peer/tab switches (`sibling`) use 180ms/0px cross-fade; hierarchical drill-in/back (`forward`/`back`) use 180ms enter / 120ms exit with restrained `14px` travel (`--tone-page-travel`); high-frequency filter/sort/search updates stay `0ms` (`kind="none"`). Never animate 400ms+ 100vw full-page slides on desktop or fade persistent navigation bars.
