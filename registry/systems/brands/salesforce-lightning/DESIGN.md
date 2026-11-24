# DESIGN.md — Salesforce Lightning Enterprise CRM Design System

> Unofficial clean-room study grounded in the `BSD-3-Clause` CSS styling hooks of **`salesforce-ux/design-system`** (Salesforce Lightning Design System 2 / SLDS 2). Official SLDS icons and the proprietary Salesforce Sans typeface carry `CC-BY-ND-4.0` restrictions and are completely excluded — replaced clean-room with open web fonts (`Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Sans SC`), `lucide-react` glyphs, and original SVGs under the fictional CRM platform **SummitLine CRM** (峰线客户云).

---

## 1. Philosophy: Lightning Chrome, Multi-Object Clarity & Pipeline Momentum

Enterprise revenue teams navigate Accounts, Opportunities, Contacts, Leads, Reports, and Service Cases dozens of times an hour. Salesforce Lightning Design System 2 turns complex relational CRM data into a unified operating shell through five structural pillars:

1. **Lightning Global Chrome (`LdsLightningHeader`)**: Combines a top global search & notification strip with the unmistakable **3×3 App Launcher waffle popover** and **Global Navigation Tabs** anchored by a 3px Cloud Blue bottom indicator (`--lds-nav-active-bar: #0176d3` Light / `#4da8ff` Dark) over `--lds-nav-bg`.
2. **Multi-Object Visual Encoding (`LdsObjectBadge`)**: Every CRM object carries a color-coded rounded-square entity icon badge (`Account` Indigo `--lds-obj-account`, `Opportunity` Amber-Gold `--lds-obj-opportunity`, `Contact` Teal `--lds-obj-contact`, `Case` Rose `--lds-obj-case`, `Lead` Cyan-Teal `--lds-obj-lead`, `Report` Cerulean `--lds-obj-report`) anchored at the top-left of every Record Header.
3. **Interlocking Chevron Stage Path Stepper (`LdsPathStepper`)**: Sales pipelines (`Prospecting → Qualification → Proposal → Negotiation → Closed Won`) render as a continuous interlocking chevron arrow track directly beneath the Record Highlights Panel, combining completed Pipeline Green segments, the active Cloud Blue stage, contextual Guidance for Success, and a one-click **Mark Stage as Complete** action.
4. **Split-View List Productivity**: Deal-desk workspaces pair a searchable, filterable opportunity queue on the left with a live Multi-Object Record Highlights Panel, Stage Path, and tabbed Related/Details/Quotes/Chatter views on the right.
5. **Docked Bottom Utility Bar (`LdsUtilityBar`)**: Anchored persistently to the bottom edge over `--lds-utility-bg` and `--lds-utility-shadow`, providing pop-up trays for **Omni-Channel** routing, **Notes**, and recent **History** without leaving the active record.

---

## 2. Color & Surface Hierarchy (`:root` Light + `.dark` Midnight Cloud)

Every surface, chrome, border, brand, and multi-object token in `tokens.css` is audited across both `:root` (Light) and `.dark` (Dark) modes to satisfy **WCAG 2.1 AA (`>= 4.5:1`)** for all readable text pairings:

| Semantic Role                   | CSS Token (`tokens.css`)                               | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | CRM Workspace Role                                                                     |
| :------------------------------ | :----------------------------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------- |
| **Workspace Canvas**            | `--lds-bg`                                             | `#f3f3f3`                         | `#101721`                         | Root CRM shell behind elevated record cards                                            |
| **Sky-Blue Utility Wash**       | `--lds-bg-sky`                                         | `#eef4ff`                         | `#15253a`                         | Utility tray headers, stage guidance wells, notification highlights                    |
| **Lightning Nav & Utility Bar** | `--lds-nav-bg` / `--lds-utility-bg`                    | `#ffffff` / `#ffffff`             | `#141d2b` / `#141d2b`             | Global Navigation Chrome and docked bottom Utility Bar                                 |
| **Active Tab Indicator**        | `--lds-nav-active-bar`                                 | `#0176d3`                         | `#4da8ff`                         | 3px bottom active border on Global Navigation Tabs & record sub-tabs                   |
| **Pending Path Chevron**        | `--lds-chevron-pending`                                | `#eef4ff`                         | `#1b2d45`                         | Upcoming stages in interlocking chevron `LdsPathStepper`                               |
| **Primary Record Card**         | `--lds-surface`                                        | `#ffffff`                         | `#182230`                         | Record headers, Path containers, split-view lists, timelines                           |
| **Secondary Well / Header**     | `--lds-surface-alt`                                    | `#f8f9fb`                         | `#1f2c3e`                         | Table headers, Highlights Panel cells, skeleton fills                                  |
| **Interactive Hover**           | `--lds-surface-hover`                                  | `#eef4ff`                         | `#25354b`                         | Split-list row hover, nav tab hover, secondary button tint                             |
| **Selected List Row**           | `--lds-surface-selected`                               | `#e1efff`                         | `#1b314c`                         | Currently active opportunity in Split-View list & Setup tree                           |
| **Cloud Blue Brand**            | `--lds-brand` / `--lds-brand-hover`                    | `#0176d3` / `#014486`             | `#4da8ff` / `#7ec0ff`             | Primary CTA, active Path stage, focus rings                                            |
| **Midnight Cloud Navy**         | `--lds-brand-dark` / `--lds-ink-on-dark`               | `#032d60` / `#ffffff`             | `#0b1c33` / `#edf2f7`             | User avatar pills and high-contrast brand badges                                       |
| **Brand Soft & Link Ink**       | `--lds-brand-soft` / `--lds-brand-ink`                 | `#eef4ff` / `#015ba3`             | `#15253a` / `#8cc8ff`             | Record links, active tabs, soft status badges                                          |
| **Ink on Brand Fill**           | `--lds-ink-on-brand`                                   | `#ffffff`                         | `#041527`                         | Label & icon ink over `--lds-brand` buttons & active Path                              |
| **Completed / Won Green**       | `--lds-green` / `--lds-green-soft` / `--lds-green-ink` | `#1c6e3b` / `#e6f6ec` / `#1c6e3b` | `#38c97a` / `#143124` / `#6be09a` | Completed Path segments (`--lds-ink-on-green`), Closed Won badges                      |
| **At-Risk / Warning**           | `--lds-amber` / `--lds-amber-soft` / `--lds-amber-ink` | `#a85c00` / `#fef3e1` / `#824c00` | `#f2aa3a` / `#362915` / `#f7c264` | Forecast risk alerts, SLA countdown notices                                            |
| **Critical / Escalated**        | `--lds-red` / `--lds-red-soft` / `--lds-red-ink`       | `#ba0517` / `#fdebed` / `#ba0517` | `#ff7a84` / `#3c1c23` / `#ff969c` | Validation errors, notification badges, escalated service cases                        |
| **Object: Account / Opp**       | `--lds-obj-account` / `--lds-obj-opportunity`          | `#4b57cf` / `#a85800`             | `#7684ff` / `#f2aa3a`             | Account & Opportunity square entity badges                                             |
| **Object: Contact / Case**      | `--lds-obj-contact` / `--lds-obj-case`                 | `#0d7a64` / `#ba0517`             | `#38c9a8` / `#ff7a84`             | Contact & Service Case entity badges                                                   |
| **Object: Lead / Report**       | `--lds-obj-lead` / `--lds-obj-report`                  | `#14747c` / `#0b6b9c`             | `#3dd4d8` / `#56bdf2`             | Sales Lead & Forecast Report entity badges                                             |
| **Primary Ink**                 | `--lds-ink`                                            | `#181818`                         | `#edf2f7`                         | Record titles, currency totals, primary input text                                     |
| **Secondary Ink**               | `--lds-ink-secondary`                                  | `#444444`                         | `#c0cddb`                         | Timeline notes, field labels, split-list subtitles                                     |
| **Muted Metadata Ink**          | `--lds-ink-muted`                                      | `#595959`                         | `#a2b4c8`                         | Object eyebrow labels (`OPPORTUNITY`), close dates, hints                              |
| **Structural Borders**          | `--lds-border` / `--lds-border-subtle`                 | `#c9c9c9` / `#e0e0e0`             | `#33465e` / `#27374b`             | Card frames, button groups, row dividers (`--lds-border-focus`, `--lds-border-danger`) |

---

## 3. Typography & CJK Discipline

Because Salesforce Sans carries a `CC-BY-ND-4.0` non-derivative license, this pack substitutes clean open-source web fonts paired with modern Simplified Chinese fallbacks:

- **CRM UI Sans Stack (`--lds-font-sans`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Balances clean geometric clarity for record headers and Highlights Panels with readable Simplified Chinese CRM copy (`商机阶段`, `预计结单日`, `客户负责人`) without falling back to legacy Songti.
- **Currency & Record ID Stack (`--lds-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly combined with `.lds-tabular` (`font-variant-numeric: tabular-nums`) on ARR amounts (`$480,000`), opportunity codes (`OPP-8841`), forecast probabilities (`85%`), and territory routing codes.

| Role                       | Token             | Size / Line-Height  | Weight | CRM Context                                                   |
| :------------------------- | :---------------- | :------------------ | :----- | :------------------------------------------------------------ |
| **Record & Portal Title**  | `--lds-font-sans` | `20px–28px` / `1.2` | `700`  | Record Header title (`Northstar FY27 Expansion`), Sales Home  |
| **Section / Card Title**   | `--lds-font-sans` | `14px–16px` / `1.3` | `700`  | Highlights Panel, Activity Timeline, Related List cards       |
| **Object Eyebrow & Path**  | `--lds-font-sans` | `10px–11px` / `1.3` | `700`  | Uppercase entity eyebrow (`OPPORTUNITY`), Path chevron labels |
| **Timeline & Field Body**  | `--lds-font-sans` | `13px–14px` / `1.6` | `400`  | Call notes, Chatter threads, setup guidance (`1.68` for CJK)  |
| **Highlights Field Value** | `--lds-font-mono` | `12px–14px` / `1.4` | `600`  | `$480,000`, `2026-12-18`, `OPP-8841`, `85%` (`.lds-tabular`)  |

---

## 4. Layout Rhythm, Geometry & Responsive Safety

SLDS maintains crisp `4px–8px` enterprise geometry for actions and cards while reserving pill radii (`9999px`) for stage Path endcaps, Mark Complete CTAs, and live Omni-Channel badges:

| Token                  | Value    | Application                                                                                |
| :--------------------- | :------- | :----------------------------------------------------------------------------------------- |
| `--lds-radius-xs`      | `4px`    | Standard CRM buttons, inputs, status pills, skeleton bars                                  |
| `--lds-radius-sm`      | `6px`    | Multi-object square icon badges, nested wells, assistant cards                             |
| `--lds-radius-md`      | `8px`    | Record Header cards, Split-View panels, Activity Timeline containers (`--lds-shadow-card`) |
| `--lds-radius-lg`      | `12px`   | Top-level summary panels (`--lds-shadow-header`)                                           |
| `--lds-radius-pill`    | `9999px` | Interlocking Stage Path endcaps, switches, Omni-Channel presence pills                     |
| `--lds-utility-shadow` | Upward   | Subtle upward elevation under docked bottom `LdsUtilityBar`                                |

**Narrow Viewport Safety**:

- Every scene wraps in `w-full overflow-x-hidden` with `min-w-0` on every split-view column and record header flex group so long account names or ARR figures wrap gracefully without horizontal blowout.
- `LdsPathStepper` renders interlocking arrow chevrons (`clip-path`) at `sm:`+ and gracefully collapses into a tappable 2-column grid on narrow mobile viewports.
- All Related Contacts and Object Sharing tables live inside `overflow-x-auto` wrappers with explicit minimum table widths.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `LdsLightningHeader`: Global Lightning Chrome `<nav>` with live Global Record Search dropdown, Global Actions `+`, Notifications popover, 3×3 App Launcher waffle popover, and Global Navigation Tabs with `--lds-nav-active-bar` bottom underline.
- `LdsUtilityBar`: Docked bottom Lightning Utility Bar featuring interactive pop-up trays for Omni-Channel queue management, Quick Deal Notes, and Recent History.
- `LdsPathStepper`: Interactive 5-stage interlocking chevron sales pipeline stepper (`Prospecting → Qualification → Proposal → Negotiation → Closed Won`) with completed green stages (`--lds-green` + `--lds-ink-on-green`), active Cloud Blue stage (`--lds-brand` + `--lds-ink-on-brand`), and upcoming `--lds-chevron-pending` stages, paired with **Mark Stage as Complete**.
- `LdsObjectBadge`: Rounded-square multi-object entity icon (`account`, `opportunity`, `contact`, `case`, `lead`, `report`) using `--lds-obj-*` tokens.
- `SummitLineMark`, `LdsIcon`, `LdsButton`, `LdsCard`, `LdsBadge`, `LdsTextField`, `LdsSwitch`, `LdsSpinner`, and `LdsSkeleton`.

### 7-State Interactive Matrix

| Control                    | Default                                              | Hover                         | Active / Selected                                                                        | Focus-Visible                           | Loading / Disabled / Error                                                                                              |
| :------------------------- | :--------------------------------------------------- | :---------------------------- | :--------------------------------------------------------------------------------------- | :-------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **`LdsButton` (Brand)**    | `--lds-brand` bg, `--lds-ink-on-brand`, `4px` radius | `--lds-brand-hover` (`120ms`) | `translateY(1px)` via `.lds-btn-motion`                                                  | `.lds-focus-ring`: `--lds-shadow-focus` | `loading`: `aria-busy="true"` + `LdsSpinner`; `disabled`: `opacity-45`                                                  |
| **`LdsPathStepper` Stage** | Upcoming: `--lds-chevron-pending`, `--lds-brand-ink` | Subtle brighten               | Active: `--lds-brand` + `--lds-ink-on-brand`; Done: `--lds-green` + `--lds-ink-on-green` | `.lds-focus-ring`                       | Updates live on click or Mark Stage as Complete                                                                         |
| **`LdsTextField`**         | `--lds-surface`, `1px` `--lds-border`, `4px` radius  | Border darkens                | `.lds-input-shell:focus-within`: `--lds-border-focus` + `--lds-shadow-focus`             | High-visibility halo                    | `error`: `aria-invalid="true"`, `.lds-input-error` (`--lds-border-danger` + `--lds-shadow-danger`), `role="alert"` copy |

### Motion Tokens & Reduced-Motion Safety

| Token                 | Value                        | Role                                                                             |
| :-------------------- | :--------------------------- | :------------------------------------------------------------------------------- |
| `--lds-dur-fast`      | `120ms`                      | Action buttons, split-list row selection, switches                               |
| `--lds-dur-path`      | `180ms`                      | Interlocking Stage Path segment completion color transition                      |
| `--lds-dur-panel`     | `200ms`                      | Split-View record pane, popovers, and Utility Bar tray reveal (`.lds-panel-in`)  |
| `--lds-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp enterprise settle without bounce (`--lds-ease-io` for opacity/color fades) |

All animations (`lds-panel-in`, `lds-spin`, `lds-shimmer`, `lds-pulse`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every ink, button, and stage Path pair in `tokens.css` meets or exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both polarities:

- **Light Mode (`:root`)**:
  - Neutral text: `--lds-ink` (`#181818`) on `--lds-bg` (`#f3f3f3`) = **`16.00:1`**; `--lds-ink-secondary` (`#444444`) on `--lds-bg-sky` (`#eef4ff`) = **`8.82:1`**; `--lds-ink-muted` (`#595959`) on `--lds-bg` (`#f3f3f3`) = **`6.31:1`**.
  - Cloud Blue CTA & Active Path: `--lds-ink-on-brand` (`#ffffff`) on `--lds-brand` (`#0176d3`) = **`4.63:1`** (AA).
  - Completed Path & Semantic Badges: `--lds-ink-on-green` (`#ffffff`) on `--lds-green` (`#1c6e3b`) = **`6.12:1`**; Sky brand ink `#015ba3` on `#eef4ff` = **`6.28:1`**; Green `#1c6e3b` on `#e6f6ec` = **`5.61:1`**; Amber `#824c00` on `#fef3e1` = **`6.41:1`**; Red `#ba0517` on `#fdebed` = **`5.86:1`**.
- **Dark Mode (`.dark`)**:
  - Neutral text: `--lds-ink` (`#edf2f7`) on `--lds-surface` (`#182230`) = **`14.23:1`**; `--lds-ink-secondary` (`#c0cddb`) on `--lds-surface-alt` (`#1f2c3e`) = **`8.73:1`**; `--lds-ink-muted` (`#a2b4c8`) on `--lds-surface-alt` (`#1f2c3e`) = **`6.65:1`**.
  - Cloud Blue CTA & Active Path: `--lds-ink-on-brand` (`#041527`) on `--lds-brand` (`#4da8ff`) = **`7.32:1`** (AAA — never put white ink over `#4da8ff`!).
  - Semantic Badges: Brand `#8cc8ff` on `#15253a` = **`8.71:1`**; Green `#6be09a` on `#143124` = **`8.53:1`**; Amber `#f7c264` on `#362915` = **`8.66:1`**; Red `#ff969c` on `#3c1c23` = **`7.30:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** copy or bundle official SLDS icons or Salesforce Sans font binaries — they are licensed `CC-BY-ND-4.0`; always use open web fonts (`Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Sans SC`) and `lucide-react` icons inside `LdsObjectBadge`.
2. **NEVER** place white text on dark-mode Cloud Blue (`#4da8ff`) or Completed Green (`#38c97a`) — always pair with `--lds-ink-on-brand` and `--lds-ink-on-green`.
3. **NEVER** replace Lightning Global Chrome (3×3 App Launcher waffle + `#0176d3` underline Global Nav Tabs + Record Highlights Panel + Interlocking Chevron Path + docked Utility Bar) with a generic 4-KPI SaaS dashboard.
4. **NEVER** hardcode `#ffffff`, `#f3f3f3`, or `#eef4ff` directly in TSX scenes — always use `--lds-surface`, `--lds-bg`, `--lds-nav-bg`, and `--lds-bg-sky` so Dark mode inverts cleanly.
5. **NEVER** render ARR amounts, close dates, or probabilities in proportional fonts — enforce `--lds-font-mono` and `.lds-tabular`.
6. **NEVER** leak self-referential spec copy, contrast numbers, or QA checklists into product scene UIs — every surface must read as authentic CRM software.
7. **NEVER** leave buttons, nav tabs, search bars, or utility tray controls inert — wire interactive state to every visible affordance.
