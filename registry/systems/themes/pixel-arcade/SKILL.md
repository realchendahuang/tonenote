# 8-Bit Pixel Arcade / JRPG — AI Coding Skill (`pixel-arcade`)

Use this skill to craft **NES.css-inspired 8-Bit Arcade & JRPG** interfaces featuring strict `0px` stepped pixel-notch borders, live NES / DMG-01 / Pixel Manual cartridge palettes, crisp-edge SVG pixel sprites, and discrete `steps()` clockwork motion.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Token                              | `.dark` / `.pxl-cart-nes` | `.pxl-cart-dmg` (4-Shade) | `:root` / `.pxl-cart-manual` | Role                                            |
| :--------------------------------- | :------------------------ | :------------------------ | :--------------------------- | :---------------------------------------------- |
| `--pxl-bg`                         | `#14121d`                 | `#9bbc0f`                 | `#f8f5e4`                    | Primary cabinet / LCD / manual backdrop         |
| `--pxl-surface`                    | `#1e1b2c`                 | `#8bac0f`                 | `#efe9d2`                    | Stepped `.pxl-frame` & `.pxl-dialog` panel      |
| `--pxl-hud-bg`                     | `#0c0b12`                 | `#0f380f`                 | `#181622`                    | Top HUD score bar background                    |
| `--pxl-hud-ink`                    | `#fbd000`                 | `#9bbc0f`                 | `#f8f5e4`                    | Top HUD score counter ink                       |
| `--pxl-ink`                        | `#f8f5e4`                 | `#0f380f`                 | `#181622`                    | Primary copy & headings                         |
| `--pxl-border`                     | `#f8f5e4`                 | `#0f380f`                 | `#181622`                    | Outer `4px` stepped pixel frame stroke          |
| `--pxl-red` / `--pxl-red-text`     | `#e52521` / `#ff5e5a`     | `#0f380f` / `#0f380f`     | `#e52521` / `#b51814`        | Primary danger / HP / validation alert          |
| `--pxl-gold` / `--pxl-gold-text`   | `#fbd000` / `#fbd000`     | `#0f380f` / `#0f380f`     | `#fbd000` / `#7c5600`        | Focus outline, coins, active cursor             |
| `--pxl-green` / `--pxl-green-text` | `#43b047` / `#56d35a`     | `#0f380f` / `#0f380f`     | `#43b047` / `#1a6b1f`        | Save confirmation & XP gain                     |
| `--pxl-blue` / `--pxl-blue-text`   | `#049cd8` / `#4cc3ff`     | `#0f380f` / `#0f380f`     | `#049cd8` / `#005a84`        | MP bar & info tags (`--pxl-blue-ink` `#14121d`) |
| `--pxl-radius`                     | `0px`                     | `0px`                     | `0px`                        | Non-negotiable zero border radius               |
| `--pxl-ease-step`                  | `steps(1, end)`           | `steps(1, end)`           | `steps(1, end)`              | Discrete cursor blink & loader pips             |

Typography: `--pxl-font-display` (`Press Start 2P`), `--pxl-font-ui` (`Silkscreen`), `--pxl-font-body` (`JetBrains Mono` + `Noto Sans SC`). Core classes: `.pxl-root`, `.pxl-dot-backdrop`, `.pxl-frame`, `.pxl-dialog`, `.pxl-btn`, `.pxl-slot`, `.pxl-icon-crisp`, `.pxl-blink`, `.pxl-bob`, `.pxl-step-reveal`, `.pxl-load-pip`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<PxlShell>`, `<PxlSprite>`, `<PxlCartridgeBar>`, `<PxlFrame>`, `<PxlCursor>`, `<PxlButton>`, `<PxlBadge>`, `<PxlHeartRow>`, `<PxlSegmentBar>`, `<PxlLoader>`, `<PxlInput>`.

1. **Default / Hover / Active**: `<PxlButton>` uses `.pxl-btn` orthogonal `3px` shadows and `0ms` active `translateY(2px)` bevel inversion. Zero smooth spring easing.
2. **Focus-Visible**: Every button, save slot, menu row, and `<PxlInput>` applies `focus-visible:outline-2 focus-visible:outline-offset-2` (or `offset-4` on `.pxl-btn`) in `var(--pxl-gold)`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` locks tactile active shift.
4. **Loading**: Pass `loading` to `<PxlButton>` (sets `aria-busy` + `<PxlLoader />`) or render `<PxlLoader label="READING SRAM..." />` using `.pxl-load-pip` (`steps(1, end)`).
5. **Error**: `<PxlInput error="..." />` switches border to `var(--pxl-red)`, sets `aria-invalid={true}`, and renders a `role="alert"` line in `var(--pxl-red-text)`.
6. **Empty**: Empty SRAM save slots display an explicit `— EMPTY —` state with a validated hero-creation form (`examples/auth-and-settings.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use stepped CSS pixel frames, semantic ink pairs, and crispEdges pixel sprites
<PxlFrame variant="dialog" title="HERO STATUS">
  <PxlButton variant="blue">GUARD</PxlButton> {/* uses --pxl-blue-ink (#14121d) */}
  <PxlSprite kind="heart-full" size={20} />
</PxlFrame>

// DON'T: Add rounded corners, blur, or white text over #049cd8 / raw #fbd000 on cream paper
<div className="rounded-xl shadow-lg backdrop-blur bg-[#049cd8] text-white">
  Breaks 0px pixel geometry and fails WCAG contrast (3.11:1)
</div>
```

- **Do** reserve `#306230` in `.pxl-cart-dmg` for bevels/borders only; render all DMG text in `#0f380f` on `#9bbc0f`/`#8bac0f`.
- **Don't** put oversized unbroken `Press Start 2P` headers without `break-words`, or use smooth `ease-in-out` animations.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the layout in `<PxlShell cartridge="auto" dotGrid>` so Light Manual (`:root`) and NES Cabinet (`.dark`) switch cleanly while optional cartridge overrides (`pxl-cart-nes` / `pxl-cart-dmg` / `pxl-cart-manual`) work under both polarities.
- Load `Press Start 2P`, `Silkscreen`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json`.
- Keep `min-w-0` on every grid child so `.pxl-frame`'s `4px` margin + `4px` orthogonal shadow never causes horizontal overflow at `390px`.
- Validate arcade initials and SRAM save inputs with `<PxlInput error={...} />` before mutating records.
