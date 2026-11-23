# Arco Design Enterprise System — AI Coding Skill (`arco-design`)

Use this skill to craft high-density enterprise dashboards, creator distribution platforms, Pro data tables, and bilingual CJK/Latin SaaS consoles grounded in **Arco Design's CSS token architecture**: sharp geometric Arco Blue (`#165DFF` Light / `#6AA1FF` Dark), ultra-crisp `2px–4px` radii (`--arc-radius-xs`, `--arc-radius-sm`), the `#F7F8FA` / `#FFFFFF` / `#F2F3F5` (`#17171A` / `#232324` / `#2A2A2B` dark) neutral gray ladder, and taut `cubic-bezier(0.34, 0.69, 0.1, 1)` motion.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--arc-*` CSS variables exclusively:

| Role                        | CSS Token (`tokens.css`)                                          | Light (`:root`)                               | Dark (`.dark`)                    |
| :-------------------------- | :---------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated | `--arc-bg-canvas` / `--arc-bg-surface` / `--arc-bg-elevated`      | `#f7f8fa` / `#ffffff` / `#ffffff`             | `#17171a` / `#232324` / `#2a2a2b` |
| 4-Step Neutral Fills        | `--arc-fill-1` / `--arc-fill-2` / `--arc-fill-3` / `--arc-fill-4` | `#f7f8fa` / `#f2f3f5` / `#e5e6eb` / `#c9cdd4` | `rgba(255,255,255, 0.04..0.16)`   |
| Arco Blue & Ink             | `--arc-primary` / `--arc-ink-on-primary`                          | `#165dff` / `#ffffff`                         | `#6aa1ff` / `#09152e`             |
| Soft Blue Tint              | `--arc-primary-soft` / `--arc-primary-ink-soft`                   | `#e8f3ff` / `#124ce0`                         | `#162542` / `#86b4ff`             |
| Neutral Ink Ladder          | `--arc-ink` / `--arc-ink-secondary` / `--arc-ink-muted`           | `#1d2129` / `#4e5969` / `#556072`             | `#f2f3f5` / `#c9cdd4` / `#a3a9b5` |
| Semantic Status Inks        | `--arc-success-ink` / `--arc-warning-ink` / `--arc-danger-ink`    | `#006e26` / `#994600` / `#c71d1d`             | `#5edb7d` / `#ffb65c` / `#ff8f8f` |
| Crisp Radii                 | `--arc-radius-xs` / `--arc-radius-sm` / `--arc-radius-md`         | `2px` / `4px` / `6px`                         | same                              |
| Motion Curve                | `--arc-dur-fast` (`120ms`), `--arc-dur-drawer` (`220ms`)          | `--arc-ease-standard`                         | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                         |
| :---------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enterprise buttons, 7-state inputs, fill ladder | `primitives.tsx`                 | `<PrismArcMark>`, `<ArcoButton variant="primary \| secondary \| outline \| dashed \| text \| danger" loading>`, `<ArcoTag>`, `<ArcoCard>`, `<ArcoInput error>`, `<ArcoSwitch>`, `<ArcoSpinner>`, `<ArcoSkeleton>` |
| Creator ops portal & density overview           | `examples/landing.tsx`           | `#F7F8FA` workspace canvas, live row-density toggle (`mini \| small \| default`), KPI metric tiles with bar indicators, and service module cards                                                                  |
| Dense Pro table & detail drawer                 | `examples/workspace.tsx`         | Multi-filter query bar, three-tier density switcher, bulk checkbox selection, `overflow-x-auto` data table, empty-state reset, and side inspection panel                                                          |
| Token inspector & release review stream         | `examples/content-or-chat.tsx`   | Interactive token polarity readout, diff/changelog tabs, role-tagged engineering review comments, and real-time reply composer                                                                                    |
| Enterprise SSO & workspace preferences          | `examples/auth-and-settings.tsx` | Dual-tab Password / SSO login with inline error alerts, default table density selector, API token permission switches, and webhook alert controls                                                                 |

---

## Step 3: Interactive States & Polarity Discipline

1. **Dark Primary Contrast Guardrail**: In `.dark`, `--arc-primary` steps up to `#6AA1FF` for crisp visibility over `#232324`, so foreground button text MUST use `--arc-ink-on-primary` (`#09152E`, `7.04:1` AAA) — never pure white.
2. **2px–4px Geometry Consistency**: Keep buttons, inputs, checkboxes, and tags at `2px` (`--arc-radius-xs`) and cards/popovers at `4px` (`--arc-radius-sm`); never inflate enterprise actions into `9999px` consumer pills.
3. **Keyboard Focus & Error States**: Apply `.arc-focus` (`--arc-border-focus` + `--arc-shadow-focus`) on all interactive elements and `.arc-input-error` + `aria-invalid="true"` + `role="alert"` on invalid inputs.
4. **Empty-State Recovery**: Every filtered Pro table must provide a clear zero-result panel with a one-click reset button.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use the 4-step neutral gray ladder (`--arc-fill-1`..`--arc-fill-4`) and crisp `2px` buttons:
  ```tsx
  <ArcoButton variant="primary" size="sm">
    Publish Release
  </ArcoButton>
  ```
- **DON'T** slap giant `24px` rounded corners or drop-shadow bloat onto enterprise forms and tables:
  ```tsx
  {
    /* BAD: consumer bloat breaks Arco's crisp 2px–4px industrial precision */
  }
  <button className="rounded-3xl bg-[#165DFF] shadow-2xl px-8 py-4">Publish</button>;
  ```
- **DO** preserve `tabular-nums` (`.arc-tabular`) across KPI metrics, campaign IDs, and pagination counts.
- **DON'T** embed ByteDance or Arco proprietary logos — use the clean-room `PrismArcMark` or host enterprise emblem.

---

## Step 5: Host Adoption Checklist

- Preserve the host repository's router, API layer, and store bindings while adopting `--arc-*` tokens.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for crisp CJK/Latin alignment.
- Verify Light (`:root`), Dark (`.dark`), `mini/small/default` table densities, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex items), and WCAG AA text contrast before shipping.
