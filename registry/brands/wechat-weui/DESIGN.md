# DESIGN.md — WeChat WeUI Mobile Super-App System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **WeUI (`github.com/Tencent/weui` & `github.com/Tencent/weui-wxss`, MIT)**. Captures the unmistakable APAC mobile super-app grammar: calm `#EDEDED` Light / `#111111` Dark grouped cell canvases, crisp `#FFFFFF` / `#191919` hairline lists, `#95EC69` outgoing chat bubbles, `12px` top-rounded bottom ActionSheets, and a rigorously WCAG 2.1 AA calibrated `#07C160` emerald action system. All screens use the fictional clean-room workspace app **BambooTalk (翠信微联)** with zero WeChat or Weixin trademarks.

---

## 1. Philosophy & Visual Thesis: Quiet Utility Chrome for High-Frequency Mobile Life

Unlike flashy marketing apps competing for attention with saturated hero gradients, an APAC mobile super-app is used dozens of times per day for messaging, payments, work approvals, mini-services, and identity verification. WeUI achieves zero-friction daily longevity through four structural convictions:

1. **Hairline Grouped Cells Over Heavy Cards**: Pages rest on a quiet neutral canvas (`--wui-bg-canvas`: `#EDEDED` Light / `#111111` Dark), while interactive lists group into crisp white (`#FFFFFF`) or deep charcoal (`#191919`) blocks divided internally by whisper-thin `1px` hairlines (`--wui-hairline`). Elevation shadows are avoided everywhere except floating bottom sheets (`--wui-shadow-sheet`).
2. **Signature Emerald (`#07C160`) Calibrated Strictly to WCAG 2.1 AA**: Raw `#07C160` paired with white text scores only `2.38:1` — a classic mobile accessibility pitfall. This clean-room architecture preserves `#07C160` authentically (`--wui-brand-signature`) for switches, icon accents, badges with `#052614`/`#042111` dark ink (`>= 6.81:1`), and Dark Mode solid buttons (`7.15:1` AAA), while stepping Light Mode white-label buttons cleanly to `#057A3D` (`--wui-brand`, `5.44:1` AA) and inline links to `#046B35` (`--wui-brand-ink`).
3. **One-Handed Thumb Ergonomics & Bottom ActionSheets**: Primary confirmations, multi-option pickers, and destructive log-out checks slide cleanly from the bottom edge inside `12px` top-rounded ActionSheets (`--wui-radius-lg`) anchored by a clearly separated Cancel footer band.
4. **Immediate Messaging Clarity**: Chat threads place peer messages in crisp `--wui-bubble-peer` (`#FFFFFF` / `#262626`) and user messages in unmistakable emerald `--wui-bubble-self` (`#95EC69` Light with `#111111` ink at `13.02:1` AAA; `#3EB575` Dark with `#042111` ink at `6.56:1` AA+).

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface, emerald calibration step, chat bubble, hairline divider, and semantic alert in `tokens.css` is verified across both `:root` (Light) and `.dark` (Dark).

| Semantic Role                 | Token (`tokens.css`)                                      | Light (`:root`)                   | Dark (`.dark`)                    | Mobile Super-App Usage                                     |
| :---------------------------- | :-------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :--------------------------------------------------------- |
| **Root Page Canvas**          | `--wui-bg` / `--wui-bg-canvas`                            | `#ededed`                         | `#111111`                         | Iconic grouped-list & chat stream backdrop                 |
| **Grouped Cell Surface**      | `--wui-bg-surface`                                        | `#ffffff`                         | `#191919`                         | Grouped list blocks, settings rows, form cards             |
| **Elevated Bar / Sheet**      | `--wui-bg-elevated`                                       | `#f7f7f7`                         | `#232323`                         | Navigation headers, chat input bar, ActionSheet panels     |
| **Active Tap Highlight**      | `--wui-bg-active`                                         | `#ececec`                         | `#2b2b2b`                         | Tactile cell press state, default button fill, skeletons   |
| **Signature Emerald**         | `--wui-brand-signature`                                   | `#07c160`                         | `#07c160`                         | Switches, active icons, emerald pills paired with dark ink |
| **Ink on Signature Emerald**  | `--wui-ink-on-signature`                                  | `#052614`                         | `#042111`                         | High-contrast dark ink on `#07C160` (`6.81:1` / `7.15:1`)  |
| **Primary Button Fill**       | `--wui-brand`                                             | `#057a3d`                         | `#07c160`                         | Accessible solid primary CTA (`5.44:1` L / `7.15:1` D)     |
| **Primary Hover / Active**    | `--wui-brand-hover` / `--wui-brand-active`                | `#046632` / `#035429`             | `#25d376` / `#06ad56`             | Pressed & hover states preserving >= 5.7:1 contrast        |
| **Ink on Primary Button**     | `--wui-ink-on-brand`                                      | `#ffffff`                         | `#042111`                         | Polarity-aware foreground label on `--wui-brand`           |
| **Inline Emerald Text**       | `--wui-brand-ink` / `--wui-brand-ink-soft`                | `#046b35` / `#046632`             | `#32df84` / `#4be896`             | Active tab labels, inline actions, emerald status pills    |
| **Soft Emerald Tint**         | `--wui-brand-soft` / `--wui-brand-border`                 | `#e6f8ee` / `#8de0b3`             | `#112b1d` / `#1e5c3b`             | Verified status tags, active filter chips, mini-app strips |
| **Primary Content Ink**       | `--wui-ink`                                               | `#191919`                         | `#f2f2f2`                         | Cell titles, message copy, section headers, form values    |
| **Secondary Content Ink**     | `--wui-ink-secondary`                                     | `#4d4d4d`                         | `#b8b8b8`                         | Cell descriptions, chat previews, dialog summaries         |
| **Muted Metadata Ink**        | `--wui-ink-muted`                                         | `#555555`                         | `#a3a3a3`                         | Group captions, chat timestamps, right-side cell values    |
| **WeUI Classic Link Blue**    | `--wui-link`                                              | `#435680`                         | `#8ba8d9`                         | Hyperlinks, secondary sheet actions, mini-app titles       |
| **Outgoing Chat Bubble**      | `--wui-bubble-self` / `--wui-ink-on-bubble-self`          | `#95ec69` / `#111111`             | `#3eb575` / `#042111`             | User-sent chat messages (`13.02:1` L / `6.56:1` D)         |
| **Incoming Chat Bubble**      | `--wui-bubble-peer`                                       | `#ffffff`                         | `#262626`                         | Peer chat messages paired with `--wui-ink`                 |
| **Hairlines & Strong Border** | `--wui-hairline` / `--wui-border-strong`                  | `#e5e5e5` / `#c8c8c8`             | `#2c2c2c` / `#454545`             | Cell row separators (`hairline`) & input edges (`strong`)  |
| **Destructive Warn Fill**     | `--wui-warn` / `--wui-ink-on-warn`                        | `#c92a2a` / `#ffffff`             | `#c92a2a` / `#ffffff`             | TopTips error banners, destructive CTA (`5.46:1` AA)       |
| **Warn & Orange Soft Pairs**  | `--wui-warn-soft` / `--wui-warn-ink` / `--wui-orange-ink` | `#fff0f0` / `#b82323` / `#8f4a00` | `#361717` / `#ff8a8a` / `#ffba66` | Unread alert tags, pending payment badges, TopTips cues    |

---

## 3. Typography & CJK Discipline

- **Mobile Native Sans (`--wui-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — honors WeUI's crisp `15px–17px` mobile reading ergonomics in both Simplified Chinese and Latin, with zero Songti serif fallback.
- **Verification & Ledger Monospace (`--wui-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.wui-tabular` (`font-variant-numeric: tabular-nums`) for OTP codes, transfer amounts, timestamps, and badge counts.

| Role                      | Font Stack        | Size / Weight       | Leading | Mobile Super-App Usage                                      |
| :------------------------ | :---------------- | :------------------ | :------ | :---------------------------------------------------------- |
| **Nav Bar / Sheet Title** | `--wui-font-sans` | `16px–17px` / `600` | `1.35`  | Top bar title, ActionSheet header, modal heading            |
| **Cell Primary Label**    | `--wui-font-sans` | `15px–16px` / `500` | `1.45`  | Grouped list row titles, ActionSheet menu buttons           |
| **Chat Message Body**     | `--wui-font-sans` | `14px–15px` / `400` | `1.6`   | Incoming & outgoing message bubbles (`1.68` multi-line CJK) |
| **Group Header & Meta**   | `--wui-font-sans` | `12px–13px` / `500` | `1.45`  | Grouped list section captions, timestamps, helper copy      |
| **Codes & Amounts**       | `--wui-font-mono` | `12px–14px` / `600` | `1.4`   | Verification OTPs, receipt IDs, balances (`.wui-tabular`)   |

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Grouped Cell Anatomy**: Group related rows inside `<WuiCellGroup>` over `--wui-bg-canvas` (`#EDEDED` / `#111111`), inset internal `1px` `--wui-hairline` dividers cleanly from row padding, and give each touch row a comfortable `>= 48px` hit target.
2. **Mobile-First Radius Hierarchy**:
   - `--wui-radius-xs` (`4px`): Status tags, unread count pills, skeleton bars.
   - `--wui-radius-sm` (`6px`): Squircle avatars, chat message bubbles, compact inputs.
   - `--wui-radius-md` (`8px`): Standard WeUI buttons (`<WuiButton>`), inset grouped cards, mini-app tiles.
   - `--wui-radius-lg` (`12px`): Bottom ActionSheet top corners, half-screen dialogs, modal trays.
   - `--wui-radius-pill` (`9999px`): Toggle switches, search pill bars, notification dots.
3. **390px / 540px Responsive Safety**: Every scene works natively at `390px` mobile width while framing neatly into balanced multi-column desktop previews; all root shells enforce `overflow-x-hidden`, flex children include `min-w-0`, and long chat messages break cleanly without horizontal overflow.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Mobile Primitives (`primitives.tsx`)

- `BambooChatMark`: Clean-room twin-leaf speech SVG emblem (zero WeChat/Weixin trademarks).
- `WuiButton`: Authentic WeUI variants — `primary` (AA-calibrated emerald), `default` (neutral `--wui-bg-active` fill), `warn` (destructive `--wui-warn`), and `ghost` — across `sm | md | lg` with `loading` (`<WuiSpinner>`), `disabled`, and `.wui-focus`.
- `WuiCellGroup` & `WuiCell`: Signature hairline grouped list container and interactive 48px touch rows with leading icon, trailing value, badge, and chevron.
- `WuiSwitch`, `WuiBadge`, `WuiTopTips`, `WuiActionSheet`, and `WuiSkeleton`: Complete native mobile interaction suite including 12px top-rounded bottom sheets and red TopTips error strips.

### Component State Matrix

| Component                   | Default                                                                 | Hover / Tap                                          | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                |
| :-------------------------- | :---------------------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------ | :------------------------------------------------------------------------ |
| **`WuiButton` (`primary`)** | `--wui-brand` bg, `--wui-ink-on-brand` ink, `8px` radius                | Shifts to `--wui-brand-hover` (`100ms`, `.wui-ctrl`) | Shifts to `--wui-brand-active`; `.wui-focus` renders `--wui-shadow-focus` | `disabled`: muted opacity; `loading`: `aria-busy="true"` + `<WuiSpinner>` |
| **`WuiCell` (Interactive)** | `--wui-bg-surface`, `1px` `--wui-hairline` bottom rule                  | Tints to `--wui-bg-active` (`100ms`)                 | `.wui-focus` inset/ring indicator                                         | Disabled rows remove hover tint and pointer cursor                        |
| **`WuiSwitch`**             | `--wui-bg-active` track (off) / `--wui-brand-signature` (`#07C160`, on) | Smooth 100ms thumb glide                             | `.wui-focus` halo around pill track                                       | Thumb icon uses `#052614` / `#042111` dark ink                            |
| **`WuiActionSheet`**        | `--wui-bg-elevated`, `12px` top corners, `--wui-shadow-sheet`           | Menu cells highlight in `--wui-bg-active`            | Enters via `.wui-sheet-up` (`220ms`); separated Cancel footer             | Destructive options render in `--wui-warn-ink`                            |

### Mobile Motion Choreography

| Token / Animation                  | Timing & Curve                                                | Mobile Role                                                     |
| :--------------------------------- | :------------------------------------------------------------ | :-------------------------------------------------------------- |
| `--wui-dur-tap`                    | `100ms` `--wui-ease-sheet` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Tactile grouped-cell press highlight and switch thumb toggle    |
| `--wui-dur-base` + `wui-bubble-in` | `160ms` `--wui-ease-sheet`                                    | Incoming/outgoing chat bubble appearance and TopTips alert fade |
| `--wui-dur-sheet` + `wui-sheet-up` | `220ms` `--wui-ease-sheet`                                    | Bottom `12px` ActionSheet and half-screen drawer rise           |
| `wui-spin` / `wui-shimmer`         | `720ms` / `1400ms`                                            | Async verification spinner and cell list loading skeletons      |

All transitions and keyframes collapse to `0.01ms` automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair in both `:root` (Light) and `.dark` (Dark) is mathematically verified to clear WCAG 2.1 AA (`>= 4.5:1`):

- **The `#07C160` Emerald Contrast Proof**:
  - Raw `#FFFFFF` on `#07C160` is **`2.38:1`** (FAIL) and is strictly banned.
  - Signature `#07C160` (`--wui-brand-signature`) with `--wui-ink-on-signature`: `#052614` in Light = **`6.81:1`** (AA+), `#042111` in Dark = **`7.15:1`** (AAA).
  - Primary Button (`--wui-brand` + `--wui-ink-on-brand`): Light `#FFFFFF` on `#057A3D` = **`5.44:1`** (AA), hover `#046632` = **`7.11:1`** (AAA), active `#035429` = **`9.11:1`**; Dark `#042111` on `#07C160` = **`7.15:1`** (AAA), hover `#25D376` = **`8.66:1`**, active `#06AD56` = **`5.78:1`**.
  - Inline Emerald Links (`--wui-brand-ink`): Light `#046B35` on `#EDEDED` = **`5.68:1`** (`6.57:1` on white); Dark `#32DF84` on `#191919` = **`10.07:1`** (AAA).
- **Neutral Cells, Links & Bubbles**:
  - Light: `--wui-ink` (`#191919`) on `#FFFFFF` = **`17.58:1`**, on `#EDEDED` = **`15.02:1`**; `--wui-ink-muted` (`#555555`) on `#EDEDED` = **`6.37:1`**; `--wui-link` (`#435680`) on `#EDEDED` = **`6.23:1`**; Chat Bubble `#111111` on `#95EC69` = **`13.02:1`** (AAA).
  - Dark: `--wui-ink` (`#F2F2F2`) on `#191919` = **`15.71:1`**, on `#111111` = **`16.87:1`**; `--wui-ink-muted` (`#A3A3A3`) on `#232323` = **`6.23:1`**; `--wui-link` (`#8BA8D9`) on `#191919` = **`7.28:1`**; Chat Bubble `#042111` on `#3EB575` = **`6.56:1`** (AA+).
- **Destructive & Warning Alerts**: Solid Warn CTA `#FFFFFF` on `#C92A2A` = **`5.46:1`**; Soft Warn (`5.74:1` L / `7.16:1` D); Orange alert (`6.18:1` L / `9.24:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white text (`#FFFFFF`) on raw `#07C160` (`2.38:1` WCAG failure) — use `--wui-brand` (`#057A3D` in Light) with `--wui-ink-on-brand`, or pair `#07C160` exclusively with `--wui-ink-on-signature` (`#052614` / `#042111`).
2. **NEVER** bury grouped mobile cells under heavy diffused shadows, thick 2px borders, or rainbow gradients — rely on `#EDEDED` / `#111111` canvas breaks and quiet `1px` `--wui-hairline` dividers.
3. **NEVER** use raw Light-mode `#95EC69` neon chat bubbles in Dark Mode — switch to calibrated `--wui-bubble-self` (`#3EB575` + `#042111` ink) so dark chats remain comfortable at night.
4. **NEVER** omit the separated Cancel band at the bottom of a `<WuiActionSheet>` — users expect an immediate, unambiguous thumb exit target.
5. **NEVER** embed WeChat / Weixin twin-bubble logos or proprietary trademarks — keep all branding clean-room (`BambooChatMark`).
6. **NEVER** let Simplified Chinese mobile list labels or chat messages fall back to Songti serif fonts.
7. **NEVER** let chat bubbles, mini-app share cards, or grouped settings rows overflow horizontally at `390px`.
