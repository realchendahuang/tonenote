# Element Plus Enterprise Back-Office System — AI Coding Skill (`element-plus`)

Use this skill to design and build APAC enterprise ERP consoles, tree-filtered CRUD administration tables, structured approval workflows, and multi-density back-office forms grounded in **Element Plus's CSS custom property architecture (`element-plus/element-plus`, MIT)**: signature `#409EFF` Element Blue signals paired with WCAG 2.1 AA calibrated fills (`#1A6FD1` Light / `#409EFF` Dark with `#081829` ink), clean `#F5F7FA` / `#FFFFFF` (`#0A0A0A` / `#141414` / `#1D1E1F` Dark) neutral surfaces, `4px` rounded controls, and classic light-tint bordered status tags.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--elp-*` custom properties consistently:

| Role                        | CSS Token (`tokens.css`)                                       | Light (`:root`)                   | Dark (`.dark`)                    |
| :-------------------------- | :------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Page / Card / Overlay       | `--elp-bg-page` / `--elp-bg` / `--elp-bg-overlay`              | `#f5f7fa` / `#ffffff` / `#ffffff` | `#0a0a0a` / `#141414` / `#1d1e1f` |
| Table Header & Fill         | `--elp-bg-fill` / `--elp-bg-hover`                             | `#f0f2f5` / `#e6e9ef`             | `#262727` / `#2f3032`             |
| Brand Signal & Primary Fill | `--elp-brand-signal` / `--elp-primary`                         | `#409eff` / `#1a6fd1`             | `#409eff` / `#409eff`             |
| On-Primary & Inline Blue    | `--elp-on-primary` / `--elp-primary-ink`                       | `#ffffff` / `#1868c7`             | `#081829` / `#66b1ff`             |
| Soft Primary Tint & Border  | `--elp-primary-soft` / `--elp-primary-border`                  | `#ecf5ff` / `#b3d8ff`             | `#182636` / `#2a598a`             |
| Neutral Ink Ladder          | `--elp-ink` / `--elp-ink-regular` / `--elp-ink-muted`          | `#303133` / `#4d5054` / `#595d64` | `#e5eaf3` / `#cfd3dc` / `#a3a6ad` |
| Borders & Hairlines         | `--elp-border` / `--elp-border-lighter`                        | `#dcdfe6` / `#ebeef5`             | `#4c4d4f` / `#363637`             |
| Semantic Light-Tint Inks    | `--elp-success-ink` / `--elp-warning-ink` / `--elp-danger-ink` | `#216e16` / `#8a4f00` / `#b82929` | `#85d65c` / `#f0b960` / `#ff8f8f` |
| Control Radii & Heights     | `--elp-radius-sm` / `--elp-control-sm` / `--elp-control-md`    | `4px` / `28px` / `32px`           | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                        | Read first                       | Key primitives & patterns                                                                                                                                                                                                                            |
| :-------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4px controls, tags, alerts & pagination | `primitives.tsx`                 | `<QingzhouMark>`, `<ElpButton variant="primary \| default \| plain \| dashed \| text \| danger" loading>`, `<ElpTag effect="light \| plain \| dark">`, `<ElpCard>`, `<ElpInput error>`, `<ElpSwitch>`, `<ElpAlert>`, `<ElpSpinner>`, `<ElpSkeleton>` |
| Enterprise back-office overview portal  | `examples/landing.tsx`           | `#F5F7FA` canvas framing `#FFFFFF` 4px cards, interactive business-unit switcher, `.elp-tabular` KPI tiles, SLA progress bars, and audit quick-actions                                                                                               |
| Tree-filtered CRUD management table     | `examples/workspace.tsx`         | Collapsible department/region tree filter sidebar synced with searchable `overflow-x-auto` CRUD table, light-tint semantic tags, row inspector, batch status toggles, and pagination                                                                 |
| Structured Descriptions & approval flow | `examples/content-or-chat.tsx`   | Classic bordered key-value Descriptions metadata grid, multi-stage approval Stepper timeline, live approve/return decision controls, and audit log                                                                                                   |
| Tenant auth, RBAC & form density        | `examples/auth-and-settings.tsx` | Validated enterprise form with inline required asterisks and `role="alert"` error banners, `28px`/`32px`/`40px` form density selector, and audit switches                                                                                            |

---

## Step 3: Interactive States & Enterprise Discipline

1. **Accessible Element Blue Polarity**: Reserve `--elp-brand-signal` (`#409EFF`) for decorative indicators, focus rings, tree active bars, progress fills, and Dark-mode solid buttons (paired with `--elp-on-primary` `#081829` at `6.44:1` AA+). In Light mode, route solid button backgrounds to `--elp-primary` (`#1A6FD1` + `#FFFFFF` = `4.95:1`) and inline links/plain tags to `--elp-primary-ink` (`#1868C7` = `5.46:1` on white).
2. **4px Uniform Control Grammar**: Keep buttons, inputs, select triggers, status tags, and table wrappers snapped to `--elp-radius-sm` (`4px`) so dense forms and tables align vertically without rounded-pill bloat.
3. **Structured Light-Tint Tags**: Classic Element Plus tags pair a soft tinted surface (`--elp-success-soft`, `--elp-warning-soft`, `--elp-danger-soft`, `--elp-primary-soft`) with a matching `1px` border token and a calibrated `>= 4.96:1` ink token.
4. **Full Keyboard & Error Coverage**: Apply `.elp-focus` on all interactive controls, `.elp-input-error` (`aria-invalid="true"` + `role="alert"`) on invalid fields, and `overflow-x-auto` wrappers around every multi-column CRUD table.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `#F5F7FA` (`--elp-bg-page`) with `#FFFFFF` (`--elp-bg`) `4px` cards, `#DCDFE6` (`--elp-border`) outlines, and AA-calibrated `--elp-primary` fills:
  ```tsx
  <ElpButton variant="primary" size="md">
    Approve Purchase Order
  </ElpButton>
  ```
- **DON'T** put pure white text directly on `#409EFF` (`2.79:1` WCAG failure) or replace Element Plus's structured `4px` enterprise layout with pill buttons and heavy neon drop shadows:
  ```tsx
  {
    /* BAD: failing WCAG contrast on #409EFF and non-enterprise pill styling */
  }
  <button className="rounded-full bg-[#409EFF] text-white shadow-xl">Submit</button>;
  ```
- **DO** use `.elp-tabular` on order amounts, inventory counts, pagination totals, and SKU identifiers.
- **DON'T** use upstream Element Plus or Ele.me trademarks — always render clean-room `<QingzhouMark>` or the host application's emblem.

---

## Step 5: Host Adoption Checklist

- Keep host application routes, Vuex/Pinia/React store logic, and API payloads untouched; wire `--elp-*` tokens cleanly into your stylesheet layer.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` via `brand.json` font URLs so Chinese enterprise tables and English SKU headers share a uniform baseline.
- Verify Light (`:root`), Dark (`.dark`), tree + CRUD table usability at `390px` (`overflow-x-auto`, `min-w-0`, zero horizontal clipping), and WCAG 2.1 AA contrast across all states.
