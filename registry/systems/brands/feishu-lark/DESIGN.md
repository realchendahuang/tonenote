# DESIGN.md — Feishu / Lark Universe Design System

> Unofficial open-source design study grounded in live inspection of **Feishu / Lark** (`feishu.cn`, `larksuite.com`) and **Universe Design**. Captures Universe Blue (`#3370ff` Light / `#4e83fd` Dark), crisp neutral surface ladders (`#ffffff` / `#f8f9fa` / `#f5f6f7` / `#f2f3f5` Light; `#14161a` / `#1d2026` / `#252932` Dark), razor-sharp `6px–8px` workspace geometry, Feishu Docs inline comment anchors & slash-block editing, Multidimensional Bitable (`多维表格`) view tabs with soft semantic tags, Messenger pinned topic cards & emoji reactions, collapsible Feishu AI (`飞书智能伙伴`) sidebars, and enterprise SSO / QR login. Uses geometric emblem `FeishuWingMark` with zero proprietary bird logo artwork.

---

## 1. Philosophy & Visual Thesis: High-Velocity Collaborative Clarity

Feishu / Lark treats enterprise collaboration as a unified, distraction-free thinking surface where messaging, long-form documents, and structured databases share one coherent visual grammar. Three design principles govern the system:

1. **Crisp Neutral Restraint (`#1f2329` Ink + `#dee0e3` Hairlines)**: Instead of heavy drop shadows or colorful page chrome, structure comes from clean neutral steps (`#ffffff` canvas, `#f5f6f7` sidebar rail, `#f8f9fa` secondary wells, `#f2f3f5` quiet controls) separated by `1px` hairline borders.
2. **Tight `6px–8px` Enterprise Geometry**: Controls, tabs, table containers, and workspace cards use disciplined `--fs-radius-sm` (`6px`) and `--fs-radius-md` (`8px`) radii rather than oversized consumer bubbles. Tight radii preserve scanlines across dense Bitable grids, knowledge trees, and Messenger topic threads.
3. **Signal-Only Color Hierarchy**: Universe Blue (`--fs-primary`, `#3370ff` Light / `#4e83fd` Dark) marks primary actions, active selections, and focus states, while Lark Mint (`--fs-mint`, `#00d6b9`) and Bitable soft status tags provide color-coded metadata without competing against written prose.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                | Light Mode (`:root` Default)                  | Dark Mode (`.dark`)                            | Workspace & Product Role                                               |
| :-------------------------------------------------- | :-------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------- |
| `--fs-bg` / `--fs-bg-canvas`                        | `#ffffff`                                     | `#14161a`                                      | Primary viewport canvas, Messenger backdrop, auth backdrop             |
| `--fs-bg-sidebar`                                   | `#f5f6f7`                                     | `#1d2026`                                      | Collapsible knowledge tree, Messenger chat list, left workspace rail   |
| `--fs-bg-surface`                                   | `#f8f9fa`                                     | `#252932`                                      | Kanban columns, toolbar strips, subtle settings panels                 |
| `--fs-bg-subtle`                                    | `#f2f3f5`                                     | `#2b303b`                                      | Segmented control tracks, neutral tags, inline badges, `.fs-skeleton`  |
| `--fs-bg-elevated`                                  | `#ffffff`                                     | `#252932`                                      | Elevated cards, Bitable popovers, QR login panel, AI side drawer       |
| `--fs-bg-hover` / `--fs-bg-active`                  | `#ebedf0` / `#e8efff`                         | `#303642` / `#1f2c47`                          | Sidebar row hover wash & selected document/channel highlight           |
| `--fs-bg-doc` / `--fs-bg-code`                      | `#ffffff` / `#f5f6f7`                         | `#191c22` / `#101216`                          | Feishu Docs writing sheet & monospace formula/snippet wells            |
| `--fs-ink` / `--fs-ink-secondary`                   | `#1f2329` / `#51565d`                         | `#f0f2f5` / `#c5cbd6`                          | Primary headings/body ink & secondary workspace labels                 |
| `--fs-ink-muted` / `--fs-ink-placeholder`           | `#646a73` / `#8f959e`                         | `#a6acb8` / `#757c8a`                          | AA timestamps, counts & captions; placeholder token for inputs only    |
| `--fs-primary` / `--fs-primary-hover`               | `#3370ff` / `#1456f0`                         | `#4e83fd` / `#3370ff`                          | Primary CTA fill, active send button, Gantt progress bar               |
| `--fs-primary-active` / `--fs-primary-fg`           | `#1047cc` / `#ffffff`                         | `#6897ff` / `#ffffff`                          | Pressed primary fill & crisp white foreground ink                      |
| `--fs-primary-text` / `--fs-primary-soft`           | `#245bdb` / `#eef3ff`                         | `#709cf2` / `#1f2c47`                          | Active tab text, inline links, blue Bitable tag & selected nav wash    |
| `--fs-primary-soft-hover` / `--fs-primary-border`   | `#e1ebff` / `#bacefd`                         | `#263759` / `#385594`                          | Active pill hover wash & crisp blue tag/reaction outline               |
| `--fs-ai-blue` / `--fs-ai-soft` / `--fs-ai-border`  | `#447fff` / `#f0f5ff` / `#c5d7ff`             | `#6495ff` / `#1d2842` / `#36528f`              | Feishu AI companion highlight, prompt chips & AI summary container     |
| `--fs-mint` / `--fs-mint-soft` / `--fs-mint-ink`    | `#00d6b9` / `#e6fbf7` / `#007a68`             | `#00d6b9` / `#13332e` / `#4de6cf`              | Lark Mint accent, verified org badges, Bitable mint status pill        |
| `--fs-success` / `--fs-success-soft` / `-ink`       | `#34c724` / `#e8f9e6` / `#1f7a17`             | `#3ec930` / `#183019` / `#6fe364`              | Completed milestones, synced state, published doc badge                |
| `--fs-warning` / `--fs-warning-soft` / `-ink`       | `#ff8800` / `#fff3e0` / `#ad5400`             | `#ff9c2a` / `#362614` / `#ffb55e`              | Pending review tag, approaching deadline warning                       |
| `--fs-danger` / `--fs-danger-soft` / `-ink`         | `#f54a45` / `#fdeceb` / `#c42b26`             | `#f76964` / `#3b1c1d` / `#ff9692`              | Blocked status tag, validation error (`.fs-field-error`), high risk    |
| `--fs-purple` / `--fs-purple-soft` / `-ink`         | `#7f3bf5` / `#f2ebfe` / `#5e24c7`             | `#9e6bff` / `#2a2042` / `#bfa0ff`              | Bitable workflow/design category tag & AI automation badge             |
| `--fs-border` / `--fs-border-subtle` / `-strong`    | `#dee0e3` / `rgba(31,35,41,0.08)` / `#c9cdd4` | `#373c46` / `rgba(240,242,245,0.08)` / `#474e5c` | Table gridlines, card strokes, sidebar dividers, hover borders       |
| `--fs-border-focus` / `--fs-border-danger`          | `#3370ff` / `rgba(245,74,69,0.45)`            | `#709cf2` / `rgba(247,105,100,0.45)`           | Focus ring outline & invalid field border                              |
| `--fs-comment-highlight` / `--fs-comment-border`    | `#fff5d6` / `#f5b82e`                         | `rgba(245,184,46,0.16)` / `#d99b1e`            | Feishu Docs inline commented text highlight & bottom underline anchor  |
| `--fs-hero-glow-blue` / `--fs-hero-glow-mint`       | Soft `8.5%` blue + `9%` mint radial glow      | Deep `14%` blue + `10%` mint glow              | `.fs-hero-backdrop` subtle landing horizon tint                        |

---

## 3. Typography & Bilingual Density Scale

- **UI & Document Stack (`--fs-font-sans` & `--fs-font-display`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — keeps CJK and Latin baseline metrics aligned inside dense Bitable cells, doc outlines, and Messenger cards.
- **Formula, Slash-Command & Telemetry Stack (`--fs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.fs-tabular` for record IDs, dates, Gantt timelines, and completion ratios.

| Role                             | Token / Utility                  | Size / Leading       | Weight & Tracking          | Usage                                                          |
| :------------------------------- | :------------------------------- | :------------------- | :------------------------- | :------------------------------------------------------------- |
| **Landing Display Headline**     | `--fs-font-display`              | `36px–48px` / `1.18` | `600–700`, `-0.025em`      | Enterprise suite hero slogan over `.fs-hero-backdrop`          |
| **Feishu Doc Title (H1)**        | `--fs-font-display`              | `24px–30px` / `1.3`  | `600`, `-0.015em`          | Cloud Doc page heading above collaborator bar                  |
| **Doc Body & Messenger Thread**  | `--fs-font-sans`                 | `14.5px` / `1.7`     | `400`, `0`                 | Long-form specs, inline commented paragraphs, chat messages    |
| **Bitable Cell & Toolbar UI**    | `--fs-font-sans`                 | `13px–13.5px` / `1.4`| `400–500`, `0`             | Grid cells, view tabs (`表格` / `看板` / `甘特`), sidebar nav  |
| **Status Tags & Badges**         | `--fs-font-sans`                 | `11.5px–12px` / `1.3`| `500`, `0`                 | Soft colorful Bitable tags, emoji reaction counters, unread    |
| **Formulas, IDs & Dates**        | `--fs-font-mono` + `.fs-tabular` | `12px` / `1.45`      | `400–500`, `tabular-nums`  | Record keys, SAML entity IDs, Gantt day ticks, slash hints     |

---

## 4. Layout Rhythm, Crisp Geometry & Elevation

1. **Multi-Pane Collaboration Shell**: Standard workspace screens compose a `224px–248px` `--fs-bg-sidebar` tree/chat rail beside a pure `--fs-bg-canvas` primary pane, plus an optional `300px–340px` collapsible right drawer for **inline doc comments** or **Feishu AI (`飞书智能伙伴`)**.
2. **Tight Radii Scale**:
   - `--fs-radius-xs` (`4px`): Bitable status tags, keyboard shortcut chips, inline comment highlights.
   - `--fs-radius-sm` (`6px`): Buttons, text inputs, view tab pills, sidebar tree items, emoji reaction chips.
   - `--fs-radius-md` (`8px`): Workspace cards, pinned Messenger topic cards, slash-command popovers, table frames.
   - `--fs-radius-lg` (`10px`): Auth cards, Feishu AI summary panels, elevated landing preview frame.
   - `--fs-radius-pill` (`9999px`): Avatars, unread counters, toggle switches.
3. **Subtle Elevation**: Resting panels rely on `1px solid var(--fs-border)` with `--fs-shadow-sm`; only floating popovers, slash menus, and auth panels use `--fs-shadow-card` or `--fs-shadow-popover`.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `FeishuWingMark`, `FsIcon`, `FsButton`, `FsTag`, `FsViewTabs`, `FsAvatar`, `FsInput`, `FsSwitch`, `FsCard`, `FsSpinner`, `FsSkeleton`.

| Component                     | Default                                                  | Hover                                    | Active / Focus-Visible                                            | Disabled / Loading / Error                                                     |
| :---------------------------- | :------------------------------------------------------- | :--------------------------------------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| **`FsButton` (`primary`)**    | `--fs-primary` fill, `--fs-primary-fg` ink, `6px` radius | `--fs-primary-hover` (`120ms`)           | `scale(0.98)` (`.fs-control`), `--fs-shadow-focus`                | `disabled`: `opacity: 0.45`; `loading`: `<FsSpinner>`                          |
| **`FsViewTabs`**              | `--fs-bg-subtle` `6px` bar, `--fs-ink-secondary` items   | Item tints to `--fs-ink`                 | Selected tab elevates to `--fs-bg-elevated` + `--fs-primary-text` | `role="tab"` + `aria-selected` keyboard accessible                             |
| **`FsTag` (Bitable Status)**  | Soft pastel fill (`--fs-*-soft`) + high-contrast `-ink`  | Subtle border highlight when interactive | Clickable tags cycle status with `120ms` color fade               | Strictly `4px` radius (`--fs-radius-xs`), never puffy `20px` bubbles           |
| **`FsInput`**                 | `--fs-bg-elevated`, `1px` `--fs-border`, `6px` radius    | Border strengthens to `--fs-border-strong` | `.fs-field-ring`: `--fs-border-focus` + `--fs-shadow-focus`     | `.fs-field-error`: `--fs-danger` + `--fs-shadow-danger`, `aria-invalid`, `role="alert"` |
| **AI Panel & Comment Drawer** | Docked right pane with `1px` `--fs-border` left rule     | Subtle action chip wash (`--fs-ai-soft`) | Enters via `.fs-panel-in` (`--fs-dur-panel: 240ms`)               | AI generation indicator pulses softly via `.fs-ai-pulse`                       |

### Motion Tokens

- `--fs-dur-fast` (`120ms`) with `--fs-ease-universe` (`cubic-bezier(0.2, 0.8, 0.2, 1)`): row hovers, reaction toggles, button press micro-scale.
- `--fs-dur-base` (`180ms`): Bitable view tab indicator, focus ring bloom.
- `--fs-dur-panel` (`240ms`): `.fs-panel-in` reveal for inline comment threads, slash menus, and Feishu AI drawer.
- All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every text and control pairing across both `:root` and `.dark` is audited for **WCAG 2.1 AA (`>= 4.5:1` body/muted ink, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--fs-ink` (`#1f2329`) on `--fs-bg` (`#ffffff`) = **`15.78:1`** (AAA); on `--fs-bg-surface` (`#f8f9fa`) = **`14.97:1`** (AAA).
  - `--fs-ink-secondary` (`#51565d`) on `#ffffff` = **`7.40:1`** (AAA); `--fs-ink-muted` (`#646a73`) on `#ffffff` = **`5.45:1`** (AA) and on `#f8f9fa` = **`5.17:1`** (AA). Note: `--fs-ink-placeholder` (`#8f959e`) is strictly reserved for input placeholders.
  - `--fs-primary-fg` (`#ffffff`) on `--fs-primary` (`#3370ff`) = **`4.28:1`** (passes UI component & bold button contrast `>= 3.0:1`); `--fs-primary-text` (`#245bdb`) on `#ffffff` = **`5.84:1`** (AA) and on `--fs-primary-soft` (`#eef3ff`) = **`5.26:1`** (AA).
  - Soft Bitable tags: `--fs-mint-ink` on `--fs-mint-soft` = **`4.90:1`**, `--fs-success-ink` on `--fs-success-soft` = **`4.96:1`**, `--fs-warning-ink` on `--fs-warning-soft` = **`4.73:1`**, `--fs-danger-ink` on `--fs-danger-soft` = **`4.94:1`**, `--fs-purple-ink` on `--fs-purple-soft` = **`7.09:1`**.
- **Dark Mode (`.dark`)**:
  - `--fs-ink` (`#f0f2f5`) on `--fs-bg` (`#14161a`) = **`16.15:1`** (AAA); on `--fs-bg-surface` (`#252932`) = **`12.99:1`** (AAA).
  - `--fs-ink-muted` (`#a6acb8`) on `#14161a` = **`7.95:1`** (AAA) and on `#252932` = **`6.39:1`** (AA).
  - `--fs-primary-fg` (`#ffffff`) on `--fs-primary` (`#4e83fd`) = **`3.51:1`** (passes UI component contrast `>= 3.0:1`); `--fs-primary-text` (`#709cf2`) on `#14161a` = **`6.66:1`** (AA) and on `--fs-primary-soft` (`#1f2c47`) = **`5.12:1`** (AA).
  - Dark Bitable tags all exceed **`7.0:1`** against their tinted dark chips.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** bloat cards, buttons, or table rows with `20px–28px` consumer bubble radii — Feishu / Lark's visual discipline relies on crisp `6px–8px` radii (`--fs-radius-sm` / `--fs-radius-md`).
2. **DO NOT** drown collaboration panes in heavy drop shadows or multi-stop neon AI gradients — use `1px solid var(--fs-border)` hairlines and restrained `--fs-ai-soft` washes for Feishu AI surfaces.
3. **DO NOT** use `--fs-ink-placeholder` (`#8f959e`) for timestamps, read counts, or table metadata — always render readable secondary copy in `--fs-ink-muted` or `--fs-ink-secondary`.
4. **DO NOT** let Bitable status tags use saturated neon fills with unreadable white text — pair `--fs-*-soft` backgrounds with calibrated `--fs-*-ink` text so dense multi-column grids remain effortless to scan.
5. **DO NOT** hardcode light hex values inside workspace components — consume semantic `--fs-*` tokens so Dark Mode (`#14161a` / `#1d2026` / `#252932`) flips seamlessly.
6. **DO NOT** omit `min-w-0` and horizontal scroll containers (`overflow-x-auto`) on Bitable tables and Gantt timelines at narrow viewports.
7. **DO NOT** copy Feishu or Lark's proprietary bird trademark SVG — use the geometric `FeishuWingMark` pennant or the host organization's own mark.
