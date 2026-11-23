# Islamic Geometric — AI Coding Skill (`islamic-geometric`)

Use this skill to build **architectural zellige tilework ateliers, mathematical star tessellation composers, museum pattern archives, and illuminated artisan portals** rooted in Alhambra carved alabaster, deep celestial lapis night vaults, and glazed ceramic star geometry.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All courtyard surfaces, stucco borders, and glazed accents resolve through `:root` (Warm Carved Alabaster — default) and `.dark` (Deep Celestial Lapis):

| Token                   | `:root` (Alabaster) | `.dark` (Celestial Lapis) | Role                                     |
| :---------------------- | :------------------ | :------------------------ | :--------------------------------------- |
| `--geo-bg`              | `#faf6ee`           | `#0c1726`                 | Primary courtyard / vault canvas         |
| `--geo-bg-surface`      | `#f0e9da`           | `#132338`                 | Limestone panel & archive card surface   |
| `--geo-bg-elevated`     | `#fffdf9`           | `#1a2f4a`                 | Sunlit arch card & elevated modal        |
| `--geo-bg-tile`         | `#e6dcc8`           | `#1f3754`                 | Recessed tessera grout bed               |
| `--geo-ink`             | `#162233`           | `#f5efe2`                 | Monumental titles & primary copy         |
| `--geo-ink-secondary`   | `#354357`           | `#cad4e3`                 | Body narratives & glaze notes            |
| `--geo-ink-muted`       | `#4e5b6e`           | `#96aac4`                 | Symmetry degrees & kiln metadata         |
| `--geo-cobalt`          | `#1a4b8c`           | `#7cb3ff`                 | Royal Cobalt Lapis border & focus ring   |
| `--geo-cobalt-text`     | `#153e75`           | `#8dc0ff`                 | AA-calibrated cobalt text                |
| `--geo-cobalt-fill`     | `#1a4b8c`           | `#7cb3ff`                 | Primary CTA fill (`--geo-on-cobalt`)     |
| `--geo-turquoise`       | `#0e7c7b`           | `#38d9c0`                 | Glazed Turquoise highlight & star infill |
| `--geo-turquoise-text`  | `#0a6362`           | `#4ce3cc`                 | AA-calibrated turquoise text             |
| `--geo-gold`            | `#b08328`           | `#e6b85c`                 | Burnished Brass Gold ornament & borders  |
| `--geo-gold-text`       | `#7d5a12`           | `#f0c975`                 | AA-calibrated brass label copy           |
| `--geo-terracotta`      | `#a9372a`           | `#f07167`                 | Error border & kiln alert stroke         |
| `--geo-terracotta-text` | `#922a1e`           | `#ff9188`                 | Accessible `role="alert"` copy           |
| `--geo-dur-snap`        | `140ms`             | `140ms`                   | Tile detent snap (`--geo-ease-compass`)  |

Typography: `--geo-font-display` (`Cinzel`), `--geo-font-editorial` (`Cormorant Garamond`), `--geo-font-ui` (`Plus Jakarta Sans` + CJK sans), `--geo-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.geo-root`, `.geo-tessera-bg`, `.geo-display`, `.geo-editorial`, `.geo-mono`, `.geo-transition`, `.geo-star-rotate`, `.geo-tile-emerge`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<GeoKhatamMark>`, `<GeoKhatamBorder>`, `<GeoArchCard>`, `<GeoTessellationCanvas>`, `<GeoIcon>`, `<GeoLoader>`, `<GeoButton>`, `<GeoBadge>`, `<GeoInput>`, `<GeoToggle>`, `<GeoTabs>`.

1. **Default / Hover / Active**: Crisp `4px` ceramic tile corners (`--geo-radius-tile`) and `140ms` compass transitions via `.geo-transition`. Never apply bouncy elastic springs.
2. **Focus-Visible**: Every interactive button, switch, tab, and input renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<GeoButton>` and `<GeoInput>`.
4. **Loading**: Pass `loading` to `<GeoButton>` (sets `aria-busy` and shows `<GeoLoader size="xs" />`), or mount `<GeoLoader label="..." />` for kiln sync or tessellation export. Respects `prefers-reduced-motion`.
5. **Error**: `<GeoInput error="..." />` switches border to `--geo-terracotta`, sets `aria-invalid={true}`, and emits an accessible `role="alert"` message in `--geo-terracotta-text`.
6. **Empty**: Render a bordered `--geo-bg-surface` courtyard card with a one-click reset button whenever filters or search return zero tile motifs (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame signature geometric specimens inside pointed arches with AA-calibrated tokens
<GeoArchCard arch="ogee" title="8-Fold Khatam Rosette" subtitle="45° · 1040°C Glaze">
  <GeoTessellationCanvas folds={8} glaze="lapis" showCompass />
  <GeoBadge tone="gold">ALHAMBRA COBALT</GeoBadge>
</GeoArchCard>

// DON'T: Place raw light brass gold (#b08328) small text on pale alabaster (#faf6ee)
<div className="bg-[#faf6ee] text-[#b08328]"> {/* fails WCAG AA contrast */}
  Low-contrast brass label
</div>
```

- **Do** use `--geo-gold-text`, `--geo-turquoise-text`, and `--geo-cobalt-text` for all readable copy and tabular telemetry.
- **Don't** substitute generic neon gradients, heavy drop shadows, or arbitrary non-tessellating clipart for procedural star geometry.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="geo-root min-h-full w-full overflow-x-hidden">` so `.dark` mode swaps seamlessly without edge bleed.
- Load `Cinzel`, `Cormorant Garamond`, `Plus Jakarta Sans`, `IBM Plex Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Place `min-w-0` on every CSS Grid and Flex child so arch cards, Khatam borders, and multi-column controls hold zero horizontal overflow at `390px`.
- Always validate guild sign-in inputs before mutating authenticated state (see `examples/auth-and-settings.tsx`).
