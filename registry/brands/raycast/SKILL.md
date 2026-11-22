# Raycast Obsidian Launcher Craft — AI Coding Skill (`raycast`)

Use this skill when building ultra-fast macOS-style command launchers, fuzzy-searchable palettes, extension marketplaces, AI quick-ask overlays, and keyboard-first developer tools grounded in **Raycast's** obsidian glass aesthetic (`#0a0a0d`, Coral-Crimson `#ff6363` / `#e5484d` ambient glow, frosted `blur(20px)` windows, and sculpted keycaps).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Obsidian surface ladder (`#0a0a0d` → `#111216` → `#17181d` → `#202229`), Coral-Crimson ambient glow & WCAG AA crimson tokens, frosted glass border rules, `Inter` + `JetBrains Mono` stacks, `1.65px` iconography, and `80ms/140ms/180ms` motion specs.
2. `tokens.css` — All `--ray-*` Dark + Light tokens, `.ray-launcher-shell`, `.ray-popover`, `.ray-ambient-hero`, `.ray-surface-card`, `.ray-kbd`, `.ray-row`, `.ray-micro`, and `@keyframes ray-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Frosted glass material lab, Coral glow controls, sculpted keycaps, squircle extension tiles, motion tracks | `primitives.tsx` | `<RaycastButton>` (`metal` / `crimson` / `glass` / `ghost`), `<RaycastKbd>`, `<RaycastShortcut>`, `<RaycastAppIcon>`, `<RaycastTag>`, `<RaycastSwitch>`, `<RaycastSegmentedControl>`, live blur/glow lab & 4-track motion lab |
| Product landing page with Coral-Crimson ambient glow, luminous `#e6e6e6` metal CTA & live hero launcher | `examples/landing.tsx` | `.ray-ambient-hero` radial crimson glow, measured `#e6e6e6` CTA with outer glow shadow, interactive embedded fuzzy-search command bar, extension & window-snap Bento grid |
| Full interactive Command Launcher + `⌘K` Action Panel popover + Extension Store grid | `examples/workspace.tsx` | Frosted `.ray-launcher-shell`, live fuzzy command search, category pills, anchored `.ray-popover` `⌘K` Action Panel with real pinning/copy actions, and installable Extension Store grid |
| Floating AI Quick-Ask overlay with model switcher, context chips & instant code paste | `examples/content-or-chat.tsx` | Translucent floating Quick-Ask modal, model/context pills, clickable prompt presets, interactive reply stream, and one-click `⇧⌘C` code copy / `↵` paste actions |
| macOS Hotkey Preferences, extension alias toggles & encrypted Cloud Sync sign-in | `examples/auth-and-settings.tsx` | Interactive hotkey trigger selector (`⌘ Space` / `⌥ Space`), translucency & compact controls, extension alias enable/disable table, and frosted Cloud Sync login card |

---

## Step 3: Non-Negotiable Raycast Execution Rules

1. **Frame every floating launcher with frosted glass + `1px` crisp rim**: Use `.ray-launcher-shell` (`backdrop-filter: blur(20px) saturate(160%)`, `1px solid var(--ray-border)`) and `.ray-popover` for `⌘K` Action Panels — never plain opaque boxes.
2. **Deploy Coral-Crimson (`#ff6363` / `#e5484d`) as atmospheric punctuation with AA discipline**: Use `.ray-ambient-hero` / `.ray-ambient-panel` for ambient glow, `--ray-crimson` for Dark text highlights (`6.1:1`) and Light AA text (`#c82832`, `5.5:1`), and `--ray-crimson-solid` (`#c92a35`) for solid white-on-crimson controls.
3. **Keep Keyboard Shortcuts tactile & scannable**: Pair every primary row and footer action with `<RaycastKbd>` / `<RaycastShortcut>` in `JetBrains Mono` (`tabular-nums`), and keep row focus changes at `80ms`.
4. **Preserve Light Mode parity & `390px` mobile zero-overflow**: Every grid/flex child MUST carry `min-w-0`, every icon+text control MUST use `inline-flex items-center gap-1.5`, and Light Mode MUST invert cleanly to frosted white glass over `#f5f5f8`.
5. **Clean-room assets only**: Use `<RaycastPrismMark>` and `<RaycastAppIcon>` with zero proprietary Raycast logos, zero binary fonts, and zero Songti on CJK.
