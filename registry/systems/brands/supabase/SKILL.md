# Supabase Postgres Studio Craft — AI Coding Skill (`supabase`)

Use this skill when building developer platforms, database consoles, SQL editors, realtime telemetry feeds, and cloud infrastructure dashboards aligned with **Supabase's official brand & Studio aesthetic** (`#121212` / `#171717` / `#1f1f1f` obsidian canvas, `#2e2e2e` `1px` crisp borders, dual-register `#3ecf8e` / `#006239` Emerald with WCAG AA+ ink, `Circular`→`Manrope` + `Inter` + `Source Code Pro`→`JetBrains Mono` typography, and `200ms` precision easing).

---

## 1. Mandatory Pre-Flight Reading

1. `DESIGN.md` — Three-tier obsidian canvas ladder (`#121212` → `#171717` → `#1f1f1f`), `#2e2e2e` `1px` borders, dual-register Emerald contrast formula (`#091911` on `#3ecf8e`; `#ffffff` on `#006239`/`#047857`), official `Circular` + `Source Code Pro` font mapping, edge states, and Anti-Slop redlines.
2. `tokens.css` — All `--sup-*` Light + Dark tokens, `.sup-root`, `.sup-display`, `.sup-mono`, `.sup-panel`, `.sup-dot-grid`, `.sup-interactive`, `.sup-row-hover`, `.sup-realtime-ring`, and `.sup-skeleton`.

---

## 2. Verified Token Quick-Reference Table

| Role                 | Token / Class                                                      | Dark Mode (Default)                                                             | Light Mode                        | Rule                                                |
| :------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------------------------- |
| Obsidian Ladder      | `--sup-bg` → `--sup-bg-surface` → `--sup-bg-panel`                 | `#121212` → `#171717` → `#1f1f1f`                                               | `#fcfcfc` → `#ffffff` → `#f4f4f5` | Frame panels with `1px solid var(--sup-border)`     |
| Structural Borders   | `--sup-border` / `--sup-border-subtle` / `--sup-border-strong`     | `#2e2e2e` / `#232323` / `#3e3e3e`                                               | `#e4e4e7` / `#ededf0` / `#cfcfd6` | Zero neon outer glows or muddy shadows              |
| Ink Hierarchy        | `--sup-ink` / `--sup-ink-secondary` / `--sup-ink-muted`            | `#fafafa` / `#d4d4d4` / `#a1a1a1`                                               | `#171717` / `#3b3b42` / `#52525b` | All `>= 7.0:1` WCAG AAA                             |
| Bright Emerald CTA   | `--sup-brand` + `--sup-on-brand`                                   | `#3ecf8e` + `#091911`                                                           | `#3ecf8e` + `#091911`             | `9.92:1` AAA — NEVER put white ink on `#3ecf8e`     |
| Studio Deep CTA      | `--sup-brand-deep` + `--sup-on-brand-deep`                         | `#006239` + `#ffffff`                                                           | `#047857` + `#ffffff`             | `>= 5.48:1` AA+ for Studio toolbars                 |
| Emerald Text & Error | `--sup-brand-text` / `--sup-red`                                   | `#3ecf8e` / `#f87171`                                                           | `#036347` / `#b91c1c`             | Use `--sup-brand-text` for green text in Light Mode |
| Typography           | `--sup-font-display` / `--sup-font-sans` / `--sup-font-mono`       | `Manrope` (`Circular` map) / `Inter` / `JetBrains Mono` (`Source Code Pro` map) | Same                              | Always `tabular-nums` on SQL/UUIDs/metrics          |
| Motion & Loading     | `--sup-dur-btn` (`200ms`) / `.sup-realtime-ring` / `.sup-skeleton` | `cubic-bezier(0.22, 1, 0.36, 1)`                                                | Same                              | Zero bounce; honors `prefers-reduced-motion`        |

---

## 3. Progressive Few-Shot Lookup

| When building...                                                                                     | Read first                       | Key patterns & primitives                                                                                                                                                                                                                    |
| :--------------------------------------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surface ladder, dual Emerald buttons, validated inputs, skeletons, RLS badges, SQL blocks, 200ms lab | `primitives.tsx`                 | `<SupabaseButton>` (`emerald` / `studio` / `surface` / `ghost` + `loading`), `<SupabaseInput>`, `<SupabaseSkeleton>`, `<SupabaseRlsBadge>`, `<SupabaseMethodBadge>`, `<SupabaseCodeBlock>`, `<SupabaseSwitch>`, `<SupabaseSegmentedControl>` |
| Platform hero with interactive Postgres/RLS/Edge sandbox & Bento grid                                | `examples/landing.tsx`           | Subtle emerald hero glow, 4-tab live API/SQL/RLS/Realtime sandbox, 6-module architecture Bento grid                                                                                                                                          |
| Postgres Table Editor & runnable SQL query console                                                   | `examples/workspace.tsx`         | Schema sidebar (`public.*`, `auth.*`), interactive Table Editor with row insert & RLS toggle, runnable SQL query grid                                                                                                                        |
| Live Realtime Postgres Changes stream & Edge Function logs                                           | `examples/content-or-chat.tsx`   | Live `Emit INSERT` / `UPDATE` / `Broadcast` emitter, `.sup-realtime-ring`, JSON inspector, filterable Edge logs                                                                                                                              |
| Project API keys, Auth providers, Pooler & validated Studio sign-in                                  | `examples/auth-and-settings.tsx` | Masked `anon` / `service_role` keys with reveal/copy, Supavisor `:6543`/`:5432` switcher, validated `<SupabaseInput>` magic-link sign-in with `loading` state                                                                                |

---

## 4. Seven-State Interaction & Edge-Case Rules

1. **Default**: Flat `1px solid var(--sup-border)` panels over `#121212` → `#171717` → `#1f1f1f` (Light: `#fcfcfc` → `#ffffff` → `#f4f4f5`).
2. **Hover**: `.sup-row-hover` shifts rows cleanly in `120ms` to `var(--sup-bg-hover)`; buttons ease in `200ms` (`--sup-ease-out`).
3. **Active / Pressed**: `.sup-interactive:active:not(:disabled)` settles crisply (`scale(0.985)`) with zero overshoot.
4. **Focus-Visible**: Every button, switch, tab, and `<SupabaseInput>` renders a `2px` `var(--sup-brand)` outline (`outline-offset: 2px`).
5. **Disabled**: `opacity: 0.45`, `cursor: not-allowed`, zero transform feedback.
6. **Loading**: `<SupabaseButton loading>` sets `aria-busy="true"`, locks clicks, and renders an inline `Loader2` spinner; async rows/cards use `<SupabaseSkeleton>` (`.sup-skeleton`).
7. **Error**: `<SupabaseInput error="...">` highlights border with `var(--sup-red)`, sets `aria-invalid="true"`, and renders a `role="alert"` message.

---

## 5. Concrete Do / Don't Code Snippets

### Do — Dual-Register Emerald Contrast + Validated Studio Input

```tsx
<form onSubmit={handleSubmit} className="sup-panel space-y-3 rounded-[10px] p-5">
  <SupabaseInput
    label="Database Host"
    mono
    value={host}
    onChange={(e) => setHost(e.target.value)}
    error={hostError}
  />
  <SupabaseButton variant="emerald" loading={saving} type="submit">
    Save Connection
  </SupabaseButton>
</form>
```

### Don't — White Text on `#3ecf8e` or Horizontal-Scroll Code Overflow

```tsx
// WRONG: #ffffff on #3ecf8e fails WCAG AA (1.97:1), and uncontained <pre> breaks mobile layout
<div className="shadow-[0_0_24px_#3ecf8e]">
  <pre className="whitespace-pre">SELECT * FROM very_long_unwrapped_query...</pre>
  <button className="bg-[#3ecf8e] text-white">Run Query</button>
</div>
```

---

## 6. Host Migration Checklist

- [ ] Load `Manrope`, `Inter`, and `JetBrains Mono` from Google Fonts (open-source stand-ins for official `Circular` + `Inter` + `Source Code Pro`; zero binary font files).
- [ ] Apply `.sup-root` on the root wrapper, `.sup-display` on headings, and `.sup-mono` on SQL, keys, and telemetry.
- [ ] Enforce `--sup-on-brand` (`#091911`) on bright `#3ecf8e` fills and `--sup-brand-text` (`#036347`) for green labels in Light Mode.
- [ ] Use `whitespace-pre-wrap break-words` and `min-w-0` on every SQL/JSON block and grid child.
- [ ] Wire `<SupabaseInput error=...>` (`aria-invalid` + `role="alert"`) and `<SupabaseButton loading>` on all submission flows.
