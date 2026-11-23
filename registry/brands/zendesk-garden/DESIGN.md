# DESIGN.md — Zendesk Garden Calm Support Workbench System

> Unofficial clean-room open-source study grounded in **Zendesk Garden** (`zendeskgarden/react-components`, `Apache-2.0`). Models both **official Light Mode** (`:root` — `#f8f9f9` calm paper canvas, `#ffffff` crisp ticket panes, `#f6f4ef` warm sand wells, `#03363d` Deep Kale navigation chrome, `#1f73b7` Garden Blue interactive controls, `#fff8e6` warm ochre Internal Note mode) and **official Dark Mode** (`.dark` — `#0f1618` low-fatigue spruce-slate canvas, `#151e21` ticket panes, `#072a2f` Deep Kale rail, `#66b6ee` Sky Blue paired with `#0a171c` dark ink). All workflows depict the fictional clean-room helpdesk _HearthLine Support_ using open-source `DM Sans`, `JetBrains Mono`, and `Noto Sans SC`, with zero Zendesk trademarks or proprietary logos.

---

## 1. Philosophy & Visual Thesis: Nordic Calm for High-Empathy Support Teams

Customer support specialists spend eight hours a day resolving urgent escalations across chat, email, and voice queues. Visually noisy interfaces amplify agent burnout and cause costly mistakes — such as accidentally mailing an internal troubleshooting note to an upset customer. Zendesk Garden replaces high-decibel SaaS chrome with **Nordic calm, botanical depth, and unmistakable reply-mode safety**:

1. **Deep Kale Anchor (`--zgd-kale: #03363d`)**: The global navigation bar and view rail rest in grounded Nordic spruce-kale (`#03363d` Light / `#072a2f` Dark), framing neutral paper panes without competing with the customer conversation at the center of the screen.
2. **Warm Sand & Terracotta Restraint (`--zgd-sand`, `--zgd-terracotta-ink`)**: Help center cards, knowledge wells (`.zgd-well`), and warm callouts breathe with `#f6f4ef` / `#f4ebe1` warm linen tints and `#983612` terracotta typography — inviting, organic, and never sterile.
3. **Unmistakable Public Reply vs Internal Note Polarity**: The signature safety primitive of a support desk is the composer mode toggle. **Public Reply** stays crisp `--zgd-surface` (`#ffffff` Light / `#151e21` Dark) with a Garden Blue submit button; switching to **Internal Note** bathes the entire composer box in warm ochre (`--zgd-note-bg: #fff8e6` Light / `#2b2211` Dark) framed by `--zgd-note-border` and a visible padlock badge (`--zgd-note-ink`).
4. **Low-Fatigue Three-Pane Ergonomics**: Ticket properties (requester, assignee, SLA clock, tags) sit neatly in the left column, the chronological customer thread anchors the generous center column, and reusable **Macros** plus customer order history dock on the right so agents resolve complex tickets in one click.
5. **Quiet `4px` / `8px` Hairline Geometry**: Controls resolve cleanly to `--zgd-radius-sm: 4px`, structural panes use `--zgd-radius-md: 8px`, and `1px` hairlines (`--zgd-border`) replace heavy drop shadows to minimize visual clutter over multi-hour shifts.

---

## 2. Color & Surface Hierarchy: Deep Kale, Paper Linen & Five-State Ticket Semantics

Every `--zgd-*` token in `tokens.css` honors Zendesk Garden's calm palette while verifying **WCAG 2.1 AA (`>= 5.0:1`)** across both Light and Dark polarities.

| Semantic Role              | Token (`tokens.css`)                                                  | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Verified Contrast & Support Usage                                                     |
| :------------------------- | :-------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------ |
| **Workbench Canvas**       | `--zgd-bg`                                                            | `#f8f9f9`                         | `#0f1618`                         | Calm paper / deep spruce viewport backdrop (`12.37:1` / `16.22:1` AAA)                |
| **Ticket Pane / Composer** | `--zgd-surface`                                                       | `#ffffff`                         | `#151e21`                         | Ticket threads, Public Reply box, tables (`13.05:1` / `15.03:1` AAA)                  |
| **Warm Sand Well**         | `--zgd-surface-warm`                                                  | `#f6f4ef`                         | `#1c2524`                         | `.zgd-well` knowledge cards, macro previews (`11.87:1` / `10.05:1`)                   |
| **Row Hover / Selected**   | `--zgd-surface-hover` / `--zgd-surface-selected`                      | `#edf0f2` / `#edf7ff`             | `#212e32` / `#132a3b`             | Queue hover wash & active selected ticket row                                         |
| **Deep Kale Rail & Ink**   | `--zgd-kale` / `--zgd-kale-ink`                                       | `#03363d` / `#ffffff`             | `#072a2f` / `#eef2f3`             | Global nav rail & Kale CTA (`13.13:1` Light / `13.49:1` Dark AAA)                     |
| **Kale Secondary / Hover** | `--zgd-kale-hover` / `--zgd-kale-muted`                               | `#064952` / `#b6d6d8`             | `#0c3b42` / `#9dc2c6`             | Rail active hover state & subtle view captions                                        |
| **Warm Sand & Terracotta** | `--zgd-sand` / `--zgd-terracotta-ink`                                 | `#f4ebe1` / `#983612`             | `#322019` / `#f5a582`             | Editorial category tags & SLA attention chips (`6.20:1` / `7.81:1`)                   |
| **Garden Primary Blue**    | `--zgd-primary` / `--zgd-primary-hover`                               | `#1f73b7` / `#144a75`             | `#66b6ee` / `#8ccaf5`             | Submit reply CTA, active filter pill, focus accent                                    |
| **Primary CTA Ink**        | `--zgd-ink-on-primary`                                                | `#ffffff`                         | `#0a171c`                         | **`5.01:1` AA** (Light) / **`8.24:1` AAA** (Dark — never white on `#66b6ee`!)         |
| **Blue Link & Soft Wash**  | `--zgd-primary-ink` / `--zgd-primary-soft` / `--zgd-primary-soft-ink` | `#1f73b7` / `#edf7ff` / `#144a75` | `#66b6ee` / `#132a3b` / `#8ccaf5` | Inline help links (`5.01:1` / `7.66:1`) & secondary washes (`8.54:1` / `8.36:1`)      |
| **Danger CTA & Ink**       | `--zgd-danger` / `--zgd-ink-on-danger`                                | `#cc3340` / `#ffffff`             | `#ff7a84` / `#140b0c`             | Escalate / delete ticket buttons (`5.10:1` Light / `7.73:1` Dark)                     |
| **Primary Ink**            | `--zgd-ink`                                                           | `#293239`                         | `#eef2f3`                         | Ticket subjects, customer messages (`13.05:1` / `15.03:1` AAA)                        |
| **Secondary Prose Ink**    | `--zgd-ink-secondary`                                                 | `#47535c`                         | `#c5d1d5`                         | Body descriptions, macro templates (`7.49:1` / `10.05:1` AAA)                         |
| **Muted Metadata Ink**     | `--zgd-ink-muted`                                                     | `#55616a`                         | `#99adb4`                         | Timestamps, channel tags, field hints (`5.78:1` on `#f6f4ef` / `5.99:1` on `#212e32`) |
| **Hairlines & Soft Halo**  | `--zgd-border` / `--zgd-border-strong` / `--zgd-focus`                | `#d8dcde` / `#87929d` / `#1f73b7` | `#2a393e` / `#587078` / `#66b6ee` | `1px` pane dividers, input frames, `3px` `--zgd-focus-halo` ring                      |
| **Ticket: New**            | `--zgd-new` / `--zgd-new-soft` / `--zgd-new-ink`                      | `#ad5e18` / `#fff6df` / `#7a4d00` | `#f5c55d` / `#33260e` / `#f5c55d` | Untriaged incoming tickets (`6.75:1` Light / `9.15:1` Dark)                           |
| **Ticket: Open**           | `--zgd-open` / `--zgd-open-soft` / `--zgd-open-ink`                   | `#cc3340` / `#fff0f1` / `#9e242f` | `#ff7a84` / `#3a171c` / `#ff969e` | Agent action required (`6.91:1` Light / `7.66:1` Dark)                                |
| **Ticket: Pending**        | `--zgd-pending` / `--zgd-pending-soft` / `--zgd-pending-ink`          | `#1f73b7` / `#edf7ff` / `#144a75` | `#66b6ee` / `#132a3b` / `#8ccaf5` | Waiting on customer reply (`8.54:1` Light / `8.36:1` Dark)                            |
| **Ticket: Solved**         | `--zgd-solved` / `--zgd-solved-soft` / `--zgd-solved-ink`             | `#228f67` / `#eaf7f1` / `#225740` | `#52c496` / `#122c23` / `#7cd9b0` | Confirmed resolution (`7.61:1` Light / `8.80:1` Dark)                                 |
| **Internal Note Ochre**    | `--zgd-note-bg` / `--zgd-note-border` / `--zgd-note-ink`              | `#fff8e6` / `#d99b26` / `#5e3d00` | `#2b2211` / `#d49b38` / `#f5d07a` | Private internal comments & composer (`9.25:1` Light / `10.59:1` Dark AAA)            |

---

## 3. Typography & CJK Discipline: Calm Humanist Reading Rhythm

Customer support threads blend multi-paragraph customer narratives, inline billing snippets, and concise CJK/English metadata. Garden prioritizes sustained reading comfort:

- **Primary Sans Stack (`--zgd-font-sans`)**: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — clean, open counters with gentle warmth that stays crisp from `12px` tag chips up to `28px` Help Center titles.
- **Monospace Telemetry (`--zgd-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — paired with `.zgd-tabular` (`font-variant-numeric: tabular-nums`) for ticket IDs (`#48291`), SLA countdowns (`00:42m`), customer account codes, and webhook logs.
- **CJK Reading Guardrails**: Keep Chinese ticket messages and Help Center answers at `1.65–1.72` line height within `60–72ch` column measure; never let Chinese prose fall back to serif/Songti inside conversational threads.

| Type Role                        | Token             | Size / Line-Height   | Weight    | Support Desk Usage                                          |
| :------------------------------- | :---------------- | :------------------- | :-------- | :---------------------------------------------------------- |
| **Help Center / Ticket Subject** | `--zgd-font-sans` | `20px–28px` / `1.25` | `700`     | Ticket subject header, Help Center hero title               |
| **Pane / Section Heading**       | `--zgd-font-sans` | `15px–16px` / `1.35` | `700`     | Macro rail heading, ticket properties group title           |
| **Conversation Prose**           | `--zgd-font-sans` | `14px` / `1.65`      | `400`     | Customer emails, agent public replies, internal notes       |
| **Control & Queue Label**        | `--zgd-font-sans` | `13px–14px` / `1.4`  | `500–600` | Buttons, queue rows, sidebar view counters                  |
| **Metadata & Helper Text**       | `--zgd-font-sans` | `12px` / `1.45`      | `400–500` | Timestamps, channel labels, field hints (`--zgd-ink-muted`) |
| **Ticket ID & SLA Timer**        | `--zgd-font-mono` | `12px` / `1.4`       | `500–600` | `#48291`, `00:42m`, macro IDs (`.zgd-tabular`)              |

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Deep Kale Top/Side Navigation Chrome**: Anchor every desk view with the compact Deep Kale header (`--zgd-kale`) hosting the clean-room `CanopyLeafMark`, workspace switcher, and agent availability status pill.
2. **Three-Pane Conversation Cadence**: On desktop (`lg:`), allocate `3 / 6 / 3` (or `3 / 5 / 4`) grid tracks so the customer thread always owns the widest central focus while Ticket Properties (left) and Macros + Customer Profile (right) remain glanceable without modal hopping.
3. **Calm `16px` Pane Gaps & Hairline Separation**: Separate adjacent `.zgd-pane` cards with `16px` gaps and `1px solid var(--zgd-border)` rules, reserving `.zgd-well` (`--zgd-surface-warm`) for knowledge snippets and secondary guidance.
4. **390px & 540px Mobile Safety**: Root scene wrappers declare `overflow-x-hidden`; all multi-pane grid columns carry `min-w-0` and stack vertically on small viewports (`grid-cols-1 lg:grid-cols-12`); ticket queue and governance tables always render inside `overflow-x-auto` containers.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `CanopyLeafMark`, `ZgdIcon`, `ZgdTopBar`, `ZgdButton` (`primary | kale | default | basic | danger`), `ZgdTicketStatus` (`new | open | pending | solved`), `ZgdWell`, `ZgdTextField`, `ZgdSwitch`, `ZgdDotsLoader`, `ZgdSkeleton`.

### Interactive 7-State Matrix

| Component                         | Default                                                     | Hover                                                | Active / Focus-Visible                                                                    | Disabled / Loading / Error                                                  |
| :-------------------------------- | :---------------------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| **`ZgdButton` (Primary / Kale)**  | `--zgd-primary` or `--zgd-kale`, `4px` radius               | `--zgd-primary-hover` / `--zgd-kale-hover` (`100ms`) | `2px` `--zgd-focus` + `3px` `--zgd-focus-halo`                                            | `disabled` (`opacity-50`); `loading` (`aria-busy="true"` + `ZgdDotsLoader`) |
| **`ZgdTicketStatus`**             | Compact `4px` or pill semantic badge with tinted `-soft` bg | Subtle hover highlight in filter bar                 | Selected filter ring in `--zgd-primary`                                                   | Always displays explicit text (`New`, `Open`, `Pending`, `Solved`)          |
| **Composer Mode Toggle**          | White `--zgd-surface` for **Public Reply**                  | Subtle tab hover wash                                | **Internal Note** switches container to `--zgd-note-bg` + `--zgd-note-border` + lock icon | Empty message submit disabled with hint                                     |
| **`ZgdTextField` (`.zgd-input`)** | `4px` radius, `1px solid var(--zgd-border-strong)`          | Border tints to `--zgd-primary`                      | `--zgd-primary` border + `3px` `--zgd-focus-halo`                                         | `.zgd-input-error` (`--zgd-danger`), `aria-invalid`, `role="alert"`         |
| **Macro Rail Card**               | `.zgd-well` (`--zgd-surface-warm`), `1px` hairline          | Border shifts to `--zgd-primary` (`150ms`)           | Click inserts full localized reply & updates tags immediately                             | Confirmation toast in `--zgd-solved-soft`                                   |

### Nordic Calm Motion Tokens

| Token              | Value                                  | Purpose                                                               |
| :----------------- | :------------------------------------- | :-------------------------------------------------------------------- |
| `--zgd-dur-fast`   | `100ms`                                | Button fills, input border tints, Public/Internal composer switch     |
| `--zgd-dur-normal` | `150ms`                                | Queue row hover washes, macro card highlights                         |
| `--zgd-dur-pane`   | `180ms`                                | Newly posted thread message & panel reveal (`@keyframes zgd-pane-in`) |
| `--zgd-ease-calm`  | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Quiet, non-elastic Nordic settle                                      |

All transitions and keyframes (`zgd-pane-in`, `zgd-dot-pulse`, `zgd-skeleton-pulse`) drop cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination in both Light (`:root`) and Dark (`.dark`) modes surpasses **WCAG 2.1 AA (`>= 5.0:1`)**:

- **Light Mode Verified Ratios**:
  - `--zgd-ink` (`#293239`) on `--zgd-surface` (`#ffffff`) = **`13.05:1`** (AAA), on `--zgd-bg` (`#f8f9f9`) = **`12.37:1`** (AAA), and on `--zgd-surface-warm` (`#f6f4ef`) = **`11.87:1`** (AAA).
  - `--zgd-ink-secondary` (`#47535c`) on `#f8f9f9` = **`7.49:1`** (AAA); `--zgd-ink-muted` (`#55616a`) on `--zgd-surface-warm` (`#f6f4ef`) = **`5.78:1`** (AA).
  - `--zgd-kale-ink` (`#ffffff`) on `--zgd-kale` (`#03363d`) = **`13.13:1`** (AAA); `--zgd-ink-on-primary` (`#ffffff`) on `--zgd-primary` (`#1f73b7`) = **`5.01:1`** (AA); `--zgd-ink-on-danger` (`#ffffff`) on `--zgd-danger` (`#cc3340`) = **`5.10:1`** (AA).
  - Ticket statuses & Internal Note: New `#7a4d00`/`#fff6df` (**`6.75:1`**), Open `#9e242f`/`#fff0f1` (**`6.91:1`**), Pending `#144a75`/`#edf7ff` (**`8.54:1`**), Solved `#225740`/`#eaf7f1` (**`7.61:1`**), Internal Note `#5e3d00`/`#fff8e6` (**`9.25:1`** AAA), Terracotta `#983612`/`#f4ebe1` (**`6.20:1`**).
- **Dark Mode Polarity Rules**:
  - Never put `#ffffff` ink over Dark Mode Sky Blue (`#66b6ee`, `2.2:1` fail) or Danger Pink (`#ff7a84`). Dark mode pairs `--zgd-primary` (`#66b6ee`) with `--zgd-ink-on-primary` (`#0a171c`) at **`8.24:1` AAA**, and `--zgd-danger` (`#ff7a84`) with `--zgd-ink-on-danger` (`#140b0c`) at **`7.73:1` AAA**.
  - Dark reading surfaces: `--zgd-ink` (`#eef2f3`) on `--zgd-surface` (`#151e21`) = **`15.03:1`** (AAA); `--zgd-ink-secondary` (`#c5d1d5`) on `--zgd-surface-warm` (`#1c2524`) = **`10.05:1`** (AAA); `--zgd-ink-muted` (`#99adb4`) on `--zgd-surface-hover` (`#212e32`) = **`5.99:1`** (AA).
  - Dark ticket pills and Internal Note ochre (`#f5d07a` on `#2b2211` = **`10.59:1` AAA**) preserve instant visual differentiation without blinding late-shift agents.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** style Public Reply and Internal Note composers with identical white backgrounds — the warm ochre surface (`--zgd-note-bg`, `--zgd-note-border`) + explicit lock label is mandatory support-desk safety grammar.
2. **DO NOT** render white text (`#ffffff`) over Dark Mode `--zgd-primary` (`#66b6ee`) or `--zgd-danger` (`#ff7a84`) — always use `--zgd-ink-on-primary` and `--zgd-ink-on-danger`.
3. **DO NOT** drown the workspace in high-saturation neon gradients, heavy blur shadows, or aggressive marketing animations — Garden exists to reduce agent eye fatigue.
4. **DO NOT** rely on colored dots alone for ticket statuses — always pair New / Open / Pending / Solved colors with crisp readable badges (`ZgdTicketStatus`).
5. **DO NOT** let ticket tables overflow on `390px` screens — always enclose queue and macro governance tables in `overflow-x-auto`.
6. **DO NOT** overuse Deep Kale (`#03363d`) as a full-page body canvas in Light Mode — keep Kale anchored to top/side chrome, hero bands, and deliberate high-emphasis CTAs.
7. **DO NOT** embed Zendesk geometric Z logos or proprietary brand illustrations — use clean-room `CanopyLeafMark`.
