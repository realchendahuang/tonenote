# Dark Academia / Scholarly Archive — AI Execution Skill (`dark-academia`)

Apply this protocol whenever designing collegiate library portals, ruled index-card catalogs, annotated manuscript reading rooms, or research lending desks grounded in **classical university archive craft (`dark-academia`)**.

---

## 1. Verified Token Quick-Reference (`tokens.css`)

Import `tokens.css` once at your app root and reference `--aca-*` tokens exclusively so Dark (**Oxford Espresso**) and Light (**Vellum Library**) preserve WCAG AA+ contrast:

| Semantic Token                         | Dark (`.dark` Default Espresso)            | Light (`:root` Vellum Library) | Role                                                           |
| :------------------------------------- | :----------------------------------------- | :----------------------------- | :------------------------------------------------------------- |
| `--aca-bg` / `--aca-bg-surface`        | `#16120f` / `#211b16`                      | `#f4ede0` / `#e9dfc9`          | Reading-room canvas (`.aca-root`) & drawer rail                |
| `--aca-bg-elevated` / `--aca-bg-pine`  | `#2a221c` / `#1b3022`                      | `#fbf7ef` / `#1b3022`          | Index cards (`.aca-ruled-card`) & collegiate `.aca-pine-panel` |
| `--aca-ink` / `--aca-ink-secondary`    | `#ece2ce` / `#d2c5ad`                      | `#231a14` / `#3e3026`          | Headings & annotated scholarly prose                           |
| `--aca-ink-muted`                      | `#a89982`                                  | `#5c4b3c`                      | Shelf metadata, call numbers & captions                        |
| `--aca-brass` / `--aca-brass-text`     | `#c9a25e` / `#d6b270`                      | `#9a732a` / `#63460c`          | Folio borders & AA+ Roman numeral labels                       |
| `--aca-brass-fill` / `--aca-on-brass`  | `#c9a25e` / `#16120f`                      | `#7a5a18` / `#fbf7ef`          | Primary brass action fills & button ink                        |
| `--aca-oxblood` / `--aca-oxblood-text` | `#8e2c2c` / `#e07b72`                      | `#7a2323` / `#7a2323`          | Citation badges, rubric notes & validation errors              |
| `--aca-rule` / `--aca-rule-strong`     | `#3b3026` / `#63513e`                      | `#c9bca3` / `#8c7a5f`          | Ledger dividers & `.aca-folio-frame` borders                   |
| `--aca-ease-folio` / `--aca-dur-folio` | `cubic-bezier(0.22, 1, 0.36, 1)` / `480ms` | same                           | Zero-bounce folio settle & shelf loading sweep                 |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Compose layouts from the verified exports in `primitives.tsx`:

- **Catalog & Manuscript Elements**: `<AcademiaIndexCard>` (`.aca-ruled-card` + crimson margin + brass rod-punch), `<AcademiaOrnamentalRule>`, `<AcademiaFootnoteRef>`, `<AcademiaFolioPlate>` (6 copperplate SVGs), `<AcademiaCrestMark>`, `<AcademiaIcon>` (`1.4px` nib stroke).
- **Controls & Feedback**: `<AcademiaButton variant="brass"|"pine"|"oxblood"|"vellum"|"footnote" loading>`, `<AcademiaRomanTabs>`, `<AcademiaBadge>`, `<AcademiaBrassToggle>`, `<AcademiaField label helper error>`, `<AcademiaLoadingBar label>`.
- **Mandatory 7-State Coverage**:
  1. **Default / Hover / Active**: Calm leather-bound opacity & brass-border response (`200ms–360ms` via `.aca-transition`) with strictly zero spring bounce.
  2. **Focus-Visible**: Every interactive button, field, and switch renders a `2px` antique brass ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]`).
  3. **Disabled**: Apply `disabled:opacity-45 disabled:cursor-not-allowed` (e.g. non-circulating vault volumes or already-renewed loans).
  4. **Loading**: Use `<AcademiaButton loading>` (`aria-busy`) paired with `<AcademiaLoadingBar>` (`.aca-loading-bar`) during stack retrieval or login checks.
  5. **Error**: Validate borrower IDs, institute emails, and shelf marks before submit; pass `error` to `<AcademiaField>` for `aria-invalid`, `--aca-oxblood` border + `--aca-oxblood-soft` wash, and `role="alert"` (`--aca-oxblood-text`).
  6. **Empty**: Frame empty search drawers or call-slip queues with `.aca-folio-frame` guidance and a quick-reset action.

---

## 3. Movement-Specific Do / Don't Code Examples

**DO — Use `.aca-ruled-card` index cards, Roman tabs, and validated `<AcademiaField>` controls:**

```tsx
<section className="aca-folio-frame bg-[var(--aca-bg-elevated)] p-6">
  <AcademiaOrnamentalRule numeral="BIBLIOTHECA" className="mb-4" />
  <AcademiaField
    label="SHELF CALL NUMBER"
    value={callNo}
    onChange={onChange}
    error={errors.callNo}
  />
  <AcademiaButton variant="brass" loading={submitting}>
    DISPATCH CALL SLIP
  </AcademiaButton>
</section>
```

**DON'T — Never use neon glow pills, bubbly rounded-full catalog cards, or legacy CJK Songti:**

```tsx
{
  /* FORBIDDEN: neon SaaS pill + rounded-3xl shadow + bare font-serif on Chinese UI */
}
<div className="rounded-3xl bg-purple-600 shadow-2xl font-serif animate-bounce">古籍借阅卡片</div>;
```

---

## 4. Host-App Integration & Anti-Breakage Checklist

- [ ] Load `Cormorant Garamond`, `EB Garamond`, `Inter`, `JetBrains Mono`, and `Noto Sans SC`; route Chinese headings and prose cleanly to `PingFang SC` / `Noto Sans SC` (zero stiff legacy Songti).
- [ ] On permanently dark `.aca-pine-panel` surfaces, rely on its scoped bright brass overrides so text stays WCAG AA+ even when the page is in Light Vellum mode.
- [ ] Apply `min-w-0` on every grid/flex child and `overflow-x-hidden` on `.aca-root` for **0px horizontal overflow at 390px**.
- [ ] Honor `@media (prefers-reduced-motion: reduce)` and keep product copy immersed in real library research, lending, and citation workflows.
