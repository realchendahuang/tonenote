# Naive UI Precision Enterprise System — AI Coding Skill (`naive-ui`)

Use this skill to craft ultra-crisp APAC enterprise cloud consoles, high-density bilingual CJK/Latin data tables, and Vue 3 `ConfigProvider`-inspired administration workflows grounded in **Naive UI's precision token grammar**: unmistakable emerald-mint (`#18A058` brand accent & `#117D44` AA Light / `#63E2B7` Dark mint), ultra-clean `#FFFFFF` / `#101014` (`#18181C` cards) neutral surfaces, whisper-thin `1px` borders (`#E0E0E6` / `#2D2D33`), restrained `3px` micro-radii (`--nve-radius-sm`), and disciplined `cubic-bezier(0.4, 0, 0.2, 1)` motion.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--nve-*` CSS variables exclusively:

| Role                          | CSS Token (`tokens.css`)                                     | Light (`:root`)                   | Dark (`.dark`)                    |
| :---------------------------- | :----------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated   | `--nve-bg-canvas` / `--nve-bg-surface` / `--nve-bg-elevated` | `#f7f8fa` / `#ffffff` / `#ffffff` | `#101014` / `#18181c` / `#222227` |
| Table Header & Subtle Fill    | `--nve-bg-table-head` / `--nve-bg-subtle` / `--nve-bg-hover` | `#fafafc` / `#f3f4f6` / `#eceef2` | `#1d1d22` / `#202026` / `#2a2a31` |
| Signature Emerald-Mint Accent | `--nve-emerald-bright`                                       | `#18a058`                         | `#63e2b7`                         |
| AA Primary Fill & Ink         | `--nve-primary` / `--nve-ink-on-primary`                     | `#117d44` / `#ffffff`             | `#63e2b7` / `#081c14`             |
| Soft Emerald Wash & Ink       | `--nve-primary-soft` / `--nve-primary-ink-soft`              | `#e8f7ef` / `#0c6b39`             | `#112720` / `#7fe7c4`             |
| Neutral Ink Ladder            | `--nve-ink` / `--nve-ink-secondary` / `--nve-ink-muted`      | `#1f2225` / `#333639` / `#555b63` | `#f2f2f5` / `#c8c9d0` / `#9ea2ad` |
| Whisper-Thin 1px Hairlines    | `--nve-border` / `--nve-divider` / `--nve-border-focus`      | `#e0e0e6` / `#efeff5` / `#18a058` | `#2d2d33` / `#25252b` / `#63e2b7` |
| Semantic Feedback Inks        | `--nve-info-ink` / `--nve-warning-ink` / `--nve-danger-ink`  | `#115cc4` / `#945200` / `#b51f3e` | `#70c0e8` / `#f2c97d` / `#f28b9f` |
| Restrained Micro-Radii        | `--nve-radius-xs` / `--nve-radius-sm` / `--nve-radius-md`    | `2px` / `3px` / `4px`             | same                              |
| Precision Motion              | `--nve-dur-fast` (`120ms`), `--nve-dur-drawer` (`240ms`)     | `--nve-ease-standard`             | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                               | Read first                       | Key primitives & patterns                                                                                                                                                                                                    |
| :--------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4-tier Naive buttons, 3px gauge, forms         | `primitives.tsx`                 | `<QingLianMark>`, `<NaiveButton variant="primary \| secondary \| tertiary \| quaternary \| dashed \| error" loading>`, `<NaiveTag>`, `<NaiveCard>`, `<NaiveInput error>`, `<NaiveSwitch>`, `<NaiveAlert>`, `<NaiveSkeleton>` |
| APAC cloud compute overview                    | `examples/landing.tsx`           | Hairline-bordered emerald hero header, regional cluster filter tabs (`All / Shanghai / Tokyo / Singapore`), tabular compute KPI strip, and node cluster status cards                                                         |
| High-density sortable NDataTable workbench     | `examples/workspace.tsx`         | `compact / medium / large` row densities, sortable utilization/latency column toggle, multi-filter bar, bulk selection bar, `overflow-x-auto` table, empty-state reset, and slide-in node telemetry inspector                |
| ConfigProvider token overrides & SRE log       | `examples/content-or-chat.tsx`   | Interactive `GlobalThemeOverrides` group inspector (`Primary / Surfaces / Borders / Semantic`) with live WCAG contrast badges alongside a bilingual SRE release log thread and comment composer                              |
| Enterprise RBAC auth & ConfigProvider settings | `examples/auth-and-settings.tsx` | Dual-mode Work Email / Access Key sign-in with inline `role="alert"` validation, default table density selector, hairline border mode, CJK punctuation spacing, and audit alert toggles                                      |

---

## Step 3: Interactive States & Polarity Discipline

1. **Dark Mint Contrast Guardrail**: In `.dark`, `--nve-primary` renders in Naive UI's authentic `#63E2B7` mint; foreground button labels MUST always pair with `--nve-ink-on-primary` (`#081C14`, `11.03:1` AAA) — never white text (`1.60:1`).
2. **Light Emerald Contrast Calibration**: Raw `#18A058` (`--nve-emerald-bright`) achieves `3.38:1` against white; reserve it for non-text marks, active borders, status dots, and progress tracks while using `--nve-primary` (`#117D44`, `5.20:1` AA) for solid buttons and inline emerald links.
3. **3px Micro-Radius & 1px Hairline Restraint**: Keep buttons, inputs, tags, cards, and table wrappers at `3px` (`--nve-radius-sm`) framed by `1px` `--nve-border` / `--nve-divider` hairlines rather than thick borders or bloated `16px+` consumer pills.
4. **Focus Illumination & Inline Validation**: Apply `.nve-focus` (`--nve-border-focus` + `--nve-shadow-focus`) to all interactive triggers and `.nve-input-error` + `aria-invalid="true"` + `role="alert"` to invalid inputs.

---

## Step 4: Do / Don't Anti-Examples

- **DO** build clear hierarchy with Naive UI's `primary`, `secondary`, and `tertiary` triggers at `3px` radius:
  ```tsx
  <div className="flex flex-wrap items-center gap-2">
    <NaiveButton variant="primary" size="sm">
      Deploy Cluster
    </NaiveButton>
    <NaiveButton variant="secondary" size="sm">
      Inspect Overrides
    </NaiveButton>
    <NaiveButton variant="tertiary" size="sm">
      Export CSV
    </NaiveButton>
  </div>
  ```
- **DON'T** put `#FFFFFF` text on Dark-mode `#63E2B7` or bloat enterprise controls into chunky `20px` pills:
  ```tsx
  {
    /* BAD: white text on #63E2B7 is 1.60:1 and rounded-2xl destroys Naive UI's 3px precision */
  }
  <button className="rounded-2xl bg-[#63e2b7] text-white shadow-xl px-6 py-3">Deploy</button>;
  ```
- **DO** apply `.nve-tabular` (`font-variant-numeric: tabular-nums`) to every QPS, GPU utilization, and P99 latency cell.
- **DON'T** embed TuSimple or Naive UI trademarks — use clean-room `<QingLianMark>` or the host enterprise emblem.

---

## Step 5: Host Adoption Checklist

- Preserve the host repository's router, API client, and state management while adopting `--nve-*` CSS custom properties.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for razor-sharp APAC bilingual alignment.
- Verify Light (`:root`), Obsidian Dark (`.dark` `#101014` / `#18181C`), `compact/medium/large` data-table densities, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid containers), and WCAG 2.1 AA contrast across every state before shipping.
