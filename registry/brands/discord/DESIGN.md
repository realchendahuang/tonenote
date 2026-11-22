# DESIGN.md — Discord Community & Voice-First Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`discord.com`** (120+ measured CSS variables including `--blurple: #5865f2`, `--spring-green: #57f287`, `--red: #ed4245`, `--yellow: #fee75c`, indigo-blurple aurora gradients) paired with Discord's signature 4-tier dark slate client architecture and crisp Light Mode parity.

---

## 1. Design Philosophy: Spatial Depth Without Shadows

Discord is built for **hours-long community hanging out, high-velocity text chat, and always-on spatial voice**. Unlike harsh pure-black developer tools or bloated card-heavy enterprise suites, Discord uses **warm charcoal luminance stepping** to organize four simultaneous layers of context without visual fatigue:

1. **4-Tier Dark Slate Ladder (`#1e1f22` → `#2b2d31` → `#313338` → `#383a40`)**: Moving from left to right across the multi-column interface, surfaces step gently upward in lightness — Server Rail (`#1e1f22`), Channel & Member Lists (`#2b2d31`), Main Chat Canvas (`#313338`), and Message Composer / Interactive Chips (`#383a40`). Almost zero heavy borders or drop shadows are required because luminance separation does the structural work.
2. **Blurple (`#5865f2`) as Communal Energy**: Primary actions, active reaction chips, `@mention` pills, and marketing aurora backdrops center on `#5865f2` (WCAG AA `4.61:1` with crisp `#ffffff` text, deepening to `#4752c4` on hover).
3. **Voice-First Presence (`#23a55a`)**: Audio presence is never hidden behind a modal. Connected voice participants glow with a **`#23a55a` Live Speaking avatar ring** in the channel tree, stage headers, and the persistent bottom **Voice Connected Dock** (`22ms · WebRTC`), complete with instant Mute, Deafen, Screen Share, and Disconnect buttons.
4. **Role Color Identity & High-Density Chat Ergonomics**: Colored Role Pills (`Admin`, `Maintainer`, `Mod`, `Booster`), clickable emoji reaction counters, and zero-shift **Hover Action Bars** let communities scan hundreds of messages per minute effortlessly.

---

## 2. Exact 4-Tier Surface, Blurple & Role Token Ladder

| Role Token | Dark Mode (Default · Authentic) | Light Mode (Crisp Parity) | Usage |
| :--- | :--- | :--- | :--- |
| `--dsc-bg-rail` | `#1e1f22` (L0) | `#e3e5e8` | Far-left Server Rail & User Dock base |
| `--dsc-bg-sidebar` | `#2b2d31` (L1) | `#f2f3f5` | Channel List, Member List, Settings Sidebar |
| `--dsc-bg-chat` | `#313338` (L2) | `#ffffff` | Main Chat Canvas & Forum Reading Area |
| `--dsc-bg-composer` | `#383a40` (L3) | `#ebedef` | Message Composer, Search Bars, Cards |
| `--dsc-bg-popout` | `#232428` | `#ffffff` | User Profile Popouts & Hover Action Bars |
| `--dsc-ink` | `#f2f3f5` (`11.4:1`) | `#060607` (`20.1:1`) | Usernames, active channels, headings |
| `--dsc-ink-secondary` | `#dbdee1` (`9.5:1`) | `#2e3035` (`13.1:1`) | Message body prose |
| `--dsc-ink-muted` | `#a3aab4` (`5.6:1`) | `#4e5058` (`7.9:1`) | Inactive channels, categories, metadata |
| `--dsc-blurple` | `#5865f2` (`#fff` ink `4.61:1`) | `#5865f2` (`#fff` ink `4.61:1`) | Primary CTAs, active server tile, unread badges |
| `--dsc-blurple-text` | `#949cf7` (`5.9:1` on chat) | `#404eed` (`5.9:1` on white) | Mentions, inline links, active reaction counts |
| `--dsc-green-ring` | `#23a55a` | `#23a55a` | Live Speaking avatar ring & Online status dot |
| `--dsc-green-btn` | `#248046` (`#fff` ink `4.94:1`) | `#248046` (`#fff` ink `4.94:1`) | Join Voice / Positive solid buttons |
| `--dsc-green-text` | `#43d17a` (`8.8:1` on dark) | `#15703a` (`6.1:1` on light) | "Voice Connected" status text |
| `--dsc-red` | `#da373c` (`#fff` ink `4.61:1`) | `#da373c` (`#fff` ink `4.61:1`) | Disconnect / Danger buttons & DND dot |
| **Role Pills** | Admin `#f87171` · Maint `#949cf7` · Mod `#43d17a` | Admin `#b91c1c` · Maint `#404eed` · Mod `#15703a` | Role badges & username identity (`>= 5.9:1`) |

---

## 3. Typography & CJK Mixed-Script Strategy

- **Marketing Display (`--dsc-font-display`)**: `"Plus Jakarta Sans"` (`700–800`, `-0.025em` tracking) replaces proprietary `ABC Ginto Nord` with punchy, approachable geometric energy paired with `"PingFang SC", "Noto Sans SC", sans-serif` (zero Songti).
- **UI & Dense Chat Stream (`--dsc-font-sans`)**: `"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` replaces proprietary `gg sans` with clean open apertures that remain crisp across `13px–15px` dense message feeds.
- **Code Blocks & Voice Latency (`--dsc-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` for WebRTC latency (`22ms`), timestamps (`10:42`), and reaction counters.

---

## 4. Iconography, Server Tiles & Presence Glyphs

- **Rounded `1.85px` Community Iconography (`DiscordIcon`)**: Calibrated slightly warmer than austere developer hairlines so `#` text channel prefixes, speaker icons, microphone controls, and emoji toolbar triggers stay immediately legible at `16px–18px`.
- **Server Rail Squircle Tiles (`DiscordServerTile`)**: Idle tiles sit as `44px–48px` circles (`border-radius: 24px`); hovering or activating morphs the corner radius smoothly to `14px` with Blurple fill and a left vertical pill indicator (`8px` unread → `20px` hover → `36px` active).
- **Live Speaking Ring (`DiscordAvatar`)**: Active voice speakers render a crisp dual-ring `#23a55a` halo (`.dsc-speaking-ring`) with gentle opacity pulse and bottom-right presence badge (`online`, `idle`, `dnd`, `offline`).

---

## 5. Community Motion Signature

| Token | Value | Role |
| :--- | :--- | :--- |
| `--dsc-dur-hover` | `120ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Message hover tint & floating action toolbar reveal |
| `--dsc-dur-react` | `160ms cubic-bezier(0.2, 0.9, 0.3, 1.15)` | Clickable emoji reaction pop & toggle press |
| `--dsc-dur-squircle` | `180ms cubic-bezier(0.2, 0.9, 0.3, 1.15)` | Server rail circle (`24px`) → squircle (`14px`) morph |
| `--dsc-dur-panel` | `220ms cubic-bezier(0.2, 0.8, 0.2, 1)` | Channel / Forum thread switching & profile drawer |
| `dsc-voice-pulse` | `1800ms ease-in-out infinite` | Subtle breathing halo on active `#23a55a` speakers |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** flatten all panes onto a single uniform `#111` or `#000` background — Discord's soul is the unmistakable **4-tier slate elevation** (`#1e1f22` → `#2b2d31` → `#313338` → `#383a40`).
- **DO NOT** put white text on `#23a55a` (`3.1:1` fails WCAG AA) or low-contrast `#6d6f78` muted text on `#313338` — always use `--dsc-green-btn: #248046` (`4.94:1`) for green buttons, `--dsc-green-text: #43d17a` (`8.8:1`) for dark green status text, and `--dsc-ink-muted: #a3aab4` (`5.6:1`) for muted slate labels.
- **DO NOT** let multi-column layouts break or horizontally scroll at `390px` mobile — collapse server/channel columns into compact horizontal switchers with `min-w-0` on every grid/flex child.
- **DO NOT** include proprietary Clyde mascots, trademarked game imagery, binary fonts, or Songti on CJK.
