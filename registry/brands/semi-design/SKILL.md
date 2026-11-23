# Semi Design Enterprise System — AI Coding Skill (`semi-design`)

Use this skill to craft dense enterprise B2B consoles, approval workbenches, RBAC admin portals, and multi-skin Design System Management (DSM) apps grounded in **Semi Design's visual architecture**: cool neutral `#ffffff` / `#f9f9f9` surfaces (and stepped `#16161a` / `#232429` / `#2e3038` dark mode), a 4-step translucent fill ladder (`--smi-fill-0` through `--smi-fill-3`), Royal Blue `#0064fa` (`#54a9ff` in dark mode), crisp `3px–6px` control geometry, and scoped multi-skin overrides (`.smi-skin-teal`, `.smi-skin-indigo`).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring components. Consume semantic CSS variables instead of hardcoded colors:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| Canvas / Surface / Elevated | `--smi-bg-canvas` / `--smi-bg-surface` / `--smi-bg-elevated` | `#f9f9f9` / `#ffffff` / `#ffffff` | `#16161a` / `#232429` / `#2e3038` |
| 4-Step Translucent Fills | `--smi-fill-0` / `--smi-fill-1` / `--smi-fill-2` / `--smi-fill-3` | `rgba(46,50,56, 0.05 / 0.08 / 0.105 / 0.13)` | `rgba(255,255,255, 0.06 / 0.10 / 0.14 / 0.19)` |
| Primary Brand / Ink | `--smi-primary` / `--smi-ink-on-primary` | `#0064fa` / `#ffffff` | `#54a9ff` / `#0b1626` |
| Soft Brand Tint | `--smi-primary-soft` / `--smi-primary-border` | `rgba(0,100,250,0.09)` / `rgba(0,100,250,0.34)` | `rgba(84,169,255,0.16)` / `rgba(84,169,255,0.42)` |
| Content Ink (1 / 2 / 3) | `--smi-ink` / `--smi-ink-secondary` / `--smi-ink-muted` | `#1c1f23` / `78%` / `56%` | `#f9f9f9` / `78%` / `56%` |
| Status Palette | `--smi-success` / `--smi-warning` / `--smi-danger` | `#00b365` / `#fc8800` / `#f93920` | `#3dd68c` / `#ffae42` / `#ff6b57` |
| Crisp Radii | `--smi-radius-xs` / `--smi-radius-sm` / `--smi-radius-md` / `--smi-radius-lg` | `3px` / `4px` / `6px` / `8px` | same |
| Motion | `--smi-dur-fast` (`120ms`), `--smi-dur-base` (`180ms`), `--smi-dur-drawer` (`220ms`) | `--smi-ease-standard` & `--smi-ease-drawer` | same |

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read first | Key primitives & patterns |
| :--- | :--- | :--- |
| Enterprise controls, 7-state boundaries, multi-skin lab | `primitives.tsx` | `<SemiButton variant="primary \| secondary \| tertiary \| outline \| danger" loading>`, `<SemiTextField error>`, `<SemiTag>`, `<SemiCheckbox>`, `<SemiSwitch>`, `<SemiSpinner>`, `<SemiSkeleton>`, `<SemiCard>` |
| B2B platform overview & skin preview | `examples/landing.tsx` | Cool neutral overview hero, live 3-skin DSM switcher (`Default` / `Feishu Teal` / `Studio Indigo`), translucent fill ladder probe, and modular KPI cards |
| Dense enterprise table & workflow drawer | `examples/workspace.tsx` | Bulk-selectable dense data table, contextual bulk action bar, multi-tag filters + search, empty-state reset recovery, and slide-over approval drawer |
| Multi-skin token studio & handoff review | `examples/content-or-chat.tsx` | Live CSS token swatch readout across 3 DSM skins, component density preview, and engineering sign-off discussion thread |
| Enterprise SSO auth & RBAC policy settings | `examples/auth-and-settings.tsx` | Validated tenant domain + corporate email sign-in with inline alerts, granular RBAC toggle matrix, and audit policy controls |

---

## Step 3: Interactive States & Enterprise Boundaries

1. **Keyboard Focus**: Every button, checkbox, filter chip, input, and switch MUST render a crisp focus halo via `--smi-border-focus` and `--smi-shadow-focus`.
2. **Translucent Fill Progression**: Step interactive controls cleanly across `--smi-fill-0` (resting well / table hover) -> `--smi-fill-1` (filled control) -> `--smi-fill-2` (hover) -> `--smi-fill-3` (active press) so surfaces compose automatically over both `#ffffff` and `#232429`.
3. **Loading & Async Feedback**: Show `<SemiButton loading>` with embedded `<SemiSpinner>` during batch approvals or tenant SSO lookups, and `<SemiSkeleton>` while tables hydrate.
4. **Validation & Empty States**: Apply `.smi-input-error`, `aria-invalid="true"`, and `role="alert"` in `--smi-danger-ink` for invalid forms; always provide a one-click filter reset action when table filters return zero rows.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use translucent neutral fills (`--smi-fill-0`..`--smi-fill-3`) and crisp `3px–6px` radii (`--smi-radius-xs`, `--smi-radius-sm`, `--smi-radius-md`):
  ```tsx
  <SemiButton variant="primary" size="sm">Approve Selected</SemiButton>
  ```
- **DON'T** inflate enterprise controls into `24px` consumer pills or drop heavy fuzzy shadows on every table row:
  ```tsx
  {/* BAD: consumer pill bloat breaks dense B2B scanline rhythm */}
  <button className="rounded-full shadow-xl px-8 py-4">Approve</button>
  ```
- **DO** switch multi-skin themes purely by toggling `.smi-skin-teal` or `.smi-skin-indigo` on a container so every child token updates automatically.
- **DON'T** hardcode raw hex fills inside table rows or forget `--smi-ink-on-primary` contrast when switching into `.dark` (`#54a9ff` requires dark `#0b1626` ink, not pure white).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, data-fetching layer, and existing state containers.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs so dense Chinese and English table columns share crisp vertical metrics.
- Keep all brand marks clean-room (`OrbitMark` or host enterprise emblem — zero ByteDance or Semi trademarks).
- Verify Light (`:root`), Dark (`.dark`), all 3 skins, `390px` responsive overflow safety (`min-w-0`), empty table recovery, and form validation alerts before shipping.
