# DESIGN.md — Discord Mana Community & Voice-First Design System (2025 Desktop Refresh Spec)

> Unofficial clean-room study grounded in Discord's **2025 Desktop Refresh** and **Mana Design System** (`discord.com/branding` & Appearance Settings): all four free base themes (**Light / Ash / Dark / Onyx**), Blurple (`#5865f2`), `#23a55a` Live Speaking voice rings, and distinct Display (`ABC Ginto Nord`) vs. UI (`gg sans`) typography (`modeProvenance: { light: "official", dark: "official" }`).

---

## 1. Design Philosophy: Mana Multi-Theme Luminance Stepping

Discord is built for **hours-long community hanging out, high-velocity text chat, and always-on spatial voice**. Following the March 2025 Desktop Refresh built on **Mana**, Discord expanded its free base appearance options to four calibrated luminance systems:

1. **Mana 4-Theme Architecture (`Light` / `Ash` / `Dark` / `Onyx`)**:
   - **`Dark` (`.dark` / `.dsc-theme-dark`, 2025 Default)**: Deeper modern charcoal (`#121214` Server Rail → `#16161a` Channel Sidebar → `#1a1a1e` Main Chat → `#222327` Composer) delivering sharper readability and lower glare than legacy gray.
   - **`Ash` (`.dsc-theme-ash`, Classic OG Dark)**: Preserves the iconic pre-2025 mid-slate ladder (`#1e1f22` → `#2b2d31` → `#313338` → `#383a40`) with updated accessibility contrast.
   - **`Onyx` (`.dsc-theme-onyx`, OLED True-Dark)**: Ultra-deep near-black (`#040405` → `#070709` → `#0c0c0f` → `#141418`) tuned for OLED panels and night-time low-glare sessions.
   - **`Light` (`:root`)**: Crisp daylight surfaces (`#e3e5e8` → `#f2f3f5` → `#ffffff` → `#ebedef`) with deep `#060607` ink.
2. **Blurple (`#5865f2`) as Communal Energy**: Primary actions, active server tiles, reaction highlights, and hero aurora backdrops anchor on `#5865f2` (WCAG AA `4.61:1` with `#ffffff` ink, hover `#4752c4`).
3. **Voice-First Presence (`#23a55a`)**: Active voice participants glow with a `#23a55a` Live Speaking avatar ring and stay anchored in the persistent bottom **Voice Connected Dock** (`22ms · WebRTC`) with one-tap Mute, Deafen, Screen Share, and Disconnect controls.

---

## 2. Exact Mana Surface, Blurple & Role Token Ladder

Every hex value below matches `tokens.css` 1:1:

| Role Token            | Dark (Default `.dark`)                                              | Ash (`.dsc-theme-ash`) | Onyx (`.dsc-theme-onyx`) | Light (`:root`)                                                     | Usage                                                      |
| :-------------------- | :------------------------------------------------------------------ | :--------------------- | :----------------------- | :------------------------------------------------------------------ | :--------------------------------------------------------- |
| `--dsc-bg-rail`       | `#121214`                                                           | `#1e1f22`              | `#040405`                | `#e3e5e8`                                                           | Server Rail & outer chrome                                 |
| `--dsc-bg-sidebar`    | `#16161a`                                                           | `#2b2d31`              | `#070709`                | `#f2f3f5`                                                           | Channel List, Member List, Settings Sidebar                |
| `--dsc-bg-chat`       | `#1a1a1e`                                                           | `#313338`              | `#0c0c0f`                | `#ffffff`                                                           | Main Chat Canvas & Forum Reading Area                      |
| `--dsc-bg-composer`   | `#222327`                                                           | `#383a40`              | `#141418`                | `#ebedef`                                                           | Message Composer, Search Bars, Cards                       |
| `--dsc-bg-popout`     | `#111214`                                                           | `#232428`              | `#070709`                | `#ffffff`                                                           | User Profile Popouts & Hover Action Bars                   |
| `--dsc-ink`           | `#f2f3f5`                                                           | `#f2f3f5`              | `#f2f3f5`                | `#060607`                                                           | Usernames, active channels, headings                       |
| `--dsc-ink-secondary` | `#dbdee1`                                                           | `#dbdee1`              | `#dbdee1`                | `#2e3035`                                                           | Message body prose                                         |
| `--dsc-ink-muted`     | `#a3aab4`                                                           | `#a3aab4`              | `#a3aab4`                | `#4e5058`                                                           | Inactive channels, categories, metadata                    |
| `--dsc-blurple`       | `#5865f2`                                                           | `#5865f2`              | `#5865f2`                | `#5865f2`                                                           | Primary CTAs, active server tile (`4.61:1` with `#fff`)    |
| `--dsc-blurple-text`  | `#c0c6ff` (`9.4:1`)                                                 | `#c0c6ff` (`7.3:1`)    | `#c0c6ff` (`11.6:1`)     | `#3240d6` (`7.3:1`)                                                 | Mentions, inline links, active reaction counts             |
| `--dsc-green-ring`    | `#23a55a`                                                           | `#23a55a`              | `#23a55a`                | `#23a55a`                                                           | Live Speaking avatar ring & Online dot                     |
| `--dsc-green-btn`     | `#248046`                                                           | `#248046`              | `#248046`                | `#248046`                                                           | Join Voice / Positive solid buttons (`4.94:1` with `#fff`) |
| `--dsc-green-text`    | `#43d17a`                                                           | `#43d17a`              | `#43d17a`                | `#15703a`                                                           | "Voice Connected" status text                              |
| `--dsc-red` / `-text` | `#da373c` / `#ffb0b0`                                               | `#da373c` / `#ffb0b0`  | `#da373c` / `#ffb0b0`    | `#da373c` / `#c2282d`                                               | Danger actions, DND dot & form validation errors           |
| **Role Pills**        | Admin `#ffb0b0` · Maint `#c0c6ff` · Mod `#43d17a` · Boost `#f9a8d4` | Same Dark AA tokens    | Same Dark AA tokens      | Admin `#b91c1c` · Maint `#3240d6` · Mod `#15703a` · Boost `#be185d` | Role badges & username identity (`>= 5.4:1`)               |

---

## 3. Typography & CJK Mixed-Script Strategy

- **Marketing & Campaign Display (`--dsc-font-display`)**: `"Bricolage Grotesque", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — expressive wide-stanced display grotesque standing in for proprietary **`ABC Ginto Nord`** (`700–800`, `-0.025em` tracking), clearly separated from chat body text.
- **UI & Dense Chat Stream (`--dsc-font-sans`)**: `"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — clean humanist-geometric substitute for Discord's custom **`gg sans`**, staying legible across `13px–15px` dense multi-column message feeds.
- **Code Blocks & Voice Latency (`--dsc-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` for WebRTC latency (`22ms`), timestamps (`10:42`), and reaction counters.

---

## 4. Iconography, Server Tiles & Production Boundary States

- **Rounded `1.85px` Community Iconography (`DiscordIcon`)**: Warmer than developer hairlines so `#` channels, speaker icons, mic controls, and hover toolbars stay scannable at `16px–18px`.
- **Server Rail Squircle Tiles (`DiscordServerTile`)**: Idle tiles sit as circles (`24px` radius); hovering or activating morphs to `14px` with Blurple fill and left unread/active pill indicator.
- **Boundary States**:
  - **Loading**: `<DiscordSpinner>`, `<DiscordSkeleton>`, and `<DiscordButton loading>` (`aria-busy`, spinner inline, disabled click).
  - **Form Error**: Auth forms validate email/password with `aria-invalid`, `aria-describedby`, and `role="alert"` in `--dsc-red-text`.
  - **Keyboard Focus**: Every interactive button, reaction chip, tab, and input displays a `2px` `--dsc-blurple` `focus-visible` ring.

---

## 5. Community Motion Signature

| Token                | Value                                     | Role                                                  |
| :------------------- | :---------------------------------------- | :---------------------------------------------------- |
| `--dsc-dur-hover`    | `120ms cubic-bezier(0.2, 0.8, 0.2, 1)`    | Message hover tint & floating action toolbar reveal   |
| `--dsc-dur-react`    | `160ms cubic-bezier(0.2, 0.9, 0.3, 1.15)` | Clickable emoji reaction pop & toggle press           |
| `--dsc-dur-squircle` | `180ms cubic-bezier(0.2, 0.9, 0.3, 1.15)` | Server rail circle (`24px`) → squircle (`14px`) morph |
| `--dsc-dur-panel`    | `220ms cubic-bezier(0.2, 0.8, 0.2, 1)`    | Channel / Forum thread switching & profile drawer     |
| `dsc-voice-pulse`    | `1800ms ease-in-out infinite`             | Subtle breathing halo on active `#23a55a` speakers    |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** flatten Server Rail, Sidebar, Main Chat, and Composer into a single flat background color — preserve the 4-tier luminance progression across whichever Mana theme (`Light` / `Ash` / `Dark` / `Onyx`) is active.
- **DO NOT** put white text on `#23a55a` (`3.1:1` fails WCAG AA) — always use `--dsc-green-btn: #248046` (`4.94:1`) for green buttons and `--dsc-green-text` (`#43d17a` dark / `#15703a` light) for status labels.
- **DO NOT** leak raw Tailwind `bg-white` surfaces onto dark themes without intentional high-contrast container styling.
- **DO NOT** include proprietary Clyde mascots, trademarked game imagery, binary fonts, or Songti on CJK.

---

## 7. Multi-Column Spatial Anatomy & Scene Blueprints

- **4-Column Desktop Shell (`>= 1024px`)**:
  1. `68px` **Server Rail** (`--dsc-bg-rail`): Circle-to-squircle server tiles with left-edge unread pills and a green `+` create-server button.
  2. `240px` **Channel Sidebar + Voice Dock** (`--dsc-bg-sidebar`): Categorized `#text` and `🔊 voice` channels anchored above the persistent bottom Voice Connected Dock (`Mic`, `Deafen`, `Settings`, `Disconnect`).
  3. **Flexible Main Chat Stream** (`--dsc-bg-chat`): Sticky `48px` channel header, dense timestamped messages with hover action bar, clickable emoji reaction pills, and bottom `--dsc-bg-composer` input with attachment trigger.
  4. `220px` **Collapsible Member List** (`--dsc-bg-sidebar`): Role-grouped online/idle/DND presence rosters.
- **Mobile Breakpoint (`390px`)**: Collapses the rail and member roster into a compact top channel switcher while preserving 100% horizontal overflow safety (`min-w-0`).
- **Four Reference Scenes**:
  - `examples/landing.tsx`: Community showcase hero with live mini chat/voice preview.
  - `examples/workspace.tsx`: Complete 4-tier Mana multi-column server, live reactions, and interactive Voice Connected Dock.
  - `examples/content-or-chat.tsx`: Forum posts + live Stage audio room with `#23a55a` speaking rings.
  - `examples/auth-and-settings.tsx`: Profile card preview, live mic speaking-ring test, and dual-column QR + credential sign-in.
