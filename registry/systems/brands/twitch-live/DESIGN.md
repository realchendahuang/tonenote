# DESIGN.md — Twitch Live Design System (PulseCast Live Broadcast Spec)

> Unofficial clean-room design system study inspired by **Twitch** live creator broadcasting, 3-column theatre-mode obsidian chrome, Channel Points predictions, and real-time chat UI grammar (`brand.twitch.tv`, `www.twitch.tv`, `dev.twitch.tv`). Built for 3-column live broadcast rooms, modular Creator Stream Manager desks, Theatre Mode predictions & Clip Creators, and RTMP ingest/AutoMod/Shield Mode consoles: `#0e0e10` / `#18181b` / `#1f1f23` dark theatre hierarchy paired with official `#f7f7f8` / `#ffffff` studio Light mode, unmistakable Twitch Purple (`#9146ff` accent, `#772ce8` Light AA / `#b388ff` Dark), scarlet LIVE indicators (`#eb0400` graphic dot / `#c8102e` AA pill), sharp offset framing, and verified WCAG 2.1 AA contrast across every surface, chat badge, prediction bar, and Quick Action tile. All channels and platform copy (`PulseCast Live` / 脉冲直播) are clean-room fictional entities containing zero Twitch trademarks or proprietary emotes.

---

## 1. Philosophy & Visual Thesis: Obsidian Stage Restraint for High-Energy Live Communities

Live streaming interfaces carry extraordinary visual density: 60fps gameplay fills the center viewport while followed channels, rapid role-badged chat lines, Hype Train gauges, Blue-vs-Pink Channel Points odds, and ingest bitrates stream simultaneously around the edges. The Twitch Live / PulseCast Live design grammar keeps that energy crisp through four pillars:

1. **Theatre-Stage Obsidian & Official Studio Light (`#0e0e10` → `#18181b` → `#1f1f23` & `#f7f7f8` → `#ffffff`)**: The video stage demands an ultra-quiet neutral obsidian backdrop (`--twc-bg: #0e0e10`) free of color cast so gameplay stays faithful. Left Followed Channels rails and right Live Chat rails step cleanly to `--twc-surface` (`#18181b`) and `--twc-surface-elevated` (`#1f1f23`), while chat composers and RTMP key inputs recess into `--twc-surface-inset` (`#111114`). In daytime workflows, `:root` Light Mode shifts cleanly to `#f7f7f8` studio alabaster and pure `#ffffff` panels.
2. **Dual-Calibrated Twitch Purple (`#9146ff` / `#772ce8` / `#b388ff`) + Hard Offset Pop**: Electric purple anchors Subscribe CTAs, Hype Train progress meters, active tabs, and signature hard-edged offset shadows (`--twc-shadow-offset-violet`). Because raw `#9146ff` text on `#18181b` measures `3.84:1` (below AA for small chat links), PulseCast separates decorative Glitch Purple (`--twc-brand-violet: #9146ff`) from polarity-calibrated `--twc-primary` (`#b388ff` Dark with `#0e0e10` ink at `7.24:1`; `#772ce8` Light with `#ffffff` ink at `6.34:1`).
3. **Unmistakable LIVE Crimson Authority (`#eb0400` / `#c8102e`)**: Pure scarlet (`--twc-scarlet`) powers live avatar rings and pulsing dots while AA crimson (`--twc-live: #c8102e`, `5.88:1` with white) powers `LIVE` badges, Shield Mode emergencies, and validation errors.
4. **High-Velocity Chat Roles, Predictions & Modular Quick Actions**: Compact inline badges (`HOST`, `MOD`, `VIP`, `1ST` Founder, `SUB`, `HYPE`) paired with clean-room inline SVG emotes let communities scan chat at speed, while Blue (`--twc-predict-blue`) vs Pink (`--twc-predict-pink`) prediction gauges and rich purple/indigo/teal Quick Action tiles (`--twc-tile-purple`, `--twc-tile-indigo`, `--twc-tile-teal`) anchor creator workflows.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every theatre surface, purple accent, scarlet LIVE badge, role ink, prediction color, and Quick Action tile maps 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                                                    | Dark Mode (`.dark`, Default)                                       | Light Mode (`:root`, Official)                    | Live Broadcast & Chat Stream Semantic Role                                                      |
| :-------------------------------------------------------------------------- | :----------------------------------------------------------------- | :------------------------------------------------ | :---------------------------------------------------------------------------------------------- |
| `--twc-bg`                                                                  | `#0e0e10`                                                          | `#f7f7f8`                                         | Theatre-stage backdrop behind 16:9 player, recommended grid, and Stream Manager                 |
| `--twc-surface`                                                             | `#18181b`                                                          | `#ffffff`                                         | Top nav, Followed Channels rail, Live Chat rail, creator panels, role tables                    |
| `--twc-surface-elevated`                                                    | `#1f1f23`                                                          | `#efeff1`                                         | Stream cards, secondary Quick Action tiles, default buttons, segmented tab tracks               |
| `--twc-surface-hover`                                                       | `#27272c`                                                          | `#e4e4e8`                                         | Chat row hover wash, interactive directory tag hover, secondary button hover                    |
| `--twc-surface-inset`                                                       | `#111114`                                                          | `#f1f1f4`                                         | Recessed chat message composer, search input, clip timeline track, RTMP key well                |
| `--twc-ink`                                                                 | `#efeff1`                                                          | `#0e0e10`                                         | Channel titles, chat message bodies, viewer count numerals, form input values                   |
| `--twc-ink-secondary`                                                       | `#cbc9d4`                                                          | `#3b3b44`                                         | Stream titles, AutoMod level descriptions, audio channel labels                                 |
| `--twc-ink-muted`                                                           | `#a8a6b4`                                                          | `#53535f`                                         | Chat timestamps, stream uptime, table headers, helper captions                                  |
| `--twc-brand-violet` / `--twc-scarlet`                                      | `#9146ff` / `#eb0400`                                              | `#9146ff` / `#eb0400`                             | Official Twitch Purple decorative accents/borders and scarlet graphic LIVE rings/dots           |
| `--twc-primary` / `--twc-primary-hover`                                     | `#b388ff` / `#c5a3ff`                                              | `#772ce8` / `#5c16c5`                             | Polarity-calibrated Subscribe/Send/Publish CTA fill and hover state                             |
| `--twc-ink-on-primary`                                                      | `#0e0e10`                                                          | `#ffffff`                                         | High-contrast label ink on `--twc-primary` and `--twc-primary-hover`                            |
| `--twc-primary-ink` / `--twc-primary-soft`                                  | `#b388ff` / `rgba(145, 70, 255, 0.16)`                             | `#5413ba` / `rgba(119, 44, 232, 0.12)`            | Category links, active nav tabs, Hype Train banners, pinned chat washes                         |
| `--twc-live` / `--twc-live-hover`                                           | `#c8102e` / `#a90c26`                                              | `#c8102e` / `#a50d25`                             | `LIVE` badge fill, Shield Mode armed button, key rotation fill (`--twc-ink-on-live`: `#ffffff`) |
| `--twc-live-ink` / `--twc-live-soft`                                        | `#ff9aa8` / `rgba(200, 16, 46, 0.18)`                              | `#9b0a22` / `rgba(200, 16, 46, 0.12)`             | Broadcaster name ink, viewer count accent, AutoMod held highlight, inline `role="alert"`        |
| `--twc-mod` / `--twc-mod-hover`                                             | `#15803d` / `#116932`                                              | `#147438` / `#0f5d2c`                             | Raid/Claim CTA fill (`--twc-ink-on-mod`: `#ffffff`)                                             |
| `--twc-mod-ink` / `--twc-mod-soft`                                          | `#74eba4` / `rgba(34, 197, 94, 0.16)`                              | `#0d5627` / `rgba(21, 128, 61, 0.12)`             | `MOD` chat badge, low ping & `Excellent` ingest health indicator                                |
| `--twc-warn` / `--twc-warn-hover` / `--twc-ink-on-warn`                     | `#e5a015` / `#f0b438` / `#0e0e10`                                  | `#d9910d` / `#be7f0b` / `#0e0e10`                 | Caution action button fill and high-contrast ink                                                |
| `--twc-vip-ink` / `--twc-vip-soft`                                          | `#f9a8d4` / `rgba(236, 72, 153, 0.16)`                             | `#941352` / `rgba(219, 39, 119, 0.12)`            | `VIP` chat badge, VIP username accent, raid feed tag                                            |
| `--twc-founder-ink` / `--twc-founder-soft`                                  | `#ddd6fe` / `rgba(167, 139, 250, 0.18)`                            | `#5b21b6` / `rgba(124, 58, 237, 0.14)`            | `1ST` Founder chat badge and early-supporter username accent                                    |
| `--twc-sub-ink` / `--twc-sub-soft`                                          | `#fcd34d` / `rgba(245, 158, 11, 0.16)`                             | `#704202` / `rgba(217, 119, 6, 0.14)`             | `SUB` badge, Channel Points counter, cheer milestone highlight                                  |
| `--twc-hype-ink` / `--twc-hype-soft`                                        | `#67e8f9` / `rgba(6, 182, 212, 0.16)`                              | `#085364` / `rgba(8, 145, 178, 0.12)`             | Drops tag, `1.4s` low-latency badge, clip duration readout                                      |
| `--twc-predict-blue` / `--twc-predict-blue-ink`                             | `#38bdf8` / `#7dd3fc` (`--twc-predict-blue-soft`)                  | `#2563eb` / `#1d4ed8` (`--twc-predict-blue-soft`) | Channel Points Prediction Option 1 (Blue Believers) bar & button ink                            |
| `--twc-predict-pink` / `--twc-predict-pink-ink`                             | `#f472b6` / `#f9a8d4` (`--twc-predict-pink-soft`)                  | `#db2777` / `#9d174d` (`--twc-predict-pink-soft`) | Channel Points Prediction Option 2 (Pink Doubters) bar & button ink                             |
| `--twc-tile-purple` / `--twc-tile-indigo` / `--twc-tile-teal`               | `#6d28d9` / `#3730a3` / `#0f766e` (`--twc-ink-on-tile`: `#ffffff`) | same                                              | Stream Manager Quick Action colorful broadcast desk tiles (all >= 5.4:1 with white)             |
| `--twc-border` / `--twc-border-strong`                                      | `#2f2f35` / `#45454e`                                              | `#d8d8df` / `#b8b8c4`                             | `1px` rail dividers, card seams, input outlines                                                 |
| `--twc-border-focus` / `--twc-border-danger`                                | `#b388ff` / `rgba(255, 143, 159, 0.55)`                            | `#772ce8` / `rgba(200, 16, 46, 0.55)`             | Focus rim and invalid RTMP/Stream Key/Slug field border                                         |
| `--twc-divider` / `--twc-stage-glow`                                        | 10% ink hairline / 22% violet aura                                 | 10% ink hairline / 10% studio wash                | Panel row dividers and subtle atmospheric top stage aura                                        |
| `--twc-shadow-card` / `--twc-shadow-popout`                                 | Crisp dark card edge / elevated popover                            | Crisp studio shadow / clean popout                | Depth separation for cards and floating menus                                                   |
| `--twc-shadow-focus` / `--twc-shadow-danger` / `--twc-shadow-offset-violet` | Cutout focus / danger / `-4px 4px #9146ff`                         | Cutout focus / danger / `-4px 4px #772ce8`        | Keyboard focus, error feedback, and signature purple hard-offset hover/selection pop            |

---

## 3. Typography & CJK Discipline

- **Broadcast Display Stack (`--twc-font-display`)**: `"Plus Jakarta Sans", "Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Combines Roobert-like geometric broadcast punch with crisp Simplified Chinese harmony.
- **Chat & Stream Manager UI Stack (`--twc-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Optimized for rapid `12px–13px` chat lines and dense followed channel rails.
- **Ingest Telemetry & Metadata Stack (`--twc-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` paired with `.twc-tabular` (`font-variant-numeric: tabular-nums`) for viewer counters, uptime, bitrates (`6,024 kbps`), prediction multipliers (`1:1.58`), and RTMP endpoints.

| Type Role                     | Font Token           | Size / Line-Height    | Weight    | Live Broadcasting Application                                            |
| :---------------------------- | :------------------- | :-------------------- | :-------- | :----------------------------------------------------------------------- |
| **Streamer / Stage Headline** | `--twc-font-display` | `17px–24px` / `1.15`  | `700–800` | Streamer header handle, recommended section title, cover wordmark        |
| **Panel & Widget Heading**    | `--twc-font-display` | `14px–16px` / `1.28`  | `700`     | Stream Manager tile header, Prediction question, AutoMod heading         |
| **Live Chat Line & Controls** | `--twc-font-sans`    | `12px–13px` / `1.45`  | `400–600` | Real-time viewer messages, `32px` Follow/Sub controls, activity feed     |
| **Role Badge & LIVE Pill**    | `--twc-font-mono`    | `9.5px–11px` / `1.2`  | `700`     | `LIVE`, `HOST`, `MOD`, `VIP`, `1ST`, `SUB`, `SLOW 10s`, `SUB-ONLY` pills |
| **Telemetry & RTMP Endpoint** | `--twc-font-mono`    | `10.5px–12px` / `1.4` | `500–700` | `6,024 kbps`, `12 ms`, `rtmps://ingest-tyo.pulsecast.live/app`, odds     |

---

## 4. Layout Rhythm, Control Geometry & Narrow Viewport Safety

1. **Compact `28px–38px` Broadcast Scale**: Standard actions lock to `--twc-control-h` (`32px`); prominent stage CTAs lock to `--twc-control-h-lg` (`38px`); inline mod actions and filter pills lock to `--twc-control-h-sm` (`28px`).
2. **Sharp Broadcast Radii**: `--twc-radius-xs` (`3px`) for `LIVE` & role badges, `--twc-radius-sm` (`4px`) for buttons and inputs, `--twc-radius-md` (`6px`) for stream cards and Quick Action tiles, `--twc-radius-lg` (`10px`) for outer workspace panels, and `--twc-radius-pill` (`9999px`) for avatars, LIVE rings, and progress bars.
3. **3-Column Core Shell & Responsive Stack**: Desktop broadcast screens pair the collapsible Followed Channels rail, center 16:9 Stage + Recommended Live Grid, and right Live Chat rail; narrower viewports stack vertically cleanly with `overflow-x-hidden`, `min-w-0`, and `overflow-x-auto` around permission tables.

---

## 5. Component Rules & Motion Choreography

- **Canonical Primitives (`primitives.tsx`)**: `PulseCastMark`, `TwcStreamArt` (6 custom 16:9 broadcast stage frames with streamer cam inset), `TwcEmote` (5 clean-room inline vector chat emotes), `TwcAvatar` (with scarlet LIVE ring), `TwcButton`, `TwcLiveBadge`, `TwcRoleBadge` (`broadcaster`, `mod`, `vip`, `founder`, `sub`, `hype`), `TwcTag`, `TwcPanel`, `TwcTabs`, `TwcMetricTile`, `TwcAlert`, `TwcInput`, `TwcSwitch`, `TwcSkeleton`, and `TwcTopBar`.
- **Low-Latency Motion**: `--twc-dur-fast` (`100ms`), `--twc-dur-panel` (`160ms`), `--twc-dur-hype` (`260ms`), and `--twc-ease-live` (`cubic-bezier(0.2, 0, 0, 1)`). All animations (`twc-chat-in`, `twc-live-pulse`, `twc-spin`, `twc-shimmer`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark Mode (`.dark`, default) and Light Mode (`:root`, official studio light) meets or exceeds **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Dark Mode (`.dark`, Default)**: `--twc-ink` (`#efeff1`) on `--twc-bg` (`#0e0e10`) = **`16.79:1`**; on `--twc-surface` (`#18181b`) = **`15.43:1`**; `--twc-ink-muted` (`#a8a6b4`) on `--twc-surface-hover` (`#27272c`) = **`6.21:1`**.
- **Light Mode (`:root`, Official)**: `--twc-ink` (`#0e0e10`) on `--twc-bg` (`#f7f7f8`) = **`18.01:1`**; on `--twc-surface` (`#ffffff`) = **`19.28:1`**; `--twc-ink-muted` (`#53535f`) on `--twc-surface-hover` (`#e4e4e8`) = **`5.98:1`**.
- **Purple & LIVE Button Pairs**: Dark `--twc-primary` (`#b388ff`) with `#0e0e10` = **`7.24:1`**; Light `--twc-primary` (`#772ce8`) with `#ffffff` = **`6.34:1`**; `--twc-live` (`#c8102e`) with `#ffffff` = **`5.88:1`**; Quick Action tiles `--twc-tile-purple` (`#6d28d9`), `--twc-tile-indigo` (`#3730a3`), and `--twc-tile-teal` (`#0f766e`) with `#ffffff` all exceed **`5.4:1`**.
- **Light/Dark Polarity Luminance Separation**: `#f7f7f8` (`L=0.931`) vs `#0e0e10` (`L=0.004`) yields **`0.926`** separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** set small dark-mode chat usernames or links in raw `#9146ff` (`3.84:1` fails AA on `#18181b`) — use `--twc-primary-ink` (`#b388ff` Dark / `#5413ba` Light) and semantic role ink tokens.
2. **NEVER** replace the authentic 3-column Twitch Broadcast layout or modular Stream Manager desk with generic 4-KPI marketing boxes or blank gray rectangles instead of bespoke 16:9 broadcast visuals.
3. **NEVER** print QA/spec copy (`WCAG`, contrast ratios, viewport pixel rules, or clean-room self-narration) inside product screens.
4. **NEVER** hardcode `#0e0e10` or `#ffffff` onto chrome containers inside interactive scenes — bind chrome to `--twc-*` tokens so Dark Theatre and Studio Light polarities invert cleanly.
5. **NEVER** format viewer counts, bitrates, uptime, or prediction multipliers in proportional sans-serif — enforce `--twc-font-mono` and `.twc-tabular`.
6. **NEVER** include Twitch glitch logos, speech-bubble mascots, or copyrighted emote packs — always use clean-room `PulseCastMark`, `TwcStreamArt`, and `TwcEmote`.
