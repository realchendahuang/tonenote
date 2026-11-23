# DESIGN.md — Riot VALORANT Kinetic Tactical HUD System (Clean-Room Specification)

> Unofficial clean-room design system specification inspired by **VALORANT's tactical esports HUD and broadcast identity (`playvalorant.com` & `valorantesports.com`)**. Captures the razor-edged kinetic architecture of modern competitive FPS interfaces: deep tactical slate default surfaces (`#0F1923` / `#182534` / `#213245`) contrasted against stark tactical ivory Light briefings (`#ECE8E1` / `#F7F5F0` / `#DED9CF`), dual-polarity **Kinetic Radiant Crimson** (`#FF5C6C` Dark / `#C22032` Light AA) and **Defender Teal** (`#5CE1D6` Dark / `#0C6F69` Light), signature **45° chamfered corner polygons**, condensed uppercase operative selection cards, and broadcast-grade 5v5 match scoreboards. Every scene operates inside the fictional clean-room competitive domain **APEX-5 Protocol (先锋战术协议 · apexprotocol.example)** using open-source typography and zero Riot Games or VALORANT trademarks.

---

## 1. Philosophy & Visual Thesis: Kinetic Precision at 144Hz

Most gaming interfaces collapse into noisy neon clutter—excessive drop shadows, unreadable rainbow glows, and muddy dark gradients that destroy scan speed under competitive pressure. **Riot VALORANT Tactical HUD** strips competitive UI back to high-velocity graphic poster clarity inspired by Swiss military blueprints, tactical optics, and championship broadcast overlays:

1. **Stark Ivory & Deep Tactical Slate Polarity**:
   - **Dark Default (In-Client Tactical HUD)**: Deep maritime-charcoal slate (`--vlr-bg` `#0F1923`) establishes calm peripheral contrast without pure-black harshness, stepping upward into armored slate decks (`--vlr-bg-card` `#182534`) and interactive roster plates (`--vlr-bg-muted` `#213245`). Foreground typography sits in warm bone ivory (`--vlr-ink` `#ECE8E1`) instead of glaring pure `#FFFFFF`, preventing ocular fatigue across 45-minute ranked matches.
   - **Light Polarity (Tactical Briefing & Editorial Dossier)**: Inverting into stark bone ivory (`--vlr-bg` `#ECE8E1`) with lifted tactical parchment cards (`--vlr-bg-card` `#F7F5F0`) and deep slate ink (`--vlr-ink` `#0F1923`) preserves 100% of the angular esports authority for daytime patch notes, tournament brackets, and roster portals.
2. **Kinetic Radiant Crimson & Attack/Defense Chromatic Coding**:
   - **Radiant Crimson** (`--vlr-primary`) acts like a laser target lock: calibrated to luminous `#FF5C6C` carrying deep slate ink `#0F1923` (`5.91:1` AA+) in Dark mode, and deepened to `#C22032` carrying pure white `#FFFFFF` (`5.92:1` AA+) in Light mode.
   - **Defender Teal** (`--vlr-teal` `#5CE1D6` Dark / `#0C6F69` Light) counterbalances Attacker Crimson across match scoreboards, shield readouts, and ready-check banners, while **Ultimate Amber** (`--vlr-amber` `#F5C04F` Dark / `#8F5300` Light) signals charged ultimates, MVP stars, and clutch round markers.
3. **45° Chamfered Geometry & Architectural Framing**:
   - Rounded consumer pill buttons soften urgency. Instead, primary buttons, operative lock-in cards, and HUD headers slice their bottom-right corner at a crisp **45° angle** using CSS `clip-path: polygon(...)` (`.vlr-chamfer` at `12px` and `.vlr-chamfer-sm` at `8px`), anchored by `0px`–`2px` sharp structural corners, `1px` architectural cross-rules, and coordinate index codes (`OP-01 // DUELIST`, `MATCH-09`).
4. **Condensed Uppercase Silhouettes & Zero-Jitter Telemetry**:
   - Tall condensed uppercase display headlines (`Oswald`, `--vlr-font-display`) make operative codenames (`KESTREL`, `BASTION`, `RIFT`) and scorelines (`13 : 9`) readable in a peripheral glance, while dense 5v5 scoreboard columns (`ACS`, `K / D / A`, `ADR`, `HS%`, `CREDITS`) lock rigidly into `--vlr-font-mono` with `.vlr-tabular`.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface plane, tactical crimson/teal/amber chromatic token, ink tier, angular border, shadow, and kinetic motion constant defined in `tokens.css` is specified below across Light (`:root`) and Dark (`.dark`) modes.

| Semantic Role                     | Token (`tokens.css`)                                                                     | Light (`:root`)                               | Dark (`.dark`)                                | Tactical HUD Application Usage                                                 |
| :-------------------------------- | :--------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :----------------------------------------------------------------------------- |
| **Root Briefing / HUD Canvas**    | `--vlr-bg` / `--vlr-bg-canvas`                                                           | `#ece8e1` / `#ece8e1`                         | `#0f1923` / `#0f1923`                         | Stark tactical ivory portal canvas (L) and deep tactical slate HUD canvas (D)  |
| **Subtle Channel & Header Strip** | `--vlr-bg-subtle`                                                                        | `#e2ddd4`                                     | `#0a1118`                                     | Top broadcast ticker bar, recessed radar well, and dark sidebar trenches       |
| **Armored Card & Roster Plate**   | `--vlr-bg-card`                                                                          | `#f7f5f0`                                     | `#182534`                                     | 45° chamfered operative cards, scoreboard shells, and patch note sheets        |
| **Floating Popover & Overlay**    | `--vlr-bg-popover`                                                                       | `#f7f5f0`                                     | `#1c2c3d`                                     | Elevated tactical loadout drawers, modal briefings, and dropdown overlays      |
| **Economy Bay & Table Header**    | `--vlr-bg-muted`                                                                         | `#ded9cf`                                     | `#213245`                                     | Scoreboard thead band, inactive tab rail, credit slots, and skeletons          |
| **Interactive Row Hover Wash**    | `--vlr-bg-hover`                                                                         | `#d4cec2`                                     | `#2a3e54`                                     | Scoreboard hovered player row, ghost button hover, and tactical list focus     |
| **Modal Overlay Scrim**           | `--vlr-scrim`                                                                            | `rgba(15, 25, 35, 0.54)`                      | `rgba(6, 10, 15, 0.78)`                       | Backdrop dimmer isolating active tactical alerts and modal dialogs             |
| **Kinetic Radiant Crimson**       | `--vlr-primary`                                                                          | `#c22032`                                     | `#ff5c6c`                                     | Signature LOCK IN CTA, Attacker faction marker, and active operative rim       |
| **Crimson Hover & Active**        | `--vlr-primary-hover` / `--vlr-primary-active`                                           | `#a31828` / `#851220`                         | `#ff7a87` / `#f24253`                         | Rapid 90ms press feedback maintaining `>= 4.80:1` AA across all states         |
| **Ink on Radiant Crimson**        | `--vlr-ink-on-primary`                                                                   | `#ffffff`                                     | `#0f1923`                                     | Polarity-inverted high-contrast label ink (`5.92:1` L / `5.91:1` D)            |
| **Crimson Text & Soft Tag**       | `--vlr-primary-ink` / `--vlr-primary-soft` / `--vlr-primary-border`                      | `#a31828` / `#fae7e9` / `#e7adb4`             | `#ff8a96` / `#3b1721` / `#8f2d3c`             | Attacker pills, Duelist badges, first-blood callouts (`>= 4.87:1` on hover)    |
| **Defender Teal Action**          | `--vlr-teal` / `--vlr-teal-hover`                                                        | `#0c6f69` / `#085954`                         | `#5ce1d6` / `#7eeae1`                         | Defender faction CTA, shield telemetry, and ready-check confirm actions        |
| **Ink on Defender Teal**          | `--vlr-ink-on-teal`                                                                      | `#ffffff`                                     | `#071717`                                     | Crisp label ink over teal actions (`6.01:1` L / `11.54:1` D AAA)               |
| **Teal Text & Soft Badge**        | `--vlr-teal-ink` / `--vlr-teal-soft` / `--vlr-teal-border`                               | `#0a615b` / `#e4f5f3` / `#9bd6d0`             | `#7eeae1` / `#103133` / `#256e6b`             | Defender round badges, Sentinel/Controller tags, and shield bars (`>= 6.49:1`) |
| **Ultimate Amber Telemetry**      | `--vlr-amber` / `--vlr-amber-ink` / `--vlr-amber-soft` / `--vlr-amber-border`            | `#8f5300` / `#7b4600` / `#fcf1de` / `#e8c78e` | `#f5c04f` / `#fad47a` / `#332610` / `#7d5b1f` | Ultimate ready indicators, MVP badges, and clutch round callouts (`>= 6.91:1`) |
| **Primary Content Ink**           | `--vlr-ink`                                                                              | `#0f1923`                                     | `#ece8e1`                                     | Operative names, match scores, headlines, and primary scoreboard rows          |
| **Secondary Content Ink**         | `--vlr-ink-secondary`                                                                    | `#293847`                                     | `#cdd6df`                                     | Ability kit descriptions, patch balance prose, and squad comms messages        |
| **Muted & Disabled Ink**          | `--vlr-ink-muted` / `--vlr-ink-disabled`                                                 | `#475563` / `#6d7882`                         | `#a8b6c4` / `#6f7e8e`                         | Coordinate stamps, K/D/A column heads, timestamps (`>= 4.88:1` on hover)       |
| **Angular Borders & Input**       | `--vlr-border` / `--vlr-border-strong` / `--vlr-input`                                   | `#c9c3b8` / `#9fa6ad` / `#9fa6ad`             | `#2c3f54` / `#415973` / `#415973`             | `1px` crisp HUD framing lines, tactical brackets, and input field edges        |
| **Keyboard Focus Ring**           | `--vlr-ring`                                                                             | `#c22032`                                     | `#ff5c6c`                                     | High-visibility Radiant Crimson keyboard focus outline (`--vlr-shadow-focus`)  |
| **Victory / Ready Status**        | `--vlr-success` / `--vlr-success-ink` / `--vlr-success-soft` / `--vlr-success-border`    | `#0f6e49` / `#0c5e3e` / `#e6f6ee` / `#9fd8be` | `#4adea8` / `#7aeac0` / `#102e25` / `#226b54` | Round win pips, verified anti-cheat shield, and low-ping badges (`>= 6.99:1`)  |
| **Penalty / Danger Action**       | `--vlr-danger` / `--vlr-danger-hover` / `--vlr-ink-on-danger`                            | `#b91c2b` / `#991522` / `#ffffff`             | `#b91c2b` / `#cf2536` / `#ffffff`             | Surrender vote, abandon penalty, and invalid auth states (`>= 5.29:1`)         |
| **Danger Soft Alert Tokens**      | `--vlr-danger-ink` / `--vlr-danger-soft` / `--vlr-danger-border`                         | `#a51725` / `#fce8ea` / `#ebaeb5`             | `#ff8591` / `#38141c` / `#8c2836`             | Inline `role="alert"` auth validation and high-latency warnings (`>= 6.50:1`)  |
| **Chamfer & Zero-Round Radii**    | `--vlr-chamfer-size` / `--vlr-chamfer-sm-size` / `--vlr-radius-none` / `--vlr-radius-xs` | `12px` / `8px` / `0px` / `2px`                | `12px` / `8px` / `0px` / `2px`                | 45° diagonal bottom-right chamfered buttons, cards, and sharp HUD geometry     |
| **Shadows & Kinetic Motion**      | `--vlr-shadow-card` / `--vlr-shadow-hud` / `--vlr-dur-snap` / `--vlr-dur-hud`            | `2px` hard step / `90ms` / `150ms`            | `2px` hard step / `90ms` / `150ms`            | Flat architectural shadow ledges and high-speed zero-bounce esports snaps      |

### Surface Stratification Rules

1. **Hard Architectural Ledges Over Diffused Glow**: Tactical HUD panels rely on crisp `1px solid var(--vlr-border)` boundaries, contrasting surface planes (`#0F1923` → `#182534` → `#213245` Dark; `#ECE8E1` → `#F7F5F0` → `#DED9CF` Light), and hard `2px` `--vlr-shadow-card` ledges rather than soft SaaS drop blurs.
2. **Outer Frame + Inner Chamfer Discipline**: Because CSS `clip-path` clips box-shadow focus rings when applied directly to the focusable element, wrap chamfered primary buttons inside a `1px` outer tactical bracket container or pair `.vlr-focus` with an outer border highlight so keyboard focus stays unmistakable for accessibility.

---

## 3. Typography & CJK Discipline

Tactical esports typography balances poster-scale condensed aggression with razor-sharp numeric scannability:

- **Condensed Esports Display (`--vlr-font-display`)**: `"Oswald", "Barlow", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Used uppercase with tight tracking (`0.04em`–`0.08em` on uppercase labels, `-0.01em` on oversized scorelines) for operative codenames (`KESTREL`, `BASTION`), `LOCK IN` CTAs, Act numbers (`ACT 04 // DISRUPTION`), and 13–9 scoreboard headers.
- **Tactical HUD Sans (`--vlr-font-sans`)**: `"Barlow", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Slightly squared geometric proportions evoke technical DIN signage while reading effortlessly in patch notes, ability tooltips, and squad chat messages.
- **Scoreboard & Economy Monospace (`--vlr-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Enforces strict column alignment for ACS (`284`), K/D/A (`24 / 13 / 7`), HS% (`34%`), Credits (`4,700`), Ping (`14 ms`), and Tag IDs (`VANGUARD#8842`). Always apply `.vlr-tabular`.

| Typographic Role             | Font Stack           | Size / Weight           | Line Height | Tracking | Tactical HUD Usage                                                   |
| :--------------------------- | :------------------- | :---------------------- | :---------- | :------- | :------------------------------------------------------------------- |
| **Operative / Match Banner** | `--vlr-font-display` | `26px–36px` / `700`     | `1.05`      | `0.02em` | Hero operative codenames, Act titles, broadcast scoreline (`13 : 9`) |
| **HUD Module Header**        | `--vlr-font-display` | `16px–20px` / `600`     | `1.2`       | `0.04em` | Chamfered card titles, scoreboard section heads, patch headers       |
| **Button & Lock-In CTA**     | `--vlr-font-display` | `13px–14px` / `600`     | `1.2`       | `0.08em` | Uppercase `LOCK IN`, `CONFIRM LOADOUT`, `DEPLOY` actions             |
| **Ability & Patch Body**     | `--vlr-font-sans`    | `13px–14px` / `400`     | `1.58`      | `0`      | Operative kit lore, weapon balance notes, squad callouts             |
| **Role & Coordinate Stamp**  | `--vlr-font-mono`    | `10.5px–11.5px` / `600` | `1.35`      | `0.08em` | `OP-01 // DUELIST`, `SECTOR B`, `[ROTATE]`, round index markers      |
| **Scoreboard Stat Cell**     | `--vlr-font-mono`    | `12px–13px` / `600`     | `1.4`       | `0`      | ACS, K/D/A, ADR, HS%, Credits, regional server ping (`.vlr-tabular`) |

### Bilingual CJK Typography Contract

1. **Balanced Weight for Bold Chinese Esports Headings**: Oswald is condensed Latin-only; pairing it with bold `"PingFang SC", "Noto Sans SC"` (`700`–`800` weight) ensures Chinese operative titles (`隼影 // 决斗者`, `堡垒 // 哨卫`) match Latin display punch without collapsing into thin strokes.
2. **Clean Half-Width Spacing Around Competitive Acronyms**: Always separate Chinese prose from competitive telemetry acronyms (`平均战斗评分 ACS 284`, `爆头率 34%`, `经济 4,700 誉币`, `第 13 回合赛点`). Never italicize CJK text.
3. **Zero Vertical Clipping on Condensed Headings**: Maintain at least `1.15` line-height when mixing uppercase Oswald Latin glyphs with Chinese headings in the same line so top/bottom CJK strokes never clip inside chamfered headers.
4. **Concise Tactical Copy**: Keep HUD buttons and quick-callout tags crisp (`锁定干员` / `LOCK IN`, `攻方` / `ATTACK`, `守方` / `DEFEND`) with `whitespace-nowrap` so 5-tab filter rows never splinter awkwardly at `390px`.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Competitive HUD layouts mirror tactical map grids: rigid horizontal rules, explicit coordinate headers (`01 // ROSTER`), and disciplined `4px`/`8px` spatial rhythms.

1. **45° Chamfer & Zero-Round Geometry**:
   - `--vlr-chamfer-size` (`12px`) via `.vlr-chamfer`: Major operative briefing cards, LOCK IN primary buttons, and hero tactical panels slice their bottom-right corner at 45°.
   - `--vlr-chamfer-sm-size` (`8px`) via `.vlr-chamfer-sm`: Compact action triggers, active agent tiles, and callout badges.
   - `--vlr-radius-none` (`0px`) / `--vlr-radius-xs` (`2px`): Inputs, scoreboards, round pips, and tactical alerts stay razor-sharp to contrast visibly against rounded consumer UI kits.
2. **Agent-Select & 5v5 Broadcast Layout Rhythm**:
   - **Roster Showcase**: Top broadcast strip (`ACT 04 // PROTOCOL`) → 5-column responsive operative card grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`) → selected operative 12-column dossier + 4-slot ability bar + LOCK IN confirmation module.
   - **5v5 Match Scoreboard**: Match score banner (`13 : 9`) with 13-round Attack/Defense pip strip → team filter & sort controls → `overflow-x-auto` 5v5 scoreboard table with clickable player rows linked to a buy-phase loadout inspector.
3. **390px & 540px Responsive Safety Checklist**:
   - Every scene wrapper locks `min-h-full w-full overflow-x-hidden`.
   - Every grid/flex child holding operative titles, callouts, or tables applies `min-w-0`.
   - Every 5v5 scoreboard table and regional server ping table sits inside an explicit `overflow-x-auto` wrapper with `min-w-[580px]` and `whitespace-nowrap` stat cells so mobile users scroll tables horizontally without distorting page width.
   - Crosshair preview canvas uses a fixed-aspect responsive SVG (`viewBox="0 0 280 150"`, `w-full h-auto`) so it renders razor-sharp on `390px` screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Tactical Primitives (`primitives.tsx`)

- **`ProtocolVMark`**: Clean-room 45° angular tactical chevron crest rendered via `--vlr-primary`, `--vlr-ink`, and `--vlr-teal` tokens (zero Riot Games or VALORANT logos).
- **`ValorantButton`**: Six esports variants — `crimson` (45° chamfered Radiant Crimson primary), `tactical` (signature double-bordered frame with crimson inset action), `teal` (Defender Teal), `outline`, `ghost`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<ValorantSpinner>`), `disabled`, hover state transitions, and `.vlr-focus`.
- **`ValorantChamferCard`**: Architectural HUD panel featuring a 45° bottom-right chamfered header strip, coordinate `code` (`OP-01`), optional accent stripe (`crimson` | `teal` | `amber`), and crisp `1px` `--vlr-border` perimeter.
- **`ValorantAgentCard`**: Interactive operative selection card displaying codename, role badge, ultimate pip meter, and locked-in crimson rim highlight.
- **`ValorantBadge`**, **`ValorantTabs`**, **`ValorantInput`**, **`ValorantSwitch`**, **`ValorantAlert`**, **`ValorantSkeleton`**, and **`ValorantSpinner`**: Full accessible HUD kit with `aria-invalid`, `role="alert"`, `.vlr-input-error`, and `.vlr-skeleton`.

### Interactive Variant & State Matrix

| Component                         | Default State                                                                | Hover State                                                          | Active / Focus-Visible                                                                   | Disabled / Loading / Error                                                     |
| :-------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| **`ValorantButton` (`crimson`)**  | `--vlr-primary` fill, `--vlr-ink-on-primary`, `.vlr-chamfer-sm`              | Shifts in `90ms` to `--vlr-primary-hover` (`7.72:1` L / `7.08:1` D)  | `--vlr-primary-active` (`>= 4.80:1`) + `.vlr-focus`                                      | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `<ValorantSpinner>` |
| **`ValorantButton` (`tactical`)** | Outer `1px` `--vlr-border-strong` frame wrapping `--vlr-primary` inset plate | Inset plate shifts to `--vlr-primary-hover`; outer frame illuminates | Crisp `--vlr-ring` border lock                                                           | Signature LOCK IN & DEPLOY esports confirmation CTA                            |
| **`ValorantButton` (`teal`)**     | `--vlr-teal` fill, `--vlr-ink-on-teal` (`6.01:1` L / `11.54:1` D)            | Shifts to `--vlr-teal-hover` (`8.18:1` L / `12.89:1` D)              | `.vlr-focus` ring                                                                        | Defender confirm, ready check, and shield buy controls                         |
| **`ValorantButton` (`outline`)**  | `--vlr-bg-card`, `1px` `--vlr-border-strong`, `--vlr-ink`                    | Washes into `--vlr-bg-hover` (`>= 8.98:1`)                           | `.vlr-focus` crimson outline                                                             | Sort toggles, secondary HUD tabs, reset buttons                                |
| **`ValorantButton` (`danger`)**   | `--vlr-danger` fill, `#FFFFFF` ink (`6.43:1`)                                | Shifts to `--vlr-danger-hover` (`8.45:1` L / `5.29:1` D)             | `.vlr-focus` ring                                                                        | Penalty confirm & forfeit actions                                              |
| **`ValorantAgentCard`**           | `--vlr-bg-card`, `1px` `--vlr-border`, condensed role code                   | Border highlights to `--vlr-border-strong`, background shifts subtly | Selected/locked operative claims `--vlr-primary` `2px` border + `--vlr-primary-soft` tag | Locked state disables re-pick until unlocked                                   |
| **`ValorantInput`**               | `--vlr-bg-card`, `1px` `--vlr-input`, `2px` sharp radius                     | Tightens to `--vlr-border-strong`                                    | `--vlr-ring` + `--vlr-shadow-focus`                                                      | `.vlr-input-error` (`--vlr-danger` + `--vlr-shadow-danger`) + `role="alert"`   |
| **`ValorantTabs`**                | `--vlr-bg-muted` track, `1px` `--vlr-border`                                 | Inactive tab highlights in `--vlr-bg-hover`                          | Active tab snaps to `--vlr-primary` bottom bar + `--vlr-bg-card`                         | Attack / Defense / All and Patch chapter navigation                            |

### Motion Choreography

| Token / Keyframe               | Timing & Curve                                                    | Role                                                                           |
| :----------------------------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| `--vlr-dur-snap` + `.vlr-ctrl` | `90ms` `--vlr-ease-kinetic` (`cubic-bezier(0.12, 0.92, 0.22, 1)`) | Instantaneous esports hover highlights, lock-in border snaps, and tab flips    |
| `--vlr-dur-hud` + `vlr-hud-in` | `150ms` `--vlr-ease-kinetic`                                      | Crisp `6px` horizontal tactical slide-in when inspecting an operative or round |
| `vlr-scan-sweep`               | `1400ms` ease-in-out pulse                                        | Live server radar / active round indicator beacon                              |
| `vlr-spin` / `vlr-shimmer`     | `600ms` linear / `1300ms` ease-in-out                             | Matchmaking queue spinner and scoreboard loading skeleton                      |

Under `@media (prefers-reduced-motion: reduce)`, every kinetic transition and keyframe immediately snaps to `0.01ms` single-iteration state to protect players sensitive to motion.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination across Dark (default `.dark`) and Light (`:root`)—including crimson hover/active press states, muted scoreboard headers over hover rows, and attack/defense soft pills—is mathematically verified to clear WCAG 2.1 AA (`>= 4.5:1` normal text, minimum system ratio **`4.80:1`**):

- **Kinetic Radiant Crimson Verification**:
  - **Dark Mode**: `--vlr-ink-on-primary` (`#0F1923`) on `--vlr-primary` (`#FF5C6C`) = **`5.91:1` (AA+)**; on `--vlr-primary-hover` (`#FF7A87`) = **`7.08:1` (AAA)**; on `--vlr-primary-active` (`#F24253`) = **`4.80:1` (AA)**. Soft pill `--vlr-primary-ink` (`#FF8A96`) on `--vlr-primary-soft` (`#3B1721`) = **`7.01:1`**, on `--vlr-bg-card` (`#182534`) = **`6.89:1`**, and on `--vlr-bg-hover` (`#2A3E54`) = **`4.87:1`**.
  - **Light Mode**: `--vlr-ink-on-primary` (`#FFFFFF`) on `--vlr-primary` (`#C22032`) = **`5.92:1` (AA+)**; on `--vlr-primary-hover` (`#A31828`) = **`7.72:1` (AAA)**; on `--vlr-primary-active` (`#851220`) = **`9.98:1` (AAA)**. Soft pill `--vlr-primary-ink` (`#A31828`) on `--vlr-primary-soft` (`#FAE7E9`) = **`6.50:1`**, on `--vlr-bg-card` (`#F7F5F0`) = **`7.09:1`**, and on `--vlr-bg-hover` (`#D4CEC2`) = **`4.93:1`**.
- **Defender Teal & Ultimate Amber Verification**:
  - **Dark Teal**: `#071717` on `#5CE1D6` = **`11.54:1` (AAA)**, hover `#7EEAE1` = **`12.89:1`**; soft badge `#7EEAE1` on `#103133` = **`9.77:1`**.
  - **Light Teal**: `#FFFFFF` on `#0C6F69` = **`6.01:1`**, hover `#085954` = **`8.18:1`**; soft badge `#0A615B` on `#E4F5F3` = **`6.49:1`**.
  - **Ultimate Amber**: Light `#7B4600` on `#FCF1DE` = **`6.91:1`**; Dark `#FAD47A` on `#332610` = **`10.36:1`**.
- **Tactical Slate & Stark Ivory Neutral Ladder Verification**:
  - **Dark Mode**: `--vlr-ink` (`#ECE8E1`) reaches **`14.53:1`** on `#0F1923` and **`12.71:1`** on `#182534`. `--vlr-ink-muted` (`#A8B6C4`) achieves **`8.58:1`** on `#0F1923`, **`7.50:1`** on `#182534`, **`6.32:1`** on `#213245`, and **`5.30:1`** even on `#2A3E54` hovered scoreboard rows.
  - **Light Mode**: `--vlr-ink` (`#0F1923`) reaches **`14.53:1`** on `#ECE8E1` and **`16.28:1`** on `#F7F5F0`. `--vlr-ink-muted` (`#475563`) achieves **`6.26:1`** on `#ECE8E1`, **`7.02:1`** on `#F7F5F0`, **`5.43:1`** on `#DED9CF`, and **`4.88:1`** on `#D4CEC2` hovered bays.
- **Victory & Danger Status Verification**:
  - **Success**: Light `#0C5E3E` on `#E6F6EE` = **`6.99:1`**; Dark `#7AEAC0` on `#102E25` = **`9.97:1`**.
  - **Danger**: `#FFFFFF` on `#B91C2B` = **`6.43:1`**; hover `#991522` (L) = **`8.45:1`**, `#CF2536` (D) = **`5.29:1`**; soft alert **`6.50:1`** (L) / **`7.02:1`** (D).
- **Polarity Separation Verification**: Stark Ivory Light canvas (`#ECE8E1`, relative luminance `0.810`) vs Deep Tactical Slate Dark canvas (`#0F1923`, relative luminance `0.009`) achieves a decisive `0.801` luminance split.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white text (`#FFFFFF`) on Dark-mode Radiant Crimson (`#FF5C6C`) or Defender Teal (`#5CE1D6`) — white on `#FF5C6C` drops to `3.04:1` FAIL. Always pair `--vlr-primary` with `--vlr-ink-on-primary` (`#0F1923` Dark / `#FFFFFF` Light) and `--vlr-teal` with `--vlr-ink-on-teal`.
2. **NEVER** soften tactical HUD geometry with `rounded-2xl` / `rounded-full` pill buttons or blurry purple-cyan neon gradients; retain crisp `0px`–`2px` corners, 45° `.vlr-chamfer` cuts, and architectural `1px` borders.
3. **NEVER** dim badge, subtitle, or scoreboard text with `opacity-80` / `opacity-75` utilities — dimmed foregrounds break WCAG 2.1 AA over slate and ivory surfaces. Always use the verified ink tokens at `100%` opacity.
4. **NEVER** drop `.vlr-tabular` on 5v5 match scoreboards, ACS columns, round timers, credits, or ping tables — jittering digits break competitive readability.
5. **NEVER** render a 5v5 scoreboard or server ping table without an `overflow-x-auto` container and `min-w-0` parent flex/grid guards; wide match matrices must stay safe on `390px` viewports.
6. **NEVER** embed Riot Games or VALORANT trademarks, official character names, or copyrighted splash art — keep all live scenes strictly inside the fictional clean-room **APEX-5 Protocol (apexprotocol.example)** esports universe.
7. **NEVER** omit `@media (prefers-reduced-motion: reduce)` handling on `.vlr-hud-in` or `.vlr-scan-pulse`; vestibular accessibility remains mandatory even in high-velocity esports dashboards.
