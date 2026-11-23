# LaTeX Academic Paper — AI Coding Skill (`latex-academic`)

Use this skill to build **academic monographs, peer-reviewed mathematical journals, preprint & BibTeX archives, interactive theorem/equation readers, and scholarly submission portals** grounded in Donald Knuth's TeX typesetting discipline and AMS-LaTeX proof structures.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, booktabs rules, and mathematical callout accents resolve through `:root` (Crisp Rag Manuscript — default) and `.dark` (Nocturne Seminar Desk):

| Token                     | `:root` (Light Manuscript) | `.dark` (Dark Manuscript)   | Role                                      |
| :------------------------ | :------------------------- | :-------------------------- | :---------------------------------------- |
| `--ltx-bg`                | `#ffffff`                  | `#121316`                   | Primary manuscript canvas                 |
| `--ltx-bg-paper`          | `#fcfcfb`                  | `#17191d`                   | Framed folio sheet & abstract inset       |
| `--ltx-bg-surface`        | `#f6f7f9`                  | `#1b1d23`                   | Theorem boxes, toolbars & bib cards       |
| `--ltx-bg-elevated`       | `#ffffff`                  | `#22252d`                   | Focused citation drawer & form cards      |
| `--ltx-bg-code`           | `#f3f4f6`                  | `#16181d`                   | TeX source & BibTeX listing surface       |
| `--ltx-ink`               | `#0d0d0d`                  | `#e9ebf0`                   | Primary carbon ink headings & math        |
| `--ltx-ink-secondary`     | `#2a2c32`                  | `#c6cbd6`                   | Body prose & proof derivations            |
| `--ltx-ink-muted`         | `#525660`                  | `#969eae`                   | Running headers, folios & metadata        |
| `--ltx-rule`              | `#d4d7de`                  | `#313642`                   | Hairline dividers & booktabs midrule      |
| `--ltx-rule-strong`       | `#1a1c20`                  | `#c9ceda`                   | Booktabs top/bottom rules (`1.5px`)       |
| `--ltx-cobalt`            | `#1a4b8c`                  | `#7ab3ff`                   | Hyperref citations `[1]`, links & CTA     |
| `--ltx-cobalt-soft`       | `rgba(26, 75, 140, 0.08)`  | `rgba(122, 179, 255, 0.13)` | Active citation wash & equation badge     |
| `--ltx-on-cobalt`         | `#ffffff`                  | `#0d131f`                   | High-contrast label on cobalt fill        |
| `--ltx-crimson`           | `#9b1c1c`                  | `#f87171`                   | Errata, refutations & validation alerts   |
| `--ltx-definition-accent` | `#166534`                  | `#6ee7a8`                   | Definition environment left rule          |
| `--ltx-qed`               | `#0d0d0d`                  | `#e9ebf0`                   | Flush-right Halmos QED tombstone `□`      |
| `--ltx-dur-ink`           | `140ms`                    | `140ms`                     | Hairline ink hover (`--ltx-ease-typeset`) |

Typography: `--ltx-font-serif` (`STIX Two Text` / `EB Garamond` / `Noto Serif SC`), `--ltx-font-math`, `--ltx-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.ltx-root`, `.ltx-paper-sheet`, `.ltx-booktabs`, `.ltx-twocol`, `.ltx-smallcaps`, `.ltx-cite-flash`, `.ltx-proof-unfold`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<LatexSealMark>`, `<LatexIcon>`, `<LatexButton>`, `<LatexInput>`, `<LatexBadge>`, `<LatexLoader>`, `<LatexTheoremBox>`, `<LatexEquation>`, `<LatexCitation>`, `<LatexAbstractBox>`, `<LatexColumnSwitch>`, `<LatexTabs>`.

1. **Default / Hover / Active**: Restrained `2px` (`--ltx-radius-subtle`) or razor `0px` (`--ltx-radius-sharp`) print geometry with `140ms` transitions via `.ltx-transition`. Never apply glassy gradients or bouncy springs.
2. **Focus-Visible**: Every interactive button, citation `[1]`, column toggle, tab, and input applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<LatexButton>` and `<LatexInput>`.
4. **Loading**: Pass `loading` to `<LatexButton>` (sets `aria-busy` + `<LatexLoader size="xs" />`), or render `<LatexLoader label="..." />` for TeX compilation / BibTeX indexing. Honors `prefers-reduced-motion`.
5. **Error**: `<LatexInput error="..." />` switches border to `var(--ltx-crimson)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` diagnostic in `var(--ltx-crimson)`.
6. **Empty**: Provide scholarly filter recovery inside a hairline-bordered `--ltx-bg-surface` panel (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame formal statements in LatexTheoremBox and pair numbered equations with flush-right tags
<LatexTheoremBox kind="theorem" number="1.1" title="Fixed-Point Contraction">
  <p className="italic text-[var(--ltx-ink)]">
    Every contraction mapping on a complete metric space admits a unique fixed point{" "}
    <LatexCitation number={1} onClick={() => jumpToRef(1)} />.
  </p>
  <LatexEquation number="1.1" label="Contraction bound">
    <span>d(T(x), T(y)) &le; &kappa; &middot; d(x, y), &quad; 0 &le; &kappa; &lt; 1</span>
  </LatexEquation>
</LatexTheoremBox>

// DON'T: Use rounded neon SaaS pills, raw low-contrast blue hex, or unnumbered decorative callouts
<div className="rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-500 p-6 shadow-2xl">
  <span className="text-[#4a90e2]">Theorem without numbering or QED discipline</span>
</div>
```

- **Do** keep all journal copy, theorem proofs, BibTeX entries, and submission portals 100% in-world (_Annals of Formal Computation_).
- **Don't** embed real publisher trademarks, raw hex values that break `.dark` contrast, or non-tabular equation numbering.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="ltx-root min-h-full w-full overflow-x-hidden">` so typography, ligatures, and light/dark tokens cascade cleanly.
- Load `STIX Two Text`, `EB Garamond`, `JetBrains Mono`, `Noto Serif SC`, and `Noto Sans SC` via the URLs in `brand.json`.
- Always apply `min-w-0` to grid/flex children and `overflow-x-auto` inside `<LatexEquation>` so wide display equations never break `390px` mobile viewports.
- Guard two-column `.ltx-twocol` flow with `break-inside: avoid` (`.ltx-avoid-break`) on theorem callouts and equations so boxes never slice cleanly in half across columns.
