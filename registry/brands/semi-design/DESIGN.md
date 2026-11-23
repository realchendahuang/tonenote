# DESIGN.md — Semi Design Enterprise System (Clean-Room Specification)

> Unofficial clean-room open-source study inspired by **ByteDance Semi Design** (`github.com/bytedance/semi-design` and `semi.design`): cool neutral `#ffffff` / `#f9f9f9` surfaces, stepped `#16161a` / `#232429` / `#2e3038` dark elevation, the 4-step translucent fill ladder (`rgba(46, 50, 56, 0.05..0.13)`), Royal Blue `#0064fa` (`#54a9ff` in dark mode), `3px–6px` control geometry, and live multi-skin DSM theming. All demo entities use the fictional **OrbitAdmin Console (星环企业中台)** with zero proprietary trademarks.

---

## 1. Philosophy: Calm Enterprise Clarity at High Density

Enterprise mid-office consoles (approvals, multi-tenant IAM, procurement ledgers, deployment pipelines) fail when interfaces either drown operators in cluttered gray boxes or waste screen real estate with oversized consumer marketing chrome. Semi Design resolves this tension through four structural disciplines:

1. **Translucent Neutral Depth Instead of Border Soup**: Rather than drawing thick solid outlines around every input, chip, and button, surfaces layer a calibrated 4-step alpha ramp (`--smi-fill-0` through `--smi-fill-3`). Because each fill is semi-transparent, controls automatically harmonize over `#ffffff` cards, `#f9f9f9` workspaces, and `#232429` / `#2e3038` dark panels.
2. **Crisp 3px–6px Control Geometry**: Compact `3px` tags and checkboxes (`--smi-radius-xs`), `4px` buttons and inputs (`--smi-radius-sm`), and `6px` cards and drawers (`--smi-radius-md`) create sharp alignment across multi-column tables without feeling harsh or dated.
3. **High-Contrast Royal Blue Accent with Multi-Skin Token Architecture**: Primary action emphasis lives in a single crisp blue (`--smi-primary`: `#0064fa` Light / `#54a9ff` Dark), architected cleanly so a single scoped class (`.smi-skin-teal` or `.smi-skin-indigo`) re-themes an entire enterprise workspace instantaneously.
4. **Progressive Disclosure via Slide-Over Drawers**: Dense tables keep scanlines flat and scannable while detailed approval timelines, diffs, and audit metadata open inside anchored right-hand workflow drawers (`--smi-bg-drawer`).

---

## 2. Color Architecture (`:root` + `.dark` + Multi-Skin DSM)

| Semantic Role | Token | Light Mode (`:root`) | Dark Mode (`.dark`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Workspace Canvas** | `--smi-bg-canvas` | `#f9f9f9` | `#16161a` | Outer console backdrop & page frame |
| **Primary Surface** | `--smi-bg-surface` | `#ffffff` | `#232429` | Data tables, filter toolbars, primary cards |
| **Elevated Surface** | `--smi-bg-elevated` | `#ffffff` | `#2e3038` | Floating toolbars, popovers, nested preview blocks |
| **Workflow Drawer** | `--smi-bg-drawer` | `#ffffff` | `#232429` | Slide-over approval & detail inspection drawer |
| **Fill Step 0 (Subtle)** | `--smi-fill-0` | `rgba(46, 50, 56, 0.05)` | `rgba(255, 255, 255, 0.06)` | Table hover rows, inset metric wells, secondary input bg |
| **Fill Step 1 (Control)** | `--smi-fill-1` | `rgba(46, 50, 56, 0.08)` | `rgba(255, 255, 255, 0.10)` | Resting tertiary buttons, inactive tags, skeletons |
| **Fill Step 2 (Hover)** | `--smi-fill-2` | `rgba(46, 50, 56, 0.105)` | `rgba(255, 255, 255, 0.14)` | Hovered neutral buttons & selectable chips |
| **Fill Step 3 (Active)** | `--smi-fill-3` | `rgba(46, 50, 56, 0.13)` | `rgba(255, 255, 255, 0.19)` | Active press state & compact filter controls |
| **Primary Brand Fill** | `--smi-primary` | `#0064fa` | `#54a9ff` | Primary CTA, active checkboxes, active tabs |
| **Ink on Primary** | `--smi-ink-on-primary` | `#ffffff` | `#0b1626` | Guaranteed AA/AAA foreground contrast in both modes |
| **Soft Primary Tint** | `--smi-primary-soft` | `rgba(0, 100, 250, 0.09)` | `rgba(84, 169, 255, 0.16)` | Selected table rows, secondary button fills, active nav |
| **Primary Ink** | `--smi-ink` | `#1c1f23` | `#f9f9f9` | Headings, table cell primary labels, form values |
| **Secondary Ink** | `--smi-ink-secondary` | `rgba(28, 31, 35, 0.78)` | `rgba(249, 249, 249, 0.78)` | Body copy, drawer summaries, filter labels |
| **Muted Ink** | `--smi-ink-muted` | `rgba(28, 31, 35, 0.56)` | `rgba(249, 249, 249, 0.56)` | Table column headers, timestamps, field hints |
| **Semantic Status** | `--smi-success` / `--smi-warning` / `--smi-danger` | `#00b365` / `#fc8800` / `#f93920` | `#3dd68c` / `#ffae42` / `#ff6b57` | Approval badges, SLA warnings, rejection & error alerts |

### Multi-Skin DSM Presets
Scoped container classes swap primary semantic tokens without touching neutral fills or typography:
- **Default (`:root`)**: Semi Royal Blue (`#0064fa` Light / `#54a9ff` Dark) for core enterprise suites.
- **Feishu Teal (`.smi-skin-teal`)**: Collaboration Teal (`#00897b` Light / `#2dd4bf` Dark) for knowledge & workspace tools.
- **Studio Indigo (`.smi-skin-indigo`)**: Creative Indigo (`#4f46e5` Light / `#818cf8` Dark) for AI ops & design platforms.

---

## 3. Typography & High-Density Tabular Metrics

- **UI Sans (`--smi-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`.
  - Section Titles: `18px–24px`, `600–700` weight, tight `-0.02em` tracking.
  - Table Cell Primary: `13px–14px`, `500–600` weight, `1.45` line-height.
  - Column Headers & Micro Metadata: `11px–12px`, `600` weight in `--smi-ink-muted`.
- **Technical Monospace (`--smi-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` for workflow IDs (`REQ-4082`), token keys, tenant domains, and audit hashes.
- **Strict Numeric Alignment (`.smi-tabular`)**: Every count badge, latency metric, budget amount, and timestamp uses `font-variant-numeric: tabular-nums`.

---

## 4. Crisp Control Geometry & Hairline Elevation

- `--smi-radius-xs` (`3px`): Status tags, checkboxes, keyboard shortcut badges, inline code chips.
- `--smi-radius-sm` (`4px`): Standard buttons, text inputs, search bars, segmented controls.
- `--smi-radius-md` (`6px`): Cards, data-table containers, dropdown menus, slide-over drawers.
- `--smi-radius-lg` (`8px`): Top-level feature showcases and modal shells.
- **Flat-Edge Elevation**: `--smi-shadow-card` relies on crisp `1px` `--smi-border` hairlines and whisper-thin depth rather than wide diffused drop shadows; `--smi-shadow-elevated` is reserved strictly for floating bulk-action bars and drawers.

---

## 5. Motion Choreography & Restraint

| Token | Duration & Easing | Role |
| :--- | :--- | :--- |
| `--smi-dur-fast` | `120ms` `--smi-ease-standard` | Translucent fill step transitions (`--smi-fill-0` -> `--smi-fill-2`) on row and button hovers |
| `--smi-dur-base` | `180ms` `--smi-ease-standard` | Multi-skin accent crossfades, filter chip toggles, fade-up alerts (`.smi-fade-up`) |
| `--smi-dur-drawer` | `220ms` `--smi-ease-drawer` | Workflow approval side-drawer slide entrance (`.smi-drawer-in`) |

All transitions and keyframe animations collapse automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Interactive Boundaries & Anti-Slop Redlines

- **7-State Control Contract**: Every interactive element explicitly covers default, hover, active press, keyboard `:focus-visible` (`--smi-shadow-focus`), disabled (`--smi-ink-disabled` / reduced opacity), async loading (`SemiSpinner` / `SemiSkeleton`), and error validation (`.smi-input-error` + `aria-invalid="true"` + `role="alert"`).
- **Empty-State Recovery**: Filtered data tables MUST render a clean empty state with an immediate reset action whenever filters or queries exclude all records.
- **NEVER** render white text on `#54a9ff` / `#2dd4bf` bright dark-mode accents — always use `--smi-ink-on-primary`.
- **NEVER** replace the crisp `3px–6px` enterprise control language with `9999px` consumer pill buttons or neon glow borders.
- **NEVER** let Simplified Chinese headlines fall back to serif Songti fonts.
