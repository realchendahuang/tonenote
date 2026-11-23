# Nordic Kinfolk — AI Coding Skill (`nordic-kinfolk`)

Use this skill to build **Scandinavian slow-living print magazines, quiet homewares lookbooks, calm daily ritual planners, architectural monograph journals, and tactile subscriber portals** anchored in warm oat linen, hairline rules, muted fjord slate, Nordic sage, and raw clay.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, hairlines, and mineral accents resolve through `:root` (Warm Oat Linen — default) and `.dark` (Smoked Birch & Charcoal Wool):

| Token                 | `:root` (Warm Oat Linen) | `.dark` (Smoked Birch) | Role                                          |
| :-------------------- | :----------------------- | :--------------------- | :-------------------------------------------- |
| `--nrd-bg`            | `#f6f3ee`                | `#161614`              | Primary architectural page canvas             |
| `--nrd-bg-surface`    | `#ede7dd`                | `#21201d`              | Lookbook drawers, ritual trays, archive cards |
| `--nrd-bg-elevated`   | `#fcfbf8`                | `#2a2925`              | Unbleached paper cards & subscriber forms     |
| `--nrd-bg-tint`       | `#e6dfd3`                | `#32302b`              | Subtle hover & woven section washes           |
| `--nrd-ink`           | `#24211c`                | `#f2eee7`              | Editorial serif headings & primary body       |
| `--nrd-ink-secondary` | `#47423b`                | `#cdc6bb`              | Long-form prose & craft descriptions          |
| `--nrd-ink-muted`     | `#5f584e`                | `#a69f93`              | Folio index codes & quiet captions            |
| `--nrd-rule`          | `#d9d1c5`                | `#35332e`              | Primary `1px` architectural hairline dividers |
| `--nrd-slate`         | `#4a5560`                | `#7c8d9e`              | Muted fjord slate CTA fill & accents          |
| `--nrd-slate-text`    | `#3a444f`                | `#a9b9c8`              | AA-calibrated fjord slate text on surface     |
| `--nrd-sage`          | `#546b5c`                | `#7a9985`              | Nordic sage botanical fill & ritual badge     |
| `--nrd-sage-text`     | `#3b5143`                | `#a3c0ad`              | AA-calibrated sage text on surface            |
| `--nrd-clay`          | `#8c6249`                | `#ba8b6f`              | Raw stoneware clay accent & highlight rule    |
| `--nrd-clay-text`     | `#704a34`                | `#d8af96`              | AA-calibrated raw clay label copy             |
| `--nrd-error`         | `#9c3d30`                | `#d97567`              | Form validation border & alert marker         |
| `--nrd-error-text`    | `#852f23`                | `#eba094`              | Accessible form error copy (`role="alert"`)   |
| `--nrd-dur-settle`    | `480ms`                  | `480ms`                | Calm sheet settle (`--nrd-ease-calm`)         |

Typography: `--nrd-font-serif` (`Cormorant Garamond`), `--nrd-font-ui` (`DM Sans` + `Inter` + `Noto Sans SC`), `--nrd-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.nrd-root`, `.nrd-linen-weave`, `.nrd-serif`, `.nrd-mono`, `.nrd-hairline`, `.nrd-transition`, `.nrd-linen-settle`, `.nrd-breath-pulse`, `.nrd-ring-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<NrdEmblem>`, `<NrdIcon>`, `<NrdLoader>`, `<NrdButton>`, `<NrdInput>`, `<NrdBadge>`, `<NrdToggle>`, `<NrdTabs>`, `<NrdDivider>`, `<NrdEditorialPlate>`.

1. **Default / Hover / Active**: Crisp `2px`–`4px` linen corners (`--nrd-radius-sm`, `--nrd-radius-md`), hairline `1px` borders, and damped transitions via `.nrd-transition`. Avoid drop-shadow stacks or glossy gradients.
2. **Focus-Visible**: Every button, tab, toggle, input, and selectable ritual row uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<NrdButton>` and `<NrdInput>`.
4. **Loading**: Pass `loading` to `<NrdButton>` (sets `aria-busy` and displays `<NrdLoader size="xs" />`), or render `<NrdLoader label="..." />` for slow-living archival saves. Respects `prefers-reduced-motion`.
5. **Error**: `<NrdInput error="..." />` switches border to `var(--nrd-error)`, sets `aria-invalid={true}`, and announces an inline `role="alert"` message in `var(--nrd-error-text)`.
6. **Empty**: Display a serene hairline-framed `--nrd-bg-elevated` card with a clear reset action when ritual or catalog filters return zero entries (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pair generous architectural padding, 1px hairline rules, and calibrated mineral ink tokens
<article className="min-w-0 border-t border-[var(--nrd-rule)] pt-8">
  <span className="nrd-mono text-[11px] tracking-[0.18em] uppercase text-[var(--nrd-clay-text)]">
    NO. 14 · AUTUMN CLAY
  </span>
  <h2 className="nrd-serif mt-3 text-3xl font-normal text-[var(--nrd-ink)]">
    Quiet Geometry in Morning Light
  </h2>
</article>

// DON'T: Crowd cards with neon pills, harsh pure-white #ffffff flashes, or bouncy springs
<div className="rounded-3xl bg-white shadow-2xl animate-bounce p-2">
  <span className="text-[#8c6249]">Unchecked contrast & noisy chrome</span>
</div>
```

- **Do** keep all copy grounded in the clean-room _Fjord & Linen_ world (seasonal print issues, stoneware vessels, oat linen, birch tables, morning tea rituals).
- **Don't** hardcode raw hex values inside React views (use `--nrd-*` tokens everywhere outside `cover.tsx`), and never crowd vertical rhythm with cluttered toolbars.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden">`.
- Load `Cormorant Garamond`, `DM Sans`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Apply `min-w-0` on every grid and flex child so generous editorial layouts collapse gracefully down to `390px` mobile viewports with zero horizontal overflow.
- Validate subscriber inputs before completing sign-in transitions (see `examples/auth-and-settings.tsx` email, `FL-####` bookplate ID, and passphrase checks).
