# DESIGN.md — DeepSeek Cool-Blue Reasoning Design System

> Unofficial clean-room open-source study grounded in live inspection of **DeepSeek** (`deepseek.com`, `chat.deepseek.com`, and `api-docs.deepseek.com`). Captures DeepSeek's cool bluish-neutral ladder (`#ffffff` / `#f9fafb` / `#f5f6f7` / `#ebeef2` Light; `#151517` / `#1b1b1c` / `#232324` / `#2c2c2e` Dark), signature DeepSeek Blue (`#3964fe` Light / `#5686fe` Dark), misty cool-blue architectural grid horizon, active ice-blue **DeepThink** & **Search** pill toggles, collapsible chain-of-thought reasoning rails, full-pill dual-column auth, and developer API documentation chrome. Uses clean-room geometric mark `DeepCompassMark` with zero proprietary whale logos.

---

## 1. Philosophy & Visual Thesis: Still Water, Visible Reasoning

DeepSeek's product aesthetic sits in a distinct third space between warm editorial parchment and stark achromatic black-and-white: **cool atmospheric clarity engineered for deep technical reasoning**. Three core principles define the system:

1. **Cool Bluish-Neutral Surfaces**: Every neutral surface carries a subtle oceanic blue-slate undertone rather than flat gray or warm beige. Light Mode steps cleanly across `#ffffff` → `#f9fafb` → `#f5f6f7` → `#f1f3f5` → `#ebeef2` with `#e1e5ee` hairlines; Dark Mode steps through `#151517` → `#1b1b1c` → `#232324` → `#2c2c2e` → `#353638`.
2. **Restrained Electric Blue Signal (`#3964fe` / `#5686fe`)**: DeepSeek Blue appears with high precision — on the circular send button, active **DeepThink** (`深度思考`) and **Smart Search** (`智能搜索`) pill toggles, active documentation sidebar items, primary pill submit actions, and focus rings — never as loud neon glow or heavy multi-color AI gradients.
3. **Two-Layer Reasoning Transparency**: Chain-of-thought reasoning (`已深度思考`) is treated as a first-class typographic object: quiet secondary ink behind a calm `2px` vertical hairline (`--ds-cot-rail`) inside a collapsible disclosure block, visually subordinate to the crisp final Markdown response below it.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                              | Light Mode (`:root` Default)        | Dark Mode (`.dark`)                | Product & Documentation Role                                       |
| :------------------------------------------------ | :---------------------------------- | :--------------------------------- | :----------------------------------------------------------------- |
| `--ds-bg` / `--ds-bg-canvas`                      | `#ffffff`                           | `#151517`                          | Primary viewport canvas, thread backdrop, auth canvas              |
| `--ds-bg-sidebar`                                 | `#f9fafb`                           | `#1b1b1c`                          | Collapsible chat history rail, API docs navigation sidebar         |
| `--ds-bg-surface`                                 | `#f5f6f7`                           | `#232324`                          | Composer container, search input well, platform module cards       |
| `--ds-bg-subtle`                                  | `#f1f3f5`                           | `#2c2c2e`                          | Inline code chips, parameter table headers, `.ds-skeleton`         |
| `--ds-bg-elevated`                                | `#ffffff`                           | `#2c2c2e`                          | Floating cards, QR login panel, popovers, modal surfaces           |
| `--ds-bg-hover`                                   | `#ebeef2`                           | `#353638`                          | Sidebar thread hover wash, ghost button hover                      |
| `--ds-bg-bubble`                                  | `#edf3fe`                           | `#283142`                          | Right-aligned user prompt bubble & citation wash                   |
| `--ds-bg-code` / `--ds-bg-code-banner`            | `#f9fafb` / `#f1f3f5`               | `#0f1115` / `#232324`              | Fenced code block body & language/copy header bar                  |
| `--ds-ink` / `--ds-ink-display`                   | `#0f1115` / `#152443`               | `#f9fafb` / `#f9fafb`              | Primary UI ink & abyssal navy hero slogan (`探索未至之境`)         |
| `--ds-ink-body`                                   | `#1e232c`                           | `#e9ecf2`                          | Assistant streaming prose, API reference paragraphs                |
| `--ds-ink-secondary`                              | `#545960`                           | `#cfd3d6`                          | Collapsible reasoning trace copy, descriptions, secondary labels   |
| `--ds-ink-muted` / `--ds-ink-placeholder`         | `#61666b` / `#81858c`               | `#adb2b8` / `#81858c`              | AA-calibrated captions & timestamps; `#81858c` placeholder only    |
| `--ds-primary` / `--ds-primary-hover`             | `#3964fe` / `#5686fe`               | `#5686fe` / `#3964fe`              | Primary pill CTAs, circular send disc, announcement strip          |
| `--ds-primary-active` / `--ds-primary-fg`         | `#2563eb` / `#ffffff`               | `#679efe` / `#ffffff`              | Pressed primary fill & crisp white foreground ink                  |
| `--ds-primary-text` / `--ds-whale-blue`           | `#3964fe` / `#4d6bfe`               | `#679efe` / `#679efe`              | Active pill labels, inline links, active doc rail text, brand mark |
| `--ds-primary-soft` / `--ds-primary-soft-hover`   | `#edf3fe` / `#e4edfd`               | `#283142` / `#34415b`              | Active DeepThink / Search pill backing & docs active sidebar pill  |
| `--ds-primary-border` / `--ds-cot-rail`           | `#b7c8fe` / `#d3e2ff`               | `#4868b2` / `#34415b`              | Active toggle pill perimeter & chain-of-thought left rail          |
| `--ds-success` / `--ds-success-soft` / `-ink`     | `#22c55e` / `#e6faed` / `#15803d`   | `#22c55e` / `#233c2c` / `#4ed17e`  | Context cache hit savings, API operational status, verified keys   |
| `--ds-warning` / `--ds-warning-soft` / `-ink`     | `#f59e0b` / `#fef5e7` / `#b45309`   | `#f59e0b` / `#27241f` / `#f7ad31`  | Rate limit alerts, uncached token advisory                         |
| `--ds-danger` / `--ds-danger-soft` / `-ink`       | `#ec1313` / `#fef2f2` / `#c81010`   | `#f25a5a` / `#570c0c` / `#fca5a5`  | Validation errors (`.ds-input-error`), revoked keys                |
| `--ds-border` / `--ds-border-subtle` / `-strong`  | `#e1e5ee` / `rgba(15,17,21,0.06)` / `#cfd3d6` | `#353638` / `rgba(255,255,255,0.06)` / `#43454a` | Hairline cards, dividers, resting inputs, tables    |
| `--ds-border-focus` / `--ds-border-danger`        | `#3964fe` / `rgba(236,19,19,0.42)`  | `#679efe` / `rgba(242,90,90,0.45)` | Active input focus outline & invalid field perimeter               |
| `--ds-mist-top` / `--ds-mist-side` / `--ds-grid-line` | Soft sky wash + `4.5%` blue grid | Abyssal blue wash + `4.5%` ice grid | `.ds-hero-mist` atmospheric horizon backdrop                      |

---

## 3. Typography & Bilingual Hierarchy

- **Display & Horizon Stack (`--ds-font-display`)**: `"DM Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — mirrors `deepseek.com`'s distinctive `400`-weight wide-tracked Chinese slogan (`探 索 未 至 之 境`) in `#152443` and crisp geometric Latin headings.
- **Product UI & Docs Stack (`--ds-font-sans`)**: `"Inter", "DM Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — matches `chat.deepseek.com` and `api-docs.deepseek.com` for clean technical prose, reasoning traces, and tables.
- **Code & Telemetry Stack (`--ds-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.ds-tabular` for `base_url`, model IDs (`deepseek-chat`, `deepseek-reasoner`, `deepseek-flash`), token counts, and RMB/USD per-million cache pricing.

| Role                        | Token / Utility                  | Size / Leading       | Weight & Tracking         | Usage                                                          |
| :-------------------------- | :------------------------------- | :------------------- | :------------------------ | :------------------------------------------------------------- |
| **Horizon Slogan (Hero)**   | `--ds-font-display`              | `34px–46px` / `1.2`  | `400`, `0.18em` CJK / `-0.025em` EN | Landing headline over `.ds-hero-mist` in `--ds-ink-display` |
| **Page / Docs H1**          | `--ds-font-sans`                 | `24px–28px` / `1.28` | `600`, `-0.02em`          | API Docs titles, console headings                              |
| **Assistant Reading Prose** | `--ds-font-sans`                 | `15px` / `1.7`       | `400`, `0`                | Final Markdown answers on `--ds-bg-canvas` (`66ch–72ch`)       |
| **Reasoning Trace (CoT)**   | `--ds-font-sans`                 | `13.5px` / `1.65`    | `400`, `0`                | Collapsible thought steps in `--ds-ink-secondary`              |
| **Pills, Controls & Nav**   | `--ds-font-sans`                 | `13px–14px` / `1.4`  | `500`, `0`                | DeepThink/Search pills, sidebar items, full-pill auth inputs   |
| **Code & Cache Telemetry**  | `--ds-font-mono` + `.ds-tabular` | `12px–13px` / `1.55` | `400–500`, `tabular-nums` | SDK snippets, endpoints, context-cache hit ratios & cost       |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **Misty Horizon Landing (`.ds-hero-mist`)**: Full-bleed atmospheric sky wash over a subtle `56px` square grid, minimalist header (brand mark left, `获取 APP` + `中文 | EN` segmented pill right), centered wide-tracked slogan, floating `24px` composer capsule (`--ds-shadow-composer`), and three subtle entry pills below.
2. **Reasoning Chat Architecture**: Collapsible `256px` `--ds-bg-sidebar` rail + pure `--ds-bg-canvas` thread pane (`max-w-3xl`). User messages sit in right-aligned `--ds-bg-bubble` (`--ds-radius-bubble: 18px`), while assistant replies pair a collapsible `DsThinkingTrace` disclosure block directly above clean bubble-free Markdown prose and a sticky bottom composer.
3. **Radii Scale**:
   - `--ds-radius-sm` (`8px`): `⌘K` search field, sidebar items, copy buttons, inline code pills.
   - `--ds-radius-md` (`12px`): fenced code blocks, API parameter tables, metric callouts.
   - `--ds-radius-lg` (`16px`): QR quick-scan login card (`--ds-shadow-card`), settings panels.
   - `--ds-radius-bubble` (`18px`): soft ice-blue user prompt capsule.
   - `--ds-radius-composer` (`24px`): signature floating DeepThink/Search prompt composer.
   - `--ds-radius-pill` (`9999px`): DeepThink/Search toggles, circular send button, full-pill sign-in fields & primary login button.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `DeepCompassMark`, `DsIcon`, `DsButton`, `DsTogglePill`, `DsSendButton`, `DsThinkingTrace`, `DsTextField`, `DsBadge`, `DsSwitch`, `DsCard`, `DsSpinner`, `DsSkeleton`.
- **DeepThink & Search Toggle Pills (`DsTogglePill`)**: Resting pills use `--ds-bg-elevated` with `1px solid var(--ds-border)` and `--ds-ink`; when active (`aria-pressed="true"`), they transition smoothly (`120ms`) to `--ds-primary-soft`, `1px solid var(--ds-primary-border)`, and `--ds-primary-text`.

| Component                           | Default                                                  | Hover                                 | Active / Focus-Visible                                             | Disabled / Loading / Error                                                    |
| :---------------------------------- | :------------------------------------------------------- | :------------------------------------ | :----------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`DsButton` (`primary`)**          | `--ds-primary` fill, `--ds-primary-fg` ink, pill/md      | `--ds-primary-hover` (`120ms`)        | `scale(0.975)` (`.ds-control`); `--ds-shadow-focus`                | `disabled`: `opacity: 0.45`; `loading`: `<DsSpinner>`                         |
| **`DsTogglePill` (DeepThink/Search)** | `--ds-bg-elevated`, `1px` `--ds-border`, `--ds-ink`    | `--ds-bg-hover` (`120ms`)             | Active: `--ds-primary-soft` + `--ds-primary-border` + `--ds-primary-text` | `aria-pressed` semantic toggle + focus halo                                   |
| **`DsSendButton`**                  | `34×34px` `--ds-primary` circle, white upward arrow      | `--ds-primary-hover`                  | While streaming: solid white stop square; `--ds-shadow-focus`      | Empty prompt dims cleanly (`opacity: 0.4`)                                    |
| **`DsTextField` (Pill / Box)**      | `--ds-bg-surface`, `1px` `--ds-border`, `9999px` / `8px` | Border tightens to `--ds-border-strong` | `.ds-composer-ring`: `--ds-border-focus` + `--ds-shadow-focus`   | `.ds-input-error`: `--ds-danger` + `--ds-shadow-danger`, `aria-invalid`, `role="alert"` |
| **`DsThinkingTrace`**               | Collapsible pill header + `2px` `--ds-cot-rail` vertical bar | Header tints to `--ds-bg-hover`   | Expanding reveals trace with `.ds-msg-in` (`--ds-dur-think: 260ms`) | Active reasoning pulses softly via `.ds-think-pulse` (`1.6s`)                 |

### Motion Tokens

- `--ds-dur-fast` (`120ms`) with `--ds-ease-io` / `--ds-ease-calm`: pill toggles, sidebar hover, press micro-scale.
- `--ds-dur-base` (`180ms`): focus ring expansion, tab indicator transitions.
- `--ds-dur-think` (`260ms`) with `--ds-ease-calm` (`cubic-bezier(0.22, 1, 0.36, 1)`): reasoning trace reveal and message settle (`.ds-msg-in`).
- All animations and transitions collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/surface pairing across both `:root` and `.dark` is verified against **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--ds-ink` (`#0f1115`) on `--ds-bg` (`#ffffff`) = **`18.92:1`** (AAA); `--ds-ink-display` (`#152443`) on `#ffffff` = **`15.14:1`** (AAA).
  - `--ds-ink-secondary` (`#545960`) on `#ffffff` = **`7.08:1`** (AAA); on `--ds-bg-surface` (`#f5f6f7`) = **`6.55:1`**.
  - `--ds-ink-muted` (`#61666b`) on `#ffffff` = **`5.86:1`** (AA); on `#f5f6f7` = **`5.42:1`** (AA). Note: `--ds-ink-placeholder` (`#81858c`, `3.75:1` on white) is reserved strictly for non-essential input placeholders — never for readable timestamps or captions.
  - `--ds-primary-fg` (`#ffffff`) on `--ds-primary` (`#3964fe`) = **`4.81:1`** (AA); `--ds-primary-text` (`#3964fe`) on `--ds-primary-soft` (`#edf3fe`) = **`4.31:1`** (AA Large / bold UI pills, and `#3964fe` on `#ffffff` = **`4.81:1`**).
- **Dark Mode (`.dark`)**:
  - `--ds-ink` (`#f9fafb`) on `--ds-bg` (`#151517`) = **`17.64:1`** (AAA); `--ds-ink-body` (`#e9ecf2`) on `#151517` = **`15.52:1`** (AAA).
  - `--ds-ink-secondary` (`#cfd3d6`) on `#151517` = **`12.40:1`**; `--ds-ink-muted` (`#adb2b8`) on `#151517` = **`8.82:1`** (AAA).
  - `--ds-primary-text` (`#679efe`) on `#151517` = **`6.98:1`** (AA+) and on `--ds-primary-soft` (`#283142`) = **`4.94:1`** (AA).
  - `--ds-primary-fg` (`#ffffff`) on `--ds-primary` (`#5686fe`) = **`3.37:1`** (passes UI control contrast `>= 3.0:1`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** replace DeepSeek's cool bluish-neutral ladder (`#f5f6f7` / `#151517`) with warm beige parchment or pure pitch-black `#000000` neon-glow cyberpunk templates.
2. **DO NOT** flood full backgrounds or hero buttons with loud purple-cyan-pink "AI gradients" — atmospheric color is strictly limited to the delicate `.ds-hero-mist` sky-blue horizon wash and focused `#3964fe` / `#5686fe` controls.
3. **DO NOT** flatten chain-of-thought reasoning into the same visual weight as final answers — reasoning traces MUST sit in a collapsible disclosure with `--ds-cot-rail` left border and `--ds-ink-secondary`.
4. **DO NOT** use `--ds-ink-placeholder` (`#81858c`) for readable metadata, citations, or legal notices — always use `--ds-ink-muted` (`#61666b` Light / `#adb2b8` Dark) or `--ds-ink-secondary`.
5. **DO NOT** hardcode light-mode hex values (`#ffffff`, `#edf3fe`, `#152443`) inside components — always consume semantic `--ds-*` tokens so Dark Mode flips cleanly.
6. **DO NOT** let Simplified Chinese headlines fall back to Songti serif or drop `min-w-0` / `overflow-x-auto` on code fences and parameter tables at mobile widths.
7. **DO NOT** copy DeepSeek's proprietary whale trademark SVG — use the clean-room `DeepCompassMark` emblem or the host application's own logo.
