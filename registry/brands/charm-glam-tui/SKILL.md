# Charm Glam TUI — AI Coding Skill (`charm-glam-tui`)

Use this skill to build **modern 2020s "Glamorous CLI" terminal apps, fuzzy list runners, Glamour-style markdown streams, and Huh-inspired interactive CLI forms** rooted in **`charmbracelet/lipgloss` (`MIT`)** and **`charmbracelet/bubbletea` (`MIT`)** under the clean-room identity **VelvetCLI Studio** (丝绒终端).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All rounded Unicode frames, orchid-to-mint gradient bars, and keycap footers resolve via Lipgloss `AdaptiveColor` across `.dark` (Obsidian Plum — Default) and `:root` (Adaptive Alabaster Light):

| Token                 | `:root` (Adaptive Light) | `.dark` (Obsidian Plum)   | Role                                         |
| :-------------------- | :----------------------- | :------------------------ | :------------------------------------------- |
| `--chm-bg`            | `#faf8ff`                | `#111019`                 | Terminal viewport canvas                     |
| `--chm-bg-surface`    | `#f2eefc`                | `#181624`                 | Lipgloss rounded box interior                |
| `--chm-bg-elevated`   | `#ffffff`                | `#201d30`                 | Elevated detail panes & cards                |
| `--chm-bg-sunken`     | `#eae4f7`                | `#0c0b12`                 | Code fences, prompt inputs, bar troughs      |
| `--chm-ink`           | `#1b152b`                | `#f4f1ff`                 | Primary headings & active rows               |
| `--chm-ink-secondary` | `#3b3154`                | `#cdc5e6`                 | Descriptions & markdown copy                 |
| `--chm-ink-muted`     | `#584d73`                | `#a399c4`                 | Keycap help descriptions & timestamps        |
| `--chm-orchid`        | `#a61b74`                | `#ff6bc4`                 | Signature orchid cursor bar & primary button |
| `--chm-orchid-text`   | `#8f1463`                | `#ff94d4`                 | AA-calibrated orchid text & active labels    |
| `--chm-violet`        | `#5a2cc9`                | `#a06dff`                 | Secondary Lipgloss borders & tags            |
| `--chm-mint-text`     | `#045e44`                | `#6ef0c2`                 | AA-calibrated passing/ready status text      |
| `--chm-coral`         | `#b31b3c`                | `#ff6e84`                 | Error input borders & failed pills           |
| `--chm-coral-text`    | `#961431`                | `#ff9ead`                 | Accessible error alerts (`role="alert"`)     |
| `--chm-border`        | `#805ad5`                | `#8b68d6`                 | Rounded Unicode box frame stroke             |
| `--chm-grad-bar`      | orchid→violet→mint       | `#ff6bc4→#a06dff→#35e5a8` | Vivid gradient progress fill                 |

Typography: `--chm-font-mono` (`JetBrains Mono` + CJK fallbacks), `--chm-font-display` (`Space Grotesk` + CJK fallbacks). Utilities: `.chm-root`, `.chm-display`, `.chm-mono`, `.chm-frame`, `.chm-btn`, `.chm-btn-orchid`, `.chm-grad-fill`, `.chm-grad-animated`, `.chm-panel-in`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<ChmBadgeMark>`, `<ChmIcon>`, `<ChmBox>`, `<ChmButton>`, `<ChmInput>`, `<ChmPill>`, `<ChmGradientBar>`, `<ChmSpinner>`, `<ChmTabs>`, `<ChmToggle>`, `<ChmHelpFooter>`.

1. **Rounded Unicode Frames**: Wrap TUI panels in `<ChmBox borderStyle="rounded" | "thick" | "normal" title="..." />` for authentic `╭──╮` / `╰──╯` headers.
2. **Keycap Help Footer**: Anchor interactive views with `<ChmHelpFooter items={[...]} />` (`↑/↓ navigate • enter select • / filter • ? help`).
3. **Focus-Visible**: All controls enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]`.
4. **Loading & Error**: `<ChmButton loading>` mounts `<ChmSpinner />` with `aria-busy`; `<ChmInput error="..." />` borders in `--chm-coral` and displays a `role="alert"` message in `--chm-coral-text`.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Combine rounded Unicode ChmBox + orchid-to-mint ChmGradientBar + ChmHelpFooter
<ChmBox borderStyle="rounded" title="VelvetCLI v2.4">
  <ChmGradientBar value={78} label="Deploying edge workers..." />
  <ChmHelpFooter items={[{ keycap: "↑/↓", label: "navigate" }, { keycap: "enter", label: "run" }]} />
</ChmBox>

// DON'T: Revert to 1980s DOS blue screens or put raw neon #ff6bc4 text on light backgrounds
<div className="bg-[#0000aa] text-[#ff6bc4]">Wrong Era & Low Contrast</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="chm-root min-h-full w-full overflow-x-hidden">`.
- Load `JetBrains Mono`, `Space Grotesk`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Add `min-w-0` to grid/flex children, `flex-wrap` to keycap footers, and `overflow-x-auto` to code blocks and build tables for `390px` safety.
- Always pair AdaptiveColor light and dark ink tokens (`--chm-orchid-text`, `--chm-mint-text`) to stay >= 4.5:1 WCAG AA.
