# Kawaii Pastel Pop — AI Coding Skill (`kawaii-pastel`)

Use this skill to build **Japanese Harajuku stationery apps, dopamine-candy mood & sticker journals, cozy pastel pen-pal communities, and playful membership passports** grounded in strawberry milk `#fff5f8`, lavender cream `#f3e8ff`, mint soda `#dbfae9`, butter lemon `#fef3c7`, chunky `2.5px` warm cocoa `#3b2236` borders, and soft `0 4px 0` jelly offset shadows.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All candy stationery surfaces, chunky outlines, and accessible accent inks resolve cleanly across `:root` (Strawberry Milk Light — default) and `.dark` (Dreamy Berry Twilight):

| Token                 | `:root` (Strawberry Milk) | `.dark` (Berry Twilight) | Role                                          |
| :-------------------- | :------------------------ | :----------------------- | :-------------------------------------------- |
| `--kwp-bg`            | `#fff5f8`                 | `#1d1424`                | Primary polka-dot stationery canvas           |
| `--kwp-bg-surface`    | `#ffffff`                 | `#2a1d35`                | Primary journal cards & composer panels       |
| `--kwp-bg-elevated`   | `#fff9fb`                 | `#362544`                | Nested sticker trays & hover chips            |
| `--kwp-strawberry`    | `#ffe0ec`                 | `#46233d`                | Strawberry candy card & badge surface         |
| `--kwp-lavender`      | `#f3e8ff`                 | `#382552`                | Lavender cream card & badge surface           |
| `--kwp-mint`          | `#dbfae9`                 | `#1d3c37`                | Mint soda card & calm mood surface            |
| `--kwp-lemon`         | `#fef3c7`                 | `#43341d`                | Butter lemon card & sunny note surface        |
| `--kwp-ink`           | `#3b2236`                 | `#fff2f8`                | Primary headings & warm cocoa body ink        |
| `--kwp-ink-secondary` | `#593954`                 | `#e7cee1`                | Journal copy & chat bubbles                   |
| `--kwp-ink-muted`     | `#704d6a`                 | `#c9a8c4`                | Timestamps, hints & sticker serials           |
| `--kwp-border`        | `#3b2236`                 | `#d9a7ce`                | Chunky `2.5px` card, pill & sticker borders   |
| `--kwp-pink-fill`     | `#c92668`                 | `#ff8fbc`                | Primary strawberry CTA fill (`--kwp-on-pink`) |
| `--kwp-pink-text`     | `#a91c57`                 | `#ffaad0`                | AA-calibrated berry-pink text accent          |
| `--kwp-error`         | `#d9264e`                 | `#ff6b8b`                | Form validation border & alert icon           |
| `--kwp-dur-press`     | `140ms`                   | `140ms`                  | Jelly button squish (`--kwp-ease-jelly`)      |

Typography: `--kwp-font-display` (`Fredoka` + CJK sans), `--kwp-font-ui` (`Nunito`), `--kwp-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.kwp-root`, `.kwp-grid-paper`, `.kwp-jelly`, `.kwp-btn`, `.kwp-jelly-pop`, `.kwp-sparkle-twinkle`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<KwpMochiMark>`, `<KwpSparkleSvg>`, `<KwpStickerArt>`, `<KwpIcon>`, `<KwpCard>`, `<KwpButton>`, `<KwpBadge>`, `<KwpLoader>`, `<KwpInput>`, `<KwpToggle>`, `<KwpTabs>`.

1. **Default / Hover / Active**: Plump pill buttons (`.kwp-btn`) carry `2.5px` warm-cocoa borders (`--kwp-border`) and `0 3px 0` jelly shadows (`--kwp-shadow-jelly-sm`). Hover lifts `-1px`; active presses down `+2.5px` to `--kwp-shadow-jelly-press`.
2. **Focus-Visible**: Every interactive button, pill tab, sticker tile, toggle, and input applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<KwpButton>` and `<KwpInput>`.
4. **Loading**: Pass `loading` to `<KwpButton>` (sets `aria-busy` + `<KwpLoader size="xs" />`), or display `<KwpLoader label="..." />` with 3 bouncing mochi dots that honor `prefers-reduced-motion`.
5. **Error**: `<KwpInput error="..." />` switches border to `var(--kwp-error)`, sets `aria-invalid={true}`, and renders a `role="alert"` message in `var(--kwp-error-text)`.
6. **Empty**: Journal search and mood filter views always show a friendly pastel empty card with a one-click reset button (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair chunky 2.5px warm-cocoa borders with pastel candy surfaces and AA-safe text tokens
<KwpCard flavor="lavender">
  <KwpBadge flavor="strawberry">NEW STICKER</KwpBadge>
  <p className="text-sm text-[var(--kwp-ink-secondary)]">Cozy matcha & mochi notes</p>
</KwpCard>

// DON'T: Put light pastel pink text on a strawberry milk background or use razor-sharp 0px dark-mode tech frames
<div className="bg-[#fff5f8] text-[#ff9ec4]">Fails WCAG AA contrast</div>
```

- **Do** keep all copy 100% in-world for MochiPop Studio (mood diaries, sticker sheets, boba notes, pastel stationery packs).
- **Don't** include copyrighted mascot IP, harsh pure `#000000` ink on pastel milk backgrounds, or blurry generic SaaS shadows.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="kwp-root min-h-full w-full overflow-x-hidden">`.
- Load `Fredoka`, `Nunito`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json`.
- Add `min-w-0` to every flex/grid item so pill clusters, sticker drawers, and journal grids stay cleanly responsive down to `390px`.
- Always validate member passport sign-in fields (`@mochi_*` handle, email format, 8+ char password) before unlocking authenticated club state.
