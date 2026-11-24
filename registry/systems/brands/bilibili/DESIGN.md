# DESIGN.md — Bilibili Pink-Cyan & Live Danmaku Design System

> Unofficial clean-room open-source study grounded in live inspection of **Bilibili (`bilibili.com`)** and **Bilibili Creator Center (`member.bilibili.com`)**. Captures Bilibili's measured neutral architecture (`#f1f2f3` canvas, `#ffffff` video cards, `#f6f7f8` `6px` channel pills, `#18191c` ink, `#61666d` muted ink in Light; `#17181a` / `#1f2023` / `#282a2e` / `#35373d` in Dark), dual-signature **Bilibili Pink (`#fb7299` / `#e04a77`) + Cyan-Blue (`#00aeec` / `#0086c3`)**, 16:10 video cards with UP creator badges, interactive scrolling Danmaku (`弹幕`) theater, and `一键三连` (Like / Coin / Star) engagement bar. Uses clean-room geometric mark `BiliScreenMark` with zero copyrighted 22/33 mascot artwork.

---

## 1. Philosophy & Visual Thesis: Dual-Tone Joy Over Crisp Neutral Order

Bilibili balances massive video density with playful ACG & youth community identity through a strict separation of **cool-neutral structure** and **high-chroma dual signals**:

1. **Structured Neutral Canvas (`#f1f2f3` + `#ffffff` + `#f6f7f8`)**: Rather than pure flat white everywhere, Bilibili grounds Light Mode in a subtle cool-gray canvas (`#f1f2f3`) that lets crisp `#ffffff` video/creator cards and `6px`-radius `#f6f7f8` partition chips (`番剧`, `国创`, `科技`, `游戏`) snap cleanly into place. Dark Mode mirrors this three-step elevation across `#17181a` → `#1f2023` → `#282a2e`.
2. **Pink (`#fb7299`) + Cyan (`#00aeec`) Dual Choreography**:
   - **Bilibili Pink** drives creator/community passion: `投稿` (Submit), Follow (`+ 关注`), active `点赞` (Like), and playback progress bars. Because raw `#fb7299` with white text yields `2.64:1`, filled Light Mode primary buttons calibrate cleanly to `--bili-primary: #e04a77` (`3.88:1` with `#ffffff`), while Dark Mode celebrates pure `#fb7299` paired with `#18191c` charcoal ink (`6.67:1`!). Pure `#fb7299` remains available via `--bili-pink` for progress tracks, icons, and badges.
   - **Bilibili Cyan** powers video playback, Danmaku (`弹幕`) controls, `发送弹幕` buttons, active focus rings, and interactive links (`--bili-cyan` / `--bili-cyan-solid` / `--bili-cyan-ink`).
3. **Shared Real-Time Theater (`弹幕` + `一键三连`)**: Watching a video on Bilibili is communal. Every player stage stays dark (`--bili-bg-player`) in both Light and Dark modes, supports toggleable real-time scrolling danmaku tracks, and pairs directly with the tactile **Like / Coin / Star (`一键三连`)** engagement strip.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                  | Light Mode (`:root` Default)                  | Dark Mode (`.dark`)                           | Product & Community Role                                          |
| :---------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :---------------------------------------------------------------- |
| `--bili-bg` / `--bili-bg-canvas`                      | `#f1f2f3`                                     | `#17181a`                                     | Main portal backdrop, Creator Center backdrop, auth canvas        |
| `--bili-bg-card` / `--bili-bg-surface`                | `#ffffff`                                     | `#1f2023`                                     | Video feed cards, danmaku rail panel, KPI cards, login modal      |
| `--bili-bg-pill` / `--bili-bg-elevated`               | `#f6f7f8` / `#ffffff`                         | `#282a2e` / `#282a2e`                         | Iconic `6px` channel chips (`番剧`/`科技`), search well, popovers |
| `--bili-bg-hover` / `--bili-bg-player`                | `#e3e5e7` / `#111214`                         | `#32353b` / `#0b0c0e`                         | Chip hover fill & persistent dark cinema video viewport           |
| `--bili-ink` / `--bili-ink-body`                      | `#18191c` / `#2f3238`                         | `#f1f2f3` / `#dcdfe3`                         | Measured primary titles, nav text & readable descriptions         |
| `--bili-ink-secondary`                                | `#4c5158`                                     | `#c2c6cc`                                     | Secondary tabs, UP bio text, danmaku list items                   |
| `--bili-ink-muted` / `--bili-ink-placeholder`         | `#61666d` / `#9499a0`                         | `#a2a7ae` / `#757a82`                         | AA-safe UP names, channel labels & timestamps; placeholder only   |
| `--bili-pink` / `--bili-cyan`                         | `#fb7299` / `#00aeec`                         | `#fb7299` / `#00aeec`                         | Iconic accent icons, player progress bar, brand TV emblem         |
| `--bili-primary` / `--bili-primary-hover`             | `#e04a77` / `#cf3a68`                         | `#fb7299` / `#ff88aa`                         | Primary Pink CTA buttons (`投稿`, `关注`, `登录`)                 |
| `--bili-primary-active` / `--bili-primary-fg`         | `#b82f59` / `#ffffff`                         | `#e85d86` / `#18191c`                         | Pressed primary fill & high-contrast CTA foreground ink           |
| `--bili-primary-text`                                 | `#c93864`                                     | `#ff85a8`                                     | AA-calibrated pink text links, active tags, SMS trigger           |
| `--bili-primary-soft` / `--bili-primary-soft-hover`   | `#fff0f5` / `#ffe1ec`                         | `#321c25` / `#412330`                         | Soft pink active channel wash & Sanlian highlighted pill          |
| `--bili-primary-border`                               | `#f9bfd1`                                     | `#6e3449`                                     | Soft pink chip perimeter & highlighted panels                     |
| `--bili-cyan-solid` / `--bili-cyan-fg`                | `#0086c3` / `#ffffff`                         | `#00aeec` / `#0f1720`                         | Danmaku Send button, active cyan pills & secondary CTA            |
| `--bili-cyan-ink` / `--bili-cyan-soft` / `-border`    | `#0073a3` / `#e6f7fd` / `#a9e2f8`             | `#4cd0ff` / `#152b36` / `#21536b`             | Readable cyan metadata badges, active playlist row, BV tag        |
| `--bili-coin` / `--bili-coin-soft` / `--bili-coin-ink`| `#f59e0b` / `#fff6e5` / `#a15c00`             | `#fbbf24` / `#2e2411` / `#fcd34d`             | `投币` (Coin) active icon, creator reward chips                   |
| `--bili-success` / `--bili-success-soft` / `-ink`     | `#2ac864` / `#e9f9ef` / `#157a40`             | `#34d399` / `#142e22` / `#4ade80`             | Manuscript approved status, verified auth confirmation            |
| `--bili-danger` / `--bili-danger-soft` / `-ink`       | `#e03c53` / `#fff0f2` / `#be1d36`             | `#f87171` / `#36171c` / `#fca5a5`             | Validation alerts (`.bili-input-error`) & rejection status        |
| `--bili-border` / `--bili-border-subtle` / `-strong`  | `#e3e5e7` / `rgba(24,25,28,0.06)` / `#c9ccd0` | `#35373d` / `rgba(255,255,255,0.07)` / `#474a52` | Structural borders, card seams, channel chip outlines          |
| `--bili-border-focus` / `--bili-border-danger`        | `#00aeec` / `rgba(224,60,83,0.45)`            | `#38c6f8` / `rgba(248,113,113,0.45)`          | Cyan focus outline (`.bili-ring`) & invalid form border           |

---

## 3. Typography & Bilingual Video Information Density

- **Display & Title Stack (`--bili-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — keeps video headlines punchy and partition pills crisp.
- **Body & Danmaku Stack (`--bili-font-sans`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — maintains rapid scanning speed across danmaku rows, UP creator labels, and Creator Center tables.
- **BV Code & Timecode Stack (`--bili-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.bili-tabular` for `MM:SS` durations, BV codes, `1080P60` quality badges, and live view counters.

| Role                        | Token / Utility                     | Size / Leading       | Weight & Tracking         | Usage                                                          |
| :-------------------------- | :---------------------------------- | :------------------- | :------------------------ | :------------------------------------------------------------- |
| **Video Player Headline**   | `--bili-font-display`               | `20px–22px` / `1.35` | `600`, `-0.015em`         | Theater video title & Creator Center page headings             |
| **16:10 Video Card Title**  | `--bili-font-sans`                  | `14px–14.5px` / `1.45` | `500`, `0`              | Strictly 2-line clamped video titles below 16:10 thumbnails    |
| **6px Channel Chip Label**  | `--bili-font-sans`                  | `13px` / `1.4`       | `500`, `0`                | Partition navigation tiles (`番剧`, `国创`, `科技`, `游戏`)    |
| **Live Danmaku Overlay**    | `--bili-font-sans`                  | `14px–15px` / `1.3`  | `600`, `0`                | Crisp text-shadowed scrolling comments over `--bili-bg-player` |
| **UP Meta & Timecodes**     | `--bili-font-mono` + `.bili-tabular`| `11.5px–12px` / `1.4`| `400–500`, `tabular-nums` | Duration badges (`08:42`), BV IDs, views, and danmaku counts   |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **6px Channel Pill Architecture**: Unlike fully rounded lifestyle apps, Bilibili's iconic Home channel grid uses crisp `--bili-radius-sm` (`6px`) tiles on `--bili-bg-pill` (`#f6f7f8` Light / `#282a2e` Dark) with `1px solid var(--bili-border-subtle)` and `#61666d` text, allowing dense multi-row scanning of 8+ partitions cleanly.
2. **16:10 Video Card Grid**: Every discovery card anchors on an exact `16:10` thumbnail container (`--bili-radius-md: 8px`) with a dark bottom scrim holding play count, danmaku count, and `MM:SS` duration badge, followed by a 2-line title and compact `UP` bordered pill + creator name.
3. **Radii Scale**:
   - `--bili-radius-xs` (`4px`): `UP` micro-tag, video quality chips (`1080P60`), danmaku badges.
   - `--bili-radius-sm` (`6px`): Signature channel partition pills, standard buttons, form fields.
   - `--bili-radius-md` (`8px`): `16:10` video thumbnail frames, danmaku composer bar, sidebar panels.
   - `--bili-radius-lg` (`12px`): Creator Center KPI cards, split login dialog, player container.
   - `--bili-radius-pill` (`9999px`): Danmaku switch track, Sanlian combo chip, status tags.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `BiliScreenMark`, `BiliThumbArt`, `BiliIcon`, `BiliButton`, `BiliChannelChip`, `BiliSanlianBar`, `BiliTextField`, `BiliBadge`, `BiliSwitch`, `BiliCard`, `BiliSpinner`, `BiliSkeleton`.
- **Triple-Combo Engagement (`BiliSanlianBar`)**: Independent `点赞` (Pink), `投币` (Coin Amber), and `收藏` (Cyan) buttons plus a unified `一键三连` trigger that lights up all three simultaneously with `.bili-sanlian-pop` (`--bili-dur-burst: 300ms`, `--bili-ease-pop`).

| Component                             | Default                                               | Hover                                  | Active / Focus-Visible                                         | Disabled / Loading / Error                                                    |
| :------------------------------------ | :---------------------------------------------------- | :------------------------------------- | :------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`BiliButton` (`primary` Pink)**     | `--bili-primary` fill, `--bili-primary-fg` ink, `6px` | `--bili-primary-hover` (`130ms`)       | `scale(0.97)` (`.bili-control`); `--bili-shadow-focus`         | `disabled`: `opacity: 0.45`; `loading`: `<BiliSpinner>`                       |
| **`BiliButton` (`cyan`)**             | `--bili-cyan-solid` fill, `--bili-cyan-fg` ink        | Smooth `opacity: 0.9` (`130ms`)        | Press micro-scale + cyan halo                                  | Ideal for Danmaku Send (`发送`) and secondary emphasis                        |
| **`BiliChannelChip`**                 | `--bili-bg-pill`, `6px` radius, `--bili-ink-muted`    | `--bili-bg-hover` + `--bili-ink`       | Active: `--bili-primary-soft` + `--bili-primary-border` + pink text | `aria-pressed` exposed cleanly                                            |
| **`BiliTextField`**                   | `--bili-bg-pill`, `1px` `--bili-border`, `6px` radius | Tightens to `--bili-border-strong`     | `.bili-ring`: `--bili-border-focus` cyan + `--bili-shadow-focus` | `.bili-input-error`: `--bili-danger` + `role="alert"` + `aria-invalid`     |
| **`BiliSanlianBar` (Like/Coin/Star)** | Outlined icons in `--bili-ink-secondary` + counts     | Icon tints toward accent               | Filled Pink / Coin / Cyan + `.bili-sanlian-pop` spring burst   | Reduced motion disables `.bili-sanlian-pop` & pauses `.bili-danmaku-lane`     |

### Motion Tokens

- `--bili-dur-fast` (`130ms`) with `--bili-ease-out`: `6px` channel chips, nav items, button press feedback.
- `--bili-dur-base` (`200ms`): card elevation hover (`.bili-card-hover`), cyan focus ring (`.bili-ring`), tab/list fade (`.bili-fade-in`).
- `--bili-dur-burst` (`300ms`) with `--bili-ease-pop`: playful `一键三连` icon burst (`.bili-sanlian-pop`).
- `.bili-danmaku-lane` (`@keyframes bili-danmaku-scroll`): continuous smooth linear right-to-left danmaku flight; pauses via `.bili-danmaku-paused` and collapses cleanly to static under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/surface pairing across both `:root` and `.dark` is verified against **WCAG 2.1 AA (`>= 4.5:1` body text, `>= 3.0:1` UI controls)**:

- **Light Mode (`:root`)**:
  - `--bili-ink` (`#18191c`) on `--bili-bg` (`#f1f2f3`) = **`15.68:1`** (AAA); on `--bili-bg-card` (`#ffffff`) = **`17.58:1`** (AAA).
  - `--bili-ink-muted` (`#61666d`) on `--bili-bg` (`#f1f2f3`) = **`5.16:1`** (AA); on `--bili-bg-card` (`#ffffff`) = **`5.79:1`** (AA); on `--bili-bg-pill` (`#f6f7f8`) = **`5.39:1`** (AA). Note: `--bili-ink-placeholder` (`#9499a0`) is restricted strictly to input placeholders.
  - `--bili-primary-fg` (`#ffffff`) on `--bili-primary` (`#e04a77`) = **`3.88:1`** (passes UI control contrast `>= 3.0:1`, solving raw `#fb7299` on white's `2.64:1`).
  - `--bili-primary-text` (`#c93864`) on `#ffffff` = **`4.96:1`** (AA) and on `--bili-primary-soft` (`#fff0f5`) = **`4.50:1`** (AA).
  - `--bili-cyan-fg` (`#ffffff`) on `--bili-cyan-solid` (`#0086c3`) = **`4.08:1`** (UI pass); `--bili-cyan-ink` (`#0073a3`) on `--bili-cyan-soft` (`#e6f7fd`) = **`4.79:1`** (AA).
- **Dark Mode (`.dark`)**:
  - `--bili-ink` (`#f1f2f3`) on `--bili-bg` (`#17181a`) = **`15.85:1`** (AAA); on `--bili-bg-card` (`#1f2023`) = **`14.53:1`** (AAA).
  - `--bili-ink-muted` (`#a2a7ae`) on `--bili-bg` (`#17181a`) = **`7.34:1`** (AAA); on `--bili-bg-card` (`#1f2023`) = **`6.73:1`** (AA+).
  - `--bili-primary-fg` (`#18191c`) on `--bili-primary` (`#fb7299`) = **`6.67:1`** (AA+! Authentic pure Bilibili Pink button in Dark Mode).
  - `--bili-primary-text` (`#ff85a8`) on `--bili-bg` (`#17181a`) = **`7.76:1`** (AAA) and on `--bili-primary-soft` (`#321c25`) = **`6.90:1`** (AA+).
  - `--bili-cyan-ink` (`#4cd0ff`) on `--bili-cyan-soft` (`#152b36`) = **`8.23:1`** (AAA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** put white text on raw `#fb7299` (`2.64:1`) or raw `#00aeec` (`2.54:1`) buttons in Light Mode — always use `--bili-primary` (`#e04a77`) with `--bili-primary-fg` (`#ffffff`), `--bili-cyan-solid` (`#0086c3`) with `--bili-cyan-fg`, and in Dark Mode pair `#fb7299` with `#18191c`.
2. **DO NOT** turn Bilibili's crisp `6px` channel grid (`--bili-radius-sm`) into bloated `24px` glassmorphic cards — channel tiles must stay tight, scannable, and uniform.
3. **DO NOT** drown the page background in loud pink-to-cyan gradients — keep `#f1f2f3` / `#17181a` calm and neutral so vibrant video thumbnails and live danmaku stand out.
4. **DO NOT** allow scrolling danmaku to run without a visible toggle switch and `prefers-reduced-motion` fallback — always offer an immediate `弹` ON/OFF control.
5. **DO NOT** hardcode light backgrounds inside the video theater viewport — keep `--bili-bg-player` dark in both Light and Dark modes.
6. **DO NOT** copy copyrighted Bilibili 22/33 mascot illustrations or proprietary TV wordmark artwork — use the clean-room geometric `BiliScreenMark` or host brand emblem.
7. **DO NOT** omit the `UP` creator tag or `16:10` aspect ratio discipline on Home discovery cards — mixed random heights break Bilibili's structured grid cadence.
