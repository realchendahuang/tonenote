# Art Deco Luxury / 1920s Geometric Grandeur — AI Execution Skill (`art-deco`)

Apply this protocol whenever generating grand hospitality sites, theater box-office booking flows, haute horlogerie ateliers, or concierge ledgers rooted in **1920s Art Deco architectural geometry (`art-deco`)**.

---

## 1. Verified Token Quick-Reference (`tokens.css`)

Import `tokens.css` once at your app root. Use `--dco-*` variables exclusively — never hardcode Tailwind hex classes like `text-[#f4eedd]` or `border-[#d4af37]` in TSX; use the `--dco-on-emerald-*` tokens on deep Chrysler Emerald panels:

| Semantic Token                                   | Dark (`.dark` Default Salon)                 | Light (`:root` Grand Ballroom) | Role                                                               |
| :----------------------------------------------- | :------------------------------------------- | :----------------------------- | :----------------------------------------------------------------- |
| `--dco-bg` / `--dco-surface`                     | `#0d0f12` / `#141b1a`                        | `#f6f1e4` / `#fbf8f0`          | Canvas backdrop (`.dco-canvas`) & framed cards                     |
| `--dco-surface-alt` / `--dco-emerald`            | `#1a2422` / `#09221d`                        | `#ebe2ce` / `#09221d`          | Recessed wells & signature Chrysler Emerald plaques                |
| `--dco-ink` / `--dco-ink-secondary`              | `#f4eedd` / `#cfc6b2`                        | `#121413` / `#393c38`          | Primary headlines & concierge prose                                |
| `--dco-gold` / `--dco-gold-ink`                  | `#d4af37` / `#e8c968`                        | `#9a731c` / `#7a580e`          | Structural double-line rules & WCAG AA+ small gold text            |
| `--dco-on-gold` / `--dco-foil-gradient`          | `#0d0f12` / brushed foil                     | `#121413` / brushed foil       | High-contrast ink locked onto `.dco-gold-foil` CTA plaques         |
| `--dco-on-emerald` / `--dco-on-emerald-gold-ink` | `#f4eedd` / `#e8c968`                        | `#f4eedd` / `#e8c968`          | Crisp ivory & champagne gold on `.dco-emerald-panel` in both modes |
| `--dco-danger` / `--dco-danger-ink`              | `#e06c6c` / `#f49797`                        | `#a62b2b` / `#8f1f1f`          | Form validation borders & `role="alert"` messages                  |
| `--dco-dur-curtain` / `--dco-ease-curtain`       | `480ms` / `cubic-bezier(0.25, 0.8, 0.25, 1)` | same                           | Stately curtain reveal & diamond switch detent (`240ms`)           |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Compose layouts from the verified exports in `primitives.tsx`:

- **Architectural Framing**: `<DcoFrame variant="stepped"|"chamfered"|"arch" surface="velvet"|"emerald"|"alt" sunburst>`, `<DcoSunburst>`, `<DcoDivider tone="default"|"emerald">`, `<DcoMark>`, `<DcoEmblem>` (6 symmetrical crests), `<DcoIcon>` (`1.25px` stroke).
- **Controls & Feedback**: `<DcoButton variant="foil"|"outline"|"emerald"|"ghost" loading>`, `<DcoBadge tone="foil"|"outline"|"emerald">`, `<DcoInput label helper error>`, `<DcoSwitch>`, `<DcoLoadingBar>`.
- **Mandatory 7-State Coverage**:
  1. **Default / Hover / Active**: Primary `.dco-gold-foil` plaques shift metallic sheen on hover (`720ms`) and compress subtly (`scale(0.985)`) on `:active` without spring bounce.
  2. **Focus-Visible**: Every interactive button, input, and switch combines `.dco-focusable` with `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]`.
  3. **Disabled**: Apply `disabled:opacity-50 disabled:cursor-not-allowed` with zero sheen/hover shift.
  4. **Loading**: Use `<DcoButton loading>` (`aria-busy` + twin pulsing diamond pips) paired with `<DcoLoadingBar>` (`.dco-sheen-active`).
  5. **Error**: Validate booking and patron forms before submit; pass `error` to `<DcoInput>` to activate `aria-invalid`, `--dco-danger` border, `--dco-danger-bg` wash, and `role="alert"` (`--dco-danger-ink`).
  6. **Empty**: Show calm symmetrical empty copy framed inside `<DcoFrame>` with a clear concierge action.

---

## 3. Movement-Specific Do / Don't Code Examples

**DO — Use semantic `--dco-on-emerald-*` tokens on emerald panels and 45° chamfered gold plaques:**

```tsx
<DcoFrame variant="chamfered" surface="emerald" sunburst eyebrow="GRAND LOGE">
  <h2
    style={{ fontFamily: "var(--dco-font-display)" }}
    className="text-2xl text-[var(--dco-on-emerald)]"
  >
    AUTUMN OPERA PREMIERE
  </h2>
  <DcoInput label="CONCIERGE EMAIL" value={email} onChange={onChange} error={errors.email} />
  <DcoButton variant="foil" loading={saving}>
    CONFIRM BOX
  </DcoButton>
</DcoFrame>
```

**DON'T — Never use pale gold small text on Light Cream, bubbly pill buttons, or hardcoded hexes:**

```tsx
{
  /* FORBIDDEN: low-contrast yellow on cream + rounded-full pill + hardcoded dark hex */
}
<button className="rounded-full bg-[#09221d] text-[#d4af37] animate-bounce">Book Now</button>;
```

---

## 4. Host-App Integration & Anti-Breakage Checklist

- [ ] Load `Cinzel`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC`; never emit bare `serif` on Chinese headings (prevents Songti fallback).
- [ ] Keep `<DcoSunburst />` inside `relative overflow-hidden` containers and add `min-w-0` on all flex/grid children for **0px horizontal overflow at 390px**.
- [ ] Keep 75%+ of the viewport calm Velvet Slate / Ballroom Cream / Chrysler Emerald so `.dco-gold-foil` buttons and double-line borders feel architectural rather than noisy.
- [ ] Respect `@media (prefers-reduced-motion: reduce)` and keep product copy strictly domain-authentic (theater boxes, hospitality, horology) — never expose design-system jargon (`480ms`, `px`, `WCAG`) in end-user copy.
