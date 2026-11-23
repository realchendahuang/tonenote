# Bauhaus Primary — AI Coding Skill (`bauhaus`)

Use this skill to build **modernist design archives, Constructivist exhibition websites, industrial craft studios, geometric layout compositors, and bold editorial tools** anchored in warm exhibition bone `#f5f1e6`, `2.5px` jet-black structural dividers, primary crimson/yellow/cobalt blocks, and strict `0px` / pure-circle geometry.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, structural rules, and WCAG AA primary color pairs resolve through `:root` (Exhibition Poster Bone — default) and `.dark` (Nocturne Exhibition Slate):

| Token                 | `:root` (Light Default) | `.dark` (Nocturne Slate) | Role                                                 |
| :-------------------- | :---------------------- | :----------------------- | :--------------------------------------------------- |
| `--bhs-bg`            | `#f5f1e6`               | `#121210`                | Primary exhibition poster canvas                     |
| `--bhs-bg-surface`    | `#ece6d6`               | `#1b1b18`                | Secondary workshop panels & rail cards               |
| `--bhs-bg-elevated`   | `#fbf9f2`               | `#242420`                | Elevated form blocks & spec sheets                   |
| `--bhs-ink`           | `#111111`               | `#f5f1e6`                | Primary headlines, numerals & body copy              |
| `--bhs-ink-secondary` | `#2e2d29`               | `#d6d1c4`                | Supporting copy & catalog descriptions               |
| `--bhs-ink-muted`     | `#57544c`               | `#a8a293`                | Secondary metadata & dimension specs                 |
| `--bhs-on-ink`        | `#f5f1e6`               | `#121210`                | Inverse ink inside solid `--bhs-ink` blocks          |
| `--bhs-rule`          | `#111111`               | `#ebe5d5`                | `2.5px` (`--bhs-rule-width`) structural grid borders |
| `--bhs-rule-subtle`   | `#c8c1b0`               | `#3d3c34`                | Interior hairline dividers & table rows              |
| `--bhs-red`           | `#d62828`               | `#e53935`                | Signature crimson blocks & error border              |
| `--bhs-red-fill`      | `#c92222`               | `#c92222`                | AA crimson CTA fill paired with `--bhs-on-red`       |
| `--bhs-red-text`      | `#a81b1b`               | `#ff7a76`                | AA crimson text on bone or dark canvas               |
| `--bhs-yellow`        | `#f2be22`               | `#f2be22`                | Signature cadmium yellow geometric fill              |
| `--bhs-yellow-fill`   | `#f2be22`               | `#f2be22`                | Yellow action block paired with `--bhs-on-yellow`    |
| `--bhs-yellow-text`   | `#7a5800`               | `#f5cb4c`                | AA-calibrated ochre/gold text on surface             |
| `--bhs-blue`          | `#1d4ed8`               | `#3b82f6`                | Bauhaus cobalt accent & focus indicator              |
| `--bhs-blue-fill`     | `#1d4ed8`               | `#1d4ed8`                | AA cobalt CTA fill paired with `--bhs-on-blue`       |
| `--bhs-blue-text`     | `#173fb3`               | `#85b3ff`                | AA cobalt text on bone or dark canvas                |
| `--bhs-radius-zero`   | `0px`                   | `0px`                    | Mandatory sharp corners for panels & controls        |
| `--bhs-radius-circle` | `9999px`                | `9999px`                 | Reserved solely for pure geometric circles           |
| `--bhs-dur-snap`      | `110ms`                 | `110ms`                  | T-square detent (`--bhs-ease-construct`)             |

Typography: `--bhs-font-display` (`Jost` + `Space Grotesk` + CJK sans), `--bhs-font-ui` (`Space Grotesk`), `--bhs-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.bhs-root`, `.bhs-rule-grid`, `.bhs-diagonal-stripe`, `.bhs-poster-frame`, `.bhs-block-shadow`, `.bhs-transition`, `.bhs-block-enter`, `.bhs-triad-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BhsTriadMark>`, `<BhsIcon>`, `<BhsGeometricMotif>`, `<BhsPosterBlock>`, `<BhsButton>`, `<BhsInput>`, `<BhsBadge>`, `<BhsLoader>`, `<BhsModularTabs>`, `<BhsSwitch>`.

1. **Default / Hover / Active**: Every panel, button, tab, and input uses `border-radius: var(--bhs-radius-zero)` (`0px`) and `var(--bhs-rule-width)` (`2.5px`) solid borders. Buttons snap cleanly into `--bhs-shadow-press` on press with zero elastic bounce.
2. **Focus-Visible**: All interactive elements enforce `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bhs-blue)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<BhsButton>` and `<BhsInput>`.
4. **Loading**: Pass `loading` to `<BhsButton>` (sets `aria-busy` and embeds `<BhsLoader size="xs" />`), or render `<BhsLoader label="..." />` for async workshop tasks. Honors `prefers-reduced-motion`.
5. **Error**: `<BhsInput error="..." />` switches border color to `var(--bhs-red)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--bhs-red-text)`.
6. **Empty**: Render a `2.5px`-framed empty block with a Constructivist diagonal stripe banner and a primary one-click reset CTA (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair cadmium yellow fills strictly with --bhs-on-yellow (#111111) and use --bhs-yellow-text on bone canvas
<BhsPosterBlock accent="yellow" code="WF19-02" title="METALCRAFT">
  <p className="bhs-mono text-xs text-[var(--bhs-yellow-text)]">RATIO 3:5:8 · DESSAU</p>
  <BhsButton variant="yellow">Inspect Prototype</BhsButton>
</BhsPosterBlock>

// DON'T: Apply rounded-xl cards, blurred drop shadows, or bright yellow text directly on bone #f5f1e6
<div className="rounded-2xl shadow-lg bg-[#f5f1e6]">
  <span className="text-[#f2be22]">Fails WCAG AA contrast & violates 0px discipline</span>
</div>
```

- **Do** partition layouts into asymmetric modular columns using `2.5px` `--bhs-rule` borders and pure geometric SVGs (circle, triangle, square, bar).
- **Don't** introduce soft SaaS gradients, rounded-rectangle buttons (`rounded-lg`), decorative shadows with blur, or low-contrast yellow text on cream paper.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every view root in `<div className="bhs-root min-h-full w-full overflow-x-hidden">` so `:root` and `.dark` tokens cascade uniformly.
- Load `Jost`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC` from the Google Fonts URL in `brand.json`.
- Put `min-w-0` on every grid and flex child inside asymmetric poster rows so thick `2.5px` rule boxes never overflow at `390px` mobile width.
- Always validate forms before transitioning auth state (see `examples/auth-and-settings.tsx` email, `WF19-*` fellow code, and passkey checks).
