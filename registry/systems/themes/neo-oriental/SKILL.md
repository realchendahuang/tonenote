# Neo-Oriental Zen / Song Dynasty Minimalism — AI Execution Skill (`neo-oriental`)

Apply this protocol whenever designing contemplative East-Asian editorial apps, ceramic/craft archives, tea-house exhibitions, or cultural monograph readers grounded in **Song Dynasty restraint and wabi-sabi quietude (`neo-oriental`)**.

---

## 1. Verified Token Quick-Reference (`tokens.css`)

Import `tokens.css` once at your app root and reference `--zen-*` tokens exclusively so Light (**Xuan Paper**) and Dark (**Inkstone**) switch cleanly:

| Semantic Token                           | Light (`:root` Xuan Paper)                 | Dark (`.dark` Inkstone)           | Role                                                                |
| :--------------------------------------- | :----------------------------------------- | :-------------------------------- | :------------------------------------------------------------------ |
| `--zen-bg` / `--zen-bg-silk`             | `#f4f1ea` / `#ece7dc`                      | `#131412` / `#1d1f1c`             | Primary Xuan paper canvas (`.zen-paper`) & silk rails (`.zen-silk`) |
| `--zen-bg-card` / `--zen-bg-inset`       | `#f8f5ef` / `#e5dfd2`                      | `#171916` / `#0d0e0c`             | Framed sheets (`.zen-card`, `.zen-lattice-frame`) & tracks          |
| `--zen-ink` / `--zen-ink-secondary`      | `#1e1e1c` / `#43423c`                      | `#ebe6db` / `#c5c0b4`             | Pine ink headings & monograph prose                                 |
| `--zen-ink-wash` / `--zen-ink-faint`     | `#67655e` / `#7d7a70`                      | `#9e998c` / `#787469`             | Captions, provenance metadata & placeholders                        |
| `--zen-celadon` / `--zen-celadon-ink`    | `#63827a` / `#3e5b53`                      | `#7ea399` / `#9cc0b6`             | Ru-ware glaze rule, progress bars & active tags                     |
| `--zen-seal` / `--zen-seal-fill`         | `#b5382a` / `#b5382a`                      | `#d45042` / `#b83a2c`             | Square cinnabar chop seals & validation alerts                      |
| `--zen-seal-ink` / `--zen-gold-ink`      | `#a23023` / `#7b5f2b`                      | `#ea786c` / `#dcc089`             | High-contrast small cinnabar & muted gold text                      |
| `--zen-rule` / `--zen-rule-strong`       | `rgba(30,30,28,0.14)` / `0.28`             | `rgba(235,230,219,0.13)` / `0.28` | `1px` Song window-lattice hairlines & dividers                      |
| `--zen-dur-breath` / `--zen-ease-breath` | `560ms` / `cubic-bezier(0.22, 1, 0.36, 1)` | same                              | Zero-bounce ink-breath transitions & loader                         |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Build interfaces from the verified exports in `primitives.tsx`:

- **Structure & Epigraphy**: `<ZenLatticeFrame variant="double"|"single"|"corner">`, `<ZenCinnabarSeal relief="yin"|"yang" size="sm"|"md"|"lg">`, `<ZenVerticalIndexRail>`, `<ZenInkDivider>`, `<ZenVesselMark>`, `<ZenSpecimenGlyph>` (6 Song craft SVGs), `<ZenIcon>` (`1.25px` hairline stroke).
- **Controls & Feedback**: `<ZenActionButton variant="ink"|"paper"|"seal"|"ghost" loading>`, `<ZenField label helper error>`, `<ZenBreathLoader label>`.
- **Mandatory 7-State Coverage**:
  1. **Default / Hover / Active**: Hairline borders darken calmly on hover (`240ms–560ms`), `.zen-btn:active` settles `1px` downward without elastic bounce.
  2. **Focus-Visible**: Every button, input, and switch renders a `2px` cinnabar ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]`).
  3. **Disabled**: Apply `disabled:opacity-45 disabled:cursor-not-allowed` with muted pine-ink contrast.
  4. **Loading**: Use `<ZenActionButton loading>` (`aria-busy`) paired with `<ZenBreathLoader>` (`.zen-breath-bar`) for unhurried sync feedback.
  5. **Error**: Validate inputs before submitting; pass `error` to `<ZenField>` so `aria-invalid`, `--zen-seal` border + `--zen-seal-tint` wash, and `role="alert"` (`--zen-seal-ink`) guide correction.
  6. **Empty**: Display calm Xuan-paper guidance framed in `<ZenLatticeFrame variant="single">` with a clear recovery action.

---

## 3. Movement-Specific Do / Don't Code Examples

**DO — Anchor a quiet Xuan paper folio with a single square Cinnabar Seal and validated `<ZenField>`:**

```tsx
<ZenLatticeFrame variant="double" className="space-y-4 p-6">
  <div className="flex items-start justify-between gap-3">
    <h2 style={{ fontFamily: "var(--zen-font-display)" }} className="text-xl text-[var(--zen-ink)]">
      谷雨茶器志
    </h2>
    <ZenCinnabarSeal text="青瓷" relief="yin" size="md" />
  </div>
  <ZenField label="投递邮箱" value={email} onChange={onChange} error={errors.email} />
</ZenLatticeFrame>
```

**DON'T — Never use festive red-gold gradients, stiff legacy Songti, rounded bubble pills, or bouncy springs:**

```tsx
{
  /* FORBIDDEN: kitsch gradient + Songti font + pill button + hardcoded light/dark colors */
}
<button className="rounded-full bg-gradient-to-r from-red-600 to-amber-500 font-serif shadow-xl animate-bounce">
  立即入席
</button>;
```

---

## 4. Host-App Integration & Anti-Breakage Checklist

- [ ] Load `Cormorant Garamond`, `Inter`, `JetBrains Mono`, and `Noto Sans SC`; pair Latin display titles with modern CJK sans (`PingFang SC` / `Noto Sans SC`) — zero legacy system Songti (`SimSun` / `STSong`).
- [ ] Apply `.zen-vertical-rail` only where desktop `md:` vertical writing is safe; it automatically collapses to horizontal flow below `768px` so mobile `390px` stays at **0px horizontal overflow** (always add `min-w-0` on grid/flex children).
- [ ] Keep cinnabar accents scarce (one chop seal or one primary CTA per panel); rely on generous margins (`p-5`–`p-8`) and `1px` lattice rules for hierarchy.
- [ ] Honor `@media (prefers-reduced-motion: reduce)` and keep product copy authentic to tea, ceramics, architecture, and reading — never leak design-system specs (`px`, `ms`, `vertical-rl`) into end-user copy.
