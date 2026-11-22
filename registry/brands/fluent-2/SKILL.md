# Microsoft Fluent 2 Cross-Platform System — AI Coding Skill (`fluent-2`)

Use this skill when building cross-platform desktop/web productivity suites, Windows-class settings panels, collaborative document workspaces, and atmospheric material interfaces grounded in **Microsoft Fluent 2** (`Mica` cloud canvas, `Acrylic` frosted flyouts, `#0f6cbd` Communication Blue, `Shadow2`–`Shadow64`, `4px/8px/12px` radii, and Fast-Out/Slow-In motion).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Mica vs. Acrylic material separation, Communication Blue Light/Dark WCAG contrast split (`#0f6cbd` vs `#115ea3` fill / `#479ef5` fg), `Shadow2`–`Shadow64` dual-layer elevation ramp, Presence badge semantics, and Anti-Slop redlines.
2. `tokens.css` — All `--fl2-*` Light & Dark tokens, `.fl2-mica-canvas`, `.fl2-acrylic`, `.fl2-reveal-card`, `.fl2-input-shell`, `.fl2-control`, and `.fl2-flyout-enter`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Shadow2–64 elevation ladder, Mica/Acrylic material lab, Reveal cards, Compound Buttons, Presence badges, Pivot tabs, Motion lab | `primitives.tsx` | `<FluentRevealCard>`, `<FluentButton>`, `<FluentCompoundButton>`, `<FluentPresenceBadge>`, `<FluentPersona>`, `<FluentPivot>`, `<FluentRibbonBar>`, `<FluentSwitch>`, `<FluentIcon>` (`1.5px`), 4-track Fast-Out/Slow-In Motion Lab |
| Cross-platform showcase hero with interactive Mica vs Acrylic material switcher | `examples/landing.tsx` | Live Mica/Acrylic material stage with cloud-tint preset switcher, Compound Button row, Reveal-border Bento cards, elevation inspector |
| Desktop productivity suite with Command Ribbon, Navigation Pane & Presence switcher | `examples/workspace.tsx` | Multi-tab `<FluentRibbonBar>`, Navigation Pane with vertical `3px` Brand Blue indicator, interactive Presence status dropdown (`Available / Busy / Away / DND`), Pivot file views |
| Collaborative document with live Presence avatars & Acrylic AI Copilot side pane | `examples/content-or-chat.tsx` | Paper sheet on Mica canvas, inline collaborator Presence badges, Revision/Comments Pivot tabs, interactive frosted `.fl2-acrylic` AI Copilot pane that inserts drafted text live |
| Windows/cross-platform sync settings & Acrylic work account sign-in | `examples/auth-and-settings.tsx` | Grouped `8px` settings cards on Mica backdrop, expandable sync rows, connected device health, Pivot view toggle to `Shadow28` Acrylic Passkey/Work Sign-In dialog |

---

## Step 3: Non-Negotiable Fluent 2 Execution Rules

1. **Respect Mica vs. Acrylic discipline**: Ground full-window canvases in `.fl2-mica-canvas` (`#f3f3f3` Light / `#202020` Dark), place primary content in crisp opaque `.fl2-card` layers (`#ffffff` / `#292929`), and apply `.fl2-acrylic` strictly to transient overlays, Copilot panes, and dialogs.
2. **Maintain exact `4px / 8px / 12px` geometry**: Controls and ribbon buttons use `4px` (`--fl2-radius-md`), cards use `8px` (`--fl2-radius-lg`), and floating dialogs/popovers use `12px` (`--fl2-radius-xl`).
3. **Preserve Light & Dark WCAG contrast**: Use `--fl2-brand` (`#0f6cbd` Light / `#115ea3` Dark) with `#ffffff` ink for filled primary buttons, and `--fl2-brand-fg` (`#0f6cbd` Light / `#479ef5` Dark) for text links, active icons, and Pivot underline bars.
4. **Use official Presence badges & `1.5px` icons**: Pair `<FluentPersona>` with authentic SVG `<FluentPresenceBadge>` states (`available`, `busy`, `away`, `dnd`, `offline`) and `<FluentIcon>` (`strokeWidth={1.5}`).
5. **Keep motion Fast-Out / Slow-In & assets clean-room**: Apply `cubic-bezier(0.33, 0, 0.67, 1)` (`100ms`) for states and `cubic-bezier(0.1, 0.9, 0.2, 1)` (`200ms–300ms`) for entrances; never use proprietary Microsoft/Windows logos or Songti CJK fonts.
