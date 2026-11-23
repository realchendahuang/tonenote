# DESIGN.md — Twitch Live Design System (PulseCast Live Broadcast Spec)

> Unofficial clean-room design system study inspired by **Twitch** live creator broadcasting, theatre-mode obsidian chrome, and real-time chat stream UI grammar (`brand.twitch.tv`, `twitch.tv`). Built for live video directories, high-velocity role-badged chat streams, Creator Stream Manager dashboards, and RTMP ingest/AutoMod safety consoles: `#0e0e10` / `#18181b` / `#1f1f23` dark theatre hierarchy paired with official `#f7f7f8` / `#ffffff` studio Light mode, unmistakable Glitch Violet (`#772ce8` Light AA / `#b388ff` Dark on obsidian), crisp `#c8102e` `LIVE` broadcast crimson badges, sharp offset accent framing, and verified WCAG 2.1 AA contrast across every surface, hover wash, chat badge, and stream telemetry widget. All channels and platform copy (`PulseCast Live` / 脉冲直播) are clean-room fictional entities containing zero Twitch trademarks or proprietary emotes.

---

## 1. Philosophy & Visual Thesis: Obsidian Stage Restraint for High-Energy Live Communities

Live streaming interfaces carry an unusually high sensory load: full-motion 60fps gameplay occupies the center viewport while hundreds of viewer messages, subscriber notifications, poll bars, and encoder bitrates update every second around the perimeter. If the surrounding chrome competes with rainbow gradients or mushy gray surfaces, viewers lose track of moderator signals and creators miss dropped-frame warnings. The Twitch Live / PulseCast Live design grammar enforces discipline through four unmistakable pillars:

1. **Theatre-Stage Obsidian & Official Studio Light (`#0e0e10` → `#18181b` → `#1f1f23` & `#f7f7f8` → `#ffffff`)**: The video player demands an ultra-quiet neutral obsidian backdrop (`--twc-bg: #0e0e10`) free of blue or warm cast so game color grading stays faithful. Adjacent chat rails and creator manager columns step cleanly to `--twc-surface` (`#18181b`) and `--twc-surface-elevated` (`#1f1f23`), with recessed chat composers and RTMP stream-key wells dropping to `--twc-surface-inset` (`#111114`). In daytime or bright studio workflows, `:root` Light Mode shifts seamlessly to crisp studio alabaster `#f7f7f8` with pure `#ffffff` control modules.
2. **Dual-Calibrated Glitch Violet (`#772ce8` Light AA / `#b388ff` Dark) + Hard Offset Pop**: Electric purple is the heartbeat of live-streaming culture—used deliberately for Subscribe CTAs, Hype Train progress meters, active navigation tabs, and signature hard-edged offset frames (`--twc-shadow-offset-violet`). Crucially, raw `#9147ff` text fails contrast on dark `#18181b` chat panels (`3.84:1`); therefore PulseCast splits non-text decorative Glitch Violet (`--twc-brand-violet: #9147ff`) from polarity-calibrated `--twc-primary` (`#b388ff` Dark with `#0e0e10` ink at `7.24:1`; `#772ce8` Light with `#ffffff` ink at `6.34:1`).
3. **Unmistakable `#c8102e` `LIVE` Crimson Authority**: Crimson `#c8102e` (`--twc-live`) is reserved exclusively for active on-air status (`LIVE` badge with calm pulse dot), concurrent viewer indicators, Shield Mode emergencies, and destructive/error validation alerts. Never dilute crimson across generic marketing buttons; when a creator sees `#c8102e`, it unequivocally means **broadcasting live** or **urgent intervention**.
4. **Instantaneous Chat Role Grammar & Stream Manager Ergonomics**: Real-time chat runs too fast for long text labels. Compact monospace role badges—crimson `LIVE`/`HOST` (`--twc-live`), emerald `MOD` (`--twc-mod-ink`), magenta `VIP` (`--twc-vip-ink`), amber `SUB` (`--twc-sub-ink`), and cyan `HYPE` (`--twc-hype-ink`)—prefix usernames on a single tight baseline so communities parse authority and celebrations at 120 words per minute. Meanwhile, the Creator Stream Manager tiles actions (`Start Raid`, `Run Ad Break`, `Create Clip`, `Shield Mode`) into tactile `32px–38px` broadcast decks next to rock-steady `6000 kbps · 0% drop` ingest telemetry.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every theatre backdrop, chat rail, Glitch Violet action token, crimson LIVE state, community role ink, border, and offset accent is mirrored cleanly across Dark Mode (`.dark`, default theatre posture) and Light Mode (`:root`, official studio light posture). All 26 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                           | Dark Mode (`.dark`, Default)                 | Light Mode (`:root`, Official)           | Live Broadcast & Chat Stream Semantic Role                                               |
| :------------------------------------------------- | :------------------------------------------- | :--------------------------------------- | :--------------------------------------------------------------------------------------- |
| `--twc-bg`                                         | `#0e0e10`                                    | `#f7f7f8`                                | Theatre-stage backdrop behind live player, directory grids, and Stream Manager           |
| `--twc-surface`                                    | `#18181b`                                    | `#ffffff`                                | Chat rail container, creator dashboard panels, channel info bar, role tables             |
| `--twc-surface-elevated`                           | `#1f1f23`                                    | `#efeff1`                                | Stream cards, quick-action tiles, default toolbar buttons, segmented tab tracks          |
| `--twc-surface-hover`                              | `#27272c`                                    | `#e4e4e8`                                | Chat row hover wash, interactive directory tag hover, secondary button hover             |
| `--twc-surface-inset`                              | `#111114`                                    | `#f1f1f4`                                | Recessed chat message composer, RTMP stream-key well, search input slot                  |
| `--twc-ink`                                        | `#efeff1`                                    | `#0e0e10`                                | Channel titles, chat message bodies, viewer count numerals, form input values            |
| `--twc-ink-secondary`                              | `#cbc9d4`                                    | `#3b3b44`                                | Category descriptions, stream announcements, AutoMod rule summaries                      |
| `--twc-ink-muted`                                  | `#a8a6b4`                                    | `#53535f`                                | Chat timestamps, stream uptime, table headers, helper captions, offline labels           |
| `--twc-brand-violet`                               | `#9147ff`                                    | `#9147ff`                                | Signature Glitch Violet for non-text offset card shadows, active stripes, vector marks   |
| `--twc-primary` / `--twc-primary-hover`            | `#b388ff` / `#c5a3ff`                        | `#772ce8` / `#5c16c5`                    | Polarity-calibrated Glitch Violet Subscribe/Follow/Send CTA fill and hover state         |
| `--twc-ink-on-primary`                             | `#0e0e10`                                    | `#ffffff`                                | High-contrast button ink on `--twc-primary` and `--twc-primary-hover`                    |
| `--twc-primary-ink` / `--twc-primary-soft`         | `#b388ff` / `rgba(145, 71, 255, 0.16)`       | `#5413ba` / `rgba(119, 44, 232, 0.12)`   | Channel links, active directory tabs, Poll leader highlights, soft violet selection wash |
| `--twc-live` / `--twc-live-hover`                  | `#c8102e` / `#a90c26`                        | `#c8102e` / `#a50d25`                    | Unmistakable `LIVE` badge, Shield Mode emergency button, destructive revoke fill         |
| `--twc-ink-on-live`                                | `#ffffff`                                    | `#ffffff`                                | High-contrast uppercase `LIVE` badge text on `--twc-live` and `--twc-live-hover`         |
| `--twc-live-ink` / `--twc-live-soft`               | `#ff9aa8` / `rgba(200, 16, 46, 0.18)`        | `#9b0a22` / `rgba(200, 16, 46, 0.12)`    | Broadcaster role tags, dropped-frame alerts, inline `role="alert"` stream-key errors     |
| `--twc-mod` / `--twc-mod-hover`                    | `#15803d` / `#116932`                        | `#147438` / `#0f5d2c`                    | Solid Moderator action CTA and healthy stream badge fill (`--twc-ink-on-mod`: `#ffffff`) |
| `--twc-mod-ink` / `--twc-mod-soft`                 | `#74eba4` / `rgba(34, 197, 94, 0.16)`        | `#0d5627` / `rgba(21, 128, 61, 0.12)`    | `MOD` chat role badge, `Excellent` ingest health indicator, AutoMod clean status         |
| `--twc-warn` / `--twc-warn-hover`                  | `#e5a015` / `#f0b438`                        | `#d9910d` / `#be7f0b`                    | Slow Mode / Ad Break caution button (`--twc-ink-on-warn`: `#0e0e10` both modes)          |
| `--twc-vip-ink` / `--twc-vip-soft`                 | `#f9a8d4` / `rgba(236, 72, 153, 0.16)`       | `#941352` / `rgba(219, 39, 119, 0.12)`   | `VIP` chat badge, VIP username accent, and featured raid alert tag                       |
| `--twc-sub-ink` / `--twc-sub-soft`                 | `#fcd34d` / `rgba(245, 158, 11, 0.16)`       | `#704202` / `rgba(217, 119, 6, 0.14)`    | `SUB` Tier 1–3 subscriber badge, cheer milestone highlight, gifted-sub counter           |
| `--twc-hype-ink` / `--twc-hype-soft`               | `#67e8f9` / `rgba(6, 182, 212, 0.16)`        | `#085364` / `rgba(8, 145, 178, 0.12)`    | Hype Train level tag, low-latency `1.4s` telemetry badge, new-clip confirmation          |
| `--twc-border` / `--twc-border-strong`             | `#2f2f35` / `#45454e`                        | `#d8d8df` / `#b8b8c4`                    | `1px` chat rail dividers, card seams, secondary toolbar button frames                    |
| `--twc-border-focus` / `--twc-border-danger`       | `#b388ff` / `rgba(255, 143, 159, 0.55)`      | `#772ce8` / `rgba(200, 16, 46, 0.55)`    | Keyboard focus rim on chat/controls and invalid RTMP/Stream Key field border             |
| `--twc-divider`                                    | `rgba(239, 239, 241, 0.1)`                   | `rgba(14, 14, 16, 0.1)`                  | Crisp `1px` rules separating chat poll headers, activity rows, and role permissions      |
| `--twc-stage-glow`                                 | Radial Glitch Violet top aura (22% peak)     | Subtle studio violet wash (10% peak)     | Frames the featured live stage banner with broadcast energy without washing out text     |
| `--twc-shadow-card` / `--twc-shadow-offset-violet` | Crisp dark card edge + `-4px 4px` violet pop | Crisp studio drop + `-4px 4px` `#772ce8` | Signature broadcast offset accent when selecting featured live channels or active cards  |

---

## 3. Typography & CJK Discipline

Global live broadcasts mix English game categories (`Esports · Speedrun`), rapid-fire Latin/CJK chat messages (`GGWP 刚刚那个弹反太帅了！`), subscriber tier callouts (`Tier 3 · 18 mo`), and precision RTMP ingest numbers (`6000 kbps · 60.0 fps · 0.0% drop`) inside tight horizontal rails.

- **Stage & Directory Display Stack (`--twc-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Plus Jakarta Sans delivers wide-aperture, friendly neo-grotesque punch for live stream headlines, category titles, and Hype Train banners without feeling stiff or corporate.
- **High-Velocity Chat & Stream Manager Stack (`--twc-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Inter keeps `12px–13px` rapid-scroll chat lines razor sharp while immediate CJK fallbacks (`"PingFang SC"`, `"Noto Sans SC"`, `"Hiragino Sans GB"`) guarantee smooth Simplified Chinese readability across macOS, iOS, Windows, and Android browsers.
- **Ingest Telemetry & Chat Metadata Stack (`--twc-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Apply `--twc-font-mono` with `.twc-tabular` (`font-variant-numeric: tabular-nums`) to viewer counters (`18,420`), stream uptime (`03:42:18`), bitrate readouts (`6000 kbps`), chat timestamps (`21:14`), role badges (`MOD` / `VIP` / `SUB`), and masked RTMP stream keys so updating telemetry never shifts surrounding columns.
- **Bilingual Chat Line-Height Rhythm**: Keep dense English/CJK chat lines comfortable at `13px / 1.5` so inline role pills (`16px–18px` tall) align cleanly on the baseline alongside Chinese characters without vertical collisions.

| Type Role                     | Font Token           | Size / Line-Height   | Weight    | Live Broadcasting Application                                             |
| :---------------------------- | :------------------- | :------------------- | :-------- | :------------------------------------------------------------------------ |
| **Featured Stage Headline**   | `--twc-font-display` | `22px–30px` / `1.12` | `700–800` | Live directory hero banner, featured tournament title, Hype Train callout |
| **Channel / Panel Title**     | `--twc-font-display` | `14px–16px` / `1.28` | `700`     | Channel header title, Stream Manager widget title, pinned poll question   |
| **Live Chat Line & Controls** | `--twc-font-sans`    | `12px–13px` / `1.5`  | `400–600` | Real-time viewer messages, `32px` Follow/Sub buttons, activity feed items |
| **Role Badge & LIVE Pill**    | `--twc-font-mono`    | `10px–11px` / `1.2`  | `700`     | `LIVE`, `HOST`, `MOD`, `VIP`, `SUB`, `SLOW 10s`, `SUB-ONLY` micro badges  |
| **Telemetry & RTMP Endpoint** | `--twc-font-mono`    | `11px–12px` / `1.4`  | `500–600` | `6000 kbps`, `1.4s`, `rtmps://ingest.pulsecast.live/app`, chat timestamps |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Compact `28px–38px` Broadcast Control Scale**: Live dashboards pack dozens of controls around the video player. Standard toolbar actions (`Follow`, `Subscribe`, `Send Chat`, `Copy Key`) lock to `--twc-control-h` (`32px`); prominent stage CTAs and Quick Action trigger tiles step up to `--twc-control-h-lg` (`38px`); inline mod actions (`Pin`, `Timeout`, `Clear`) and chat mode toggles lock to `--twc-control-h-sm` (`28px`).
2. **Sharp Broadcast Radius System**: Live studio chrome feels crisp, never puffy. Use `--twc-radius-xs` (`3px`) for `LIVE` pills and chat role badges (`MOD`/`VIP`/`SUB`), `--twc-radius-sm` (`4px`) for buttons, input wells, and chat highlight banners, `--twc-radius-md` (`6px`) for stream cards and Quick Action tiles, `--twc-radius-lg` (`10px`) for outer stage/manager panels, and `--twc-radius-pill` (`9999px`) strictly for pulsing live dots, channel avatars, and toggle thumbs.
3. **Theatre Split vs Mobile Stack**: Desktop layouts place the live stage or Stream Manager telemetry beside the persistent chat rail (`lg:grid-cols-12`, e.g. `7/5` or `8/4` split). Below `1024px`, panels stack vertically with `gap-4` while keeping the chat composer immediately reachable without forcing horizontal scroll.
4. **390px & 540px Narrow Viewport Safety**:
   - Every scene root enforces `overflow-x-hidden` and every grid/flex child applies `min-w-0` so long RTMP ingest URLs (`rtmps://ingest-ap-east.pulsecast.live/app`), stream titles, and rapid chat lines wrap or truncate cleanly at `390px`.
   - Multi-column channel role tables (`Broadcaster / Mod / Editor / VIP`) and bitrate diagnostic matrices MUST sit inside `overflow-x-auto` containers.
   - Live toolbar clusters (`Follow`, `Subscribe`, `Slow Mode`, `Sub-Only`) use `flex-wrap` with balanced `gap-2` so mobile buttons wrap onto clean rows with full tap clarity.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark & Iconography**: `PulseCastMark` (geometric concentric signal wave + Glitch Violet offset frame, zero Twitch trademarks) and `TwcIcon` wrapping `lucide-react` at `1.8px` stroke width (`xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Broadcast Actions & Badges**: `TwcButton` (`default`, `primary`, `live`, `mod`, `warn`, `ghost`) across `sm (28px)`, `md (32px)`, and `lg (38px)` with `.twc-live-motion`, `.twc-focus-ring`, and `TwcSpinner`; `TwcLiveBadge` (`#c8102e` crimson pill with `.twc-live-pulse` dot and optional tabular viewer count); `TwcRoleBadge` (`broadcaster`, `mod`, `vip`, `sub`, `hype`) pairing explicit uppercase labels with AA role inks.
- **Stage & Manager Containers**: `TwcPanel` (theatre surface card with optional Glitch Violet top edge or active offset shadow), `TwcTabs` (`32px` category & feed filter bar), `TwcMetricTile` (tabular bitrate/FPS/latency/viewer tile), `TwcAlert` (broadcast warning/success/error banner with `role="alert"` for crimson states), `TwcInput` (recessed validated field with `aria-invalid`, `role="alert"`, optional password reveal), `TwcSwitch`, and `TwcSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                 | Default                                                                     | Hover / Offset Pop              | Focus-Visible                                                  | Active / Selected                                   | Disabled / Loading / Error                                                   |
| :------------------------ | :-------------------------------------------------------------------------- | :------------------------------ | :------------------------------------------------------------- | :-------------------------------------------------- | :--------------------------------------------------------------------------- |
| **`TwcButton` Primary**   | `--twc-primary` (`#b388ff` Dark / `#772ce8` Light) + `--twc-ink-on-primary` | `--twc-primary-hover` (`100ms`) | `.twc-focus-ring`: `--twc-border-focus` + `--twc-shadow-focus` | Crisp `scale-[0.98]` broadcast detent               | `opacity-45 cursor-not-allowed`; `loading` shows `TwcSpinner` + `aria-busy`  |
| **`TwcButton` Live**      | `--twc-live` (`#c8102e`) + `--twc-ink-on-live` (`#ffffff`)                  | `--twc-live-hover` (`100ms`)    | `--twc-shadow-focus` violet cutout halo                        | Shield Mode / Live action armed state               | Keeps exact `28px`/`32px`/`38px` height during loading                       |
| **Live Channel Card**     | `--twc-surface-elevated` + `1px` `--twc-border` + `TwcLiveBadge`            | `--twc-surface-hover` lift      | `--twc-shadow-focus`                                           | `--twc-shadow-offset-violet` + `--twc-border-focus` | Zero-match empty directory card with one-click Reset Category CTA            |
| **Chat Composer / Input** | `--twc-surface-inset` + `1px` `--twc-border`                                | `--twc-border-strong`           | `.twc-input-shell:focus-within` violet rim                     | Active typing + character / mode badge              | `.twc-input-error` (`--twc-live` + `--twc-shadow-danger`) + `role="alert"`   |
| **Chat Message Row**      | Transparent on `--twc-surface` with inline `TwcRoleBadge`                   | `--twc-surface-hover` (`100ms`) | Keyboard focus on Mod Pin / Timeout actions                    | `--twc-primary-soft` pinned highlight + left stripe | Timed-out message gracefully redacted with `[Message removed by Mod]` notice |

### Low-Latency Broadcast Motion Choreography

| Token             | Value                        | Choreography Role                                                                      |
| :---------------- | :--------------------------- | :------------------------------------------------------------------------------------- |
| `--twc-dur-fast`  | `100ms`                      | Button hovers, channel offset pop, mod quick actions, chat mode toggle switches        |
| `--twc-dur-panel` | `160ms`                      | New live chat message entrance, pinned poll bar reveal, alert notices (`.twc-chat-in`) |
| `--twc-dur-hype`  | `260ms`                      | Poll vote percentage bar fill and Hype Train progress bar transitions                  |
| `--twc-ease-live` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp, zero-latency broadcast snap with zero sluggish ease-in or bounce                |

All custom keyframes (`twc-chat-in`, `twc-live-pulse`, `twc-spin`, `twc-shimmer`) and transitions honor `@media (prefers-reduced-motion: reduce)` by collapsing durations to `0.01ms` and iteration counts to `1`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark Mode (`.dark`, default theatre mode) and Light Mode (`:root`, official studio light mode) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** across all five surface tiers, all solid buttons and hover states, and all alpha-composited chat role badges:

- **Dark Mode (`.dark`, Default) Theatre Surface & Ink Ladder**:
  - `--twc-ink` (`#efeff1`) on `--twc-bg` (`#0e0e10`) = **`16.79:1`** (AAA); on `--twc-surface` (`#18181b`) = **`15.43:1`**; on `--twc-surface-elevated` (`#1f1f23`) = **`14.30:1`**; on `--twc-surface-hover` (`#27272c`) = **`12.94:1`**.
  - `--twc-ink-secondary` (`#cbc9d4`) on `--twc-bg` (`#0e0e10`) = **`11.80:1`**; on `--twc-surface` (`#18181b`) = **`10.84:1`**; on `--twc-surface-elevated` (`#1f1f23`) = **`10.05:1`**.
  - `--twc-ink-muted` (`#a8a6b4`) on `--twc-bg` (`#0e0e10`) = **`8.06:1`**; on `--twc-surface` (`#18181b`) = **`7.41:1`**; on `--twc-surface-elevated` (`#1f1f23`) = **`6.87:1`**; on `--twc-surface-hover` (`#27272c`) = **`6.21:1`**; on `--twc-surface-inset` (`#111114`) = **`7.88:1`**.
- **Light Mode (`:root`, Official) Studio Surface & Ink Ladder**:
  - `--twc-ink` (`#0e0e10`) on `--twc-bg` (`#f7f7f8`) = **`18.01:1`** (AAA); on `--twc-surface` (`#ffffff`) = **`19.28:1`**; on `--twc-surface-elevated` (`#efeff1`) = **`16.79:1`**.
  - `--twc-ink-secondary` (`#3b3b44`) on `--twc-surface` (`#ffffff`) = **`11.08:1`**; on `--twc-surface-elevated` (`#efeff1`) = **`9.65:1`**.
  - `--twc-ink-muted` (`#53535f`) on `--twc-bg` (`#f7f7f8`) = **`7.08:1`**; on `--twc-surface` (`#ffffff`) = **`7.58:1`**; on `--twc-surface-elevated` (`#efeff1`) = **`6.60:1`**; on `--twc-surface-hover` (`#e4e4e8`) = **`5.98:1`**; on `--twc-surface-inset` (`#f1f1f4`) = **`6.72:1`**.
- **Glitch Violet, LIVE Crimson & Solid Action Buttons**:
  - Why `#9147ff` is separated from Dark text tokens: raw Glitch Violet `#9147ff` on `#18181b` chat rail measures only **`3.84:1`** (fails WCAG AA for 12px chat links and badges). Therefore `--twc-brand-violet` (`#9147ff`) powers decorative offset shadows and SVG accents, while Dark `--twc-primary` (`#b388ff`) pairs with obsidian `--twc-ink-on-primary` (`#0e0e10`) for **`7.24:1`** (hover `#c5a3ff` = **`9.24:1`**), and Light `--twc-primary` (`#772ce8`) pairs with `#ffffff` for **`6.34:1`** (hover `#5c16c5` = **`8.84:1`**).
  - `LIVE` Crimson CTA & Badge: `--twc-ink-on-live` (`#ffffff`) on `--twc-live` (`#c8102e`) = **`5.88:1`** across both modes (Dark hover `#a90c26` = **`7.59:1`**, Light hover `#a50d25` = **`7.82:1`**).
  - `Mod` Emerald CTA: `--twc-ink-on-mod` (`#ffffff`) on `--twc-mod` (`#15803d` Dark / `#147438` Light) = **`5.02:1`** Dark / **`5.86:1`** Light (hovers **`6.79:1`** / **`8.01:1`**).
  - `Warn` Amber CTA: `--twc-ink-on-warn` (`#0e0e10`) on `--twc-warn` (`#e5a015` Dark / `#d9910d` Light) = **`8.61:1`** Dark / **`7.35:1`** Light (hovers **`10.37:1`** / **`5.72:1`**).
- **Alpha-Composited Chat Role Badges & Double-Composited Pinned Rows**:
  - Dark Mode over `--twc-surface-elevated` (`#1f1f23`) / worst-case `--twc-surface-hover` (`#27272c`): Primary `--twc-primary-ink` (`#b388ff`) = **`5.31:1`** / **`4.81:1`**; LIVE/Host `--twc-live-ink` (`#ff9aa8`) = **`7.50:1`** / **`6.86:1`**; Mod `--twc-mod-ink` (`#74eba4`) = **`8.33:1`** / **`7.59:1`** (and **`8.52:1`** on pinned `--twc-primary-soft` over `--twc-surface-inset`); VIP `--twc-vip-ink` (`#f9a8d4`) = **`7.48:1`** / **`6.83:1`**; Sub `--twc-sub-ink` (`#fcd34d`) = **`8.48:1`** / **`7.62:1`**; Hype `--twc-hype-ink` (`#67e8f9`) = **`8.70:1`** / **`7.84:1`**.
  - Light Mode over `--twc-surface` (`#ffffff`) / worst-case double-composited pinned row (`--twc-primary-soft` over `--twc-surface-inset`): Primary `--twc-primary-ink` (`#5413ba`) = **`7.98:1`** / **`5.97:1`**; LIVE/Host `--twc-live-ink` (`#9b0a22`) = **`6.91:1`** / **`5.20:1`**; Mod `--twc-mod-ink` (`#0d5627`) = **`7.53:1`** / **`5.62:1`**; VIP `--twc-vip-ink` (`#941352`) = **`7.10:1`** / **`5.34:1`**; Sub `--twc-sub-ink` (`#704202`) = **`7.33:1`** / **`5.54:1`**; Hype `--twc-hype-ink` (`#085364`) = **`7.50:1`** / **`5.62:1`**.
- **Light/Dark Polarity Luminance Separation**: Light canvas `#f7f7f8` (`L=0.931`) vs Dark canvas `#0e0e10` (`L=0.004`) delivers **`0.926`** relative luminance separation with zero polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** set 12px chat usernames or dark-mode links in raw `#9147ff` (`3.84:1` fails AA on `#18181b`) or place white text on `#b388ff` — always pair `--twc-primary` with `--twc-ink-on-primary` and use `--twc-primary-ink` for violet text.
2. **NEVER** dilute `#c8102e` crimson across routine secondary buttons or decorative cards — reserve `--twc-live` strictly for `LIVE` on-air states, viewer dots, Shield Mode emergencies, and destructive/error feedback.
3. **NEVER** inflate real-time chat rails into wide airy messaging bubbles with `24px` rounded pillows — live broadcast chat uses crisp compact rows (`12px–13px`), inline monospace role badges (`MOD`/`VIP`/`SUB`), and sharp `4px–6px` studio chrome.
4. **NEVER** hardcode dark `#0e0e10` or light `#ffffff` hex colors inside interactive React scenes; bind every panel, chat row, badge, and telemetry gauge to `--twc-*` tokens so Dark Theatre and Studio Light modes invert seamlessly.
5. **NEVER** render viewer counts, bitrates (`6000 kbps`), stream uptime (`03:42:18`), or RTMP keys in proportional sans-serif — enforce `--twc-font-mono` and `.twc-tabular`.
6. **NEVER** omit `overflow-x-auto` around channel role/permission tables, or omit `aria-invalid` and `role="alert"` on validated RTMP ingest and Stream Key rotation forms.
7. **NEVER** include Twitch glitch logos, speech-bubble mascots, or third-party copyrighted emotes — always render the clean-room `PulseCastMark` and fictional PulseCast Live community channels.
