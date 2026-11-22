# Google Material 3 & M3 Expressive — AI Coding Skill (`material-3`)

Use this skill when building warm, adaptable interfaces grounded in **Google Material Design 3** and **M3 Expressive**: HCT 5-tier tonal surface elevation, live Dynamic Seed Color palettes, organic shape morphing, and mathematically solved spring physics.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — 5-tier HCT tonal surface ladder, 4-seed Dynamic Color tokens, live `m3.material.io` typography scale, organic shape system (`clover`, `cookie`, `flower`, `squircle`), Expressive vs Standard spring physics, and Anti-Slop redlines.
2. `tokens.css` — All `--m3-*` light/dark HCT surface & role variables, `[data-m3-seed="sage|terracotta|rose"]` automatic light+dark seed overrides, solved `linear()` spring tokens, `.m3-expressive-press`, `.m3-floating-toolbar`, and `@keyframes m3-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Dynamic Seed Switcher, 5-tier Tonal Ladder, Organic Shape Morphing, Split Buttons, M3 Switches, Spring Physics Lab | `primitives.tsx` | `<M3SeedSwitcher>`, `<M3ExpressiveShape>` (`pill` / `squircle` / `clover-4` / `cookie-8` / `flower-12`), `<M3Button>`, `<M3SplitButton>`, `<M3SegmentedButtons>`, `<M3Switch>` (52×32 growing thumb), `<M3FloatingToolbar>`, 4-track Spring Racetrack |
| Product showcase landing page with live dynamic theme switching & tonal Bento cards | `examples/landing.tsx` | Live header Seed Color selector, monumental Expressive display hero with organic scalloped badges, `<M3SplitButton>` CTA, 28px tonal Bento cards, Floating Toolbar spotlight |
| Multi-pane productivity workspace with Navigation Rail, blooming FAB menu & Floating Toolbar | `examples/workspace.tsx` | `80px` Navigation Rail (`56×32px` active secondary-container pill), expandable spring FAB Menu, `surface-container-high` pill search, two-pane tonal master-detail, docked `<M3FloatingToolbar>` |
| Conversational AI assistant, rich tonal chat bubbles & expressive media cards | `examples/content-or-chat.tsx` | Shape-morphing assistant emblem, `primary-container` vs `surface-container-high` bubbles, interactive Floating Toolbar composer, scalloped flower audio player |
| Personalization settings, Dynamic Color / Motion Scheme controls & rounded sign-in | `examples/auth-and-settings.tsx` | Live Dynamic Seed + Expressive/Standard Motion Scheme preview, grouped tonal preference cards, authentic `52×32` growing-thumb switches, clean `28px`-radius outlined sign-in card |

---

## Step 3: Non-Negotiable Material 3 Execution Rules

1. **Elevate with HCT Tones, not heavy shadows**: Step cards and panels across `--m3-surface-container-lowest` → `low` → `default` → `high` → `highest` instead of relying on dark drop shadows.
2. **Respect Spatial vs Effects Spring Separation**: Use `--m3-spring-expressive-fast` (`ζ=0.6, k=800`) for spatial moves, shape morphs, and FAB blooms; use `--m3-spring-effects-fast` (`ζ=1.0, k=3800`) for color and opacity so fills never flash or overshoot.
3. **Apply Expressive Geometry purposefully**: Give buttons `rounded-full` at rest with subtle `12px` corner morph on press (`.m3-expressive-press`), and reserve scalloped Cookie/Clover/Flower SVG shapes for avatars, focal badges, and media art.
4. **Preserve Light + Dark Contrast across every Seed**: Wrap dynamic seed areas with `data-m3-seed="indigo|sage|terracotta|rose"` so `tokens.css` automatically switches both light and dark tonal pairs.
5. **Keep all assets clean-room & CJK crisp**: Use `Plus Jakarta Sans` + `Roboto Flex` + `Noto Sans SC` + `JetBrains Mono` (zero Songti on Chinese), and zero Google logos.
