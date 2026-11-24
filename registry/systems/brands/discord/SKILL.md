# Discord Mana Community & Voice System — Executable AI Skill (`discord`)

Use this skill when building multi-column community servers, real-time text & voice workspaces, forum/stage layouts, or user presence/audio panels grounded in **Discord's 2025 Desktop Refresh & Mana Design System**.

---

## 1. Choose Mana Theme Mode First

| Theme Class                            | Rail (`L0`) | Sidebar (`L1`) | Chat (`L2`) | Composer (`L3`) | Best Fit                                    |
| :------------------------------------- | :---------- | :------------- | :---------- | :-------------- | :------------------------------------------ |
| **Dark (`.dark` / `.dsc-theme-dark`)** | `#121214`   | `#16161a`      | `#1a1a1e`   | `#222327`       | Default 2025 desktop experience             |
| **Ash (`.dsc-theme-ash`)**             | `#1e1f22`   | `#2b2d31`      | `#313338`   | `#383a40`       | Classic mid-slate Discord familiarity       |
| **Onyx (`.dsc-theme-onyx`)**           | `#040405`   | `#070709`      | `#0c0c0f`   | `#141418`       | OLED / ultra-dark low-glare environments    |
| **Light (`:root`)**                    | `#e3e5e8`   | `#f2f3f5`      | `#ffffff`   | `#ebedef`       | Daylight / accessibility high-contrast mode |

---

## 2. Verified Token Cheat-Sheet (`tokens.css`)

All custom properties below exist verbatim in `tokens.css`:

| Category            | Exact Variable Names                                                                                                                | Dark Values (`.dark`)                                 | Light Values (`:root`)                                |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------- | :---------------------------------------------------- |
| **4-Tier Surfaces** | `--dsc-bg-rail`, `--dsc-bg-sidebar`, `--dsc-bg-chat`, `--dsc-bg-composer`, `--dsc-bg-popout`                                        | `#121214`, `#16161a`, `#1a1a1e`, `#222327`, `#111214` | `#e3e5e8`, `#f2f3f5`, `#ffffff`, `#ebedef`, `#ffffff` |
| **Ink**             | `--dsc-ink`, `--dsc-ink-secondary`, `--dsc-ink-muted`, `--dsc-ink-subtle`                                                           | `#f2f3f5`, `#dbdee1`, `#a3aab4`, `#949ba4`            | `#060607`, `#2e3035`, `#4e5058`, `#5c5e66`            |
| **Brand Blurple**   | `--dsc-blurple`, `--dsc-blurple-hover`, `--dsc-blurple-text`, `--dsc-blurple-soft`, `--dsc-blurple-border`                          | `#5865f2`, `#4752c4`, `#c0c6ff`                       | `#5865f2`, `#4752c4`, `#3240d6`                       |
| **Voice & Status**  | `--dsc-green-ring`, `--dsc-green-btn`, `--dsc-green-text`, `--dsc-red`, `--dsc-red-text`, `--dsc-amber-dot`                         | `#23a55a`, `#248046`, `#43d17a`, `#da373c`, `#ffb0b0` | `#23a55a`, `#248046`, `#15703a`, `#da373c`, `#c2282d` |
| **Role Pills**      | `--dsc-role-admin`, `--dsc-role-maintainer`, `--dsc-role-mod`, `--dsc-role-boost`                                                   | `#ffb0b0`, `#c0c6ff`, `#43d17a`, `#f9a8d4`            | `#b91c1c`, `#3240d6`, `#15703a`, `#be185d`            |
| **Typography**      | `--dsc-font-display` (`Bricolage Grotesque`), `--dsc-font-sans` (`Plus Jakarta Sans`/`Inter`), `--dsc-font-mono` (`JetBrains Mono`) | Same stacks across all modes                          | Same stacks across all modes                          |

---

## 3. Core Primitives & Required Boundary States (`primitives.tsx`)

| Primitive                                                                               | Props / Variants                                                                                                                     | Mandatory Boundary States                                                                                                                         |
| :-------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DiscordButton`                                                                         | `variant="blurple" \| "positive" \| "danger" \| "secondary" \| "white" \| "ghost"`, `size="xs" \| "sm" \| "md"`, `loading?: boolean` | `hover` brightness/bg, `active` `scale(0.97)`, `focus-visible` 2px `--dsc-blurple` ring, `disabled` `opacity-45`, `loading` spinner + `aria-busy` |
| `DiscordSpinner` / `DiscordSkeleton`                                                    | `size="xs" \| "sm" \| "md"` / layout classes                                                                                         | Reduced-motion safe loaders for channel history fetches, voice connects, and auth submit                                                          |
| `DiscordServerTile`                                                                     | `active`, `unread`, `badgeCount`                                                                                                     | Circle (`24px`) → squircle (`14px`) morph + left unread/active indicator pill + `focus-visible`                                                   |
| `DiscordAvatar`                                                                         | `presence="online" \| "idle" \| "dnd" \| "offline"`, `speaking?: boolean`                                                            | `#23a55a` `.dsc-speaking-ring` dual-ring halo + presence dot cut-out                                                                              |
| `DiscordReactionChip` / `DiscordRolePill` / `DiscordSwitch` / `DiscordSegmentedControl` | `aria-pressed`, `role="switch"`, `role="tablist"`                                                                                    | Tactile reaction pop, AA-calibrated role tokens, keyboard `focus-visible` rings                                                                   |

### Progressive Reference Lookup

- `examples/landing.tsx` — Indigo-Blurple aurora hero, `Bricolage Grotesque` display headlines, embedded live Chat/Voice/Stage preview.
- `examples/workspace.tsx` — Multi-column Mana community shell, server rail, channels, reactions, hover bar, persistent Voice Connected Dock.
- `examples/content-or-chat.tsx` — Filterable Forum discussions, live Stage speakers banner, nested thread composer.
- `examples/auth-and-settings.tsx` — Profile card + live mic speaking-ring tester + validated Email/Password & QR login card.

---

## 4. Brand-Specific Do / Don't Anti-Patterns

- **DO** use Mana 4-tier luminance stepping (`--dsc-bg-rail` → `--dsc-bg-sidebar` → `--dsc-bg-chat` → `--dsc-bg-composer`) instead of slapping heavy drop shadows around every column.
- **DON'T** hardcode legacy `#313338` directly in TSX components — always reference `var(--dsc-bg-chat)` so `Light` / `Dark` / `Ash` / `Onyx` switch seamlessly.
- **DO** use `--dsc-green-btn` (`#248046`) for solid white-text green buttons and reserve `#23a55a` (`--dsc-green-ring`) strictly for speaking rings and presence dots.
- **DON'T** put `#ffffff` text on `#23a55a` (`3.1:1` fails WCAG AA) or put CSS hex codes/WCAG jargon into end-user chat messages.
- **DO** separate Display (`--dsc-font-display` `.dsc-display-type`) from chat stream copy (`--dsc-font-sans` `.dsc-root-type`).

---

## 5. Host-App Integration Checklist

1. Import `tokens.css` and load `Bricolage Grotesque`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json` `fontImportUrls`.
2. Apply `.dsc-root-type` + `.dark` (or optional `.dsc-theme-ash` / `.dsc-theme-onyx` modifier on `.dark`) on the root workspace container.
3. Collapse multi-column server/channel drawers gracefully on `< 768px` with `min-w-0` on every flex/grid child and `overflow-x-clip` on outer shells.
4. Keep icons calibrated at `1.85px` stroke via `<DiscordIcon>`, and never embed proprietary Clyde mascots or binary fonts.
