# Palantir Blueprint Desktop Workbench — AI Coding Skill (`palantir-blueprint`)

Use this skill to craft desktop-class ultra-dense intelligence consoles, ontology object tables, directed lineage graph explorers, and security-marking configuration panels grounded in **Palantir Blueprint** (`palantir/blueprint`, Apache-2.0): cool slate-dark hierarchy (`#1c2127` / `#252a31` / `#2f343c` / recessed `#14181d`) in Dark Mode and crisp `#f6f7f9` / `#ffffff` in Light Mode, `30px` compact controls, micro-bevel and inset depth, and monospace data tags.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic tokens instead of hardcoding raw hex values:

| Role                      | CSS Token (`tokens.css`)                                                      | Dark (`.dark`, Default)                          | Light (`:root`)                               |
| :------------------------ | :---------------------------------------------------------------------------- | :----------------------------------------------- | :-------------------------------------------- |
| Desktop Canvas            | `--blp-bg`                                                                    | `#1c2127`                                        | `#f6f7f9`                                     |
| Panel / Table Surface     | `--blp-surface` / `--blp-surface-elevated`                                    | `#252a31` / `#2f343c`                            | `#ffffff` / `#edeff2`                         |
| Inset Input / Code Well   | `--blp-surface-inset` / `--blp-surface-code`                                  | `#14181d` / `#171b21`                            | `#e5e8eb` / `#f0f2f5`                         |
| Primary Cobalt Intent     | `--blp-primary` / `--blp-primary-ink` / `--blp-ink-on-primary`                | `#2d72d2` / `#8abbff` / `#ffffff`                | `#2d72d2` / `#184a90` / `#ffffff`             |
| Success / Warn / Danger   | `--blp-success` / `--blp-warning` / `--blp-danger`                            | `#1c6e42` / `#ec9a3c` / `#c23030`                | `#1c6e42` / `#ec9a3c` / `#c23030`             |
| Ink Hierarchy (1 / 2 / 3) | `--blp-ink` / `--blp-ink-secondary` / `--blp-ink-muted`                       | `#f6f7f9` / `#c5cbd3` / `#a2acb9`                | `#1c2127` / `#404854` / `#586270`             |
| Borders & Dividers        | `--blp-border` / `--blp-border-strong` / `--blp-divider`                      | `#383e47` / `#4f5866` / `rgba(255,255,255,0.12)` | `#d3d8de` / `#abb3bf` / `rgba(17,20,24,0.12)` |
| 30px Controls & Radii     | `--blp-control-h` / `--blp-radius-xs` / `--blp-radius-sm` / `--blp-radius-md` | `30px` / `2px` / `3px` / `4px`                   | same                                          |
| Bevel & Inset Depth       | `--blp-shadow-bevel` / `--blp-shadow-inset`                                   | subtle 1px highlight + sunken field well         | same                                          |
| Motion                    | `--blp-dur-fast` (`90ms`), `--blp-dur-panel` (`150ms`), `--blp-ease-snap`     | `cubic-bezier(0.2, 0, 0, 1)`                     | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                    |
| :----------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30px beveled buttons, inset inputs, callouts, monospace tags | `primitives.tsx`                 | `<BlpButton intent="default \| primary \| success \| warning \| danger \| minimal" loading>`, `<BlpPanel>`, `<BlpCallout>`, `<BlpTag>`, `<BlpSegmentedControl>`, `<BlpInputGroup error>`, `<BlpSwitch>`, `<BlpSkeleton>` |
| Intelligence workbench overview & posture switch             | `examples/landing.tsx`           | Cool slate-dark desktop overview, operational posture segmented switcher, live ontology mini-graph SVG, and tabular fusion KPI strip                                                                                     |
| Dense ontology object table & split property inspector       | `examples/workspace.tsx`         | `30px` search & intent filter toolbar, dense entity table with monospace RID tags, selectable right-hand inspector pane, and zero-match recovery                                                                         |
| Interactive graph query & provenance lineage trace           | `examples/content-or-chat.tsx`   | Editable ontology DSL query bar, clickable SVG directed node-edge graph, live confidence inspector, and immutable lineage audit stream                                                                                   |
| Data connector & security clearance configuration            | `examples/auth-and-settings.tsx` | Validated HTTPS ingest endpoint & marking policy form (`aria-invalid` + `role="alert"`), inset text fields, classification switches, and scoped tokens                                                                   |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every `30px` button, segmented tab, interactive tag, switch, and inset input MUST show `.blp-focus-ring` via `--blp-border-focus` and `--blp-shadow-focus`.
2. **Loading & Async Execution**: Use `<BlpButton loading>` (embedding `<BlpSpinner>`) during query execution or connector sync, and `<BlpSkeleton>` when inspector panels hydrate.
3. **Inline Validation Errors**: Mark invalid inset fields with `.blp-input-error`, `aria-invalid="true"`, and a `role="alert"` error line in `--blp-danger-ink`.
4. **Disabled & Empty States**: Dim disabled buttons cleanly (`opacity-45`) and render a structured recovery callout with a reset CTA whenever entity search/filter combinations yield zero rows.
5. **Reduced Motion**: Collapse `.blp-btn-motion`, `.blp-input-shell`, `.blp-panel-in`, `.blp-pulse-live`, `.blp-spinner`, and `.blp-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair `30px` beveled controls with recessed `--blp-surface-inset` inputs and monospace entity tags:
  ```tsx
  <BlpPanel
    title="Active Ontology Entities"
    rightElement={<BlpTag intent="primary">rid.vessel.8841</BlpTag>}
  >
    <BlpButton intent="primary" size="md">
      Execute Lineage Query
    </BlpButton>
  </BlpPanel>
  ```
- **DON'T** bloat panels into `24px` consumer cards or put white text on amber warning buttons:
  ```tsx
  {
    /* BAD: consumer radius bloat and AA failure on warning amber */
  }
  <button className="rounded-full bg-[#ec9a3c] px-6 py-4 text-white">Override</button>;
  ```
- **DO** wrap every multi-column ontology table in `overflow-x-auto` and apply `.blp-tabular` + `--blp-font-mono` to RIDs, SHAs, and timestamps.
- **DON'T** leak proprietary Palantir logos — always use clean-room `AegisFacetMark` and fictional domain entities.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing data router, graph engine, and auth layer.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `brand.json`.
- Verify both Dark (`.dark`, default) and Light (`:root`) modes, `390px` horizontal safety (`overflow-x-auto` tables + `min-w-0` panes), keyboard focus rings, and inline error announcements before shipping.
