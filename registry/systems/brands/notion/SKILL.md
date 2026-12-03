# Notion Paper & Tatami Workspace — AI Coding Skill (`notion`)

Use this skill when crafting interfaces in Notion's **pure-black marketing display + warm-charcoal paper workspace, 10-hue low-saturation mineral palette, 4-step radius discipline, and zero-bounce utilitarian motion** aesthetic (`notion.com` and Notion Web App).

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Read `DESIGN.md` and `tokens.css` first. Always route colors, shadows, and typography through these verified `--notion-*` tokens:

| Role                       | CSS Token                                                           | Light Value                               | Dark Value                                          |
| :------------------------- | :------------------------------------------------------------------ | :---------------------------------------- | :-------------------------------------------------- |
| Main Document Canvas       | `--notion-bg`                                                       | `#ffffff`                                 | `#191919`                                           |
| App Sidebar / Marketing    | `--notion-bg-sidebar-app` / `--notion-bg-sidebar`                   | `#f7f6f3` (App) / `#f9f9f8` (`notion.com`)| `#202020`                                           |
| Recessed Band / Hover Wash | `--notion-bg-recessed` / `--notion-bg-hover`                        | `#f6f5f4` / `rgba(55,53,47,0.06)`         | `#252525` / `rgba(255,255,255,0.055)`               |
| Marketing / Workspace Ink  | `--notion-ink-strong` / `--notion-ink`                              | `#000000` / `#37352f`                     | `#f0efed` / `#d4d4d4`                               |
| Muted Metadata Ink         | `--notion-ink-muted`                                                | `#73726e`                                 | `#9b9b9b`                                           |
| Hairline & Strong Border   | `--notion-border` / `--notion-border-hairline`                      | `rgba(55,53,47,0.09)` / `rgba(0,0,0,0.1)` | `rgba(255,255,255,0.09)` / `rgba(255,255,255,0.12)` |
| Primary & Secondary Blue   | `--notion-blue-600` / `--notion-blue-200` / `--notion-blue-700`     | `#0075de` / `#e6f3fe` / `#005bab`         | `#0075de` / `rgba(0,117,222,0.24)` / `#93cdfe`      |
| Paper Callout / Tag Hues   | `--notion-yellow-bg` / `--notion-green-bg` / `--notion-blue-bg`     | `#faf3dd` / `#eef3ed` / `#e9f3f7`         | `#372e20` / `#242b26` / `#1f282d`                   |
| 3-Font Page Switcher       | `--notion-font-sans` / `--notion-font-serif` / `--notion-font-mono` | `Inter` / `Source Serif 4` / `JetBrains Mono` | Same (CJK stays modern sans)                    |

---

## Step 2: Progressive Few-Shot Lookup

| When the user asks you to build...                                           | Reference file                   | Key patterns to adopt                                                                                                                                                                     |
| :--------------------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reusable buttons, inputs, tags, callouts, toggles, to-dos, switches          | `primitives.tsx`                 | `NotionButton` (`blue`/`soft-blue`/`surface`/`outline`/`ghost` — never pills), `NotionTag` (`3px` Select / pill Status), borderless `4px` `NotionCallout`, `NotionInlineStatusPill`       |
| Marketing landing, template showcase, editorial quote, dual-cluster pricing  | `examples/landing.tsx`           | `64px` 3-column centered header, `1.04`-leading Hero + `0.78em` inline pill, `8px`-gap `12px` template cards, `Source Serif 4` quote band, dual-cluster Essentials vs AI Workspace pricing|
| Nested page tree, `⌘K` Quick Find, multi-view database                       | `examples/workspace.tsx`         | `28px` compact warm-cream sidebar (`--notion-bg-sidebar-app`), borderless breadcrumb header, vertical-rule Table with property-type icons, clean `--notion-shadow-card` Board              |
| Block editor, `/` slash menu, `•••` 3-font page style popover                | `examples/content-or-chat.tsx`   | Unobstructed `708px` paper sheet, top-right `•••` Appearance & layout popover (`Ag` Default/Serif/Mono + Small text + Full width), borderless properties, on-demand floating AI bar       |
| Minimal sign-in & multi-tab workspace settings dialog                        | `examples/auth-and-settings.tsx` | Quiet centered sign-in with `4px` `NotionInput` (`aria-invalid` + `role="alert"`), `12px` split settings modal (`--notion-shadow-300`)                                                    |

---

## Step 3: Component States & Official Discipline

1. **Semantic Button Hovers (Zero Scale Bounce)**: Primary `.notion-btn-primary` shifts `#0075de -> #005bab`; tinted secondary `.notion-btn-secondary` **lightens** `#e6f3fe -> #f2f9ff`; surface `.notion-btn-surface` shifts `#ffffff -> #dfdcd9`. Never use `hover:brightness-95` or `active:scale(...)`.
2. **Focus-Visible**: Every interactive control displays a `2px` solid `--notion-blue-600` (`#0075de`) outline with `2px` offset.
3. **4-Step Radii**: `4px` for ghost buttons, sidebar rows, callouts, inputs, and board cards; `8px` for all filled/tinted/bordered buttons and popovers; `12px` for cards and dialogs; `9999px` strictly for status pills, hero chips, and billing toggles.
4. **Borderless Tinted Callouts**: Tinted `NotionCallout` blocks carry flat low-saturation fills with zero border; only `tone="default"` (white paper) carries a `1px` `--notion-border` hairline.
5. **Elevation Discipline**: Keep static workspace blocks flat; reserve `--notion-shadow-popover` for `/` menus, `•••` menus, and floating AI prompts, and `--notion-shadow-300` for `⌘K` Quick Find and Settings dialogs.

---

## Step 4: Concrete Do / Don't Patterns

```tsx
// DO: Warm-cream sidebar, 4px radii, borderless matte callout, semantic blue button
<aside style={{ backgroundColor: "var(--notion-bg-sidebar-app)", borderColor: "var(--notion-border)" }} className="border-r">
  <button className="notion-whisper h-[28px] rounded-[4px] px-2 text-[13.5px] hover:bg-[var(--notion-bg-hover)]">
    Q4 Product Roadmap
  </button>
  <NotionCallout tone="yellow">Borderless 4px matte paper callout.</NotionCallout>
  <NotionButton variant="blue">Get Notion free</NotionButton>
</aside>

// DON'T: Pill CTAs, neon dark-mode tags, permanent heavy doc toolbars, or uppercase mono eyebrows
<div className="bg-slate-950 text-white shadow-2xl">
  <span className="font-mono uppercase">PRICING</span>
  <button className="rounded-full hover:brightness-95 active:scale-95">Start</button>
</div>
```

---

## Step 5: Host Migration Checklist

1. Import `tokens.css` once at app root and ensure `.dark` toggles `#191919` canvas, `#202020` sidebar, and `#d4d4d4` / `#f0efed` warm off-white inks.
2. Separate marketing ink (`--notion-ink-strong` `#000000`) from workspace body ink (`--notion-ink` `#37352f`), and map database tags to the 10 low-saturation paper tokens.
3. Keep `lucide-react` icons at `strokeWidth={1.75}` (`1.85` at `14px`) via `NotionIcon`, and keep CJK prose on modern sans-serif even when Serif mode (`Source Serif 4`) is active.
4. Preserve keyboard navigation (`⌘K`, `Escape`, `Tab`), `prefers-reduced-motion`, and Light/Dark WCAG AA contrast parity.
