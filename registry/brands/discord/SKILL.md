# Discord Community & Voice-First Craft — AI Coding Skill (`discord`)

Use this skill when building multi-column community workspaces, real-time voice/text chat platforms, forum threads, role-permission dashboards, and user profile/audio settings grounded in **Discord's** 4-tier dark slate ladder (`#1e1f22` → `#2b2d31` → `#313338` → `#383a40`), Blurple (`#5865f2`), and `#23a55a` Live Speaking presence.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — 4-tier dark slate elevation + crisp `#ffffff`/`#f2f3f5` Light Mode tokens, Blurple & AA-verified semantic colors (`#248046` green CTA, `#43d17a` dark green text, `#a3aab4` muted ink), colored Role Pill tokens, `1.85px` rounded iconography, and `180ms` squircle morph motion.
2. `tokens.css` — All `--dsc-*` Dark + Light tokens, `.dsc-server-tile`, `.dsc-speaking-ring`, `.dsc-msg-row`, `.dsc-hover-actions`, `.dsc-reaction`, `.dsc-hero-aurora`, and `@keyframes dsc-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 4-tier slate ladder visual, server squircle tiles, `#23a55a` live speaking rings, role pills, reactions & motion lab | `primitives.tsx` | `<DiscordButton>` (`blurple`/`positive`/`danger`/`secondary`/`white`/`ghost`), `<DiscordAvatar>` (speaking ring + presence), `<DiscordServerTile>`, `<DiscordRolePill>`, `<DiscordReactionChip>`, `<DiscordSwitch>`, 4-track Community Motion Lab |
| Community marketing landing page with indigo-blurple aurora hero & embedded live chat/voice switcher | `examples/landing.tsx` | `.dsc-hero-aurora` backdrop, measured White + Blurple hero CTAs, interactive Text/Voice/Stage mini-preview with `#23a55a` speaking avatars & role cards |
| Full 4-tier multi-column Community Workspace (Server Rail → Channel List → Chat → Composer + Voice Dock) | `examples/workspace.tsx` | Responsive 4-tier slate layout (`390px` mobile-safe switcher), clickable Server Squircle Rail, interactive Channel Switcher, dense Message Stream with Hover Action Bar & toggleable Emoji Reactions, Voice Connected Dock with Mic/Deafen/Leave controls |
| Community Forum Threads & Live Voice Stage discussion | `examples/content-or-chat.tsx` | Tag-filterable Forum Posts, Stage Voice speakers with `#23a55a` rings, Role Pills (`Admin`/`Maintainer`/`Mod`), threaded replies & live composer |
| User Profile preview card, Voice/Audio mic test & classic dual-column QR Sign-In | `examples/auth-and-settings.tsx` | Live customizable User Profile Banner with presence & Role Pills, interactive Mic Test activating `#23a55a` Live Speaking ring, noise suppression sliders, and centered `#313338` + QR Login card |

---

## Step 3: Non-Negotiable Discord Execution Rules

1. **Preserve the 4-Tier Luminance Ladder**: Separate Server Rail (`--dsc-bg-rail: #1e1f22`), Channel/Member Sidebar (`--dsc-bg-sidebar: #2b2d31`), Main Chat (`--dsc-bg-chat: #313338`), and Composer (`--dsc-bg-composer: #383a40`) — never collapse them into one flat dark plane.
2. **Use `#5865f2` Blurple & `#23a55a` Speaking Rings with strict AA contrast**: Always render white text on `#5865f2` (`4.61:1`), `#248046` (`4.94:1`), and `#da373c` (`4.61:1`); reserve `#23a55a` for avatar speaking halos and presence dots, using `--dsc-green-text` (`#43d17a` dark / `#15703a` light) for readable text.
3. **Make Community Interactions Tangible**: Server tiles MUST morph `24px → 14px` (`.dsc-server-tile`), emoji reactions MUST toggle Blurple active borders and increment counts, and voice docks MUST allow toggling Mute/Deafen/Disconnect live.
4. **Enforce `390px` Mobile Zero-Overflow & Clean-Room Parity**: Add `min-w-0` to every grid/flex child, `inline-flex items-center gap-1.5` to every icon+text badge/button, collapse sidebars cleanly on mobile, and never use proprietary Clyde logos or Songti on CJK.
