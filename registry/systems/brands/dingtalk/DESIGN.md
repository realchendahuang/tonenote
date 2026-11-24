# DESIGN.md — DingTalk Enterprise Workbench & AI Assistant Design System

> Unofficial clean-room open-source study grounded in live inspection of **DingTalk** (`dingtalk.com` & DingTalk Design). Captures DingTalk's crisp pure-white and `#f5f7fa` modular workbench ladder (Dark `#121417` / `#1b1e23` / `#23272e`), measured `#171a1d` primary ink, bold `600`-weight pure black marketing headlines (`#000000` Light / `#ffffff` Dark) with stark black hero pill CTAs, unmistakable **DingTalk Blue** (`#007fff` brand / `#0070e8` Light primary / `#389bff` Dark primary paired with `#09131f` ink), execution-first **DING read-receipt counters**, **OA approval workflow cards**, enterprise **org-chart rails**, and slash-triggered **AI Assistant (`AI 助理`)** panels. Uses clean-room geometric mark `DingSparkMark` with zero proprietary wing logos.

---

## 1. Philosophy & Visual Thesis: Clarity for High-Velocity Organization Execution

DingTalk's visual language bridges two complementary poles of modern Chinese enterprise software: **editorial high-contrast authority on the surface** (`#000000` headlines and stark black pill CTAs on `dingtalk.com`) and **clinical, zero-ambiguity operational density inside the product** (Workbench tiles, org-chart trees, OA approval timelines, and DING read receipts). Three structural principles hold the system together:

1. **Pure Canvas + Cool Slate Utility Wells**: Content canvases remain crisp `#ffffff` (`#121417` Dark) so dense approval forms, message threads, and organizational tables stay effortless to scan. Supporting rails, modular app tiles, and resting inputs step into cool neutral slate (`#f5f7fa` → `#edf0f5` Light; `#1b1e23` → `#23272e` → `#2b3038` Dark) separated by hairline `#e2e6ed` / `#323842` dividers.
2. **Dual Accent Discipline (Stark Black CTA + DingTalk Blue Action)**: On marketing and primary entry surfaces, a bold `600`-weight pure black display headline (`--dt-ink-display`) pairs with a stark black pill button (`--dt-cta-bg`) for authoritative contrast. Inside operational workflows, **DingTalk Blue** (`--dt-primary`: `#0070e8` Light / `#389bff` Dark) marks active navigation, primary approve/submit controls, DING nudges, and AI Assistant highlights.
3. **Closed-Loop Accountability Primitives**: Unlike consumer chat apps, every enterprise action carries explicit state telemetry — read-receipt ratios (`已读 18/20` / `2人未读` with expandable unread rosters and one-click DING reminders), OA approval stage badges (`审批中`, `已通过`, `已驳回`, `催办中`), and verified organization tenant badges.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`) | Light Mode (`:root`) | Dark Mode (`.dark`) | Enterprise Product Role |
| :--- | :--- | :--- | :--- |
| `--dt-bg` / `--dt-bg-canvas` | `#ffffff` | `#121417` | Primary viewport canvas, IM thread pane, OA workspace backdrop |
| `--dt-bg-sidebar` / `--dt-bg-surface` | `#f5f7fa` | `#1b1e23` / `#23272e` | Left enterprise rail, org-chart panel, modular utility wells |
| `--dt-bg-subtle` / `--dt-bg-hover` | `#edf0f5` | `#2b3038` / `#2e343d` | Hover states, table headers, `.dt-skeleton` shimmer blocks |
| `--dt-bg-elevated` | `#ffffff` | `#23272e` | Floating OA approval cards, DING read-receipt popovers, auth cards |
| `--dt-bg-bubble` / `--dt-bg-ai` | `#e8f3ff` / `#f3f8ff` | `#172b45` / `#172234` | Outgoing IM message bubbles & AI Assistant inline summary cards |
| `--dt-ink` / `--dt-ink-display` | `#171a1d` / `#000000` | `#f2f4f8` / `#ffffff` | Measured primary body ink & bold 600-weight display headlines |
| `--dt-ink-secondary` | `#434952` | `#c5ccd6` | Approval subtitles, org member roles, secondary labels |
| `--dt-ink-muted` / `--dt-ink-placeholder` | `#555c66` / `#868e99` | `#a3acb9` / `#737c8a` | AA timestamps & captions (`--dt-ink-muted`); placeholders only (`--dt-ink-placeholder`) |
| `--dt-primary` / `--dt-primary-hover` | `#0070e8` / `#005ec4` | `#389bff` / `#4da6ff` | Primary approval actions, active tabs, DING send buttons |
| `--dt-primary-active` / `--dt-primary-fg` | `#004da3` / `#ffffff` | `#1f8bff` / `#09131f` | Pressed primary fill & high-contrast foreground text |
| `--dt-primary-text` / `--dt-brand-blue` | `#0066e6` / `#007fff` | `#4da6ff` / `#389bff` | Active sidebar labels, slash command highlights, brand emblem |
| `--dt-brand-bright` / `--dt-primary-soft` | `#0089ff` / `#e8f3ff` | `#5cadff` / `#172b45` | Bright highlight accents & active pill/tile background wash |
| `--dt-primary-soft-hover` / `--dt-primary-border` | `#d8ebff` / `#a8d1ff` | `#1e385a` / `#295387` | Soft button hover & selected brand pill perimeter |
| `--dt-cta-bg` / `--dt-cta-hover` / `--dt-cta-fg` | `#000000` / `#24282e` / `#ffffff` | `#ffffff` / `#e5e9f0` / `#121417` | Signature dingtalk.com stark hero pill CTA |
| `--dt-success` / `--dt-success-soft` / `--dt-success-ink` | `#00b365` / `#e6f8ef` / `#007a45` | `#22c55e` / `#132d22` / `#3dd68c` | Approved OA workflows, all-read receipts, verified org shields |
| `--dt-warning` / `--dt-warning-soft` / `--dt-warning-ink` | `#ff8a00` / `#fff4e5` / `#a34f00` | `#ff9c2a` / `#302312` / `#ffb547` | Pending OA approvals, unread DING reminders, SLA alerts |
| `--dt-danger` / `--dt-danger-soft` / `--dt-danger-ink` | `#f23d3d` / `#feecec` / `#c42323` | `#f55b5b` / `#35181b` / `#ff8585` | Rejected approvals, urgent escalations, form validation errors |
| `--dt-border` / `--dt-border-strong` | `#e2e6ed` / `#cbd2dc` | `#323842` / `#454d5b` | Card frames, rail dividers, resting inputs, org tree connectors |
| `--dt-border-subtle` / `--dt-border-focus` / `--dt-border-danger` | `rgba(23,26,29,0.06)` / `#0070e8` / `rgba(242,61,61,0.42)` | `rgba(255,255,255,0.06)` / `#4da6ff` / `rgba(245,91,91,0.45)` | Hairline separators, focus outlines, error borders |
| `--dt-hero-wash` / `--dt-hero-grid` | Soft DingTalk Blue radial wash + `4.5%` grid | Deep slate-blue radial wash + `4.5%` grid | `.dt-hero-surface` structured enterprise landing backdrop |

---

## 3. Typography & Bilingual Enterprise Hierarchy

- **Display & Product UI (`--dt-font-display`, `--dt-font-sans`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — keeps CJK headings taut and authoritative at `600` weight while maintaining crisp Latin letterforms for tenant slugs, OKRs, and slash commands.
- **Tabular IDs & Telemetry (`--dt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` paired with `.dt-tabular` (`font-variant-numeric: tabular-nums`) so OA ticket numbers (`OA-2026-0842`), read counts (`18/20`), timestamps (`10:24`), and slash triggers (`/总结纪要`) align vertically without jitter.

| Role | Token / Utility | Size / Leading | Weight & Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `--dt-font-display` | `34px–50px` / `1.14` | `600`, `-0.03em` | `dingtalk.com` headline in `--dt-ink-display` |
| **Workbench H1** | `--dt-font-sans` | `20px–24px` / `1.28` | `600`, `-0.02em` | Workbench module headers, Admin console titles |
| **Card & OA Title** | `--dt-font-sans` | `14.5px–16px` / `1.4` | `600`, `-0.01em` | Approval request headings, org group names |
| **Body & IM Prose** | `--dt-font-sans` | `13.5px–14.5px` / `1.6` | `400`, `0` | Enterprise chat messages, approval descriptions |
| **Controls & Tiles** | `--dt-font-sans` | `12.5px–13.5px` / `1.35` | `500`, `0` | Workbench app labels, buttons, slash menu items |
| **Telemetry & Receipts** | `--dt-font-mono` + `.dt-tabular` | `11.5px–12.5px` / `1.4` | `500`, `tabular-nums` | DING read counters (`18/20`), ticket IDs, quotas |

---

## 4. Layout Rhythm, Modular Geometry & Elevation

1. **Workbench Multi-Pane Structure**: Left organization & department navigation rail (`--dt-bg-sidebar`, `248px` on desktop) + crisp `--dt-bg-canvas` main workspace split into modular app tiles (`考勤打卡`, `OA 审批`, `智能人事`, `报销`, `日程`, `低代码`) and live action queues.
2. **Enterprise IM Three-Layer Rhythm**: Verified org conversation list on the left (`--dt-bg-sidebar`), message stream with clickable DING read-receipt badges and embedded OA cards in the center, and an anchored composer supporting `/` slash triggers for AI Assistant workflows.
3. **Radius Ladder**:
   - `--dt-radius-xs` (`6px`): inline badges, approval stage tags, keyboard hints.
   - `--dt-radius-sm` (`8px`): sidebar nav rows, compact inputs, standard action buttons, table wrappers.
   - `--dt-radius-md` (`12px`): workbench utility tiles, OA approval cards, IM message bubbles, slash menu rows.
   - `--dt-radius-lg` (`16px`): floating auth cards, admin policy sections, DING unread roster popovers (`--dt-shadow-popover`).
   - `--dt-radius-xl` (`20px`): landing interactive preview frames.
   - `--dt-radius-pill` (`9999px`): signature stark black hero CTAs, read-receipt capsules, toggle switches.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `DingSparkMark`, `DtIcon`, `DtButton` (`primary` | `cta` | `soft` | `outline` | `ghost` | `danger`), `DtReadReceiptBadge`, `DtApprovalStatus`, `DtInput`, `DtSwitch`, `DtCard`, `DtSpinner`, `DtSkeleton`.

| Component | Default | Hover | Active / Focus-Visible | Disabled / Loading / Error |
| :--- | :--- | :--- | :--- | :--- |
| **`DtButton` (`primary`)** | `--dt-primary` fill, `--dt-primary-fg` ink | `--dt-primary-hover` (`120ms`) | `scale(0.98)` (`.dt-control`); `--dt-shadow-focus` | `disabled`: `opacity: 0.45`; `loading`: `<DtSpinner>` |
| **`DtButton` (`cta`)** | `--dt-cta-bg` (`#000000` / `#ffffff`) pill, `--dt-cta-fg` | `--dt-cta-hover` | `scale(0.98)` + `--dt-shadow-focus` | Hero conversion anchor; never overused inside tables |
| **`DtReadReceiptBadge`** | `全部已读` (`--dt-success-soft`) or `已读 18/20` (`--dt-primary-soft`) | Soft fill intensifies (`120ms`) | Click opens unread roster popover (`.dt-slide-up`) | Urgent unread indicator pulses gently via `.dt-ding-pulse` |
| **`DtApprovalStatus`** | Semantic soft pill (`pending` / `approved` / `rejected` / `urgent`) | Static status telemetry | Tabular dot + AA semantic ink | Always uses `--dt-success-ink`, `--dt-warning-ink`, or `--dt-danger-ink` |
| **`DtInput`** | `--dt-bg-surface`, `1px solid var(--dt-border)` | Border tightens to `--dt-border-strong` | `.dt-field-ring`: `--dt-border-focus` + `--dt-shadow-focus` | `.dt-input-error`: `--dt-danger` + `--dt-shadow-danger`, `aria-invalid`, `role="alert"` |

### Motion Tokens

- `--dt-dur-fast` (`120ms`) with `--dt-ease-crisp` (`cubic-bezier(0.2, 0, 0, 1)`): button press, tile hover, tab switch.
- `--dt-dur-base` (`180ms`): focus halo expansion, switch thumb glide.
- `--dt-dur-panel` (`240ms`): DING read-receipt popover, AI slash command palette, approval card arrival (`.dt-slide-up`).
- All transitions and animations respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/background pair across both `:root` (Light) and `.dark` (Dark) exceeds **WCAG 2.1 AA** (`>= 4.5:1` normal text, `>= 3.0:1` large text and UI components):

- **Light Mode (`:root`)**:
  - `--dt-ink` (`#171a1d`) on `--dt-bg` (`#ffffff`) = **`17.47:1`** (AAA); on `--dt-bg-surface` (`#f5f7fa`) = **`16.28:1`** (AAA).
  - `--dt-ink-display` (`#000000`) on `--dt-bg` (`#ffffff`) = **`21.00:1`** (AAA).
  - `--dt-ink-secondary` (`#434952`) on `#ffffff` = **`9.08:1`** (AAA); on `#f5f7fa` = **`8.46:1`** (AAA).
  - `--dt-ink-muted` (`#555c66`) on `#ffffff` = **`6.75:1`** (AA+); on `#f5f7fa` = **`6.29:1`** (AA). `--dt-ink-placeholder` (`#868e99`, `3.31:1` on white) is strictly restricted to non-essential input placeholders.
  - `--dt-primary-fg` (`#ffffff`) on `--dt-primary` (`#0070e8`) = **`4.68:1`** (AA); `--dt-primary-text` (`#0066e6`) on `#ffffff` = **`5.19:1`** (AA) and on `--dt-primary-soft` (`#e8f3ff`) = **`4.62:1`** (AA).
  - `--dt-cta-fg` (`#ffffff`) on `--dt-cta-bg` (`#000000`) = **`21.00:1`** (AAA).
  - Semantic soft badges: `--dt-success-ink` (`#007a45`) on `--dt-success-soft` (`#e6f8ef`) = **`4.92:1`** (AA); `--dt-warning-ink` (`#a34f00`) on `--dt-warning-soft` (`#fff4e5`) = **`5.26:1`** (AA); `--dt-danger-ink` (`#c42323`) on `--dt-danger-soft` (`#feecec`) = **`5.10:1`** (AA).
- **Dark Mode (`.dark`)**:
  - `--dt-ink` (`#f2f4f8`) on `--dt-bg` (`#121417`) = **`16.76:1`** (AAA); on `--dt-bg-surface` (`#23272e`) = **`13.61:1`** (AAA).
  - `--dt-ink-display` (`#ffffff`) on `--dt-bg` (`#121417`) = **`18.45:1`** (AAA).
  - `--dt-ink-secondary` (`#c5ccd6`) on `#121417` = **`11.41:1`** (AAA); `--dt-ink-muted` (`#a3acb9`) on `#121417` = **`8.05:1`** (AAA) and on `#23272e` = **`6.54:1`** (AA+).
  - `--dt-primary-fg` (`#09131f`) on `--dt-primary` (`#389bff`) = **`6.49:1`** (AA+ — deliberately dark navy ink rather than low-contrast white on bright sky blue).
  - `--dt-primary-text` (`#4da6ff`) on `#121417` = **`7.22:1`** (AAA) and on `--dt-primary-soft` (`#172b45`) = **`5.60:1`** (AA).
  - `--dt-cta-fg` (`#121417`) on `--dt-cta-bg` (`#ffffff`) = **`18.45:1`** (AAA).
  - Semantic soft badges: `--dt-success-ink` (`#3dd68c`) on `--dt-success-soft` (`#132d22`) = **`7.85:1`**; `--dt-warning-ink` (`#ffb547`) on `--dt-warning-soft` (`#302312`) = **`8.69:1`**; `--dt-danger-ink` (`#ff8585`) on `--dt-danger-soft` (`#35181b`) = **`6.89:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** put white `#ffffff` text on bright Dark Mode `#389bff` primary buttons (`2.88:1` fails contrast) — always pair `--dt-primary` with `--dt-primary-fg` (`#09131f` in Dark Mode, `6.49:1`).
2. **DO NOT** drown enterprise workbenches in neon purple-cyan glassmorphism or heavy drop shadows — DingTalk stays crisp, modular, and hairline-bordered (`--dt-border` over `#ffffff` / `#f5f7fa` or `#121417` / `#23272e`).
3. **DO NOT** strip away operational accountability signals: IM threads must surface explicit DING read-receipt states (`已读 18/20` / `全部已读`) and OA approvals must carry clear step ownership and status semantics.
4. **DO NOT** use `--dt-ink-placeholder` (`#868e99` / `#737c8a`) for readable captions, timestamps, or department counts — reserve it strictly for input placeholders and use `--dt-ink-muted` everywhere else.
5. **DO NOT** overuse `--dt-cta-bg` stark black pills inside dense operational tables or chat toolbars — keep stark black pills for primary marketing hero entry points and use `--dt-primary` DingTalk Blue for operational workflow actions.
6. **DO NOT** hardcode Light Mode hex colors inside components or break mobile horizontal scrolling (`min-w-0`, `overflow-x-auto`) on org trees and approval tables.
7. **DO NOT** copy DingTalk's proprietary wing trademark SVG — use the clean-room `DingSparkMark` geometric lightning-diamond emblem or the host organization's own mark.
