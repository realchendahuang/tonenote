# Economist Print & Data Editorial Grammar — AI Coding Skill (`economist-print`)

Use this skill to build analytical weekly newsmagazines, policy briefing fronts, editorial desk budgets, and Graphic Detail data-journalism essays grounded in **Economist Print & Data** (`economist.com`, `design-system.economist.com`) visual grammar: the signature Economist Red masthead flag (`#c81010` Light AA / `#ff5c5c` Dark CTA), analytical steel-teal (`#0d6e78` / `#4cc3cf`) & policy cobalt (`#1a568c` / `#70b5f9`) data-chart palette, `2px` red top-rule section markers, crisp bright newsprint (`#ffffff` / `#f4f3ee`) paired with deep ink-slate Dark Mode (`#121417` / `#191c21`), and `Source Serif 4` + `IBM Plex Sans` + `IBM Plex Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring any interface. Bind every surface, ink, red bookmark rule, SVG chart series, and focus indicator to `--ecn-*` tokens so Light (`:root`, default) and Dark (`.dark`) polarities remain WCAG 2.1 AA compliant:

| Role                        | CSS Token (`tokens.css`)                                                       | Light (`:root`, Default)                | Dark (`.dark`, Extrapolated)            |
| :-------------------------- | :----------------------------------------------------------------------------- | :-------------------------------------- | :-------------------------------------- |
| Newsprint Canvas / Plate    | `--ecn-bg` / `--ecn-surface`                                                   | `#ffffff` / `#f4f3ee`                   | `#121417` / `#191c21`                   |
| Elevated / Hover / Inset    | `--ecn-surface-elevated` / `--ecn-surface-hover` / `--ecn-surface-inset`       | `#ebe9e1` / `#e2dfd5` / `#f9f8f5`       | `#22272e` / `#2a3038` / `#0e1013`       |
| Red Masthead Flag           | `--ecn-flag-bg` / `--ecn-flag-ink`                                             | `#c81010` / `#ffffff`                   | `#c81010` / `#ffffff`                   |
| Primary Action & Link Ink   | `--ecn-primary` / `--ecn-ink-on-primary` / `--ecn-primary-ink`                 | `#c81010` / `#ffffff` / `#a80c0c`       | `#ff5c5c` / `#121417` / `#ff9494`       |
| Analytical Steel-Teal       | `--ecn-teal` / `--ecn-ink-on-teal` / `--ecn-teal-ink`                          | `#0d6e78` / `#ffffff` / `#0a575f`       | `#4cc3cf` / `#0b171a` / `#75dce6`       |
| Policy Cobalt Series        | `--ecn-cobalt` / `--ecn-ink-on-cobalt` / `--ecn-cobalt-ink`                    | `#1a568c` / `#ffffff` / `#144570`       | `#70b5f9` / `#0b141f` / `#8fc8ff`       |
| Secondary Chart Series      | `--ecn-slate-series` / `--ecn-ochre` / `--ecn-ochre-ink`                       | `#4e6d84` / `#8f5600` / `#6e4200`       | `#9db9cf` / `#f2bd63` / `#f5c573`       |
| Print Ink Hierarchy         | `--ecn-ink` / `--ecn-ink-secondary` / `--ecn-ink-muted`                        | `#121212` / `#36383c` / `#52565c`       | `#f2f1ec` / `#cfd3d9` / `#a5adb8`       |
| Rules & Chart Gridlines     | `--ecn-border` / `--ecn-rule-accent` / `--ecn-chart-grid` / `--ecn-chart-axis` | `#d7d5cc` / `#c81010` / 14% / `#52565c` | `#2e343d` / `#ff5c5c` / 16% / `#a5adb8` |
| Sharp Print Geometry        | `--ecn-radius-none` (`0px`), `--ecn-radius-xs` (`2px`), `--ecn-top-rule-w`     | `0px` cards, `2px` red top-rules        | same                                    |
| Editorial Typography Stacks | `--ecn-font-serif` / `--ecn-font-sans` / `--ecn-font-mono`                     | `Source Serif 4` + `IBM Plex` + CJK     | same                                    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                               |
| :----------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Red masthead flags, 2px section rules, Graphic Detail charts | `primitives.tsx`                 | `<WeeklyLedgerMark>`, `<EcnSectionRule>`, `<EcnChartPlate>`, `<EcnButton variant="default \| primary \| ink \| teal \| ghost \| danger" loading>`, `<EcnBadge tone="red \| teal \| cobalt \| ochre \| neutral">`, `<EcnInput error>`, `<EcnSwitch>` |
| Weekly issue cover front & World in Brief digest rail        | `examples/landing.tsx`           | Red masthead flag + issue metadata strip, `2px` red top-rule cover leader, interactive section filter tabs (`Leaders`, `Finance`, `Science`, `Graphic Detail`), inline SVG data spotlight, and saved-reading brief rail                             |
| Analytical desk story budget & print-lock planner            | `examples/workspace.tsx`         | Filterable weekly edition ledger (`overflow-x-auto`) across regional & subject desks, chart-review status chips, live search input, print-lock toggle, story inspector panel, and one-click empty-state filter reset                                |
| Signature Graphic Detail data-journalism essay & SVG charts  | `examples/content-or-chat.tsx`   | Red bookmark-tab `<EcnChartPlate>` housing interactive multi-series SVG charts (series toggle, time-horizon switch, interactive data-point readout, right-aligned Y-axis, horizontal-only gridlines, Source footnote) + audio bar                   |
| Subscriber print-key sign-in & regional edition preferences  | `examples/auth-and-settings.tsx` | Validated subscriber email & 8-char print-edition key form (`aria-invalid` + `role="alert"`), regional edition selector (UK / Americas / Asia-Pacific / Europe), audio & newsletter switches, and reading-density matrix table                      |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, desk tab, chart series toggle, article link, switch, and input MUST apply `.ecn-focus` (`--ecn-shadow-focus`: `2px` surface cutout + `4px` red focus outline) so keyboard readers navigate dense multi-column layouts cleanly.
2. **Loading & Async Verification**: Use `<EcnButton loading>` (with `<EcnSpinner>`) during edition print-lock publishing, audio track buffering, or subscriber validation, and `<EcnSkeleton>` while loading archived chart datasets.
3. **Inline Validation Errors**: Invalid subscriber emails or malformed print keys MUST apply `.ecn-input-error`, `aria-invalid="true"`, and a `role="alert"` error line inked in `--ecn-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`; when desk filtering yields zero stories, render a composed archival empty plate with a one-click Reset Desk Filters action.
5. **Reduced Motion**: Collapse `.ecn-ctrl`, `.ecn-input-shell`, `.ecn-panel-in`, `.ecn-pulse`, `.ecn-spinner`, and `.ecn-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** frame every analytical chart with `<EcnChartPlate>` (red top bookmark tab + `2px` `--ecn-rule-accent` rule + horizontal-only `--ecn-chart-grid` lines + right-aligned `--ecn-chart-axis` ticks + explicit `Source:` citation) and pair primary actions with `--ecn-primary` / `--ecn-ink-on-primary`:
  ```tsx
  <EcnChartPlate
    title="Clean-grid investment, % of GDP"
    subtitle="Selected economies, 2020–2026"
    source="Source: Weekly Ledger Research; IEA"
  >
    <EcnButton variant="primary" size="sm">
      Export CSV
    </EcnButton>
  </EcnChartPlate>
  ```
- **DON'T** put white text on `#ff5c5c` in Dark mode (`3.03:1` fails WCAG AA!) or hardcode `#ffffff` newsprint cards that blind Dark mode readers:
  ```tsx
  {
    /* BAD: fails Dark mode contrast & breaks polarity inversion */
  }
  <button className="bg-[#ff5c5c] text-white">Subscribe</button>;
  ```
  Always use `--ecn-primary` + `--ecn-ink-on-primary` (`5.94:1` Light / `6.10:1` Dark) or `--ecn-flag-bg` + `--ecn-flag-ink` (`5.94:1` in both modes) strictly for the red masthead nameplate.
- **DO** format percentages, GDP figures, issue numbers, and word counts with `--ecn-font-mono` and `.ecn-tabular`, and wrap every editorial ledger or reading-density table inside `overflow-x-auto`.
- **DON'T** use Economist Group trademarks, proprietary Milo/Econ fonts, salmon-pink backgrounds, or rounded SaaS glassmorphism cards — preserve strict `0px` editorial rules and fictional **The Weekly Ledger** copy.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's CMS query hooks, paywall authentication handlers, and audio player streams.
- Load `Source Serif 4`, `IBM Plex Sans`, `IBM Plex Mono`, and `Noto Sans SC` via the `fontImportUrls` in `brand.json`.
- Verify Light (`:root`, default) and Dark (`.dark`) polarities, `390px` narrow-column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), SVG chart legibility, and `role="alert"` validation before shipping.
