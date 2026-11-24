# Frutiger Aero — AI Coding Skill (`frutiger-aero`)

Use this skill to craft **2004–2013 Frutiger Aero / Optimistic Aqua Gloss** interfaces built from translucent diagonal-glare Aero windows, 50% curved specular gel pills, glossy glass orbs, buoyant CSS bubbles, and a calibrated bioluminescent ocean-aurora `.dark` mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Token                    | `:root` (Sky & Meadow)      | `.dark` (Ocean Aurora)   | Role                                         |
| :----------------------- | :-------------------------- | :----------------------- | :------------------------------------------- |
| `--frt-bg`               | `#eef9ff`                   | `#061a29`                | Primary sky / ocean canvas                   |
| `--frt-accent`           | `#00a8ff`                   | `#22d3ee`                | Cerulean & crystal aqua focus highlight      |
| `--frt-accent-deep`      | `#0277bd`                   | `#0284c7`                | Deep aqua control accent                     |
| `--frt-meadow`           | `#34d399`                   | `#34d399`                | Eco-botanical highlight                      |
| `--frt-meadow-deep`      | `#047857`                   | `#059669`                | Deep emerald control accent                  |
| `--frt-ink`              | `#082f49`                   | `#eef9ff`                | Primary headings & readable prose            |
| `--frt-ink-secondary`    | `#0f4c6b`                   | `#c8ecff`                | Secondary descriptions & labels              |
| `--frt-ink-muted`        | `#1f5c7a`                   | `#8cd4f5`                | Captions & metadata                          |
| `--frt-glass-bg`         | `rgba(244, 252, 255, 0.72)` | `rgba(12, 49, 72, 0.72)` | Translucent `.frt-aero-window` body          |
| `--frt-glass-strong`     | `rgba(255, 255, 255, 0.84)` | `rgba(14, 58, 84, 0.84)` | Elevated `.frt-aero-card` panel              |
| `--frt-well-bg`          | `rgba(255, 255, 255, 0.88)` | `rgba(7, 30, 46, 0.85)`  | Recessed glass inputs & wells                |
| `--frt-ok` / `--frt-err` | `#047857` / `#be123c`       | `#6ee7b7` / `#fda4af`    | Positive confirmation & validation error ink |
| `--frt-hero-band`        | `linear-gradient(...)`      | `linear-gradient(...)`   | Deep aquatic banner gradient                 |
| `--frt-dur-press`        | `180ms`                     | `180ms`                  | Gel pill rebound (`--frt-ease-gel`)          |

Typography: `--frt-font-display` (`Plus Jakarta Sans` + CJK sans), `--frt-font-ui` (`Inter`). Core classes: `.frt-root`, `.frt-aero-window`, `.frt-aero-card`, `.frt-gel-aqua`, `.frt-gel-meadow`, `.frt-gel-pearl`, `.frt-bubble`, `.frt-gloss-full` / `.frt-gloss-soft` / `.frt-gloss-flat`, `.frt-ripple-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<FrtBubbleField>`, `<FrtShell>`, `<FrtLoader>`, `<FrtInput>`, `<FrtGelButton>`, `<FrtGlossyOrb>`, `<FrtAeroWindow>`, `<FrtGlassCard>`, `<FrtPurityGauge>`, `<FrtGlossToolbar>` (keep `<FrtGlossToolbar>` inside design-system showcases; use immersive product headers on app screens).

1. **Default / Hover / Active**: `<FrtGelButton>` pairs a two-zone equatorial gradient, 50% curved white top sheen (`::before`), and bottom caustic glow (`--frt-caustic-aqua` / `--frt-caustic-meadow`). Hover lifts `scale(1.015)`; press squashes `scale(0.975)`.
2. **Focus-Visible**: Every button, tab, tile, and `<FrtInput>` wrapper enforces `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]` (or `focus-within:`).
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-50` suppresses hover/active transform on gel controls.
4. **Loading**: Pass `loading` to `<FrtGelButton>` (`aria-busy` + `<FrtLoader size="xs" />`) or render `<FrtLoader label="..." />`. Honors `prefers-reduced-motion`.
5. **Error**: `<FrtInput error="..." />` sets border to `var(--frt-err)`, `aria-invalid={true}`, and renders a `role="alert"` error message in `var(--frt-err)`.
6. **Empty / Wizard Steps**: Present centered `<FrtGlassCard>` guidance with a `<FrtGlossyOrb>` emblem and clear next action.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair semantic tokens with authentic 3-layer gel controls and dark-safe banners
<div style={{ background: "var(--frt-hero-band)" }} className="rounded-2xl p-4 text-white">
  <FrtGelButton variant="aqua" loading={isSaving}>Sync Eco Atrium</FrtGelButton>
</div>

// DON'T: Put white copy on pale cyan glass or hardcode light-only bg-white/Tailwind hex
<div className="bg-white text-cyan-200 border-[#0284c7]"> {/* breaks dark mode & contrast */}
  Low-contrast text over flat white
</div>
```

- **Do** render light-mode body copy in `--frt-ink` (`#082f49`) and keep `<FrtBubbleField />` strictly inside `overflow-hidden` bounds.
- **Don't** put a toy gloss switcher toolbar (`Full / Soft / Flat`) on top of real product pages, or embed proprietary 2000s OS logos.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view in `<FrtShell gloss="full" bubbles>` so `.frt-root` atmospheric gradients, `--frt-gloss-opacity`, and contained bubbles cascade automatically.
- Load `Plus Jakarta Sans`, `Inter`, and `Noto Sans SC` from `pack.json`'s `fontImportUrls`.
- Put `min-w-0` on every grid child and `overflow-x-hidden` on the root wrapper so mobile (`390px`) stays overflow-free.
- Always validate email and passkey length before signing in (see `examples/auth-and-settings.tsx`).
