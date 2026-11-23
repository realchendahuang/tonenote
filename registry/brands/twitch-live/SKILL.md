# Twitch Live Broadcasting & Chat Stream UI — AI Coding Skill (`twitch-live`)

Use this skill to build live creator directories, theatre-mode broadcasting stages, role-badged real-time chat streams, and Creator Stream Manager consoles grounded in **Twitch Live** (`brand.twitch.tv`, `twitch.tv`) visual grammar: `#0e0e10` / `#18181b` / `#1f1f23` theatre-stage obsidian (paired with official `#f7f7f8` / `#ffffff` studio Light mode), unmistakable Glitch Violet (`#772ce8` Light AA / `#b388ff` Dark on obsidian), `#c8102e` `LIVE` broadcast crimson badges, Broadcaster/Mod/VIP/Subscriber chat identity chips, and `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Bind every stage surface, chat rail, role badge, LIVE indicator, and button to semantic tokens so Dark (`.dark`, default) and Light (`:root`) polarities switch without contrast loss:

| Role                           | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                 | Light (`:root`, Official)               |
| :----------------------------- | :------------------------------------------------------------------------------ | :-------------------------------------- | :-------------------------------------- |
| Theatre Canvas Backdrop        | `--twc-bg`                                                                      | `#0e0e10`                               | `#f7f7f8`                               |
| Chat Rail / Elevated Stream UI | `--twc-surface` / `--twc-surface-elevated`                                      | `#18181b` / `#1f1f23`                   | `#ffffff` / `#efeff1`                   |
| Chat Composer / RTMP Key Well  | `--twc-surface-inset` / `--twc-surface-hover`                                   | `#111114` / `#27272c`                   | `#f1f1f4` / `#e4e4e8`                   |
| Glitch Violet Primary CTA      | `--twc-primary` / `--twc-ink-on-primary` / `--twc-primary-ink`                  | `#b388ff` / `#0e0e10` / `#b388ff`       | `#772ce8` / `#ffffff` / `#5413ba`       |
| LIVE Broadcast Crimson         | `--twc-live` / `--twc-ink-on-live` / `--twc-live-ink`                           | `#c8102e` / `#ffffff` / `#ff9aa8`       | `#c8102e` / `#ffffff` / `#9b0a22`       |
| Moderator & Warning States     | `--twc-mod` / `--twc-mod-ink` / `--twc-warn`                                    | `#15803d` / `#74eba4` / `#e5a015`       | `#147438` / `#0d5627` / `#d9910d`       |
| VIP / Sub / Hype Role Inks     | `--twc-vip-ink` / `--twc-sub-ink` / `--twc-hype-ink`                            | `#f9a8d4` / `#fcd34d` / `#67e8f9`       | `#941352` / `#704202` / `#085364`       |
| Content Ink Hierarchy          | `--twc-ink` / `--twc-ink-secondary` / `--twc-ink-muted`                         | `#efeff1` / `#cbc9d4` / `#a8a6b4`       | `#0e0e10` / `#3b3b44` / `#53535f`       |
| Borders & Focus Rim            | `--twc-border` / `--twc-border-strong` / `--twc-border-focus` / `--twc-divider` | `#2f2f35` / `#45454e` / `#b388ff` / 10% | `#d8d8df` / `#b8b8c4` / `#772ce8` / 10% |
| Broadcast Control Geometry     | `--twc-control-h-sm` / `--twc-control-h` / `--twc-control-h-lg`                 | `28px` / `32px` / `38px`                | same                                    |
| Sharp Radii & Motion           | `--twc-radius-sm` (`4px`), `--twc-shadow-offset-violet`, `--twc-ease-live`      | `cubic-bezier(0.2, 0, 0, 1)`            | same                                    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                            | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                        |
| :---------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Glitch Violet buttons, LIVE pills, role badges, chat inputs | `primitives.tsx`                 | `<TwcButton variant="default \| primary \| live \| mod \| warn \| ghost" loading>`, `<TwcLiveBadge>`, `<TwcRoleBadge role="broadcaster \| mod \| vip \| sub">`, `<TwcPanel>`, `<TwcTabs>`, `<TwcInput error>`, `<TwcSwitch>` |
| Featured theatre channel carousel & live directory          | `examples/landing.tsx`           | Theatre-obsidian stage switcher with `--twc-stage-glow`, crimson `LIVE` + concurrent viewer pills, category shelf filters, Glitch Violet offset card focus, and live Follow/Subscribe toggles                                |
| Creator Stream Manager dashboard & Activity Feed            | `examples/workspace.tsx`         | Live ingest telemetry bar (`6000 kbps · 60 fps · 0% dropped · 1.4s`), customizable Quick Action tiles (Raid, Ad Break, Clip, Shield Mode, Stream Marker), filterable Follow/Sub/Raid feed, and empty recovery                |
| High-density role-badged chat stream & pinned live poll     | `examples/content-or-chat.tsx`   | Theatre stage + live chat rail with Broadcaster/Mod/VIP/Sub badges, Slow Mode & Sub-Only toggles, pinned viewer poll with live vote percentages, Mod Quick Actions (Pin/Timeout), and live message composer                  |
| RTMP ingest endpoint, Stream Key rotation & AutoMod roles   | `examples/auth-and-settings.tsx` | Validated RTMP server URL & masked Stream Key form (`aria-invalid` + `role="alert"`, reveal & rotate actions), AutoMod safety switches, and Moderator/VIP permission table (`overflow-x-auto`)                               |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, chat role action, channel card, tab, switch, and composer input MUST display `.twc-focus-ring` using `--twc-border-focus` and `--twc-shadow-focus`.
2. **Loading & Async Execution**: Use `<TwcButton loading>` (rendering `<TwcSpinner>`) when rotating RTMP stream keys, launching channel raids, or creating clips, and `<TwcSkeleton>` while live thumbnails hydrate.
3. **Inline Validation Errors**: Invalid RTMP ingest URLs (`rtmp://` / `rtmps://`), malformed stream keys, or empty restricted messages MUST apply `.twc-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--twc-live-ink`.
4. **Disabled & Empty States**: Render disabled actions at `opacity-45` with `cursor-not-allowed`, and show a clean recovery callout with a one-click Reset Filter CTA when activity feeds or directory filters return zero matches.
5. **Reduced Motion**: Collapse `.twc-live-motion`, `.twc-input-shell`, `.twc-chat-in`, `.twc-live-pulse`, `.twc-spinner`, and `.twc-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** bind primary CTAs to `--twc-primary` + `--twc-ink-on-primary` (automatic `#b388ff` on `#0e0e10` in Dark at `7.24:1` and `#772ce8` on `#ffffff` in Light at `6.34:1`) and pair live channel states with `<TwcLiveBadge>`:
  ```tsx
  <TwcPanel title="KiraNova · Speedrun Finals" headerRight={<TwcLiveBadge viewers="18.4K" />}>
    <TwcButton variant="primary" size="md">
      Subscribe Tier 1
    </TwcButton>
  </TwcPanel>
  ```
- **DON'T** render raw `#9147ff` text directly on dark `#18181b` chat panels (`3.84:1` fails WCAG AA!) or hardcode dark obsidian hexes into components:
  ```tsx
  {
    /* BAD: 3.84:1 fails AA for 12px chat usernames and breaks Light mode */
  }
  <span className="bg-[#18181b] text-[#9147ff]">Broadcaster</span>;
  ```
  Always use `--twc-primary-ink` (`#b388ff` Dark / `#5413ba` Light) and semantic role ink tokens (`--twc-mod-ink`, `--twc-vip-ink`, `--twc-sub-ink`).
- **DO** enforce `.twc-tabular` and `--twc-font-mono` on viewer counts (`18,420`), bitrates (`6000 kbps`), stream uptime (`03:42:18`), and RTMP stream keys, and wrap channel role tables in `overflow-x-auto`.
- **DON'T** include Twitch glitch logos, speech-bubble mascots, or copyrighted global emotes — always use clean-room `PulseCastMark` and fictional PulseCast Live channels.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's WebSocket chat client, HLS/WebRTC player instance, and RTMP ingest API hooks.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the font stylesheet URLs in `brand.json`.
- Audit both Dark (`.dark`, default) and Light (`:root`) modes, `390px` viewport wrapping (`min-w-0` + `overflow-x-auto`), live chat scrolling/wrapping, and `role="alert"` stream-key validation before release.
