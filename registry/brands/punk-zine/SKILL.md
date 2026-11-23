# Punk Zine — AI Coding Skill (`punk-zine`)

Use this skill to build **DIY Xerox photocopier zines, underground gig flyer walls, cassette & vinyl distro catalogs, ransom-note editorial spreads, and press-pass portals** rooted in raw recycled newsprint, stark photocopier black, safety-pin magenta, and acid highlighter yellow.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, masking tape, and cut-out strips resolve through `:root` (Raw Recycled Newsprint — default) and `.dark` (Pitch Toner Ink):

| Token                 | `:root` (Newsprint)         | `.dark` (Pitch Toner)       | Role                                          |
| :-------------------- | :-------------------------- | :-------------------------- | :-------------------------------------------- |
| `--zne-bg`            | `#efeae0`                   | `#111010`                   | Primary photocopier paper / toner canvas      |
| `--zne-bg-surface`    | `#e3dccd`                   | `#1c1a19`                   | Secondary copy stock trays & distro bars      |
| `--zne-bg-elevated`   | `#faf6ec`                   | `#262321`                   | Pinned flyer cards & clipped form sheets      |
| `--zne-bg-cutout`     | `#0e0e0e`                   | `#f3eee3`                   | Inverted ransom-note headline strip fill      |
| `--zne-on-cutout`     | `#faf6ec`                   | `#111010`                   | High-contrast ink inside cut-out strips       |
| `--zne-ink`           | `#0e0e0e`                   | `#f3eee3`                   | Stark photocopier headlines & borders         |
| `--zne-ink-secondary` | `#262422`                   | `#d6d0c4`                   | Zine body copy & flyer descriptions           |
| `--zne-ink-muted`     | `#4d4840`                   | `#aba498`                   | Issue stamps, press codes, dates              |
| `--zne-magenta`       | `#d90467`                   | `#ff4da6`                   | Safety-pin hot magenta button & stamp fill    |
| `--zne-magenta-text`  | `#a80350`                   | `#ff78bc`                   | AA-calibrated magenta text on surface         |
| `--zne-acid`          | `#f4e409`                   | `#f4e409`                   | Acid highlighter strip fill (`--zne-on-acid`) |
| `--zne-acid-text`     | `#595000`                   | `#f4e409`                   | AA-calibrated acid-yellow text on surface     |
| `--zne-tape`          | `rgba(226, 212, 168, 0.84)` | `rgba(214, 198, 146, 0.72)` | Pure-CSS masking-tape corner strips           |
| `--zne-error`         | `#c8102e`                   | `#ff5c72`                   | Validation alert border & stamp mark          |
| `--zne-error-text`    | `#a30b24`                   | `#ff8596`                   | Accessible validation copy (`role="alert"`)   |
| `--zne-dur-snap`      | `90ms`                      | `90ms`                      | Abrupt ink-offset press (`--zne-ease-slam`)   |

Typography: `--zne-font-display` (`Archivo Black` + `Space Grotesk`), `--zne-font-ui` (`Space Grotesk` + `Noto Sans SC`), `--zne-font-mono` (`IBM Plex Mono`), `--zne-font-typewriter` (`Special Elite`). Utilities: `.zne-root`, `.zne-xerox-grain`, `.zne-display`, `.zne-mono`, `.zne-typewriter`, `.zne-tilt-left`, `.zne-tilt-right`, `.zne-tape-strip`, `.zne-coupon`, `.zne-hard-box`, `.zne-stamp-slam`, `.zne-jitter-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<ZneSafetyPinMark>`, `<ZneIcon>`, `<ZneLoader>`, `<ZneButton>`, `<ZneInput>`, `<ZneBadge>`, `<ZneRansomStrip>`, `<ZneTapedCard>`, `<ZneCoupon>`, `<ZneToggle>`, `<ZneTabs>`, `<ZneFlyerPlate>`.

1. **Default / Hover / Active**: Sharp `0px` cut corners (`--zne-radius-none`), `2px solid` ink frames, and hard `3px 3px 0` offset shadows (`--zne-shadow-hard`). Active presses shift `translate(2px, 2px)` in `90ms`.
2. **Focus-Visible**: Every interactive button, coupon clipper, switch, tab, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<ZneButton>` and `<ZneInput>`.
4. **Loading**: Pass `loading` to `<ZneButton>` (sets `aria-busy` + stepped `<ZneLoader size="xs" />`), or render `<ZneLoader label="..." />` for photocopy collation states. Honors `prefers-reduced-motion`.
5. **Error**: `<ZneInput error="..." />` flips border to `var(--zne-error)`, sets `aria-invalid={true}`, and renders an inline `role="alert"` stamp message in `var(--zne-error-text)`.
6. **Empty**: Render a dashed scissor-cut recovery card with an instant filter reset CTA when catalog search returns zero items (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair acid-yellow highlight strips with stark --zne-on-acid black ink and slight decorative tilt
<ZneRansomStrip tone="acid" tilt="right">
  ALL AGES · $5 AT THE DOOR · NO GUEST LIST
</ZneRansomStrip>

// DON'T: Put acid yellow text directly onto recycled newsprint or blur borders with soft SaaS shadows
<div className="rounded-2xl shadow-xl bg-[#efeae0]">
  <span className="text-[#f4e409]">Unreadable yellow text on light paper</span>
</div>
```

- **Do** keep body paragraphs and form inputs upright (`0deg`) for fast readability while tilting headline cut-outs (`-1.5deg` / `+1deg`) and masking-tape tabs.
- **Don't** include real band trademarks, smooth pastel gradients, or rounded glassmorphism cards.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden">`.
- Load `Archivo Black`, `Space Grotesk`, `IBM Plex Mono`, `Special Elite`, and `Noto Sans SC` via the URLs in `brand.json`.
- Always pair rotated elements (`-1.5deg` / `+1deg`) with parent `overflow-x-hidden` and `min-w-0` on flex/grid children so `390px` screens never clip or scroll horizontally.
- Validate collective check-in fields before activating Press Pass state (see `examples/auth-and-settings.tsx` handle/email, `ZNE-###` pass code, and 8-char secret checks).
