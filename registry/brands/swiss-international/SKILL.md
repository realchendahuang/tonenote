# Swiss International Typographic Style — AI Coding Skill (`swiss-international`)

Use this skill when crafting interfaces rooted in **Swiss International Typographic Style** and **Bauhaus Constructivist Grid Systems**: pure mathematical objectivity, asymmetrical 12-column poster proportions, exposed `1px` / `2px` architectural hairlines, `0px` radius, zero shadows, and monumental Neo-Grotesque typography.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Mathematical grid laws, `0px` / zero-shadow / zero-gradient discipline, Archival Paper (`#f5f4ef`) + Pure Ink (`#0d0d0d`) + Signal Red (`#e10600`) light/dark tokens, flush-left typographic scale, `1.5px` square-cap iconography, and zero-bounce architectural motion rules.
2. `tokens.css` — Scoped `--sws-*` palette tokens (`:root` + `.dark`), `.sws-display`, `.sws-mono`, `.sws-icon-square`, `.sws-baseline-grid`, `.sws-snap`, `.sws-slide-rule`, and prefixed `@keyframes sws-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Live 12-column grid inspector, Bauhaus geometry, controls, icons, zero-bounce motion lab | `primitives.tsx` | `<SwissGridOverlay>`, `<SwissButton>`, `<SwissRuleSwitch>`, `<SwissSegmentedTabs>`, `<SwissGeometricAnchor>`, `<SwissIcon>` (`1.5px` square-cap), 4-track linear Motion Lab |
| Exhibition / studio poster landing page | `examples/landing.tsx` | Monumental flush-left `-0.04em` headline, exposed `2px` rules, asymmetrical `12`-column hero with Bauhaus plate, numbered `01–04` manifest grid, live grid overlay toggle |
| Dense index archive, schedule matrix, split specimen inspector | `examples/workspace.tsx` | Filterable catalog matrix (`overflow-x-auto` mobile safe), live 12-column overlay toggle, tabular DIN spec inspector pane, instant polarity selection |
| Editorial monograph, long-form essay, design documentation | `examples/content-or-chat.tsx` | Asymmetrical `3:6:3` chapter rail + rag-right essay + linked marginalia notes, interactive proportion specimen callout, toggleable baseline grid |
| Print-spec settings, colophon, stark minimalist auth | `examples/auth-and-settings.tsx` | Archivist pass authentication (`0px` hairline inputs), DIN ISO format selectors, mechanical `[0/1]` switches, live-updating colophon spec receipt |

---

## Step 3: Non-Negotiable Swiss International Execution Rules

1. **Enforce `0px` Radius & Zero Shadows Universally**: Never apply `rounded-*`, `shadow-*`, or CSS gradients to UI containers, inputs, buttons, or toggles.
2. **Expose the Grid**: Divide layouts with explicit `1px` (`--sws-rule-subtle`) and `2px` (`--sws-rule`) borders. Use asymmetrical 12-column splits (`5:7`, `3:9`, `4:8`) and flush-left rag-right alignment.
3. **Disciplined 90 / 8 / 2 Color Ratio**: Let Archival Paper (`#f5f4ef`) and Pure Ink (`#0d0d0d`) dominate (or Exhibition Charcoal `#0e0e0e` and Bone `#f2f0ea` in dark mode). Reserve Signal Red (`#e10600` / `#ff2a22`) for decisive primary actions and grid guides; keep Cobalt and Ochre strictly on geometric plates and micro markers.
4. **Number Everything & Use Tabular Mono**: Prefix sections with `01`, `02`, `03` and set metadata, coordinates, ratios, and timestamps in `--sws-font-mono` with `tabular-nums`.
5. **Zero Bounce Motion**: Limit transitions to `0ms` polarity swaps, `90ms linear`, and `140ms cubic-bezier(0.2, 0, 0, 1)`. Never add springs, scale-bounces, or hover elevation.
