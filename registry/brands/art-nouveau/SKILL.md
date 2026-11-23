# Art Nouveau — Atelier Floréal AI Coding Skill (`art-nouveau`)

Use this skill to craft **Belle Époque exhibition sites, botanical lithograph archives, interactive printmaking presses, floral brand monographs, and collector salon portals** grounded in warm ivory parchment, deep midnight conservatory dark mode, organic whiplash SVG arches, and AA-calibrated mineral pigments.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, sepia inks, and botanical mineral pigments resolve cleanly across `:root` (Warm Ivory Parchment — default) and `.dark` (Deep Midnight Botanical):

| Token                   | `:root` (Ivory Parchment) | `.dark` (Midnight Botanical) | Role                                                  |
| :---------------------- | :------------------------ | :--------------------------- | :---------------------------------------------------- |
| `--nvu-bg`              | `#f7f1e3`                 | `#161a17`                    | Primary gallery parchment / conservatory canvas       |
| `--nvu-bg-surface`      | `#ede3cc`                 | `#202721`                    | Aged vellum panels, archive tiles, tab rails          |
| `--nvu-bg-elevated`     | `#fbf7ee`                 | `#283129`                    | Framed specimen cards, inspection drawers, forms      |
| `--nvu-bg-recessed`     | `#e3d5b7`                 | `#111512`                    | Recessed tracks & pressed herbarium trays             |
| `--nvu-ink`             | `#231d16`                 | `#f3ecdc`                    | Primary display headings & body copy (> 11.4:1)       |
| `--nvu-ink-secondary`   | `#473d31`                 | `#d2c8b4`                    | Exhibition notes & descriptive paragraphs             |
| `--nvu-ink-muted`       | `#5f5243`                 | `#aea48e`                    | Edition numbers, paper stock labels (> 5.2:1)         |
| `--nvu-rule`            | `#cfbe9d`                 | `#3a463c`                    | Secondary brass / wrought-iron hairlines              |
| `--nvu-rule-strong`     | `#9b855c`                 | `#5c6a58`                    | Primary lithograph mat borders & form edges           |
| `--nvu-sage`            | `#4a6b53`                 | `#7aa887`                    | Decorative vines, organic arches & stem accents       |
| `--nvu-sage-fill`       | `#4a6b53`                 | `#7aa887`                    | Primary CTA button fill (paired with `--nvu-on-sage`) |
| `--nvu-sage-text`       | `#2d4c36`                 | `#94c4a0`                    | AA-calibrated botanical green text (>= 6.8:1)         |
| `--nvu-ochre`           | `#b88b32`                 | `#d4a94e`                    | Filigree SVG arches, halo rings & gilt dots           |
| `--nvu-ochre-fill`      | `#b88b32`                 | `#d4a94e`                    | Gilded CTA fill (paired with `--nvu-on-ochre`)        |
| `--nvu-ochre-text`      | `#704d0b`                 | `#e3bc68`                    | AA-calibrated antique ochre text (>= 5.9:1)           |
| `--nvu-terracotta`      | `#a64636`                 | `#e07d6a`                    | Floral petals, wax accents & error borders            |
| `--nvu-terracotta-fill` | `#a64636`                 | `#e07d6a`                    | Wax-seal CTA fill (paired with `--nvu-on-terracotta`) |
| `--nvu-terracotta-text` | `#8a2f21`                 | `#ed9482`                    | AA-calibrated validation alerts & accents (>= 5.8:1)  |
| `--nvu-peacock-text`    | `#224a50`                 | `#8bc6cc`                    | Complementary verdigris plate ink labels              |
| `--nvu-dur-fast`        | `180ms`                   | `180ms`                      | Tendril hover glide with `--nvu-ease-whiplash`        |
| `--nvu-dur-bloom`       | `520ms`                   | `520ms`                      | Lithograph sheet reveal (`nvu-vine-unfurl`)           |

Typography tokens: `--nvu-font-display` (`Cormorant Garamond`), `--nvu-font-engraved` (`Cinzel`), `--nvu-font-ui` (`Plus Jakarta Sans` + CJK sans), `--nvu-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.nvu-root`, `.nvu-parchment`, `.nvu-display`, `.nvu-engraved`, `.nvu-mono`, `.nvu-botanical-border`, `.nvu-arch-top`, `.nvu-transition`, `.nvu-vine-unfurl`, `.nvu-gild-shimmer`, `.nvu-petal-orbit`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<NvuBotanicalEmblem>`, `<NvuIcon>`, `<NvuWhiplashDivider>`, `<NvuWhiplashFrame>`, `<NvuLithoSpecimen>`, `<NvuLoader>`, `<NvuButton>`, `<NvuInput>`, `<NvuBadge>`, `<NvuTabs>`, `<NvuToggle>`.

1. **Default / Hover / Active**: Soft organic control corners (`--nvu-radius-control` = `10px`), pill medallions (`--nvu-radius-pill`), and tranquil `180ms` transitions via `.nvu-transition` using `--nvu-ease-whiplash`.
2. **Focus-Visible**: Every button, tab, switch, input, and interactive plate card enforces `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<NvuButton>`, `<NvuInput>`, and `<NvuToggle>`.
4. **Loading**: Pass `loading` to `<NvuButton>` (sets `aria-busy`, disables repeat presses, and displays `<NvuLoader size="xs" />`), or use `<NvuLoader label="..." />` for stone dampening / press pulls. All animations collapse under `prefers-reduced-motion`.
5. **Error**: `<NvuInput error="..." />` switches the border to `var(--nvu-terracotta)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` notice in `var(--nvu-terracotta-text)`.
6. **Empty**: Provide an inviting vellum recovery card on `--nvu-bg-surface` with a one-click filter reset button (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame primary exhibits in flowing whiplash arches and use AA-calibrated text tokens
<NvuWhiplashFrame variant="arch" accent="ochre" eyebrow="EXPOSITION · 1898">
  <h2 className="nvu-display text-2xl font-semibold text-[var(--nvu-ink)]">
    L’Iris de l’Aurore
  </h2>
  <p className="text-xs text-[var(--nvu-ochre-text)]">4-stone Bavarian limestone lithograph</p>
</NvuWhiplashFrame>

// DON'T: Mix Art Deco 0px stepped geometry or place raw decorative ochre ink as small text on ivory
<div className="rounded-none border-2 border-[#d4af37] bg-[#f7f1e3]">
  <span className="text-[#b88b32]">Low-contrast raw ochre text on warm parchment</span>
</div>
```

- **Do** keep all page copy authentic to botanical printmaking, lithographic plates, cotton rag paper, and collector salons.
- **Don't** substitute Art Deco geometric chevrons, straight sunbursts, neon glow shadows, or hardcoded hex colors inside tokenized views.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="nvu-root min-h-full w-full overflow-x-hidden">` so the parchment grain, vignette (`--nvu-vignette`), and dual-mode variables cascade cleanly.
- Load `Cormorant Garamond`, `Cinzel`, `Plus Jakarta Sans`, `Noto Sans SC`, and `IBM Plex Mono` via the Google Fonts URLs declared in `brand.json` (never add `@import` inside `tokens.css`).
- Place `min-w-0` on every flex and grid child so arched SVG frames, tabs, and catalog rows stay strictly overflow-free at `390px` mobile width.
- Always validate patron forms before advancing session state (email format, `FLR-*` pass code, and minimum passphrase length in `examples/auth-and-settings.tsx`).
