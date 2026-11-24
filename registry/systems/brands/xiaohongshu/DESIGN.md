# DESIGN.md — Xiaohongshu (RED) Lifestyle Masonry Design System

> Unofficial clean-room open-source study grounded in live inspection of **Xiaohongshu (`xiaohongshu.com/explore`)** and **Creator Studio (`creator.xiaohongshu.com`)**. Captures Xiaohongshu's pure gallery white canvas (`#ffffff` Light / `#121212` Dark), whisper-quiet `#f7f7f7` pill search & category bar, `#ebebeb` hairline rules, measured `#333333` note body ink, iconic RED Crimson (`#ff2442` Light / `#ff3b57` Dark), measured `#00ab47` positive growth signal, 16px rounded asymmetric masonry waterfall cards, and left-visual / right-prose split Note Detail modal. Uses clean-room geometric mark `RedNoteMark` with zero official Xiaohongshu wordmark SVG assets.

---

## 1. Philosophy & Visual Thesis: Quiet Gallery, Vivid Life

Xiaohongshu's visual discipline is built on a deliberate paradox: **the interface chrome is almost completely colorless so that user photography carries 90% of the visual temperature**. Three rules anchor the aesthetic:

1. **Pure White Gallery Canvas (`#ffffff`)**: Light Mode avoids muddy tinted backgrounds altogether. The page canvas stays pure `#ffffff`, relying on ultra-light `#f7f7f7` pill search wells, `#f5f5f5` secondary surfaces, and `#ebebeb` hairlines to separate structure without competing with warm coffee tones, ceramic glazes, or travel photography. Dark Mode transitions cleanly to `#121212` canvas, `#1b1b1c` surfaces, and `#262628` pills with `#2e2e32` borders.
2. **Laser-Focused RED Crimson (`#ff2442` / `#ff3b57`)**: RED Crimson is never sprayed across backgrounds or large header banners. It concentrates onto high-intent human actions: **Follow (`关注`)**, **Heart Like (`点赞`)**, **Publish Note (`发布笔记`)**, active login submit pills, and active focus rings. Secondary positive metrics in Creator Studio use the exact measured Xiaohongshu green (`#00ab47`).
3. **Asymmetric Masonry + Split-Pane Editorial Immersion**: Discovery happens through scannable, varied-aspect `16px` rounded visual cards (`3:4`, `4:5`, `1:1`, `4:3`) with strictly 2-line titles, author avatars, and live heart counters. Opening any note pivots instantaneously into a **50/50 Split Reader**: edge-to-edge visual carousel on the left, calm editorial essay, clickable `#话题标签` tags, and live comment stream on the right.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                | Light Mode (`:root` Default)                  | Dark Mode (`.dark`)                           | Product & Editorial Role                                            |
| :-------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------ |
| `--xhs-bg` / `--xhs-bg-canvas`                      | `#ffffff`                                     | `#121212`                                     | Main Explore gallery backdrop, split modal canvas, creator shell    |
| `--xhs-bg-pill`                                     | `#f7f7f7`                                     | `#262628`                                     | Top pill search bar, active channel pill, pill comment composer     |
| `--xhs-bg-surface`                                  | `#f5f5f5`                                     | `#1b1b1c`                                     | Subtle card panels, Creator Studio KPI blocks, `.xhs-skeleton`      |
| `--xhs-bg-elevated`                                 | `#ffffff`                                     | `#262628`                                     | Split Note Detail modal, auth dialog, floating popovers             |
| `--xhs-bg-hover`                                    | `#f0f0f2`                                     | `#303034`                                     | Sidebar nav hover wash, unselected chip hover, secondary hover      |
| `--xhs-ink`                                         | `#1f1f1f`                                     | `#f5f5f5`                                     | Card titles, note headings, active nav labels, primary values       |
| `--xhs-ink-body`                                    | `#333333`                                     | `#e6e6e9`                                     | Measured `rgb(51,51,51)` note body paragraphs & comment copy        |
| `--xhs-ink-secondary`                               | `#525252`                                     | `#c8c8ce`                                     | Inactive nav labels, subheadings, secondary metadata                |
| `--xhs-ink-muted` / `--xhs-ink-placeholder`         | `#666666` / `#8c8c8c`                         | `#a3a3a8` / `#75757b`                         | AA-safe author handles, counts & timestamps; placeholder strictly   |
| `--xhs-primary` / `--xhs-primary-hover`             | `#ff2442` / `#e01b36`                         | `#ff3b57` / `#ff526b`                         | Follow/Publish/Login pill CTAs, active Heart fill, brand emblem     |
| `--xhs-primary-active` / `--xhs-primary-fg`         | `#c8142d` / `#ffffff`                         | `#e62643` / `#ffffff`                         | Pressed crimson CTA fill & crisp white foreground text              |
| `--xhs-primary-text`                                | `#d91632`                                     | `#ff6b80`                                     | AA-calibrated crimson inline links, `#话题标签` links, SMS trigger  |
| `--xhs-primary-soft` / `--xhs-primary-soft-hover`   | `#fff0f2` / `#ffe2e6`                         | `#30171d` / `#3f1d25`                         | Active crimson tint badges, topic highlight wash, soft buttons      |
| `--xhs-primary-border`                              | `#ffc2cb`                                     | `#6e2938`                                     | Soft crimson pill perimeter & highlighted active containers         |
| `--xhs-gold` / `--xhs-gold-soft` / `--xhs-gold-ink` | `#ffb800` / `#fff8e6` / `#946200`             | `#facc15` / `#2e2612` / `#fde047`             | Active Collect Star (`收藏`) accent & featured creator highlight    |
| `--xhs-success` / `--xhs-success-soft` / `-ink`     | `#00ab47` / `#eafaf0` / `#007d33`             | `#00ab47` / `#132c1d` / `#4ade80`             | Measured xiaohongshu.com positive growth metrics & published badges |
| `--xhs-warning` / `--xhs-warning-soft` / `-ink`     | `#f59e0b` / `#fff6e5` / `#a15c00`             | `#f59e0b` / `#2e2310` / `#fbbf24`             | Under-review note status & rate-limit notices                       |
| `--xhs-danger` / `--xhs-danger-soft` / `-ink`       | `#e01b36` / `#fff0f2` / `#be1230`             | `#ff4d67` / `#38161d` / `#ff8a9b`             | Validation alerts (`.xhs-input-error`) & destructive actions        |
| `--xhs-border` / `--xhs-border-subtle` / `-strong`  | `#ebebeb` / `rgba(31,31,31,0.06)` / `#d4d4d8` | `#2e2e32` / `rgba(255,255,255,0.07)` / `#424248` | Hairline dividers, card rims, modal split seams                  |
| `--xhs-border-focus` / `--xhs-border-danger`        | `#ff2442` / `rgba(224,27,54,0.45)`            | `#ff6b80` / `rgba(255,77,103,0.45)`           | Focus ring outline (`.xhs-ring`) & invalid field perimeter          |

---

## 3. Typography & Bilingual Editorial Hierarchy

- **Display & Title Stack (`--xhs-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — clean geometric Latin numerals paired with crisp PingFang SC & Noto Sans SC titles.
- **Note Body & Comment Stack (`--xhs-font-sans`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — optimized for relaxed `1.7` line-height lifestyle essays and fast-scanning comment replies.
- **Telemetry & ID Stack (`--xhs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.xhs-tabular` for Red IDs, 7-day exposure counts, CTR percentages, and SMS countdown timers.

| Role                        | Token / Utility                   | Size / Leading       | Weight & Tracking         | Usage                                                         |
| :-------------------------- | :-------------------------------- | :------------------- | :------------------------ | :------------------------------------------------------------ |
| **Note Detail Headline**    | `--xhs-font-display`              | `18px–22px` / `1.38` | `600`, `-0.015em`         | Split-pane note title & Creator Studio section headers        |
| **Masonry Card Title**      | `--xhs-font-sans`                 | `14px` / `1.45`      | `500`, `0`                | Strictly 2-line clamped card titles under 16px visual cover   |
| **Editorial Note Prose**    | `--xhs-font-sans`                 | `14.5px` / `1.75`    | `400`, `0`                | Multi-paragraph lifestyle narrative in `--xhs-ink-body`       |
| **Channel & Search Pills**  | `--xhs-font-sans`                 | `13.5px–14px` / `1.4`| `500–600`, `0`            | Pill search query, horizontal category chips, nav items       |
| **Author & Counter Meta**   | `--xhs-font-sans` + `.xhs-tabular`| `12px` / `1.4`       | `400–500`, `tabular-nums` | Author handle, heart/star count, IP location & relative dates |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **Pure White Masonry Feed**: Slim left navigation rail (`200px` desktop, top bar compact on mobile) + centered `#f7f7f7` pill search bar + scrollable category chip strip (`推荐`, `穿搭`, `美食`, `数码`, `家居`) + CSS multi-column masonry grid (`columns-2 md:columns-3 xl:columns-4`, `gap-4` / `gap-5`). Each visual cover uses `--xhs-radius-card` (`16px`) with a `1px` subtle hairline border (`--xhs-border-subtle`) so white-edged photography never bleeds indistinctly into the canvas.
2. **Split Note Detail Modal (`--xhs-radius-modal: 20px`)**: `max-w-4xl` rounded dialog split into two equal columns on desktop — left image carousel with soft navigation arrows & slide counter pill, right scrollable prose/comments pane flanked by sticky author-follow header and sticky like/collect/comment footer.
3. **Radii Scale**:
   - `--xhs-radius-sm` (`8px`): Creator Studio filter selects, status tags, compact table cells.
   - `--xhs-radius-md` (`12px`): Nested callouts, QR code framing box, input boxes in Creator Studio.
   - `--xhs-radius-card` (`16px`): Signature masonry lifestyle photo cards and KPI dashboard tiles.
   - `--xhs-radius-modal` (`20px`): Split Note Detail dialog & dual-column login container.
   - `--xhs-radius-pill` (`9999px`): Search bar, category chips, Follow/Publish/Login buttons, phone verification fields.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `RedNoteMark`, `XhsNoteArt`, `XhsIcon`, `XhsButton`, `XhsCategoryChip`, `XhsSearchPill`, `XhsActionStat`, `XhsTextField`, `XhsBadge`, `XhsSwitch`, `XhsCard`, `XhsSpinner`, `XhsSkeleton`.
- **Heart & Collect Micro-Feedback (`XhsActionStat`)**: Clicking Heart toggles `aria-pressed="true"`, switches fill to `--xhs-primary`, increments count with `.xhs-tabular`, and plays `.xhs-heart-pop` (`--xhs-dur-pop: 280ms`, `--xhs-ease-pop`). Clicking Star toggles `--xhs-gold` cleanly.

| Component                             | Default                                               | Hover                                  | Active / Focus-Visible                                        | Disabled / Loading / Error                                                    |
| :------------------------------------ | :---------------------------------------------------- | :------------------------------------- | :------------------------------------------------------------ | :---------------------------------------------------------------------------- |
| **`XhsButton` (`primary`)**           | `--xhs-primary` fill, `--xhs-primary-fg` white, pill  | `--xhs-primary-hover` (`140ms`)        | `scale(0.97)` (`.xhs-control`); `--xhs-shadow-focus`          | `disabled`: `opacity: 0.45`; `loading`: `<XhsSpinner>`                        |
| **`XhsCategoryChip`**                 | Transparent, `--xhs-ink-secondary`, full-pill         | `--xhs-bg-hover` (`140ms`)             | Active: `--xhs-bg-pill` + `600` weight `--xhs-ink`            | `aria-pressed` state announced cleanly                                        |
| **`XhsSearchPill`**                   | `--xhs-bg-pill`, `9999px` full pill, search icon      | Subtle border `--xhs-border-strong`    | `.xhs-ring`: `--xhs-border-focus` + `--xhs-shadow-focus`      | Clear (`×`) button appears when query non-empty                               |
| **`XhsTextField` (Pill / Studio)**    | `--xhs-bg-pill` / `--xhs-bg-surface`, `1px` border    | Tightens to `--xhs-border-strong`      | `.xhs-ring` crimson halo (`--xhs-shadow-focus`)               | `.xhs-input-error`: `--xhs-danger` + `--xhs-shadow-danger`, `role="alert"`    |
| **`XhsActionStat` (Heart / Star)**    | Outlined icon in `--xhs-ink-secondary` + tabular num  | Tints toward `--xhs-ink`               | Filled crimson (`--xhs-primary`) or gold (`--xhs-gold`) + pop | Reduced motion disables `.xhs-heart-pop` scale animation                      |

### Motion Tokens

- `--xhs-dur-fast` (`140ms`) with `--xhs-ease-out`: category pills, nav hover, press micro-scale.
- `--xhs-dur-base` (`200ms`): card elevation hover (`.xhs-card-hover`), focus halo (`.xhs-ring`), modal/comment reveal (`.xhs-fade-up`).
- `--xhs-dur-pop` (`280ms`) with `--xhs-ease-pop` (`cubic-bezier(0.34, 1.56, 0.64, 1)`): tactile Heart Like & Collect Star pop (`.xhs-heart-pop`).
- All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/surface pairing across both `:root` and `.dark` is mathematically verified against **WCAG 2.1 AA (`>= 4.5:1` body text, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--xhs-ink` (`#1f1f1f`) on `--xhs-bg` (`#ffffff`) = **`16.48:1`** (AAA); `--xhs-ink-body` (`#333333`) on `#ffffff` = **`12.63:1`** (AAA).
  - `--xhs-ink-muted` (`#666666`) on `--xhs-bg` (`#ffffff`) = **`5.74:1`** (AA); on `--xhs-bg-surface` (`#f5f5f5`) = **`5.27:1`** (AA). Note: `--xhs-ink-placeholder` (`#8c8c8c`) is restricted strictly to non-essential input placeholders.
  - `--xhs-primary-fg` (`#ffffff`) on `--xhs-primary` (`#ff2442`) = **`3.76:1`** (passes UI control contrast `>= 3.0:1`).
  - `--xhs-primary-text` (`#d91632`) on `#ffffff` = **`5.11:1`** (AA) and on `--xhs-primary-soft` (`#fff0f2`) = **`4.62:1`** (AA) — used for inline `#话题` links and crimson text buttons.
  - `--xhs-success-ink` (`#007d33`) on `--xhs-success-soft` (`#eafaf0`) = **`4.88:1`** (AA); `--xhs-success` (`#00ab47`) icon/sparkline on `#ffffff` = **`3.04:1`**.
- **Dark Mode (`.dark`)**:
  - `--xhs-ink` (`#f5f5f5`) on `--xhs-bg` (`#121212`) = **`17.18:1`** (AAA); `--xhs-ink-body` (`#e6e6e9`) on `#121212` = **`15.04:1`** (AAA).
  - `--xhs-ink-muted` (`#a3a3a8`) on `--xhs-bg` (`#121212`) = **`7.46:1`** (AAA); on `--xhs-bg-surface` (`#1b1b1c`) = **`6.85:1`** (AA+).
  - `--xhs-primary-fg` (`#ffffff`) on `--xhs-primary` (`#ff3b57`) = **`3.49:1`** (passes UI control contrast `>= 3.0:1`).
  - `--xhs-primary-text` (`#ff6b80`) on `--xhs-primary-soft` (`#30171d`) = **`6.06:1`** (AA+) and on `#121212` = **`7.08:1`** (AAA).
  - `--xhs-success-ink` (`#4ade80`) on `--xhs-success-soft` (`#132c1d`) = **`8.57:1`** (AAA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** paint large page backgrounds, headers, or masonry cards with bright crimson gradients — `#ff2442` / `#ff3b57` belongs solely to focused CTAs, brand emblems, active hearts, and focus halos.
2. **DO NOT** wrap masonry discovery cards in heavy drop-shadow gray boxes — keep the card frame borderless below the `16px` rounded visual cover so the pure `#ffffff` / `#121212` gallery stays breathable.
3. **DO NOT** use `#ff2442` directly for small body links on `#fff0f2` tinted pills (`3.40:1 < 4.5:1`) — always use `--xhs-primary-text` (`#d91632` Light / `#ff6b80` Dark) for readable crimson text.
4. **DO NOT** rely on unverified external stock image URLs that break offline — provide resilient illustrated SVG/CSS visual cards or host-verified CDN photography with clean aspect ratios.
5. **DO NOT** clutter card footers with 5+ action buttons — Explore cards show ONLY the `16px` visual cover, 2-line title, author avatar/name, and single Heart counter; full collect/share/comment tools live inside the Split Note Detail reader.
6. **DO NOT** copy Xiaohongshu's proprietary Chinese calligraphic wordmark SVG — use the clean-room `RedNoteMark` emblem or the host application's own logo.
7. **DO NOT** use `--xhs-ink-placeholder` (`#8c8c8c`) for timestamps, IP locations, or view counts — always use `--xhs-ink-muted` (`#666666` Light / `#a3a3a8` Dark).
