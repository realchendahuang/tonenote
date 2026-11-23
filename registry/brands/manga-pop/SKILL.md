# Manga Halftone Pop — AI Coding Skill (`manga-pop`)

Use this skill to build **independent manga anthology sites, serialized storyboard production desks, interactive comic panel composers, zine portals, and editorial pop interfaces** grounded in pure comic paper, pure-CSS halftone screentones, heavy `2.5px` sumi ink frames, and `4px 4px 0` hard offset shadows.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink pairs, screentones, and hard shadows resolve cleanly across `:root` (Pure Comic Paper — default) and `.dark` (Midnight Ink Page):

| Token                  | `:root` (Comic Paper) | `.dark` (Midnight Ink) | Role                                               |
| :--------------------- | :-------------------- | :--------------------- | :------------------------------------------------- |
| `--mng-bg`             | `#fffdf7`             | `#111114`              | Primary comic page canvas                          |
| `--mng-bg-surface`     | `#f7f3e6`             | `#1a1a20`              | Screentone sheet & toolbar surface                 |
| `--mng-bg-elevated`    | `#ffffff`             | `#23232b`              | Raised koma panel cards & modals                   |
| `--mng-bg-ink`         | `#111114`             | `#09090c`              | Solid sumi ink plate (`--mng-on-ink`)              |
| `--mng-ink`            | `#111114`             | `#fffdf7`              | Primary headlines & panel copy                     |
| `--mng-ink-secondary`  | `#2a2a30`             | `#d7d4cb`              | Dialogue text & story descriptions                 |
| `--mng-ink-muted`      | `#52525c`             | `#a3a098`              | Koma folios, LPI specs, meta labels                |
| `--mng-border`         | `#111114`             | `#f4f1e8`              | `2.5px` (`--mng-border-width`) comic frame         |
| `--mng-vermilion`      | `#e61938`             | `#e61938`              | Primary pop CTA fill (`--mng-on-vermilion`)        |
| `--mng-vermilion-text` | `#c4102b`             | `#ff6b81`              | AA-calibrated vermilion copy & error text          |
| `--mng-yellow`         | `#ffd500`             | `#ffd500`              | Electric yellow fill (`--mng-on-yellow` jet black) |
| `--mng-yellow-text`    | `#7a5c00`             | `#ffd500`              | AA-calibrated amber/yellow label ink               |
| `--mng-cyan-text`      | `#00658f`             | `#67d5ff`              | Non-photo blue editorial rough tags                |
| `--mng-shadow`         | `4px 4px 0px #111114` | `4px 4px 0px #e61938`  | Default panel hard offset shadow                   |
| `--mng-shadow-pop`     | `4px 4px 0px #e61938` | `4px 4px 0px #ffd500`  | Featured hero panel hard offset shadow             |
| `--mng-dur-snap`       | `120ms`               | `120ms`                | Tactile ink stamp press (`--mng-ease-impact`)      |

Typography: `--mng-font-comic` (`Bangers` SFX shouts), `--mng-font-display` (`Space Grotesk` + `Noto Sans SC`), `--mng-font-ui`, and `--mng-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.mng-root`, `.mng-halftone`, `.mng-halftone-dense`, `.mng-halftone-pop`, `.mng-panel`, `.mng-panel-pop`, `.mng-ribbon`, `.mng-panel-slam`, `.mng-burst-pulse`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<MngKomaMark>`, `<MngIcon>`, `<MngPanel>`, `<MngStarburst>`, `<MngRibbon>`, `<MngSpeechBubble>`, `<MngPanelArt>`, `<MngButton>`, `<MngInput>`, `<MngLoader>`, `<MngBadge>`, `<MngTabs>`, `<MngToggle>`.

1. **Default / Hover / Active**: Heavy `2.5px` comic borders (`--mng-border`) with crisp `4px 4px 0` offset shadows. Interactive buttons shift `+2px / +2px` on press (`active:translate-x-[2px] active:translate-y-[2px]`) via `.mng-transition` in `120ms` (`--mng-dur-snap`). Never use blurred drop-shadows.
2. **Focus-Visible**: Every button, tab, switch, input, and selectable comic frame applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<MngButton>` and `<MngInput>`, suppressing shadow hover lift.
4. **Loading**: Pass `loading` to `<MngButton>` (sets `aria-busy` and inline `<MngLoader size="xs" />`), or render `<MngLoader label="..." />` with `role="status"` and `prefers-reduced-motion` compliance.
5. **Error**: `<MngInput error="..." />` switches border to `var(--mng-vermilion)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--mng-vermilion-text)`.
6. **Empty**: Render an actionable bordered recovery frame inside `<MngPanel halftone="corner">` with a one-click reset button (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair Electric Yellow strictly with jet-black ink and Vermilion with comic-paper white
<MngPanel komaNumber="KOMA 01" halftone="corner" shadow="pop">
  <MngRibbon tone="yellow">ISSUE #060 · AUTUMN</MngRibbon>
  <MngSpeechBubble variant="shout" speaker="HARUTO">
    DON!! Deadline is tonight at 23:00!
  </MngSpeechBubble>
</MngPanel>

// DON'T: Put electric yellow text on white paper or soft SaaS drop shadows on comic panels
<div className="rounded-2xl shadow-xl bg-white">
  <span className="text-[#ffd500]">Unreadable yellow label on comic paper</span>
</div>
```

- **Do** keep all copy 100% in-world (_Koma Press_ anthology issues, storyboards, 60 LPI screentones, RTL/LTR binding, SFX stamps).
- **Don't** embed copyrighted manga franchises, raster screentone PNGs, blurred purple SaaS gradients, or raw `#ffd500` copy on light surfaces.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="mng-root mng-halftone min-h-full w-full overflow-x-hidden">` so pure-CSS screentones and light/dark tokens cascade cleanly.
- Load `Bangers`, `Space Grotesk`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` `fontImportUrls` (zero CSS `@import` statements or binary fonts).
- Apply `min-w-0` on every grid/flex child and constrain rotated `.mng-ribbon` / `<MngStarburst>` elements inside padded containers so `390px` mobile viewports have zero horizontal overflow.
- Validate creator studio forms before switching auth state (see `examples/auth-and-settings.tsx` email, `KOMA-*` pass ID, and password length checks).
