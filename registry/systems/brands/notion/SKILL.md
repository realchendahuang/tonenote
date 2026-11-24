# Notion Tatami Workspace — AI Coding Skill (`notion`)

Use this skill when crafting interfaces in Notion's **crisp paper, warm stone, 1px hairline, 1.75px compact iconography, and zero-bounce utilitarian motion** aesthetic (`notion.com`, `notion.com/pricing`, and Notion Workspace).

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Read `DESIGN.md` and `tokens.css` first. Always route colors, shadows, and typography through these verified `--notion-*` tokens:

| Role                      | CSS Token                                                           | Light Value                                | Dark Value                                          |
| :------------------------ | :------------------------------------------------------------------ | :----------------------------------------- | :-------------------------------------------------- |
| Main Document Canvas      | `--notion-bg`                                                       | `#ffffff`                                  | `#191919`                                           |
| Marketing / App Sidebar   | `--notion-bg-sidebar` / `--notion-bg-sidebar-app`                   | `#f9f9f8` (`notion.com`) / `#f7f6f3` (App) | `#202020`                                           |
| Recessed Card / Hover     | `--notion-bg-recessed` / `--notion-bg-hover`                        | `#f6f5f4` / `rgba(55,53,47,0.05)`          | `#222221` / `rgba(255,255,255,0.06)`                |
| Primary & Muted Ink       | `--notion-ink` / `--notion-ink-muted`                               | `#37352f` / `#78736f`                      | `#e6e6e6` / `#8a8884`                               |
| Hairline & Strong Border  | `--notion-border` / `--notion-border-strong`                        | `rgba(55,53,47,0.09)` / `#dfdcd9`          | `rgba(255,255,255,0.09)` / `rgba(255,255,255,0.16)` |
| Product / App Action Blue | `--notion-blue-600` / `--notion-app-blue`                           | `#0075de` / `#2383e2`                      | `#0075de` / `#2383e2`                               |
| Error Ink & Tint          | `--notion-red-ink` / `--notion-red-bg`                              | `#e32d14` / `#fef3f1`                      | `#ff8b7c` / `rgba(227,45,20,0.18)`                  |
| 3-Font Page Switcher      | `--notion-font-sans` / `--notion-font-serif` / `--notion-font-mono` | `Inter` / `Newsreader` / `JetBrains Mono`  | Same (CJK stays modern sans)                        |

---

## Step 2: Progressive Few-Shot Lookup

| When the user asks you to build...                                            | Reference file                   | Key patterns to adopt                                                                                                                                                                                                                                              |
| :---------------------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reusable buttons, inputs, tags, callouts, toggles, to-dos, switches, stickers | `primitives.tsx`                 | `NotionButton` (`blue`/`soft-blue`/`ink-pill`/`outline`/`ghost` + `loading`), `NotionInput` (`error` + `aria-invalid`), `NotionTag` (10 Tatami hues incl. Brown), `NotionInlineStatusPill`, `NotionCallout`, `NotionToggleBlock`, `NotionTodoItem`, `NotionSwitch` |
| Marketing landing, template showcase, dual-cluster pricing                    | `examples/landing.tsx`           | Tight `600`-weight display hero with inline status pill, active `#ffffff` (`1px #dfdcd9`) vs recessed `#f6f5f4` template tabs, dual-cluster Essentials vs AI Workspace pricing                                                                                     |
| Nested page tree, ⌘K Quick Find, multi-view database                          | `examples/workspace.tsx`         | Collapsible warm-stone sidebar (`--notion-bg-sidebar-app`), `75ms` whisper-hover rows, ⌘K modal (`--notion-shadow-300`), Table / Board / List switcher                                                                                                             |
| Block editor, `/` slash menu, 3-font document page                            | `examples/content-or-chat.tsx`   | `708px` centered prose column with Full-width toggle, live Default/Serif/Mono switcher, floating `/` slash menu (`--notion-shadow-popover`, `150ms` Expo Out), inline AI shimmer                                                                                   |
| Minimal sign-in & multi-tab workspace settings dialog                         | `examples/auth-and-settings.tsx` | Quiet centered sign-in with real email validation (`aria-invalid` + `role="alert"`) & loading submit, 3-tab settings modal (`My account` / `Workspace` / `Security & Access`)                                                                                      |

---

## Step 3: Component 7-State & Zero-Bounce Rules

1. **Hover & Active**: Row hovers flash in `75ms linear` (`.notion-whisper`, 5% warm ink wash); buttons settle in `200ms` with subtle `scale(0.988)` press (`.notion-btn-motion`) — zero spring bounce.
2. **Focus-Visible**: Every interactive control displays a `2px` `--notion-app-blue` (`#2383e2`) focus outline with `2px` offset.
3. **Disabled / Loading**: Disabled buttons drop to `opacity: 0.5`; pass `loading` to `NotionButton` (`aria-busy="true"` + crisp inline spinner) and use `.notion-shimmer` for inline AI generation or async block skeletons.
4. **Error**: Set `aria-invalid="true"`, border `var(--notion-red-ink)`, and show an actionable `role="alert"` message directly under `NotionInput`.
5. **Elevation Discipline**: Static document blocks carry zero drop shadow; reserve `--notion-shadow-popover` for `/` menus and dropdowns, and `--notion-shadow-300` for `⌘K` Quick Find and Settings dialogs.

---

## Step 4: Concrete Do / Don't Patterns

```tsx
// DO: Warm charcoal ink, 1px hairline border, 75ms whisper hover, verified error/loading states
<aside style={{ backgroundColor: "var(--notion-bg-sidebar-app)", borderColor: "var(--notion-border)" }} className="border-r">
  <button className="notion-whisper rounded-[6px] px-2.5 py-1.5 text-sm hover:bg-[var(--notion-bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--notion-app-blue)]">
    Q4 Product Roadmap
  </button>
  <NotionInput label="Work email" error={emailError} value={email} onChange={...} />
  <NotionButton variant="blue" loading={submitting}>Continue</NotionButton>
</aside>

// DON'T: Cold slate-900 dark mode, pure black #000, bouncy card hover lifts, or heavy card shadows
<div className="bg-slate-950 text-white shadow-2xl transition-transform hover:-translate-y-1">
  <h1 className="font-black tracking-wide">WORKSPACE</h1>
</div>
```

---

## Step 5: Host Migration Checklist

1. Import `tokens.css` once at app root and ensure `.dark` toggles `#191919` canvas + `#202020` sidebar (never pure `#000000` or Tailwind `slate-*`).
2. Map host UI tokens to `--notion-bg`, `--notion-bg-sidebar-app`, `--notion-ink` (`#37352f`), `--notion-border`, and `--notion-blue-600` (`#0075de`).
3. Keep `lucide-react` icons at `strokeWidth={1.75}` (`1.85` at `14px`) via `NotionIcon`, and keep CJK prose on modern sans-serif even when Serif mode is active.
4. Preserve all existing routes, forms, and TypeScript types; verify keyboard navigation (`⌘K`, `Escape`, `Tab`), `prefers-reduced-motion`, and Light/Dark parity.
