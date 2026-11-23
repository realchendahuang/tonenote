# XP Luna Desktop — AI Coding Skill (`winxp-luna`)

Use this skill to build **early-2000s nostalgic desktop apps, two-pane file explorers, glossy dialog property sheets, Y2K instant messengers, and interactive OS control panels** rooted in **Windows XP Luna (2001)** and **Royale Noir / Zune** dark aesthetics under the clean-room identity **LunaDesk 2001** (露娜桌面 2001).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All desktop windows, beveled controls, Explorer task panes, and taskbars resolve cleanly across `:root` (Classic Luna Blue — Default) and `.dark` (Royale Noir / Zune Charcoal):

| Token                 | `:root` (Luna Light) | `.dark` (Royale Noir) | Role                                           |
| :-------------------- | :------------------- | :-------------------- | :--------------------------------------------- |
| `--wxp-bg`            | `#ece9d8`            | `#1e1f24`             | Warm beige dialog canvas / Zune charcoal       |
| `--wxp-bg-surface`    | `#f5f3e8`            | `#25272e`             | Toolbar strips, tab panes, status bars         |
| `--wxp-bg-elevated`   | `#ffffff`            | `#2b2d34`             | Document lists, cards, property frames         |
| `--wxp-ink`           | `#11141a`            | `#f3f4f6`             | Primary dialog headings and labels             |
| `--wxp-ink-secondary` | `#2f3542`            | `#cfd4de`             | Descriptions, file metadata, chat messages     |
| `--wxp-ink-muted`     | `#525968`            | `#9aa2b4`             | Secondary hints, timestamps, inactive labels   |
| `--wxp-cobalt`        | `#0053ee`            | `#4b8bff`             | Iconic Luna blue highlight & active focus      |
| `--wxp-cobalt-text`   | `#0044c2`            | `#7fb0ff`             | AA-calibrated cobalt text on surface           |
| `--wxp-green`         | `#3c9a3c`            | `#4ade80`             | Grassy Start pill & segmented progress fill    |
| `--wxp-orange`        | `#e59700`            | `#f59e0b`             | Beveled button hover glow & Zune accent        |
| `--wxp-orange-glow`   | `#f6b647`            | `#fbbf24`             | Inner 2px warm orange button hover outline     |
| `--wxp-crimson`       | `#d63220`            | `#f87171`             | Close caption button & validation alert border |
| `--wxp-crimson-text`  | `#a61e10`            | `#fca5a5`             | Accessible form error message ink              |
| `--wxp-radius-btn`    | `3px`                | `3px`                 | Crisp XP beveled push button radius            |
| `--wxp-dur-window`    | `240ms`              | `240ms`               | Window pop reveal (`--wxp-ease-shell`)         |

Typography: `--wxp-font-title` (`IBM Plex Sans` / `Trebuchet MS` + CJK sans), `--wxp-font-ui` (`IBM Plex Sans` / `Tahoma`), `--wxp-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.wxp-root`, `.wxp-window`, `.wxp-titlebar`, `.wxp-btn`, `.wxp-start-pill`, `.wxp-pane`, `.wxp-pane-card`, `.wxp-taskbar`, `.wxp-tray`, `.wxp-marquee-blocks`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<XpFlagMark>`, `<XpIcon>`, `<XpWindow>`, `<XpButton>`, `<XpInput>`, `<XpBadge>`, `<XpTaskPaneCard>`, `<XpProgressBar>`, `<XpTabs>`, `<XpToggle>`, `<XpLoader>`, `<XpTaskbar>`, `<XpBlissBackdrop>`.

1. **Default / Hover / Active**: Every `<XpButton>` uses `3px` radius (`--wxp-radius-btn`), subtle vertical linear gradient, and warm orange inner hover ring (`--wxp-orange-glow`).
2. **Focus-Visible**: Every interactive button, tab, switch, input, and collapsible card trigger uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wxp-orange)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<XpButton>` and `<XpInput>`.
4. **Loading**: Pass `loading` to `<XpButton>` (sets `aria-busy` and renders `<XpLoader size="xs" />`), or use `<XpProgressBar indeterminate />` for segmented block marquee progress. Honors `prefers-reduced-motion`.
5. **Error**: `<XpInput error="..." />` highlights the sunken field border in `var(--wxp-crimson)`, sets `aria-invalid={true}`, and displays a `role="alert"` message in `var(--wxp-crimson-text)`.
6. **Empty**: Inside explorer lists and filter views, render a recessed `--wxp-bg-elevated` empty notice with a one-click reset `<XpButton>` (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame content inside glossy XpWindow + collapsible Explorer XpTaskPaneCard
<XpWindow title="My Computer — LunaDesk 2001" statusLeft="6 objects">
  <XpTaskPaneCard title="System Tasks" defaultOpen>
    <XpButton variant="primary">View System Info</XpButton>
  </XpTaskPaneCard>
</XpWindow>

// DON'T: Strip away glossy titlebars/bevels or embed trademarked OS logos
<div className="rounded-2xl bg-slate-100 shadow-none">
  <button className="rounded-full bg-blue-500">Flat Generic Pill</button>
</div>
```

- **Do** preserve the warm beige `#ece9d8` canvas in light mode and Zune charcoal `#1e1f24` with `#f59e0b` warm orange accents in dark mode.
- **Don't** use raw bright yellow/orange text on `#ece9d8` (always use `--wxp-orange-text` or `--wxp-cobalt-text`) or flatten 3px beveled buttons into borderless ghost pills.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="wxp-root min-h-full w-full overflow-x-hidden">`.
- Load `IBM Plex Sans`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Add `min-w-0` to every grid and flex child inside `<XpWindow>` and `<XpTaskbar>` so multi-column Explorer panes collapse cleanly at `390px` with zero horizontal overflow.
- Validate logon credentials before unlocking desktop state (see `examples/auth-and-settings.tsx` username, `LUNA-*` product key, and password length validation).
