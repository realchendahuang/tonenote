# Paper Origami — Oru Paper Lab AI Coding Skill (`paper-origami`)

Use this skill to build **tactile stationery showcases, geometric crease-diagram studios, layered paper notebooks, architectural relief portfolios, and craft atelier portals** grounded in chalk cotton cardstock, indigo sumi kraft paper, pure-CSS dog-ear corners, and Japanese vermilion & indigo fold stamps.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, fold flaps, and stamps resolve through `:root` (Chalk Cotton Cardstock — default) and `.dark` (Indigo Sumi Kraft Cardstock):

| Token                  | `:root` (Chalk Cotton) | `.dark` (Sumi Kraft) | Role                                          |
| :--------------------- | :--------------------- | :------------------- | :-------------------------------------------- |
| `--org-bg`             | `#f7f5f0`              | `#161920`            | Primary paper cutting mat & canvas            |
| `--org-bg-surface`     | `#ede9e0`              | `#1f242e`            | Secondary cardstock sheets & trays            |
| `--org-bg-elevated`    | `#ffffff`              | `#272d3a`            | Raised relief cards & active sheets           |
| `--org-bg-recess`      | `#e3ded3`              | `#11141a`            | Recessed diagram trays & inputs               |
| `--org-ink`            | `#1c1a17`              | `#f3efe6`            | Primary headlines & fold titles               |
| `--org-ink-secondary`  | `#433e36`              | `#cfc9bc`            | Body notes & atelier descriptions             |
| `--org-ink-muted`      | `#635c51`              | `#9c9689`            | GSM specs, degree labels & metadata           |
| `--org-vermilion`      | `#cc3d2e`              | `#ff6b5b`            | Mountain-fold dash-dot crease & stamp         |
| `--org-vermilion-text` | `#a82c1f`              | `#ff8476`            | AA-calibrated vermilion copy & alerts         |
| `--org-vermilion-fill` | `#cc3d2e`              | `#ff6b5b`            | Primary stamp CTA fill (`--org-on-vermilion`) |
| `--org-indigo`         | `#24477a`              | `#78a9ff`            | Valley-fold dashed crease & stamp             |
| `--org-indigo-text`    | `#1f3e6b`              | `#92bbff`            | AA-calibrated indigo copy & links             |
| `--org-fold-face`      | `#ded8cb`              | `#323a4b`            | Turned-back dog-ear underside triangle        |
| `--org-fold-edge`      | `#c7bfb0`              | `#4c566c`            | Diagonal dog-ear crease bevel                 |
| `--org-dur-fold`       | `240ms`                | `240ms`              | Paper hinge shift (`--org-ease-fold`)         |

Typography: `--org-font-display` (`Space Grotesk` + CJK sans), `--org-font-ui` (`DM Sans`), `--org-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.org-root`, `.org-dogear-shell`, `.org-dogear`, `.org-dogear-sm`, `.org-crease-mountain`, `.org-crease-valley`, `.org-unfold-reveal`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<OrigamiCraneMark>`, `<OrigamiIcon>`, `<OrigamiFoldCard>`, `<OrigamiCreaseDivider>`, `<OrigamiStampBadge>`, `<OrigamiButton>`, `<OrigamiLoader>`, `<OrigamiInput>`, `<OrigamiFoldTabs>`, `<OrigamiToggle>`, `<OrigamiCreaseDiagram>`.

1. **Default / Hover / Active**: Crisp `2px` blade-cut corners (`--org-radius-cut`), subtle physical paper elevation (`--org-shadow-sheet` -> `--org-shadow-lift`), and `140ms` crease detents via `.org-transition`. Never apply bouncy elastic springs.
2. **Focus-Visible**: Every interactive button, tab, switch, input, and diagram step button uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<OrigamiButton>` and `<OrigamiInput>`.
4. **Loading**: Pass `loading` to `<OrigamiButton>` (sets `aria-busy` + `<OrigamiLoader size="xs" />`), or render `<OrigamiLoader label="..." />` while scoring a new crease sheet. Honors `prefers-reduced-motion`.
5. **Error**: `<OrigamiInput error="..." />` switches border to `var(--org-vermilion)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `var(--org-vermilion-text)`.
6. **Empty**: Provide clear one-click recovery inside an `<OrigamiFoldCard>` panel whenever filters return zero paper models (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair pure-CSS dog-ear cards with semantic crease lines and AA-calibrated stamp tokens
<OrigamiFoldCard accent="vermilion" elevated>
  <OrigamiStampBadge tone="vermilion">M · 180°</OrigamiStampBadge>
  <p className="org-mono text-xs text-[var(--org-ink-muted)]">240gsm Cotton · 1:1 Square</p>
  <OrigamiCreaseDivider kind="valley" label="V · 90°" />
</OrigamiFoldCard>

// DON'T: Use bubbly glassmorphism pills or hardcode low-contrast red text on cream cardstock
<div className="rounded-3xl bg-white/40 backdrop-blur-xl">
  <span className="text-[#ff8a80]">Washed-out coral on paper</span>
</div>
```

- **Do** keep all copy in-world to _Oru Paper Lab_ (grammage gsm, bone-folder scoring, mountain/valley creases, cotton & kozo sheets).
- **Don't** mix neon gradients, rounded pill SaaS chrome, or external raster paper textures into the layout.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap each view root in `<div className="org-root min-h-full w-full overflow-x-hidden">` so cardstock surfaces and `.dark` kraft tokens cascade cleanly.
- Load `Space Grotesk`, `DM Sans`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Always apply `min-w-0` to every flex/grid child and keep top-right dog-ear padding (`pr-7`) clear of the `22px` folded corner triangle so labels never collide at `390px`.
- Always validate member pass forms before changing signed-in state (see `examples/auth-and-settings.tsx` email, `ORU-*` pass code, and passphrase checks).
