# SAP Fiori Horizon ERP System — AI Coding Skill (`sap-fiori`)

Use this skill to craft European ERP launchpads, supply-chain Analytical List Pages (ALP), Object Pages, semantic KPI tile grids, and procurement approval workflows grounded in **SAP Fiori Morning Horizon & Evening Horizon**: mist-blue canvas (`#f5f6f7`) framing generous `12px` white cards (`#ffffff`) in Light mode, slate-navy layers (`#12171c` / `#1d232a`) in Dark mode, high-contrast Horizon Blue (`#0064d9` Light with `#ffffff` ink; `#4db1ff` Dark with `#0d1620` ink), and clean-room `Plus Jakarta Sans` + `Inter` + `IBM Plex Mono`.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before writing UI code. Consume these exact `--fri-*` CSS custom properties instead of hardcoding raw hex values:

| Role                         | CSS Token (`tokens.css`)                                                              | Morning Horizon (`:root`)                       | Evening Horizon (`.dark`)                     |
| :--------------------------- | :------------------------------------------------------------------------------------ | :---------------------------------------------- | :-------------------------------------------- |
| Canvas / Card / Alt / Shell  | `--fri-bg` / `--fri-surface` / `--fri-surface-alt` / `--fri-shell-bg`                 | `#f5f6f7` / `#ffffff` / `#eaecee` / `#ffffff`   | `#12171c` / `#1d232a` / `#242c35` / `#181e25` |
| Horizon Blue CTA & Ink       | `--fri-blue` / `--fri-blue-hover` / `--fri-ink-on-blue`                               | `#0064d9` / `#0054b8` / `#ffffff`               | `#4db1ff` / `#70c2ff` / `#0d1620`             |
| Interactive Link & Soft Wash | `--fri-blue-ink` / `--fri-blue-soft` / `--fri-blue-soft-ink`                          | `#0064d9` / `#e8f3ff` / `#0054b8`               | `#6ec1ff` / `#14293d` / `#8aceff`             |
| Slate-Navy Ink Hierarchy     | `--fri-ink` / `--fri-ink-secondary` / `--fri-ink-muted`                               | `#1d2d3e` / `#42576b` / `#4a5f74`               | `#eaecee` / `#c4d0dc` / `#9cacbc`             |
| Borders & Focus              | `--fri-border` / `--fri-border-strong` / `--fri-focus`                                | `#d5dce3` / `#6a7d90` / `#0064d9`               | `#35414f` / `#697c91` / `#6ec1ff`             |
| Object Status Inks           | `--fri-positive-ink` / `--fri-critical-ink` / `--fri-negative-ink` / `--fri-info-ink` | `#1e5f32` / `#8d3c00` / `#aa0808` / `#0054b8`   | `#7be098` / `#ffb966` / `#ff8d8d` / `#8aceff` |
| Horizon Geometry             | `--fri-radius-card` / `--fri-radius-control` / `--fri-radius-pill`                    | `12px` / `8px` / `999px`                        | same                                          |
| Typography & Motion          | `--fri-font-display` / `--fri-font-sans` / `--fri-font-mono` / `--fri-ease-horizon`   | `Plus Jakarta Sans` / `Inter` / `IBM Plex Mono` | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                    | Read first                       | Key primitives & interaction patterns                                                                                                                                                                       |
| :-------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell bar, buttons, KPI tiles, Object Status, forms | `primitives.tsx`                 | `<HorizonPrismMark>`, `<FriShellBar>` (search, alerts, profile), `<FriButton>`, `<FriObjectStatus>`, `<FriKpiTile>`, `<FriMessageStrip>`, `<FriTextField>`, `<FriSwitch>`, `<FriBusyDots>`, `<FriSkeleton>` |
| Fiori Launchpad home & role-based KPIs              | `examples/landing.tsx`           | Horizon Shell Bar, 4 space tabs, Approve/Reject to-do cards, interactive SVG OTIF & spend insights, pinnable apps grid, live plant ticker                                                                   |
| Analytical List Page (ALP) & ledger table           | `examples/workspace.tsx`         | Compact/Visual Filter toggle with cross-filtering SVG bar & donut charts, sortable Analytical Table, batch release/hold, Flexible Column detail inspection drawer                                           |
| Object Page contract detail & timeline              | `examples/content-or-chat.tsx`   | Pinnable/collapsible Dynamic Header KPIs, 4 anchor tabs, editable line items with live totals, interactive delivery milestone inspector, categorized audit notes composer                                   |
| Enterprise tenant SSO & regional formatting         | `examples/auth-and-settings.tsx` | Two-column Horizon settings: validated SAML SSO, live currency/number/ISO date preview, deputy buyer delegation picker, filterable ISO-27001 audit log                                                      |

---

## Step 3: Interactive States & 7-State Boundary Rules

1. **Default**: Rest `12px` `.fri-card` containers on `--fri-bg` with `--fri-shadow-card` and deep slate-navy ink (`--fri-ink`).
2. **Hover**: Emphasized buttons shift to `--fri-blue-hover` in `--fri-dur-fast` (`120ms`); interactive cards adopt `--fri-shadow-hover`; analytical rows tint to `--fri-surface-hover`.
3. **Active**: Selected cross-filter KPI tiles display a crisp `2px` `--fri-blue` border and `--fri-surface-selected` wash.
4. **Keyboard Focus (`focus-visible`)**: Every button, KPI tile, tab, input, and switch shows a `2px solid var(--fri-focus)` outline (`2px` offset).
5. **Disabled**: Apply `disabled` (`opacity-50 cursor-not-allowed`) without hover transitions.
6. **Loading**: Use `<FriButton loading>` (`aria-busy="true"` + `<FriBusyDots>`) for PO releases and `<FriSkeleton>` bars for table fetches.
7. **Error & Empty Recovery**: Invalid inputs apply `.fri-input-error`, `aria-invalid="true"`, and inline `role="alert"` copy in `--fri-negative-ink`; empty table filters render an explicit reset CTA.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use `--fri-blue` + `--fri-ink-on-blue` and `12px` `.fri-card` surfaces for authentic Horizon polarity:
  ```tsx
  <FriButton variant="emphasized">Release Purchase Order</FriButton>
  ```
- **DON'T** hardcode white text on Evening Horizon `#4db1ff` or flatten cards to stark `0px` corners:
  ```tsx
  {
    /* BAD: fails WCAG AA in Evening Horizon and breaks 12px Horizon softness */
  }
  <button className="rounded-none bg-[#4db1ff] text-white">Release</button>;
  ```
- **DO** align financial columns with `.fri-tabular` + `--fri-font-mono` and wrap analytical tables in `overflow-x-auto`.
- **DON'T** ship proprietary SAP marks or `72` typeface binaries.

---

## Step 5: Host Adoption Checklist

- Preserve the host ERP's router, data hooks, and state layer; map `--fri-*` tokens cleanly onto host components.
- Load `Plus Jakarta Sans`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via `fontImportUrls` in `pack.json`.
- Replace `<HorizonPrismMark>` with the host organization's emblem — zero SAP trademarks.
- Verify Morning (`:root`) and Evening (`.dark`) WCAG 2.1 AA contrast (`>= 4.5:1`), `390px` viewport responsiveness, keyboard tab order, and `prefers-reduced-motion` before release.
