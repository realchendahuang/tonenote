# Supabase Postgres Studio Craft — AI Coding Skill (`supabase`)

Use this skill when building developer platforms, database consoles, SQL editors, realtime telemetry feeds, and cloud infrastructure dashboards grounded in **Supabase's Studio aesthetic** (`#121212` / `#171717` / `#1f1f1f` obsidian canvas, `#2e2e2e` `1px` crisp borders, `#3ecf8e` Supabase Emerald with calibrated WCAG AA+ ink, and `200ms` precision easing).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Three-tier obsidian canvas ladder (`#121212` → `#171717` → `#1f1f1f`), `#2e2e2e` `1px` border architecture, dual-register Emerald contrast formula (`#091911` on `#3ecf8e`, `#ffffff` on `#006239`/`#047857`), `Manrope` + `Inter` + `JetBrains Mono` typography, and Anti-Slop redlines.
2. `tokens.css` — All `--sup-*` Dark + crisp Light tokens (`:root` + `.dark` with `color-scheme: dark`), `.sup-panel`, `.sup-dot-grid`, `.sup-interactive`, `.sup-row-hover`, and `@keyframes sup-realtime-ping`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Obsidian canvas ladder, dual-register Emerald buttons, RLS policy badges, SQL code blocks, 200ms motion lab | `primitives.tsx` | `<SupabaseButton>` (`emerald` / `studio` / `surface` / `ghost`), `<SupabaseRlsBadge>`, `<SupabaseMethodBadge>`, `<SupabaseCodeBlock>`, `<SupabaseSwitch>`, `<SupabaseSegmentedControl>`, Studio Motion Lab |
| Developer platform landing hero with interactive Postgres/RLS/Edge sandbox & Bento grid | `examples/landing.tsx` | Live-measured `supabase.com` nav, subtle emerald hero glow, 4-tab live API/SQL/RLS/Realtime previewer, 6-module Postgres/Auth/Edge/Vector Bento grid |
| Full Postgres Table Editor & runnable SQL query console | `examples/workspace.tsx` | Compact schema sidebar (`public.*`, `auth.*`), interactive Table Editor with row search, live Insert Row, clickable RLS Policy drawer, and runnable preset SQL editor with execution time & result grid |
| Live Realtime Postgres Changes stream & Edge Function invocation logs | `examples/content-or-chat.tsx` | Interactive `Emit INSERT` / `Emit UPDATE` / `Broadcast` event emitter, `.sup-realtime-ring` pulse indicator, channel filter, JSON payload inspector, and filterable Edge Function trace logs |
| Project API keys, Auth providers, Connection Pooler & Studio sign-in | `examples/auth-and-settings.tsx` | Masked `anon` & `service_role` keys with Reveal + Copy, Auth provider switches (Magic Link, GitHub, Passkeys, Strict RLS), Transaction/Session pooler toggle, centered Studio login |

---

## Step 3: Non-Negotiable Supabase Execution Rules

1. **Enforce strict Emerald WCAG contrast**: NEVER put white text on bright `#3ecf8e` (`1.97:1` — fails AA!). Always pair bright `#3ecf8e` (`--sup-brand`) with deep forest ink `#091911` (`--sup-on-brand`, `9.08:1` AAA), OR pair deep studio green `#006239`/`#047857` (`--sup-brand-deep`) with `#ffffff` (`>= 5.48:1` AA+). In Light Mode, use `--sup-brand-text` (`#036347`, `>= 5.50:1` inside tinted badges) for green text links and badges.
2. **Separate layers with `1px` `#2e2e2e` borders, never heavy shadows**: Frame every table, SQL well, and bento panel with `border: 1px solid var(--sup-border)` over stepped `#121212` → `#171717` → `#1f1f1f` obsidian planes.
3. **Keep SQL, UUIDs, and logs scannable & mobile-safe**: Render code blocks and JSONB payloads in `JetBrains Mono` (`tabular-nums`) with `whitespace-pre-wrap break-words` and `min-w-0` on every grid child so `390px` viewports remain strictly `0px` overflow.
4. **Use measured `200ms cubic-bezier(0.22, 1, 0.36, 1)` motion**: Keep tables, rows, and tabs brisk and zero-bounce; reserve `.sup-realtime-ring` pulse exclusively for live Realtime sockets.
5. **Maintain crisp `#fcfcfc`/`#ffffff` Light Mode parity & clean-room geometry**: Ensure full contrast inversion in Light Mode with zero proprietary Supabase logos and zero Songti on CJK.
