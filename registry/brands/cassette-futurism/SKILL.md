# Cassette Futurism — AI Coding Skill (`cassette-futurism`)

Use this skill to build **1970s–80s aerospace flight-deck consoles, magnetic data-tape archives, industrial telemetry terminals, hardware switchboards, and spacecraft crew authorization portals** grounded in molded warm putty-beige ABS enclosures and night flight-deck slate surfaces.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All console surfaces, bevel shadows, stenciled inks, and recessed phosphor wells resolve through `:root` (Molded Putty-Beige ABS — default) and `.dark` (Night Flight-Deck Slate):

| Token                 | `:root` (Putty ABS) | `.dark` (Flight Slate) | Role                                                |
| :-------------------- | :------------------ | :--------------------- | :-------------------------------------------------- |
| `--cst-bg`            | `#ddd8cb`           | `#181a1c`              | Primary molded flight-deck canvas                   |
| `--cst-bg-surface`    | `#cfc9b8`           | `#232629`              | Chassis panel housings & switch bays                |
| `--cst-bg-elevated`   | `#ebe7dc`           | `#2d3135`              | Raised instrument faceplates & cards                |
| `--cst-bg-well`       | `#151719`           | `#0d0f11`              | Recessed CRT phosphor & tape bay well               |
| `--cst-ink`           | `#1a1b19`           | `#ece7da`              | Primary silkscreened panel ink (> 10:1)             |
| `--cst-ink-secondary` | `#3c3d38`           | `#cdc7b8`              | Body copy & recessed chassis labels                 |
| `--cst-ink-muted`     | `#595950`           | `#a29f93`              | Secondary specs on `--cst-bg` / `--cst-bg-elevated` |
| `--cst-orange`        | `#d9480f`           | `#d9480f`              | Flight-deck identification stripe & borders         |
| `--cst-orange-text`   | `#962c05`           | `#ff8049`              | AA-calibrated signal orange text                    |
| `--cst-orange-fill`   | `#c23d0a`           | `#f06529`              | Primary hardware CTA fill (`--cst-on-orange`)       |
| `--cst-amber`         | `#f59f00`           | `#f59f00`              | Phosphor amber LED & active tape highlight          |
| `--cst-amber-text`    | `#734500`           | `#ffb833`              | AA-calibrated amber badge & metric text             |
| `--cst-olive`         | `#2f9e44`           | `#2f9e44`              | Nominal telemetry lock LED                          |
| `--cst-olive-text`    | `#195c26`           | `#5fd475`              | AA-calibrated nominal status copy                   |
| `--cst-alert`         | `#c92a2a`           | `#f03e3e`              | Interlock fault & input validation border           |
| `--cst-alert-text`    | `#9b1c1c`           | `#ff8787`              | Accessible `role="alert"` error text                |
| `--cst-well-amber`    | `#ffb833`           | `#ffb833`              | Phosphor odometer & CRT log readout                 |
| `--cst-dur-switch`    | `120ms`             | `120ms`                | Mechanical toggle snap (`--cst-ease-detent`)        |

Typography tokens: `--cst-font-display` (`Chakra Petch` + modern CJK sans), `--cst-font-ui` (`Inter`), `--cst-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.cst-root`, `.cst-chassis`, `.cst-chassis-elevated`, `.cst-chassis-recessed`, `.cst-vent-grille`, `.cst-vent-grille-vertical`, `.cst-flight-stripe`, `.cst-phosphor-screen`, `.cst-reel-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<CstOrbitMark>`, `<CstIcon>`, `<CstLed>`, `<CstLoader>`, `<CstChassisPanel>`, `<CstTapeReel>`, `<CstFlipSwitch>`, `<CstButton>`, `<CstBadge>`, `<CstInput>`, `<CstTabs>`.

1. **Default / Hover / Active**: Beveled `--cst-radius-sharp` (`2px`) buttons and `--cst-radius-chassis` (`4px`) enclosures use `--cst-bevel-raised`, `active:translate-y-[1px]`, and `120ms` detent transitions via `.cst-transition`. Zero rubber bounce.
2. **Focus-Visible**: Every interactive button, flip switch, tab, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<CstButton>`, `<CstFlipSwitch>`, and `<CstInput>`.
4. **Loading**: Pass `loading` to `<CstButton>` (sets `aria-busy` + `<CstLoader size="xs" />`), or render `<CstLoader label="..." />` for bus handshake / seek progress. Honors `prefers-reduced-motion`.
5. **Error**: `<CstInput error="..." />` highlights border in `var(--cst-alert)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--cst-alert-text)`.
6. **Empty**: Provide a clear hardware recovery action inside a `<CstChassisPanel>` when archive filters return zero cartridges (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame active instruments in molded beveled chassis with AA-calibrated tokens
<CstChassisPanel bayCode="DECK-01" title="PRIMARY TRANSPORT" flightStripe ventGrille="top">
  <CstTapeReel tapeCode="ORB-07A · APOGEE" progress={44} mode="play" />
  <span className="cst-mono text-xs text-[var(--cst-orange-text)]">6250 BPI · LOCKED</span>
</CstChassisPanel>

// DON'T: Place raw bright amber text directly on putty-beige ABS or add cyberpunk neon gradients
<div className="bg-[#ddd8cb] text-[#f59f00]"> {/* fails WCAG AA contrast on light chassis */}
  <span className="bg-gradient-to-r from-fuchsia-500 to-cyan-400">Off-era neon</span>
</div>
```

- **Do** keep all copy clean-room and in-world around _ORBIT-7 Flight Systems_ (magnetic cassettes, S-band links, bus breakers, crew badge IDs).
- **Don't** include NASA trademarks, real space-agency emblems, or raw `#f59f00` body copy on light beige surfaces.

---

## 4. Host Integration & Responsive Safety Checklist

- Wrap every page root in `<div className="cst-root min-h-full w-full overflow-x-hidden">`.
- Load `Chakra Petch`, `IBM Plex Mono`, `Inter`, and `Noto Sans SC` via the URLs in `brand.json`.
- Place `min-w-0` on every grid/flex child and `flex-wrap` on transport toolbars so dual-spool decks and switchboards hold zero horizontal overflow down to `390px`.
- Validate crew authorization forms (email format, `ORB-*` crew badge pattern, 6+ character passcode) before unlocking console session state.
