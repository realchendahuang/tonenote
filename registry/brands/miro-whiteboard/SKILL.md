# Miro Whiteboard Canvas Grammar — AI Coding Skill (`miro-whiteboard`)

Use this skill to build multiplayer infinite whiteboards, agile retrospective workspaces, workshop template galleries, async sticky-note critique streams, and facilitator access portals grounded in **BoardSpark Canvas** (`《板火协作白板》`, inspired by `miro.com`, `miro.com/online-whiteboard/`, and `miro.com/templates/`): crisp dot-grid whiteboard canvas (`#f5f6f8` Light / `#131620` Dark) overlaid with `20px` radial dots (`--mro-canvas-dot`), floating rounded toolbars (`#ffffff` / `#1b2030`), signature **Sticky-Note Sun Yellow** (`#ffd02f` with `#111111` ink = `12.87:1` AAA), **Workshop Cobalt** primary actions (`#2d4fe8` Light AA / `#7b98ff` Dark AA), four AA-calibrated sticky-note tones (Sun Yellow, Mint Sage, Coral Rose, Sky Ice), directional collaborator cursor pills, and interactive monospace voting timers.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before building any screen. Bind every dot-grid surface, floating toolbar, sticky-note card, collaborator cursor pill, voting timer, and form control strictly to `--mro-*` tokens so Daylight Whiteboard (`:root`, default) and Studio-Night Dark (`.dark`, extrapolated) polarities maintain >= `4.5:1` WCAG 2.1 AA contrast:

| Role                        | CSS Token (`tokens.css`)                                                             | Light (`:root`, Default)            | Dark (`.dark`, Studio Night)      |
| :-------------------------- | :----------------------------------------------------------------------------------- | :---------------------------------- | :-------------------------------- |
| Dot-Grid Canvas & Dots      | `--mro-bg` / `--mro-canvas-dot`                                                      | `#f5f6f8` / `#cbd1df`               | `#131620` / `#2c344d`             |
| Floating Toolbars & Cards   | `--mro-surface` / `--mro-surface-card`                                               | `#ffffff` / `#ffffff`               | `#1b2030` / `#1b2030`             |
| Elevated / Hover / Inset    | `--mro-surface-elevated` / `--mro-surface-hover` / `--mro-surface-inset`             | `#eef0f6` / `#e2e6f0` / `#fafbfd`   | `#242b40` / `#2e3650` / `#0e111a` |
| Whiteboard Ink Hierarchy    | `--mro-ink` / `--mro-ink-secondary` / `--mro-ink-muted`                              | `#111625` / `#353d52` / `#4c556a`   | `#f3f5fb` / `#cfd6e8` / `#a7b1cc` |
| Workshop Cobalt Primary     | `--mro-primary` / `--mro-primary-hover` / `--mro-ink-on-primary`                     | `#2d4fe8` / `#223ec2` / `#ffffff`   | `#7b98ff` / `#96aeff` / `#0a1024` |
| Signature Sun Yellow Action | `--mro-sun` / `--mro-sun-hover` / `--mro-ink-on-sun`                                 | `#ffd02f` / `#f2bf14` / `#111111`   | `#ffd02f` / `#ffe066` / `#111111` |
| Sticky: Sun Yellow          | `--mro-sticky-sun-bg` / `--mro-sticky-sun-ink` / `--mro-sticky-sun-meta`             | `#ffd02f` / `#111111` / `#3d2e00`   | `#3b300d` / `#ffefb8` / `#e8cc78` |
| Sticky: Mint Sage           | `--mro-sticky-mint-bg` / `--mro-sticky-mint-ink` / `--mro-sticky-mint-meta`          | `#c6f3dc` / `#0c2e1e` / `#1a4d35`   | `#133528` / `#cff7e6` / `#96dec0` |
| Sticky: Coral Rose          | `--mro-sticky-coral-bg` / `--mro-sticky-coral-ink` / `--mro-sticky-coral-meta`       | `#ffd4dc` / `#3d0c17` / `#6e1a2d`   | `#3d1822` / `#ffd8e0` / `#f5a6b8` |
| Sticky: Sky Ice             | `--mro-sticky-sky-bg` / `--mro-sticky-sky-ink` / `--mro-sticky-sky-meta`             | `#cfe3ff` / `#0b2447` / `#1b4075`   | `#142a47` / `#d4e6ff` / `#9fc5fa` |
| Collaborator Cursor Pills   | `--mro-cursor-violet` / `--mro-cursor-teal` / `--mro-cursor-coral`                   | `#6d28d9` / `#0f766e` / `#c81e4b`   | `#c09cff` / `#5eead4` / `#ff8da6` |
| Borders & Connectors        | `--mro-border` / `--mro-border-strong` / `--mro-connector`                           | `#dce0ea` / `#9ca5ba` / `#667085`   | `#2a3147` / `#535f82` / `#8e9ab8` |
| Workshop Geometry           | `--mro-radius-sticky` (`4px`), `--mro-radius-sm` (`8px`), `--mro-radius-md` (`12px`) | `4px` stickies, `12px` toolbars     | same                              |
| Typography Stacks           | `--mro-font-display` / `--mro-font-sans` / `--mro-font-mono`                         | `Plus Jakarta Sans` + `Inter` + CJK | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                     | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                                                                                            |
| :--------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dot-grid canvas, toolbars, stickies, cursors, timers | `primitives.tsx`                 | `<BoardSparkMark>`, `<MroFloatingToolbar>`, `<MroButton>` (`default`, `primary`, `sun`, `ghost`, `danger`, `loading`), `<MroBadge>`, `<MroStickyNote>` (`sun`, `mint`, `coral`, `sky` + live dot voting), `<MroCursorPill>`, `<MroVotingTimer>` (`start/pause/reset`), `<MroInput error>`, `<MroSwitch>`, `<MroAlert>`, `<MroSkeleton>`                          |
| Whiteboard marketing hero & template library         | `examples/landing.tsx`           | Dot-grid hero canvas with live interactive mini retro stickies, animated collaborator cursors, filterable workshop template gallery (`Agile Retro`, `Journey Map`, `System Diagram`, `Brainstorm`), and one-click board launcher                                                                                                                                 |
| Signature multiplayer dot-grid retro canvas          | `examples/workspace.tsx`         | Full dot-grid whiteboard featuring floating left tool rail (`Select`, `Sticky`, `Frame`, `Connector`, `Vote`), live start/pause/reset monospace voting timer, multiplayer cursor pills, three agile retro lanes (`Went Well` / `Friction` / `Next Sprint`), 4-tone sticky note creator, live dot voting, zoom stepper, search/lane filter, and empty-state reset |
| Async board comments & facilitator synthesis         | `examples/content-or-chat.tsx`   | Sticky-pinned discussion threads with tone filter chips, resolve/reopen status toggles, inline reply composer, top-voted insight cluster summary, and responsive `overflow-x-auto` sprint action-item ledger                                                                                                                                                     |
| Facilitator guest pass & canvas preferences          | `examples/auth-and-settings.tsx` | Validated facilitator email & board invite-code form (`aria-invalid` + `role="alert"`), snap-to-dot-grid / cursor-presence / anonymous-voting switches, default sticky-note tone picker, and `overflow-x-auto` workspace permission matrix                                                                                                                       |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every floating toolbar button, sticky dot-vote chip, timer control, retro lane filter, switch, and text input MUST apply `.mro-focus` (`--mro-shadow-focus`: `2px` background cutout + `4px` Workshop Cobalt ring) so keyboard facilitators move across dense boards without shifting frame alignment.
2. **Loading & Async Board Sync**: Use `<MroButton loading>` (rendering `<MroSpinner>`) during board invite validation, template duplication, or retro Markdown exports, and `<MroSkeleton>` while hydrating remote sticky clusters.
3. **Inline Validation Errors**: Invalid facilitator emails or malformed board invite codes (`BSK-XXXX-XX`) MUST apply `.mro-input-error`, `aria-invalid="true"`, and a `role="alert"` message inked in `--mro-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`; when canvas search or sticky-tone filtering yields zero notes, show a clean dot-grid empty frame with a one-click Reset Canvas Filters button.
5. **Reduced Motion**: Collapse `.mro-ctrl`, `.mro-input-shell`, `.mro-sticky-card`, `.mro-sticky-pop`, `.mro-cursor-drift`, `.mro-timer-dot`, `.mro-spinner`, and `.mro-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`, and disable the `-2px` sticky hover lift.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** mount workshop screens on `.mro-dot-grid`, float toolbars on `--mro-surface` with `--mro-shadow-toolbar`, and pair every sticky note or cobalt CTA with its dedicated ink token (`--mro-ink-on-sun` / `--mro-ink-on-primary` / `--mro-sticky-*-ink`):
  ```tsx
  <div className="mro-dot-grid overflow-x-hidden p-4">
    <MroFloatingToolbar>
      <MroButton variant="sun" size="sm">
        Add Sticky
      </MroButton>
      <MroButton variant="primary" size="sm">
        Share Board
      </MroButton>
    </MroFloatingToolbar>
    <MroStickyNote
      tone="sun"
      author="Lin"
      votes={7}
      onVote={() => {}}
      body="Zero-lag dot voting kept sprint retro under 20 minutes."
    />
  </div>
  ```
- **DON'T** put white text on Sun Yellow (`#ffd02f` = `1.47:1` catastrophic WCAG fail!) or white text on Dark Workshop Cobalt (`#7b98ff` = `2.70:1` WCAG fail!), and never hardcode `bg-white` or `text-black` in scene components:
  ```tsx
  {
    /* BAD: fails WCAG AA catastrophically and breaks Dark mode polarity */
  }
  <div className="bg-white">
    <button className="bg-[#ffd02f] text-white">Add Sticky</button>
    <button className="bg-[#7b98ff] text-white">Share</button>
  </div>;
  ```
  Always use `--mro-sun` + `--mro-ink-on-sun` (`12.87:1` AAA) and `--mro-primary` + `--mro-ink-on-primary` (`6.19:1` Light / `6.99:1` Dark).
- **DO** render voting timers (`04:30`), zoom readouts (`100%`), and dot-vote totals in `--mro-font-mono` with `.mro-tabular`, and wrap every action-item or seat-permission table in `overflow-x-auto`.
- **DON'T** include Miro wordmarks, logos, or proprietary assets — keep all UI copy and sample boards inside clean-room **BoardSpark Canvas** (`《板火协作白板》`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's real-time CRDT/WebSocket canvas engine, board routing, and authentication layer.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json` (never `@import url(...)` inside `tokens.css`).
- Verify both Light (`:root`, default) and Studio-Night Dark (`.dark`) polarities, all 4 sticky-note tones, `390px` narrow-viewport safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), and `prefers-reduced-motion` behavior before release.
