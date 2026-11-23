# PS1 JRPG Menu — AI Coding Skill (`jrpg-ps1`)

Use this skill to build **32-bit console JRPG title screens, Active Time Battle (ATB) command decks, party equipment & crystal orb socket matrices, typewriter dialogue consoles, and Memory Card profile screens** rooted in deep midnight battle stages, beveled vertical cobalt gradient windows, and 1990s printed strategy-guide paper light mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All canvases, beveled cobalt menu boxes, and strategy-guide surfaces resolve through `:root` (Printed Strategy-Guide Paper) and `.dark` (Midnight Battle Stage — default):

| Token                 | `:root` (Strategy Guide) | `.dark` (Midnight Stage) | Role                                                    |
| :-------------------- | :----------------------- | :----------------------- | :------------------------------------------------------ |
| `--ps1-bg`            | `#eef3fb`                | `#060913`                | Primary page canvas / battle stage void                 |
| `--ps1-bg-surface`    | `#dfe9f8`                | `#0b1224`                | Secondary guide strips, roster rails, tables            |
| `--ps1-bg-elevated`   | `#ffffff`                | `#111c38`                | Elevated strategy-guide panels & form cards             |
| `--ps1-ink`           | `#0b1736`                | `#f4f7ff`                | Primary headings & high-contrast body text              |
| `--ps1-ink-secondary` | `#1e315c`                | `#cfe0ff`                | Secondary descriptions & manual lore                    |
| `--ps1-ink-muted`     | `#3d517c`                | `#a3bce8`                | Telemetry captions & field metadata                     |
| `--ps1-window-top`    | `#003ca8`                | `#003399`                | Top gradient stop of beveled cobalt windows             |
| `--ps1-window-mid`    | `#00216e`                | `#00144d`                | Mid gradient stop of beveled cobalt windows             |
| `--ps1-window-bottom` | `#001140`                | `#000824`                | Bottom gradient stop of beveled cobalt windows          |
| `--ps1-window-border` | `#ffffff`                | `#e8f0ff`                | Crisp 2px outer silver-white bevel frame                |
| `--ps1-win-ink`       | `#f4f7ff`                | `#f4f7ff`                | Primary ink inside cobalt dialogue windows              |
| `--ps1-win-cyan`      | `#6be0ff`                | `#6ee0ff`                | Luminous cyan telemetry inside cobalt windows           |
| `--ps1-win-gold`      | `#ffe078`                | `#ffe078`                | Limit-break gold highlights inside cobalt windows       |
| `--ps1-accent-fill`   | `#0039a6`                | `#56d4ff`                | Primary CTA fill (paired with `--ps1-on-accent`)        |
| `--ps1-gold-fill`     | `#8f5c00`                | `#ffd452`                | Limit / special action fill (`--ps1-on-gold`)           |
| `--ps1-danger-fill`   | `#b51632`                | `#c81e3a`                | Critical HP / validation error fill (`--ps1-on-danger`) |
| `--ps1-danger-text`   | `#b01430`                | `#ff9aa6`                | AA-calibrated alert & error validation copy             |
| `--ps1-dur-cursor`    | `90ms`                   | `90ms`                   | D-pad cursor snap (`--ps1-ease-menu`)                   |

Typography: `--ps1-font-display` (`Silkscreen` + CJK sans), `--ps1-font-pixel` (`Press Start 2P`), `--ps1-font-ui` (`Inter` + CJK sans), `--ps1-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.ps1-root`, `.ps1-window`, `.ps1-window-emerald`, `.ps1-window-crimson`, `.ps1-panel`, `.ps1-text-shadow`, `.ps1-pointer-bob`, `.ps1-atb-ready`, `.ps1-cursor-blink`, `.ps1-scanline-grid`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<Ps1CrystalMark>`, `<Ps1PointerCursor>`, `<Ps1Window>`, `<Ps1AtbBar>`, `<Ps1Icon>`, `<Ps1Button>`, `<Ps1Badge>`, `<Ps1Input>`, `<Ps1Loader>`, `<Ps1Toggle>`, `<Ps1Tabs>`, `<Ps1OrbSocket>`.

1. **Default / Hover / Active**: Crisp `4px` beveled window radius (`--ps1-radius-window`) and `90ms` D-pad snap transitions via `.ps1-transition`. Never apply bouncy elastic springs.
2. **Focus-Visible**: Every interactive button, menu command, tab, toggle, input, and orb socket uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<Ps1Button>` and `<Ps1Input>`, hiding the animated pointer when disabled.
4. **Loading**: Pass `loading` to `<Ps1Button>` (sets `aria-busy` and shows `<Ps1Loader size="xs" />`), or render `<Ps1Loader label="..." />` for Memory Card access and ATB charge states. Honors `prefers-reduced-motion`.
5. **Error**: `<Ps1Input error="..." />` switches border to `var(--ps1-danger)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--ps1-danger-text)`.
6. **Empty**: Provide a clear in-world recovery card with a reset button inside a framed `<Ps1Window variant="panel">` (see `examples/workspace.tsx` empty orb filter state).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use semantic --ps1-win-* ink tokens inside beveled cobalt Ps1Window panels
<Ps1Window title="COMMAND">
  <button type="button" className="flex items-center gap-2 text-[var(--ps1-win-ink)] ps1-text-shadow">
    <Ps1PointerCursor active />
    <span className="ps1-display text-sm">AETHER MAGIC</span>
  </button>
  <Ps1AtbBar label="ATB" value={100} max={100} tone="atb" onCobalt />
</Ps1Window>

// DON'T: Place dark-mode cyan text directly onto light strategy-guide paper (#eef3fb)
<div className="bg-[#eef3fb] text-[#56d4ff]"> {/* fails WCAG AA contrast */}
  <span>Low-contrast cyan text on sky-cobalt paper</span>
</div>
```

- **Do** keep all scene copy 100% in-world (_Aether Crystal VII_, Solarius skyports, Aether Orbs, ATB gauges, Memory Card Slot 1/2).
- **Don't** embed copyrighted game franchise names, console brand trademarks, or low-contrast neon text on light paper.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="ps1-root min-h-full w-full overflow-x-hidden">`.
- Load `Press Start 2P`, `Silkscreen`, `IBM Plex Mono`, `Inter`, and `Noto Sans SC` via the URL in `brand.json`.
- Put `min-w-0` on every flex/grid child and avoid fixed pixel widths wider than `340px` so `390px` mobile viewports stay free of horizontal overflow.
- Keep `Ps1Window` text on `--ps1-win-ink` / `--ps1-win-ink-secondary` / `--ps1-win-ink-muted` / `--ps1-win-cyan` / `--ps1-win-gold` so both `:root` and `.dark` preserve >= 4.5:1 contrast.
- Always validate forms before transitioning save-profile sign-in state (see `examples/auth-and-settings.tsx` email, `MC1-*` / `MC2-*` block ID, and passcode checks).
