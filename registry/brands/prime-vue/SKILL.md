# PrimeVue v4 Aura — AI Coding Skill (`prime-vue`)

Use this skill to author clean, enterprise-ready Vue 3 dashboards, inline-filter DataTables, hierarchical TreeSelect pickers, SplitButton action toolbars, and Pass-Through (`pt`) theme workbenches grounded in **PrimeVue v4 Aura (`primefaces/primevue`, MIT)**: crisp **Aura Emerald** (`#047857` Light AA / `#34D399` Dark), airy Light Slate surfaces (`#F8FAFC` / `#FFFFFF` / `#EEF2F6`), calm Dark Zinc surfaces (`#09090B` / `#18181B` / `#27272A`), and `6px`/`8px` Aura control geometry.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before implementing UI. Consume `--prv-*` CSS custom properties exclusively:

| Role                    | CSS Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                |
| :---------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas & Subtle Surface | `--prv-bg` / `--prv-bg-subtle` / `--prv-bg-muted`                                 | `#f8fafc` / `#f1f5f9` / `#eef2f6`             | `#09090b` / `#111114` / `#27272a`             |
| Aura Card & Popover     | `--prv-bg-card` / `--prv-bg-popover` / `--prv-bg-hover`                           | `#ffffff` / `#ffffff` / `#e2e8f0`             | `#18181b` / `#1f1f24` / `#323238`             |
| Aura Emerald Primary    | `--prv-primary` / `--prv-primary-hover` / `--prv-ink-on-primary`                  | `#047857` / `#065f46` / `#ffffff`             | `#34d399` / `#6ee7b7` / `#042014`             |
| Aura Contrast Action    | `--prv-contrast` / `--prv-contrast-hover` / `--prv-ink-on-contrast`               | `#18181b` / `#27272a` / `#ffffff`             | `#fafafa` / `#e4e4e7` / `#09090b`             |
| Content Ink Ladder      | `--prv-ink` / `--prv-ink-secondary` / `--prv-ink-muted`                           | `#0f172a` / `#334155` / `#475569`             | `#fafafa` / `#d4d4d8` / `#a1a1aa`             |
| Hairlines & Focus Ring  | `--prv-border` / `--prv-input` / `--prv-ring`                                     | `#e2e8f0` / `#cbd5e1` / `#047857`             | `#27272a` / `#3f3f46` / `#34d399`             |
| Severity Semantics      | `--prv-info-ink` / `--prv-success-ink` / `--prv-warning-ink` / `--prv-danger-ink` | `#035b8c` / `#046c4e` / `#854104` / `#b41b1b` | `#7dd3fc` / `#6ee7b7` / `#fde068` / `#fca5a5` |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                     | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                   |
| :--------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aura buttons, SplitButton, TreeSelect, Tags & inputs | `primitives.tsx`                 | `<AuraGridMark>`, `<PrimeButton variant="primary \| secondary \| outlined \| text \| contrast \| danger" loading>`, `<PrimeSplitButton>`, `<PrimeTreeSelect>`, `<PrimeTag severity>`, `<PrimeCard>`, `<PrimeInput error>`, `<PrimeSwitch>`, `<PrimeTabs>`, `<PrimeMessage>` |
| Aura 3-tier token showcase & density portal          | `examples/landing.tsx`           | Interactive Primitive/Semantic/Component token explorer, Compact/Standard density toggle, hands-on SplitButton + TreeSelect playground, and Aura feature blocks                                                                                                             |
| Inline-filter DataTable, TreeSelect & SplitButton    | `examples/workspace.tsx`         | Signature enterprise workbench: DataTable with per-column inline filter inputs (`overflow-x-auto`), department `TreeSelect` filter, paginator strip, and `SplitButton` export actions                                                                                       |
| Pass-Through (`pt`) sandbox & design review          | `examples/content-or-chat.tsx`   | Interactive Pass-Through (`pt.root`, `pt.header`, `pt.bodyRow`, `pt.paginator`) live component customizer with generated JSON snippet and frontend team RFC stream                                                                                                          |
| Aura sign-in & `definePreset` theme studio           | `examples/auth-and-settings.tsx` | Validated operator sign-in (`aria-invalid`, `role="alert"`) paired with interactive `definePreset(Aura, ...)` configuration switches and live Vue plugin snippet                                                                                                            |

---

## Step 3: PrimeVue v4 Aura Enterprise Discipline

1. **Three-Tier Token Separation (`Primitive → Semantic → Component`)**: Mirror PrimeVue v4's clean token hierarchy so changing `--prv-primary` or switching `.dark` automatically cascades through SplitButtons, TreeSelect highlights, inline filter focus rings, and paginators.
2. **Dual-Polarity Aura Emerald Contrast**: Keep Light-mode primary calibrated to Emerald-700 (`--prv-primary` `#047857` with `--prv-ink-on-primary` `#FFFFFF` = `5.48:1`), flipping in Dark mode to luminous Emerald-400 (`#34D399` with `--prv-ink-on-primary` `#042014` = `8.94:1` AAA). Never place white text onto `#34D399` or raw `#10B981`.
3. **Inline-Filter DataTable Ergonomics**: Place compact per-column filter inputs directly beneath table column headings inside `<thead>`, paired with `PrimeTreeSelect` for hierarchical category filtering and `PrimeSplitButton` for primary action + secondary dropdown exports (`CSV / JSON / Print`).
4. **Stay Distinct from Midnight-Neon Vue Kits**: Keep Aura airy, light-first, and neutral-framed (`#F8FAFC` / `#FFFFFF` Light; neutral `#09090B` / `#18181B` Dark) without radial neon background spotlights.

---

## Step 4: Do / Don't Anti-Examples

- **DO** compose `PrimeSplitButton`, `PrimeTreeSelect`, and severity `PrimeTag` via `--prv-*` tokens:
  ```tsx
  <PrimeCard title="Inventory Ledger">
    <div className="flex flex-wrap items-center justify-between gap-2 p-4">
      <PrimeTag severity="success">INSTOCK · 98%</PrimeTag>
      <PrimeSplitButton
        label="Export CSV"
        onPrimaryClick={handleExport}
        items={[{ id: "json", label: "Export JSON", onClick: handleJson }]}
      />
    </div>
  </PrimeCard>
  ```
- **DON'T** hardcode white ink onto Dark Emerald-400 buttons or omit `overflow-x-auto` on inline-filter DataTables:
  ```tsx
  {
    /* BAD: White text on #34D399 Dark Emerald drops to 1.92:1 FAIL */
  }
  <button className="rounded bg-[#34d399] px-3 py-1.5 text-white">Apply Filter</button>;
  ```
- **DO** keep every DataTable wrapped in `overflow-x-auto` with `min-w-0` parent flex/grid containers so inline filter inputs remain usable at `390px`.
- **DON'T** embed PrimeTek or PrimeVue trademarks—use clean-room `<AuraGridMark>` inside the **AuraGrid Enterprise** demo domain.

---

## Step 5: Host Adoption Checklist

- Keep host Vue/React routers and data stores unchanged while binding visual styling cleanly to `--prv-*` CSS variables.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs.
- Audit Light (`#F8FAFC`/`#FFFFFF`) and Dark (`#09090B`/`#18181B`) polarities, confirm `PrimeSplitButton` and `PrimeTreeSelect` dropdown menus honor `prv-menu-in` and Escape/click dismissal, and verify `390px` horizontal safety.
