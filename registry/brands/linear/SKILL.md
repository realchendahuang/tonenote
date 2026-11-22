# Linear Dark-First Engineering Craft — AI Coding Skill (`linear`)

Use this skill when building ultra-crisp, keyboard-first developer tools, issue trackers, changelogs, and dark-first SaaS surfaces grounded in **Linear's** live obsidian aesthetic (`#08090a`, stepped translucent panels, `1px` hairlines, top-edge specular highlights, and `140ms` micro-motion).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Obsidian stepped surface ladder (`#08090a` → `#0f1011` → `#141516` → `#191a1b`), top-edge specular highlight rules, `Inter (cv01, ss03)` optical weights, `1.5px` surgical iconography, `0ms/140ms` micro-motion rules, and Anti-Slop redlines.
2. `tokens.css` — All `--lin-*` Dark + accessible Light tokens, `.lin-edge-card`, `.lin-light-beam`, `.lin-kbd`, `.lin-cmd-panel`, `.lin-row-hover`, `.lin-micro`, and `@keyframes lin-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Obsidian surface ladder, `1px` specular elevation, `1.5px` icons, issue status/priority SVGs, `140ms` motion lab | `primitives.tsx` | `<LinearButton>` (`chalk` / `indigo` / `surface` / `ghost`), `<LinearStatusIcon>`, `<LinearPriorityIcon>`, `<LinearKbd>`, `<LinearTag>`, `<LinearSwitch>`, `<LinearSegmentedControl>`, 4-track `140ms` Micro-Motion Lab |
| Product landing hero with ambient light-beam, Chalk CTAs & specular Bento grid | `examples/landing.tsx` | `backdrop-filter: blur(20px)` top bar, `.lin-light-beam` hero, `#e5e5e6` Chalk primary CTA, live interactive issue mini-stage, `.lin-edge-card` velocity & `⌘K` Bento cards |
| Full keyboard-first issue tracker with real `⌘K` Command Palette & live status cycling | `examples/workspace.tsx` | Compact sidebar, inline Status & Priority filters, real interactive `⌘K` Command Palette modal (`.lin-cmd-panel`), clickable `<LinearStatusIcon>` cycling, zero-latency `.lin-row-hover` rows |
| Product Changelog feed & Engineering Project Spec / Cycle updates | `examples/content-or-chat.tsx` | Chronological release timeline (`tabular-nums`), hairline diff/metric cards, project milestone progress bar (`#5e6ad2`), live status update composer |
| Workspace preferences, interactive keyboard shortcut tester & minimal obsidian sign-in | `examples/auth-and-settings.tsx` | Stepped obsidian setting cards, clickable shortcut keymap tester (`⌘K`, `C`, `L`, `Shift+P`), surgical `34×18` toggles, centered specular sign-in card |

---

## Step 3: Non-Negotiable Linear Execution Rules

1. **Elevate with stepped surfaces + `1px` specular edges, never blurred dark shadows**: Apply `.lin-edge-card` (`border: 1px solid var(--lin-border)` + `inset 0 1px 0 var(--lin-specular-top)`) on resting cards, reserving `--lin-menu-shadow` solely for floating `⌘K` overlays.
2. **Ration Linear Indigo (`#5e6ad2` / `#7170ff`)**: Keep 90%+ of the interface cool neutral obsidian (`#08090a`–`#191a1b`) and chalk (`#f7f8f8` / `#8a8f98`); let indigo highlight focus rings, completed states, and primary app actions.
3. **Keep Motion Surgical (`0ms` in / `140ms` out)**: Never bounce rows, lists, or command menus. Use `.lin-row-hover` and `.lin-micro` (`140ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`).
4. **Enable Inter optical features & `1.5px` strokes**: Apply `.lin-root-type` (`font-feature-settings: "cv01", "ss03"`) and `<LinearIcon>` (`strokeWidth={1.5}`) everywhere, with `JetBrains Mono` + `tabular-nums` on IDs and keycaps.
5. **Maintain crisp Light Mode parity & clean-room assets**: Ensure every screen flips cleanly to `#ffffff` / `#f7f8f8`, with zero proprietary Linear logos and zero Songti on CJK.
