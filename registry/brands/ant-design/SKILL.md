# Ant Design 5 — AI Coding Skill (`ant-design`)

Use this skill when building enterprise middle-platform consoles, CRUD ProTables, multi-step release wizards, or dynamically themed admin workspaces grounded in **Ant Design 5.x**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Seed → Map → Alias token architecture, 4 flagship Seed presets (`#1677ff`, `#722ed1`, `#52c41a`, `#fa541c`), Default vs Compact density algorithms, `#f5f5f5`/`#ffffff` (`#141414`/`#1f1f1f` dark) 8px card hierarchy, and live-measured `cubic-bezier(0.645, 0.045, 0.355, 1)` motion grammar.
2. `tokens.css` — All `--ant-*` neutral, semantic, `[data-ant-seed="blue|purple|green|orange"]` light & `.dark` (`color-scheme: dark`) scopes, `[data-ant-density="compact"]` overrides, `.ant-card`, `.ant-input`, `.ant-drawer-enter`, and `.ant-status-processing`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Seed Token engine, Compact toggle, validation states, Motion Lab | `primitives.tsx` | `<AntThemeScope>`, `<AntSeedToolbar>` (4 Seed colors + Default/Compact toggle), `<AntButton>`, `<AntSteps>`, `<AntInputField>` (`success`/`warning`/`error`), `<AntAlert>`, `<AntStatusDot>`, `<AntDrawer>`, `0.645` Motion Lab |
| Enterprise platform portal with live Seed & Density switcher | `examples/landing.tsx` | `64px` navbar, Seed Token live preview hero, derived token matrix, `8px` capability cards over `#f5f5f5`/`#141414` canvas |
| High-density ProTable with batch filters, status dots & Drawer editor | `examples/workspace.tsx` | Multi-filter query bar, batch selection alert bar, animated `Processing` & semantic Status Dots, working Pagination, right-docked Slide-over `<AntDrawer>` live row editor |
| Multi-step release wizard, form validation & Notification center | `examples/content-or-chat.tsx` | Interactive 4-step `<AntSteps>` wizard, live `success`/`warning`/`error` form fields, Alert stack & interactive Notification dispatcher |
| Enterprise tabbed login & ConfigProvider theme settings | `examples/auth-and-settings.tsx` | Account/OTP tabbed sign-in with validation feedback, Seed & Compact algorithm settings console, RBAC switches & alert rules |

---

## Step 3: Non-Negotiable Ant Design 5 Execution Rules

1. **Drive every interactive accent from CSS variables** (`--ant-primary`, `--ant-primary-text`, `--ant-primary-bg`, `--ant-primary-border`) inside `<AntThemeScope>` so switching among `#1677ff`, `#722ed1`, `#52c41a`, and `#fa541c` cascades instantaneously across the entire scene.
2. **Honor Default vs Compact density everywhere**: bind button height (`var(--ant-control-h)`), card padding (`var(--ant-card-pad)`), and table cell spacing (`var(--ant-cell-py)`) to density variables.
3. **Preserve WCAG AA (`>= 4.5:1`) contrast across all 4 Seed presets in Light & Dark**: display raw Seed hexes in swatches/status dots while applying calibrated derived action/text tokens to text and buttons.
4. **Use `cubic-bezier(0.645, 0.045, 0.355, 1)`** for primary transitions (`200ms`), `motionEaseOutCirc` (`300ms`) for slide-over Drawers, and `motionEaseOutBack` for Notification cards.
5. **Keep all visuals clean-room**: use `<AntPrismMark>` (zero Ant Group trademarks) and modern system/Inter/Noto Sans SC sans-serif typography (zero Songti on CJK).
