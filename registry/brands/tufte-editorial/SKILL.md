# Tufte Editorial & Sidenote Press — AI Coding Skill (`tufte-editorial`)

Use this skill to build **long-form essays, quantitative monographs, academic reports, data journalism, and archival book catalogs** grounded in Edward Tufte's asymmetric marginalia layout, high data-ink ratios, word-sized inline sparklines, and warm rag-paper serif typography.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, letterpress inks, marginalia accents, and chart series resolve cleanly through `:root` (Warm Archival Rag Paper — default) and `.dark` (Night Study Charcoal Paper):

| Token                 | `:root` (Archival Paper) | `.dark` (Night Charcoal)    | Role                                                     |
| :-------------------- | :----------------------- | :-------------------------- | :------------------------------------------------------- |
| `--tft-bg`            | `#fffff8`                | `#151513`                   | Primary archival book page canvas                        |
| `--tft-bg-surface`    | `#f7f5eb`                | `#1d1d1a`                   | Margin panels, colophon cards, index wells               |
| `--tft-bg-elevated`   | `#ffffff`                | `#262521`                   | Focused forms, active plate callouts                     |
| `--tft-bg-well`       | `#efeadd`                | `#1a1916`                   | Inset data tables and quote gutters                      |
| `--tft-bg-band`       | `rgba(17, 17, 17, 0.06)` | `rgba(232, 230, 223, 0.09)` | Sparkline interquartile normal band                      |
| `--tft-ink`           | `#111111`                | `#e8e6df`                   | Primary prose, headlines, direct chart labels            |
| `--tft-ink-secondary` | `#2e2d29`                | `#c9c5b9`                   | Epigraphs, sidenote prose, secondary copy                |
| `--tft-ink-muted`     | `#59564e`                | `#a19c8f`                   | Running heads, catalog numbers, footnotes                |
| `--tft-rule`          | `#dedad0`                | `#34332d`                   | Hairline horizontal book dividers                        |
| `--tft-rule-strong`   | `#b4afa1`                | `#58554b`                   | Double title rules, input strokes, axis ticks            |
| `--tft-crimson`       | `#a00000`                | `#d9534f`                   | Sparkline terminal dot, superscript rules, error borders |
| `--tft-crimson-text`  | `#960000`                | `#f0807c`                   | AA-calibrated marginalia numbers and alerts              |
| `--tft-crimson-fill`  | `#8f1414`                | `#c94440`                   | Editorial accent button fill (`--tft-on-crimson`)        |
| `--tft-slate`         | `#2c4c5e`                | `#89b7cf`                   | Secondary slopegraph & comparison data-ink               |
| `--tft-dur-ink`       | `140ms`                  | `140ms`                     | Link underline & control transition (`--tft-ease-folio`) |

Typography: `--tft-font-serif` (`Newsreader` + `Noto Serif SC`), `--tft-font-display` (`Cormorant Garamond`), `--tft-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.tft-root`, `.tft-paper-grain`, `.tft-newthought`, `.tft-rule-double`, `.tft-sidenote-grid`, `.tft-link`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<TufteColophonMark>`, `<TufteIcon>`, `<TufteNewThought>`, `<TufteSidenoteAnchor>`, `<TufteMarginNote>`, `<TufteSparkline>`, `<TufteSlopegraph>`, `<TufteButton>`, `<TufteInput>`, `<TufteBadge>`, `<TufteLoader>`, `<TufteTabs>`, `<TufteToggle>`.

1. **Default / Hover / Active**: Crisp `2px` book-plate radius (`--tft-radius-sharp`) and `140ms` letterpress ink transitions via `.tft-transition`. Avoid drop-shadow cards or rounded consumer pills inside reading spreads.
2. **Focus-Visible**: Every button, tab, toggle, input, and clickable superscript anchor uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<TufteButton>` and `<TufteInput>`.
4. **Loading**: Pass `loading` to `<TufteButton>` (sets `aria-busy` and displays `<TufteLoader size="xs" />`), or render `<TufteLoader label="..." />` for plate indexing / proofing states. Honors `prefers-reduced-motion`.
5. **Error**: `<TufteInput error="..." />` switches border to `var(--tft-crimson)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--tft-crimson-text)`.
6. **Empty**: Present a quiet bordered archival recovery card with one-click filter reset when no monograph records match (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Anchor prose with small-caps lead-ins, inline sparklines, and a paired right-margin sidenote
<div className="tft-sidenote-grid">
  <p className="min-w-0 text-base leading-[1.78] text-[var(--tft-ink)]">
    <TufteNewThought>Across six editions,</TufteNewThought> marginalia density rose steadily{" "}
    <TufteSparkline data={[14, 18, 17, 23, 28, 34]} unit="%" />
    <TufteSidenoteAnchor number={1} active={activeNote === 1} onSelect={() => setActiveNote(1)} />{" "}
    without widening the main text measure beyond 66 characters.
  </p>
  <TufteMarginNote number={1} active={activeNote === 1}>
    Measured across 480 quarto plates printed on 120gsm cotton rag.
  </TufteMarginNote>
</div>

// DON'T: Wrap prose in glowing shadow cards, add 3D chart grids, or push footnotes to the bottom
<div className="rounded-3xl bg-white shadow-2xl p-8">
  <p className="text-gray-400">Low-contrast sans-serif card with heavy chart borders.</p>
</div>
```

- **Do** integrate quantitative evidence directly into sentences using `<TufteSparkline>` and directly label every point in `<TufteSlopegraph>`.
- **Don't** add boxed chart legends, background grid cages, bouncy animations, or drop-shadow SaaS chrome over editorial rag paper.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden">` so `:root` and `.dark` cascade across every `--tft-*` token.
- Load `Newsreader`, `Cormorant Garamond`, `IBM Plex Mono`, and `Noto Serif SC` from the URLs in `brand.json`.
- Always put `min-w-0` on grid children inside `.tft-sidenote-grid` so right-margin notes collapse vertically below their referent paragraph at `390px` with zero horizontal overflow.
- Validate editorial forms completely before accepting submission (check email syntax, `FMG-*` board credential format, and passphrase length).
