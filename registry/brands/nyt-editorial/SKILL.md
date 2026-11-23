# NYT Editorial & Data Desk Grammar — AI Coding Skill (`nyt-editorial`)

Use this skill to build authoritative American broadsheet front pages, newsroom copy desks, live election & data-desk forecast trackers, and subscriber briefing portals grounded in **NYT Editorial & Data Desk** (`nytimes.com`, `nytimes.com/section/upshot`) visual grammar: pure ink black (`#121212`) on crisp newsprint (`#ffffff` / `#f7f7f5`) and serene nocturnal reading dark (`#121212` / `#1c1c1c`), double-rule broadsheet mastheads, vertical `1px` hairline multi-column grids, `Newsreader` optical-size serif headlines, signature subscriber Slate Blue (`#326891` Light AA / `#7ab3e0` Dark), and live election needle gauges.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before building any screen. Bind every surface, ink tone, double-rule line, vertical column divider, subscriber CTA, and election data series to `--nyt-*` tokens so Light (`:root`, default) and Nocturnal Dark (`.dark`) polarities remain WCAG 2.1 AA compliant:

| Role                           | CSS Token (`tokens.css`)                                                    | Light (`:root`, Default)                      | Dark (`.dark`, Nocturnal)                     |
| :----------------------------- | :-------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Crisp Newsprint / Feature Tint | `--nyt-bg` / `--nyt-surface`                                                | `#ffffff` / `#f7f7f5`                         | `#121212` / `#1c1c1c`                         |
| Elevated / Hover / Inset       | `--nyt-surface-elevated` / `--nyt-surface-hover` / `--nyt-surface-inset`    | `#efefe9` / `#e6e6de` / `#fafaf8`             | `#262626` / `#303030` / `#0d0d0d`             |
| Pure Ink Hierarchy             | `--nyt-ink` / `--nyt-ink-secondary` / `--nyt-ink-muted`                     | `#121212` / `#363636` / `#555555`             | `#f5f5f3` / `#d4d4d0` / `#a8a8a3`             |
| Subscriber Slate Blue CTA      | `--nyt-primary` / `--nyt-ink-on-primary` / `--nyt-primary-ink`              | `#326891` / `#ffffff` / `#1f4b6e`             | `#7ab3e0` / `#0c161f` / `#9bcaf0`             |
| High-Authority Ink Button      | `--nyt-ink-btn-bg` / `--nyt-ink-btn-hover` / `--nyt-ink-btn-fg`             | `#121212` / `#2e2e2e` / `#ffffff`             | `#f5f5f3` / `#dcdcd8` / `#121212`             |
| Live Breaking Crimson          | `--nyt-live` / `--nyt-ink-on-live` / `--nyt-live-ink`                       | `#b91c1c` / `#ffffff` / `#991b1b`             | `#ff7a7a` / `#140808` / `#ff9c9c`             |
| Election Data-Desk Series      | `--nyt-party-blue` / `--nyt-party-red` / `--nyt-tossup` / `--nyt-verified`  | `#1d5b8c` / `#b42318` / `#7c5200` / `#146c43` | `#7ab3e0` / `#f4857e` / `#ebb959` / `#5fd19a` |
| Broadsheet Double & Col Rules  | `--nyt-rule-double` / `--nyt-rule-column` / `--nyt-border`                  | `#121212` / `#d6d6d0` / `#dfdfda`             | `#e8e8e4` / `#333330` / `#2e2e2e`             |
| Sharp Broadsheet Geometry      | `--nyt-radius-none` (`0px`), `--nyt-radius-xs` (`3px`), `--nyt-radius-pill` | `0px` articles, `3px` controls                | same                                          |
| Broadsheet Typography Stacks   | `--nyt-font-serif` / `--nyt-font-sans` / `--nyt-font-mono`                  | `Newsreader` + `Libre Franklin` + CJK         | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                             |
| :----------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Double-rule mastheads, column rules, subscriber buttons      | `primitives.tsx`                 | `<ChronicleMasthead>`, `<NytDoubleRule>`, `<NytSectionHeader>`, `<NytButton variant="default \| primary \| ink \| live \| ghost \| danger" loading>`, `<NytBadge tone="slate \| live \| blue \| red \| tossup \| verified \| neutral">`, `<NytForecastNeedle>`, `<NytInput error>`, `<NytSwitch>` |
| Multi-column broadsheet front page & Opinion rail            | `examples/landing.tsx`           | Double-rule masthead with edition date & weather, section navigation tabs, live breaking banner toggle, vertical `1px` hairline 3-column front page (lead + live bullets + italic Opinion), and bookmarkable saved-stories drawer                                                                 |
| Newsroom live copy desk & edition assignment budget          | `examples/workspace.tsx`         | Filterable multi-desk story budget (`overflow-x-auto`) across Metro / National / Politics / Data Desk / Opinion, status filters (`Breaking`, `Filing`, `Copy Edit`, `Locked`), live search, front-page lock toggle, inspector, and reset                                                          |
| Signature live election forecast needle & data-desk tracker  | `examples/content-or-chat.tsx`   | Interactive SVG `<NytForecastNeedle>` gauge across fictional civic races with live scenario simulator, majority threshold bar, sortable county swing table (`overflow-x-auto`), live precinct stream, and long-form `Newsreader` analysis                                                         |
| Subscriber gift-pass validation & daily briefing preferences | `examples/auth-and-settings.tsx` | Validated subscriber email & gift-pass code form (`aria-invalid` + `role="alert"`), newsletter briefing toggles (The Morning, Breaking Alerts, Data Desk, Sunday Review), serif reading-density selector, and tier comparison table                                                               |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, desk tab, race selector, sortable table header, switch, and input MUST apply `.nyt-focus` (`--nyt-shadow-focus`: `2px` background cutout + `4px` slate-blue ring) so keyboard readers navigate dense multi-column pages without layout shift.
2. **Loading & Async Dispatch**: Use `<NytButton loading>` (with `<NytSpinner>`) during front-page print-lock updates, precinct refresh pulls, or subscriber pass verification, and `<NytSkeleton>` while fetching archived county returns.
3. **Inline Validation Errors**: Malformed subscriber emails or invalid gift-pass codes MUST apply `.nyt-input-error`, `aria-invalid="true"`, and a `role="alert"` error message inked in `--nyt-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`; when copy-desk filtering returns zero dispatches, show an understated editorial empty state with a one-click Reset Desk Filters action.
5. **Reduced Motion**: Collapse `.nyt-ctrl`, `.nyt-input-shell`, `.nyt-panel-in`, `.nyt-live-dot`, `.nyt-spinner`, and `.nyt-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** frame major front-page sections with `<NytDoubleRule>` (`2px` heavy ink + `3px` gap + `1px` hairline) and vertical `1px` `--nyt-rule-column` dividers on pure `--nyt-bg`, and pair subscriber buttons with `--nyt-primary` / `--nyt-ink-on-primary`:
  ```tsx
  <NytDoubleRule />
  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
    <article
      style={{ borderColor: "var(--nyt-rule-column)" }}
      className="min-w-0 lg:col-span-8 lg:border-r lg:pr-6"
    >
      <h2 className="nyt-headline text-[26px] font-bold">...</h2>
      <NytButton variant="primary" size="sm">Subscribe</NytButton>
    </article>
  </div>
  ```
- **DON'T** put white text on `#7ab3e0` in Nocturnal Dark mode (`2.31:1` fails WCAG AA!) or surround every broadsheet article with rounded SaaS cards and drop shadows:
  ```tsx
  {
    /* BAD: breaks Dark mode contrast and turns broadsheet journalism into SaaS cards */
  }
  <div className="rounded-2xl bg-white shadow-lg">
    <button className="bg-[#7ab3e0] text-white">Subscribe</button>
  </div>;
  ```
  Always pair `--nyt-primary` with `--nyt-ink-on-primary` (`5.96:1` Light / `8.13:1` Dark) and separate broadsheet columns with `1px` `--nyt-rule-column` hairlines on flat `--nyt-bg`.
- **DO** format vote counts, percentages, precinct reporting ratios, and timestamps with `--nyt-font-mono` and `.nyt-tabular`, and wrap every county swing table or story budget table inside `overflow-x-auto`.
- **DON'T** use New York Times trademarks, proprietary Cheltenham/Imperial/Franklin fonts, salmon-pink FT canvases, navy/yellow Guardian pillar ribbons, or Economist red top-flags — keep all copy inside clean-room **The Metropolitan Chronicle**.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's live election WebSocket feeds, CMS story endpoints, and subscriber authentication providers.
- Load `Newsreader`, `Libre Franklin`, `IBM Plex Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json`.
- Verify both Light (`:root`, default) and Nocturnal Dark (`.dark`) polarities, `390px` narrow-column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), interactive SVG needle rendering, and `role="alert"` validation before release.
