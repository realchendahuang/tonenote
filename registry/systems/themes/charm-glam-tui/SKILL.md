# Charm Glam TUI — AI Coding Skill (`charm-glam-tui`)

Use this skill to build **modern 2020s "Glamorous CLI" terminal apps, fuzzy list runners, Glamour-style Markdown viewers, and Huh? interactive CLI forms** rooted in **`charmbracelet/lipgloss` (`MIT`)**, **`charmbracelet/bubbletea` (`MIT`)**, **`charmbracelet/gum` (`MIT`)**, **`charmbracelet/glamour` (`MIT`)**, and **`charmbracelet/huh` (`MIT`)** under **VelvetCLI Studio** (丝绒终端).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All Unicode frames, truecolor gradient bars, and keycap footers resolve via Lip Gloss `AdaptiveColor` across `.dark` (Velvet Dark — Default) and `:root` (Warm Cream Light):

| Token                 | `:root` (Warm Cream Light) | `.dark` (Velvet Dark)     | Role                                           |
| :-------------------- | :------------------------- | :------------------------ | :--------------------------------------------- |
| `--chm-bg`            | `#fffdf5`                  | `#17151f`                 | Terminal viewport canvas                       |
| `--chm-bg-surface`    | `#f7f4ec`                  | `#1f1c2b`                 | Lip Gloss box frame interior                   |
| `--chm-bg-elevated`   | `#ffffff`                  | `#282438`                 | Elevated detail panes & cards                  |
| `--chm-bg-sunken`     | `#efeae0`                  | `#110f17`                 | Code fences, prompt inputs, progress troughs   |
| `--chm-ink`           | `#1d1829`                  | `#fffdf5`                 | Primary headings & Warm Cream dark text        |
| `--chm-ink-secondary` | `#3e3554`                  | `#d5cde6`                 | Descriptions & Glamour Markdown prose          |
| `--chm-ink-muted`     | `#574e6b`                  | `#ada4c9`                 | Keycap descriptions & timestamps               |
| `--chm-violet`        | `#5a32c9`                  | `#7d56f4`                 | Canonical Charm Violet frame & primary accent  |
| `--chm-violet-text`   | `#4d27b5`                  | `#b89bff`                 | AA-calibrated violet labels & syntax           |
| `--chm-pink`          | `#b31d6b`                  | `#ff75b5`                 | Canonical Charm Pink cursor bar (`┃`) & CTA    |
| `--chm-pink-text`     | `#9c1b5f`                  | `#ff99c9`                 | AA-calibrated pink labels & active tabs        |
| `--chm-rose`          | `#b8205b`                  | `#f25d94`                 | Canonical Gum Rose badge & callout accent      |
| `--chm-mint`          | `#046c49`                  | `#04b575`                 | Canonical Charm Mint passing checks & bar tail |
| `--chm-mint-text`     | `#046041`                  | `#56ebb1`                 | AA-calibrated passing/ready status text        |
| `--chm-cream`         | `#fffdf5`                  | `#fffdf5`                 | Canonical Warm Cream token                     |
| `--chm-coral`         | `#b31d3c`                  | `#ff6e84`                 | Huh? error borders & failed stage pills        |
| `--chm-coral-text`    | `#961431`                  | `#ff9ead`                 | Accessible error alerts (`role="alert"`)       |
| `--chm-border`        | `#6c46db`                  | `#7d56f4`                 | Lip Gloss Unicode box stroke                   |
| `--chm-grad-bar`      | `#c72476→#6439db→#048056`  | `#ff75b5→#7d56f4→#04b575` | Canonical Pink → Violet → Mint gradient bar    |

Typography: `--chm-font-mono` (`JetBrains Mono` + CJK fallbacks), `--chm-font-display` (`Space Grotesk` + CJK fallbacks). Utilities: `.chm-root`, `.chm-display`, `.chm-mono`, `.chm-frame`, `.chm-frame-double`, `.chm-btn`, `.chm-btn-orchid`, `.chm-btn-violet`, `.chm-btn-mint`, `.chm-keycap`, `.chm-grad-fill`, `.chm-grad-animated`, `.chm-panel-in`, `.chm-cursor-blink`.

---

## 2. Core Primitives & Boundary Rules (`primitives.tsx`)

Exported components: `<ChmBadgeMark>`, `<ChmIcon>`, `<ChmKeycap>`, `<ChmBox>`, `<ChmButton>`, `<ChmInput>`, `<ChmPill>`, `<ChmGradientBar>`, `<ChmSpinner>`, `<ChmTabs>`, `<ChmToggle>`, `<ChmHelpFooter>`.

1. **4-Style Lip Gloss Frames**: Wrap TUI panels in `<ChmBox borderStyle="rounded" | "thick" | "double" | "normal" padding="compact" | "cozy" | "roomy" accent="violet" | "pink" | "rose" | "mint" title="..." />`.
2. **Multi-Mode Spinners**: Use `<ChmSpinner variant="braille" | "dot" | "pulse" active label="..." />` — respects `prefers-reduced-motion`.
3. **Keycap Help Footer**: Anchor interactive views with `<ChmHelpFooter items={[...]} />` backed by tactile `<ChmKeycap>` badges.
4. **Focus & Validation**: Controls enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]`; `<ChmInput error="..." />` borders in `--chm-coral` and renders `role="alert"` in `--chm-coral-text`.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Combine Lip Gloss ChmBox + canonical #FF75B5->#7D56F4->#04B575 ChmGradientBar + ChmHelpFooter
<ChmBox borderStyle="rounded" accent="violet" title="charm · glam">
  <ChmGradientBar value={84} showBlocks label="velvet deploy --edge" />
  <ChmHelpFooter items={[{ keycap: "↑/↓", label: "navigate" }, { keycap: "enter", label: "run" }]} />
</ChmBox>

// DON'T: Revert to 1980s DOS blue screens or render raw #FF75B5 text on light #FFFDF5 backgrounds
<div className="bg-[#0000aa] text-[#ff75b5]">Wrong Era & Low Contrast</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="chm-root min-h-full w-full overflow-x-hidden">`.
- Load `JetBrains Mono`, `Space Grotesk`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Add `min-w-0` to grid/flex children, `flex-wrap` to keycap footers, and `overflow-x-auto` to code fences and tables.
- Always route body copy and labels through calibrated AdaptiveColor text tokens (`--chm-pink-text`, `--chm-violet-text`, `--chm-mint-text`) for >= 4.5:1 WCAG 2.1 AA contrast across both polarities.
