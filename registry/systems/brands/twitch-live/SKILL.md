# Twitch Live Broadcasting & Chat Stream UI — AI Coding Skill (`twitch-live`)

Use this skill to build 3-column live broadcast workspaces, modular Creator Stream Manager desks, Theatre Mode Channel Points predictions & Clip Creators, and RTMP Stream Key / AutoMod / Shield Mode consoles grounded in **Twitch Live** (`brand.twitch.tv`, `www.twitch.tv`, `dev.twitch.tv`) visual grammar: `#0e0e10` / `#18181b` / `#1f1f23` dark obsidian theatre layers (paired with official `#f7f7f8` / `#ffffff` studio Light mode), unmistakable Twitch Purple (`#9146ff` accent, `#772ce8` Light AA / `#b388ff` Dark), scarlet LIVE badges (`#eb0400` / `#c8102e`), role-badged high-velocity chat, and `Plus Jakarta Sans` + `Space Grotesk` + `Inter` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Bind every stage surface, rail, role badge, prediction bar, and Quick Action tile to semantic tokens so Dark (`.dark`, default) and Light (`:root`) polarities switch without contrast loss:

| Role                           | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                       | Light (`:root`, Official)                     |
| :----------------------------- | :------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- |
| Theatre Canvas Backdrop        | `--twc-bg`                                                                      | `#0e0e10`                                     | `#f7f7f8`                                     |
| Chat Rail / Elevated Stream UI | `--twc-surface` / `--twc-surface-elevated`                                      | `#18181b` / `#1f1f23`                         | `#ffffff` / `#efeff1`                         |
| Composer / Hover Surfaces      | `--twc-surface-inset` / `--twc-surface-hover`                                   | `#111114` / `#27272c`                         | `#f1f1f4` / `#e4e4e8`                         |
| Twitch Purple Brand & Primary  | `--twc-brand-violet` / `--twc-primary` / `--twc-ink-on-primary`                 | `#9146ff` / `#b388ff` / `#0e0e10`             | `#9146ff` / `#772ce8` / `#ffffff`             |
| LIVE Scarlet & AA Crimson      | `--twc-scarlet` / `--twc-live` / `--twc-live-ink`                               | `#eb0400` / `#c8102e` / `#ff9aa8`             | `#eb0400` / `#c8102e` / `#9b0a22`             |
| Chat Role Inks                 | `--twc-mod-ink` / `--twc-vip-ink` / `--twc-founder-ink` / `--twc-sub-ink`       | `#74eba4` / `#f9a8d4` / `#ddd6fe` / `#fcd34d` | `#0d5627` / `#941352` / `#5b21b6` / `#704202` |
| Predictions (Blue vs Pink)     | `--twc-predict-blue` / `--twc-predict-pink`                                     | `#38bdf8` / `#f472b6`                         | `#2563eb` / `#db2777`                         |
| Quick Action Broadcast Tiles   | `--twc-tile-purple` / `--twc-tile-indigo` / `--twc-tile-teal`                   | `#6d28d9` / `#3730a3` / `#0f766e`             | same (`--twc-ink-on-tile`: `#ffffff`)         |
| Content Ink Hierarchy          | `--twc-ink` / `--twc-ink-secondary` / `--twc-ink-muted`                         | `#efeff1` / `#cbc9d4` / `#a8a6b4`             | `#0e0e10` / `#3b3b44` / `#53535f`             |
| Borders & Focus Rim            | `--twc-border` / `--twc-border-strong` / `--twc-border-focus` / `--twc-divider` | `#2f2f35` / `#45454e` / `#b388ff` / 10%       | `#d8d8df` / `#b8b8c4` / `#772ce8` / 10%       |
| Broadcast Control Geometry     | `--twc-control-h-sm` / `--twc-control-h` / `--twc-control-h-lg`                 | `28px` / `32px` / `38px`                      | same                                          |
| Sharp Radii & Motion           | `--twc-radius-sm` (`4px`), `--twc-shadow-offset-violet`, `--twc-ease-live`      | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                        | Read first                       | Key primitives & interaction patterns                                                                                                                                                              |
| :------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons, LIVE badges, roles, stage art, inline emotes   | `primitives.tsx`                 | `<TwcButton>`, `<TwcLiveBadge>`, `<TwcRoleBadge role="broadcaster \| mod \| vip \| founder \| sub">`, `<TwcStreamArt>`, `<TwcEmote>`, `<TwcAvatar live>`, `<TwcInput error>`, `<TwcSwitch>`        |
| 3-column live broadcast room & recommended channels     | `examples/landing.tsx`           | Top nav (`Following`/`Browse`/Search/Drops/Bits), collapsible Followed Channels rail, 16:9 player with quality & Theatre toggle, Streamer Header, Recommended Grid, and Hype Train/Emote Chat rail |
| Modular Creator Dashboard — Stream Manager              | `examples/workspace.tsx`         | Session bitrate/dropped-frame/NVENC health strip, live preview & audio VU meters, purple/indigo/teal Quick Action tiles, filterable Activity Feed (Subs/Bits/Raids/Follows), and Poll Launcher     |
| Theatre Mode, Channel Points Predictions & Clip Trimmer | `examples/content-or-chat.tsx`   | Wide dark Theatre player, live Blue-vs-Pink Channel Points Prediction wagering widget, interactive Clip Creator timeline trimmer, and Mod-filterable Live Chat with AutoMod queue                  |
| Stream Key, regional RTMP, AutoMod 0–4 & Shield Mode    | `examples/auth-and-settings.tsx` | Primary Stream Key reveal/copy/reset, regional RTMP ping selector, validated channel slug & 2FA form (`aria-invalid` + `role="alert"`), AutoMod Level 0–4 slider, Shield Mode presets, roles table |

---

## Step 3: Interactive Boundary & Accessibility Rules

1. **Keyboard Focus**: Every interactive button, channel card, chat mod action, prediction wager button, slider, and switch MUST expose `.twc-focus-ring` using `--twc-border-focus` and `--twc-shadow-focus`.
2. **Loading & Async Execution**: Use `<TwcButton loading>` (with `<TwcSpinner>`) when rotating stream keys or saving ingest config, and `<TwcSkeleton>` while live cards hydrate.
3. **Inline Validation Errors**: Invalid channel slugs, non-RTMP URLs, or malformed stream keys MUST apply `.twc-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--twc-live-ink`.
4. **Reduced Motion**: Collapse `.twc-live-motion`, `.twc-input-shell`, `.twc-chat-in`, `.twc-live-pulse`, `.twc-spinner`, and `.twc-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** bind primary CTAs to `--twc-primary` + `--twc-ink-on-primary` (`#b388ff` on `#0e0e10` in Dark at `7.24:1`; `#772ce8` on `#ffffff` in Light at `6.34:1`) and frame live stages with `<TwcStreamArt>` + `<TwcLiveBadge>`:
  ```tsx
  <TwcButton variant="primary" size="md">
    Subscribe
  </TwcButton>
  ```
- **DON'T** render small dark-mode chat text in raw `#9146ff` (`3.84:1` fails WCAG AA) or leak QA/spec phrasing into product screens:
  ```tsx
  {
    /* BAD: 3.84:1 fails AA for 12px chat usernames and breaks Light mode */
  }
  <span className="bg-[#18181b] text-[#9146ff]">Broadcaster</span>;
  ```
- **DO** enforce `.twc-tabular` and `--twc-font-mono` on viewer counts, bitrates, uptime, prediction multipliers, and RTMP keys, and wrap channel role tables in `overflow-x-auto`.
- **DON'T** include Twitch glitch logos, speech-bubble mascots, or copyrighted global emotes — use `PulseCastMark`, `TwcStreamArt`, and `TwcEmote`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's WebSocket chat client, HLS/WebRTC video player, and EventSub/RTMP hooks.
- Load `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the font URLs in `pack.json`.
- Audit both Dark (`.dark`, default) and Light (`:root`) polarities, narrow-viewport wrapping (`min-w-0` + `overflow-x-auto`), live chat wrapping, and `role="alert"` validation before shipping.
