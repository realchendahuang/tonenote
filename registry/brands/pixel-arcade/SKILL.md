# 8-Bit Pixel Arcade / JRPG — AI Coding Skill (`pixel-arcade`)

Use this skill when building **authentic 8-bit pixel arcade HUDs, NES.css-inspired web apps, JRPG dialogue/inventory interfaces, and chiptune dashboards**: pure CSS stepped pixel-notch borders (`0px` radius), live **NES Arcade / DMG Game Boy 4-Shade Olive / Light Pixel Manual** cartridge switching, crisp-edge SVG pixel sprites, blinking `▶` menu cursors, and discrete `steps()` motion.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Pure CSS stepped pixel border geometry, WCAG AA calibrated 3-cartridge color matrix (including compliant 4-shade DMG `#0f380f/#306230/#8bac0f/#9bbc0f`), `Press Start 2P` / `Silkscreen` + `Noto Sans SC` sizing discipline, and discrete `steps()` motion rules.
2. `tokens.css` — Scoped `--pxl-*` tokens (`:root` Light Pixel Manual, `.dark` NES Arcade, plus explicit `.pxl-cart-{nes,dmg,manual}` overrides), `.pxl-frame`, `.pxl-dialog`, `.pxl-btn`, `.pxl-slot`, and prefixed `@keyframes pxl-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Cartridge switcher, stepped frames, heart/bar simulator, sprites & `steps()` motion lab | `primitives.tsx` | `<PxlShell>`, `<PxlCartridgeBar>`, `<PxlFrame>`, `<PxlButton>`, `<PxlHeartRow>`, `<PxlSegmentBar>`, `<PxlSprite>`, `<PxlBadge>` |
| Indie arcade title screen & hi-score leaderboard | `examples/landing.tsx` | `1UP / HI-SCORE` HUD bar, blinking `▶` start menu, interactive 3-initial arcade high-score entry form |
| JRPG quest dashboard & equipment inventory | `examples/workspace.tsx` | Party HP hearts + MP/XP bars, interactive 8-bit inventory grid with live `EQUIP` / `USE` stat changes, quest checklist |
| Interactive NPC typewriter dialogue & battle log | `examples/content-or-chat.tsx` | Double-border RPG dialogue box with stepped typewriter text, blinking `▶` branching choices, NPC switcher, adventure chronicle |
| SRAM save-slot manager & chiptune sound settings | `examples/auth-and-settings.tsx` | 3-slot SRAM load/create/erase selector, live cartridge switcher, 4-channel square/triangle/noise volume bars, text speed config |

---

## Step 3: Non-Negotiable Execution Rules

1. **Pure CSS Stepped Corners (`0px` Radius)**: Wrap panels in `<PxlFrame>` (`.pxl-frame` / `.pxl-dialog`) and actions in `<PxlButton>` (`.pxl-btn`) — never add rounded corners or diffuse shadows.
2. **Support All Three Cartridges**: Wrap every page in `<PxlShell cartridge={...}>` with `<PxlCartridgeBar>` so Light Mode defaults to Pixel Manual (`#f8f5e4`), Dark Mode defaults to NES Arcade (`#14121d`), and users can flip live into DMG-01 4-Shade Olive (`#9bbc0f` / `#0f380f`).
3. **Protect Contrast & Mobile `390px`**: Always use `#14121d` dark ink on `#fbd000` / `#43b047` / `#049cd8` fills, keep `Press Start 2P` sizes compact (`text-xs`–`text-lg`) with `break-words`, and put `min-w-0` on every grid child.
4. **Discrete `steps()` Motion Only**: Use `steps(1, end)` for cursors and `steps(2, end)` for idle sprites; ban elastic springs and smooth blurs.
