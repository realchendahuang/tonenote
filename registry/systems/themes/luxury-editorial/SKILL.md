# Luxury Print Editorial / High-Fashion Broadsheet — AI Execution Skill (`luxury-editorial`)

Apply this protocol whenever generating couture quarterly magazines, architectural monographs, exhibition lookbooks, or subscriber dispatch desks grounded in **museum-grade print editorial craft (`luxury-editorial`)**.

---

## 1. Verified Token Quick-Reference (`tokens.css`)

Import `tokens.css` once at your app root and use `--lux-*` tokens exclusively across Light (**Archival Warm Ivory**) and Dark (**Velvet Noir**):

| Semantic Token                             | Light (`:root` Archival Ivory)                                            | Dark (`.dark` Velvet Noir) | Role                                                                   |
| :----------------------------------------- | :------------------------------------------------------------------------ | :------------------------- | :--------------------------------------------------------------------- |
| `--lux-bg` / `--lux-bg-surface`            | `#faf8f4` / `#f2eee6`                                                     | `#0d0d0c` / `#151412`      | Primary paper canvas (`.lux-root`) & framed wells                      |
| `--lux-bg-elevated`                        | `#ffffff`                                                                 | `#1c1a17`                  | Broadsheet panels & subscriber forms                                   |
| `--lux-ink` / `--lux-ink-secondary`        | `#111111` / `#383530`                                                     | `#f4f1ea` / `#cdc7bc`      | Obsidian headlines & long-form essay prose                             |
| `--lux-ink-muted`                          | `#6c6860`                                                                 | `#9a9488`                  | Italic plate captions, kickers & footnotes                             |
| `--lux-rule` / `--lux-rule-subtle`         | `#111111` / `#d6cfc2`                                                     | `#f4f1ea` / `#332f29`      | Broadsheet double-rule mastheads & `1px` column dividers               |
| `--lux-gold` / `--lux-gold-text`           | `#a88950` / `#7c6230`                                                     | `#c9ab70` / `#d7be89`      | Restrained champagne hairlines & small-caps tags (`<= 2%` area)        |
| `--lux-bordeaux` / `--lux-bordeaux-text`   | `#7a1f2b` / `#7a1f2b`                                                     | `#9e2a3a` / `#e47c88`      | Edition seals, footnote indices & validation error copy (`<= 1%` area) |
| `--lux-radius-none` / `--lux-radius-razor` | `0px` / `2px`                                                             | `0px` / `2px`              | Strictly razor corners with `--lux-shadow: none`                       |
| `--lux-ease-velvet` / `--lux-ease-silk`    | `cubic-bezier(0.22, 1, 0.36, 1)` / `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | same                       | Slow `520ms` editorial fade & silk loading rule                        |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Build interfaces from the verified exports in `primitives.tsx`:

- **Broadsheet Anatomy**: `<LuxuryDoubleRule variant="classic"|"gold"|"inverted">`, `<LuxuryDropCap variant="classical"|"framed"|"gold-rule">`, `<LuxuryPullQuote>`, `<LuxuryEditorialPlate>` (6 copperplate SVGs), `<LuxuryCrestMark>`, `<LuxuryIcon>` (`1.25px` stroke).
- **Controls & Feedback**: `<LuxuryButton variant="obsidian"|"bordeaux"|"outline"|"hairline" loading>`, `<LuxurySegmentedRail>`, `<LuxuryRuleToggle>`, `<LuxurySmallCapsTag>`, `<LuxuryField label helper error>`, `<LuxuryLoadingRule label>`.
- **Mandatory 7-State Coverage**:
  1. **Default / Hover / Active**: Strictly `box-shadow: none` — hover transitions ink/border calmly (`240ms–520ms` via `.lux-velvet-transition`), never floating cards upward.
  2. **Focus-Visible**: Every button, tab, toggle, and field uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]`.
  3. **Disabled**: Apply `disabled:opacity-45 disabled:cursor-not-allowed` without color-shift hover.
  4. **Loading**: Combine `<LuxuryButton loading>` (`aria-busy`) with `<LuxuryLoadingRule>` (`.lux-loading-bar`) for unhurried sync feedback.
  5. **Error**: Validate subscriber & dispatch forms before submit; pass `error` to `<LuxuryField>` so `aria-invalid`, `--lux-bordeaux` bottom rule + `--lux-bordeaux-soft` wash, and `role="alert"` (`--lux-bordeaux-text`) display clearly.
  6. **Empty**: Frame empty lookbooks or saved folios inside `1px` `--lux-rule-subtle` borders with italic caption guidance.

---

## 3. Movement-Specific Do / Don't Code Examples

**DO — Anchor a broadsheet section with `<LuxuryDoubleRule>`, sharp `0px–2px` borders, and validated `<LuxuryField>`:**

```tsx
<section className="border border-[var(--lux-rule-subtle)] bg-[var(--lux-bg-elevated)] p-6">
  <LuxuryDoubleRule variant="classic" className="mb-5" />
  <LuxuryField label="SUBSCRIBER EMAIL" value={email} onChange={onChange} error={errors.email} />
  <LuxuryButton variant="obsidian" loading={saving}>
    VERIFY SUBSCRIBER
  </LuxuryButton>
</section>
```

**DON'T — Never use drop shadows, rounded SaaS pills, loud color floods, or legacy CJK Songti:**

```tsx
{
  /* FORBIDDEN: drop shadow + rounded-2xl card + neon gradient + bare font-serif on Chinese */
}
<div className="rounded-2xl bg-white shadow-2xl font-serif">高定杂志卡片</div>;
```

---

## 4. Host-App Integration & Anti-Breakage Checklist

- [ ] Load `Cormorant Garamond`, `Playfair Display`, `Inter`, and `Noto Sans SC`; keep CJK prose in modern sans (`PingFang SC` / `Noto Sans SC`) paired with high-contrast Latin serifs.
- [ ] Keep Champagne Gold + Bordeaux combined under `3%` of viewport area so Archival Ivory / Velvet Noir silence carries the page.
- [ ] Put `min-w-0` on every grid/flex child and `overflow-x-hidden` on `.lux-root` so `.lux-multicolumn` collapses cleanly to 1 column at `390px` with **0px horizontal overflow**.
- [ ] Honor `@media (prefers-reduced-motion: reduce)` and write strictly authentic publishing/architecture/couture copy — never expose pixel rules (`3px/1px`, `15PX`) or UI jargon inside articles or subscription flows.
