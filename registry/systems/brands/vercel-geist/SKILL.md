# Vercel Geist Monochrome Geometry — AI Coding Skill (`vercel-geist`)

Use this skill to craft developer platforms, cloud deployment dashboards, MDX/CLI docs, and precision technical tools in the unmistakable **Vercel Geist** aesthetic: pure `#000000` / `#0a0a0a` dark-first monochrome geometry, structural `1px` Crosshair Hairline Grids, the live-aligned **10-step neutral gray scale**, zero blurry dark shadows, and `150ms` crisp engineering motion.

---

## Step 1: Read the Design Foundation (Mandatory)

1. `DESIGN.md` — 10-step neutral scale (`vercel.com/geist/colors`), official 100/700/900 semantic accents, tight `-0.05em` Geist typography, `150ms` motion specs, boundary state rules, and anti-slop redlines.
2. `tokens.css` — All `--gst-*` tokens (`:root` + `.dark`), `.gst-hairline-card`, `.gst-grid-surface`, `.gst-dashed-frame`, `.gst-btn-snap`, `.gst-focus`, `.gst-spinner`, and `.gst-skeleton`.

---

## Step 2: Verified Token Quick-Reference (`tokens.css`)

| Role                    | CSS Variable                              | Dark (`.dark`, default)                | Light (`:root`)                   |
| :---------------------- | :---------------------------------------- | :------------------------------------- | :-------------------------------- |
| Canvas / Card           | `--gst-bg-200` / `--gst-bg-100`           | `#000000` / `#0a0a0a`                  | `#fafafa` / `#ffffff`             |
| Component Fill / Hover  | `--gst-gray-100` / `--gst-gray-200`       | `#1a1a1a` / `#1f1f1f`                  | `#f2f2f2` / `#ebebeb`             |
| Hairline Border / Guide | `--gst-gray-400` / `--gst-guide-color`    | `#2e2e2e` / `#242424`                  | `#ebebeb` / `#e5e5e5`             |
| Secondary / Primary Ink | `--gst-gray-900` / `--gst-gray-1000`      | `#a1a1a1` / `#ededed`                  | `#4d4d4d` / `#171717`             |
| Focus & Preview Blue    | `--gst-blue` / `--gst-blue-ink`           | `#0072f5` / `#52a8ff`                  | `#0072f5` / `#0068d6`             |
| Ready Green             | `--gst-green` / `--gst-green-ink`         | `#45a557` / `#62c073`                  | `#45a557` / `#297a3a`             |
| Building Amber          | `--gst-amber` / `--gst-amber-ink`         | `#ffb224` / `#f2a20d`                  | `#ffb224` / `#a35200`             |
| Error Red               | `--gst-red` / `--gst-red-ink`             | `#e5484d` / `#ff6166`                  | `#e5484d` / `#cb2a2f`             |
| Elevation Ring          | `--gst-shadow-ring` / `--gst-shadow-card` | `1px` crisp ring (`0` blur)            | `1px` crisp ring + `2px` hairline |
| Motion                  | `--gst-dur-fast` / `--gst-ease-standard`  | `150ms` `cubic-bezier(0.4, 0, 0.2, 1)` | same                              |

---

## Step 3: Progressive Few-Shot Lookup

| When building...                                                    | Read first                       | Key patterns to adopt                                                                                                                                                                                   |
| :------------------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons, Inputs, Spinners, Skeletons, Status Pills, Crosshair Grids | `primitives.tsx`                 | `GeistButton` (with `loading`), `GeistInput` (with `error` + `aria-invalid`), `GeistSpinner`, `GeistSkeleton`, `GeistCrosshairFrame`, `GeistStatusPill`, `GeistSegmentedControl`, `GeistIcon` (`1.5px`) |
| Cloud marketing hero & interactive deploy preview                   | `examples/landing.tsx`           | `GeistCrosshairFrame` architectural grid, `+` corner vertices, `-0.055em` headline, interactive branch deploy simulator, CLI copy strip                                                                 |
| Deployment dashboard, live logs & SSL table                         | `examples/workspace.tsx`         | Telemetry KPI grid, filterable branch deployments, live build log viewer, Anycast domain table                                                                                                          |
| MDX developer docs & CLI snippets                                   | `examples/content-or-chat.tsx`   | Docs tree, `pnpm/npm/yarn/bun` copy bar, multi-SDK code tabs, edge response header simulator                                                                                                            |
| Scoped `.env` manager & Passkey / Git SSO auth                      | `examples/auth-and-settings.tsx` | Real inline form validation for `.env` keys and Work Email, secret reveal, Passkey loading state                                                                                                        |

---

## Step 4: Component 7-State & Boundary Matrix

Every interactive primitive MUST honor all 7 states cleanly in both Dark and Light modes:

- **Default / Hover / Active**: Monochrome plane shifts (`--gst-bg-100` → `--gst-gray-100`, active `opacity: 0.88`, `150ms`).
- **Focus-Visible**: Crisp `2px solid var(--gst-blue)` outline with `2px` offset (`.gst-focus`). Never suppress focus rings without replacement.
- **Disabled**: `opacity: 0.45`, `cursor: not-allowed`, hover suppressed.
- **Loading**: `GeistButton loading` renders inline `<GeistSpinner>` and locks clicks; async panels render `<GeistSkeleton>` monochrome shimmer.
- **Error**: `GeistInput error="..."` renders `1px` `var(--gst-red)` ring + `var(--gst-red-ink)` helper text and sets `aria-invalid="true"`.

---

## Step 5: Do / Don't Anti-Pattern Rules

```tsx
// DO: Monochrome hairline ring + semantic status pill + tabular figures
<div className="gst-hairline-card rounded-[8px] p-4">
  <GeistStatusPill tone="ready">Ready</GeistStatusPill>
  <span className="gst-tabular font-mono text-xs text-[var(--gst-gray-900)]">14ms P50</span>
</div>

// DON'T: Neon dark glow shadow or hardcoded hexes bypassing tokens
<div className="bg-[#111] shadow-[0_12px_40px_rgba(0,112,243,0.45)] text-white">...</div>
```

1. **Zero blurry dark shadows**: Separate surfaces strictly by `--gst-bg-200` / `--gst-bg-100` / `--gst-gray-100` and `1px` `--gst-shadow-card`.
2. **Keep chrome 95% monochrome**: Primary CTAs invert `--gst-gray-1000` / `--gst-bg-100`; reserve Geist Blue (`#0072f5`), Green, Amber, Red strictly for telemetry, status, focus, and validation.
3. **Zero bouncy springs**: Stay within `100ms–200ms` deterministic cubic-bezier transitions and honor `prefers-reduced-motion`.
4. **Clean-room assets**: Use `ApexApertureMark` and fictional cloud entities — never reproduce Vercel's triangle trademark.

---

## Step 6: Host Project Adoption Checklist

- [ ] Load `Geist`, `Geist Mono`, and `Noto Sans SC` via Google Fonts (`pack.json` `fontImportUrls`).
- [ ] Import `tokens.css` and toggle `.dark` on the root container (default `dark`).
- [ ] Add `min-w-0` and `overflow-x-auto` on all CLI/log blocks so `390px` mobile viewports stay `0px` horizontal overflow.
- [ ] Verify keyboard Tab traversal (`focus-visible`), form error states, and reduced-motion compliance before shipping.
