# Fantasy RPG Scroll — AI Coding Skill (`fantasy-rpg`)

Use this skill to build **classic CRPG character sheets, interactive 4x4 inventory slot matrices, quest logs, tabletop tavern encounter chronicles, d20 dice trays, and adventurer guild portals** anchored in Obsidian Tavern Oak dark mode and Aged Illuminated Vellum light mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All panels, parchment inks, double-bevel tarnished gold rims, and jewel-toned vitality meters resolve through `:root` (Aged Illuminated Vellum) and `.dark` (Obsidian Tavern Oak — default):

| Token                        | `:root` (Vellum Light) | `.dark` (Tavern Oak)  | Role                                             |
| :--------------------------- | :--------------------- | :-------------------- | :----------------------------------------------- |
| `--rpg-bg`                   | `#f4ead5`              | `#17120e`             | Primary folio / tavern board canvas              |
| `--rpg-bg-surface`           | `#e8d8b7`              | `#241c15`             | Panel bodies, quest ledgers, codex cards         |
| `--rpg-bg-elevated`          | `#fbf5e6`              | `#2f241b`             | Focused inspector drawers & illuminated cards    |
| `--rpg-bg-inset`             | `#dfcca5`              | `#120d0a`             | Recessed 4x4 inventory slots & form wells        |
| `--rpg-ink`                  | `#24190f`              | `#f3e7ce`             | Iron-gall / parchment ivory primary ink          |
| `--rpg-ink-secondary`        | `#3f2f20`              | `#d7c6a5`             | Chronicle lore prose & quest briefings           |
| `--rpg-ink-muted`            | `#5c4936`              | `#b7a482`             | Weathered sepia / muted gold-ash metadata        |
| `--rpg-gold`                 | `#b5892a`              | `#c9a24b`             | Double-bevel tarnished gold frame border         |
| `--rpg-gold-text`            | `#76520c`              | `#e0ba63`             | AA-calibrated gold headings & chapter labels     |
| `--rpg-gold-fill`            | `#8f6716`              | `#c9a24b`             | Primary gilded CTA button fill (`--rpg-on-gold`) |
| `--rpg-hp` / `--rpg-hp-text` | `#c92a2a` / `#9b1c1c`  | `#c92a2a` / `#ff8787` | Ruby vitality bar fill & AA readout ink          |
| `--rpg-mp` / `--rpg-mp-text` | `#2b5ea8` / `#1d4682`  | `#2b5ea8` / `#7db4ff` | Sapphire arcana bar fill & AA readout ink        |
| `--rpg-xp` / `--rpg-xp-text` | `#2b8a4e` / `#1a6134`  | `#2b8a4e` / `#66d98c` | Emerald chronicle bar fill & AA readout ink      |
| `--rpg-dur-latch`            | `120ms`                | `120ms`               | Brass clasp detent (`--rpg-ease-tome`)           |

Typography: `--rpg-font-display` (`Cinzel`), `--rpg-font-body` (`Crimson Pro`), `--rpg-font-ui` (`Noto Sans SC` + serif fallback), `--rpg-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.rpg-root`, `.rpg-parchment`, `.rpg-frame`, `.rpg-frame-inset`, `.rpg-scroll-unfurl`, `.rpg-dice-tumble`, `.rpg-rune-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<RpgCrestMark>`, `<RpgIcon>`, `<RpgFrame>`, `<RpgMeter>`, `<RpgButton>`, `<RpgBadge>`, `<RpgInput>`, `<RpgLoader>`, `<RpgToggle>`, `<RpgTabs>`, `<RpgSlotTile>`.

1. **Default / Hover / Active**: Crisp carved geometry (`--rpg-radius-sharp`, `--rpg-radius-frame`) and `120ms` brass-clasp transitions via `.rpg-transition`. Avoid rubbery springs or glossy glass blur.
2. **Focus-Visible**: Every button, switch, tab, input, and 4x4 inventory slot exposes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<RpgButton>` and `<RpgInput>`.
4. **Loading**: Pass `loading` to `<RpgButton>` (sets `aria-busy` and mounts `<RpgLoader size="xs" />`), or render `<RpgLoader label="..." />` for guild dispatch checks. Honors `prefers-reduced-motion`.
5. **Error**: `<RpgInput error="..." />` shifts borders to `var(--rpg-hp)`, sets `aria-invalid={true}`, and announces an accessible `role="alert"` message in `var(--rpg-hp-text)`.
6. **Empty**: Filtered inventory or quest views must render a bordered recovery panel on `--rpg-bg-surface` with a clear reset CTA (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame panels with RpgFrame and pair jewel meters with AA-calibrated text tokens
<RpgFrame ornate>
  <RpgMeter kind="hp" label="Vitality" current={84} max={100} />
  <RpgMeter kind="mp" label="Arcana" current={46} max={60} />
  <RpgMeter kind="xp" label="Chronicle" current={340} max={500} />
</RpgFrame>

// DON'T: Put raw bright gold text directly on pale vellum or hardcode dark-only colors
<div className="bg-[#17120e] text-[#f3e7ce]">
  <span className="text-[#c9a24b]">Unreadable bright gold on light vellum</span>
</div>
```

- **Do** keep all copy inside the clean-room _Chronicle of Ashvale_ realm (lantern wardens, relics, d20 rolls, guild crests).
- **Don't** include copyrighted tabletop or CRPG franchise trademarks, external bitmap borders, or SaaS neon glow pills.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="rpg-root rpg-parchment min-h-full w-full overflow-x-hidden">` so `:root` vellum and `.dark` oak variables cascade cleanly.
- Load `Cinzel`, `Crimson Pro`, `IBM Plex Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Add `min-w-0` to every grid and flex child so 4x4 inventory matrices and stat cards never overflow at `390px`.
- Always validate guild sign-in inputs (`email`, `ASH-*` crest ID, passphrase >= 6 chars) before marking a session authenticated.
