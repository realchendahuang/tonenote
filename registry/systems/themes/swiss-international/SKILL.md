# Swiss International Typographic Style — AI Coding Skill (`swiss-international`)

Use this skill when building ultra-objective, mathematically ordered interfaces rooted in **International Typographic Style (Swiss Style)** and **Bauhaus Dessau** grid discipline: strict `0px` corners, zero drop shadows, zero gradients, exposed `1px` / `2px` architectural rules, asymmetrical `12`-column ratios (`5:7`, `3:9`, `4:8`), tight-tracked Neo-Grotesque display type, and disciplined `90 / 8 / 2` Archival Paper / Ink / Signal Red color restraint.

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Reference `--sws-*` tokens directly — never hardcode Tailwind gray palettes, soft shadows, or rounded radii:

| Role              | CSS Variable                                                   | Light (`:root` · Default)                  | Dark (`.dark`)                    |
| :---------------- | :------------------------------------------------------------- | :----------------------------------------- | :-------------------------------- |
| Canvas & Sheets   | `--sws-bg` / `--sws-bg-surface` / `--sws-bg-elevated`          | `#f5f4ef` / `#eceae2` / `#fbfaf7`          | `#0e0e0e` / `#171716` / `#20201e` |
| Ink Hierarchy     | `--sws-ink` / `--sws-ink-secondary` / `--sws-ink-muted`        | `#0d0d0d` / `#3b3a36` / `#595852`          | `#f2f0ea` / `#cbc8be` / `#9f9c92` |
| Structural Rules  | `--sws-rule` / `--sws-rule-subtle` / `--sws-rule-faint`        | `#0d0d0d` / `#c8c5ba` / `#dcd9cf`          | `#f2f0ea` / `#383733` / `#262522` |
| Signal Red Pair   | `--sws-red` / `--sws-red-ink`                                  | `#e10600` / `#ffffff`                      | `#ff2a22` / `#0e0e0e`             |
| Bauhaus Anchors   | `--sws-cobalt` / `--sws-ochre`                                 | `#0047ab` / `#eab308`                      | `#4f8ff7` / `#facc15`             |
| Typography        | `--sws-font-display` / `--sws-font-sans` / `--sws-font-mono`   | `Helvetica Neue, Inter, Noto Sans SC`      | `IBM Plex Mono` (`tabular-nums`)  |
| Geometry & Motion | `--sws-radius` / `--sws-dur-snap` / `--sws-ease-architectural` | `0px` / `90ms` / `cubic-bezier(0.2,0,0,1)` | `0px` / zero spring bounce        |

---

## Step 2: Progressive Few-Shot Lookup & Core Primitives

Inspect only the reference files needed for your current view:

| Task                                                                                    | Read First                       | Real Exported Primitives & Patterns                                                                                                                                                                                                                                                                  |
| :-------------------------------------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zero-radius buttons, validated inputs, linear loaders, Bauhaus plates, `[0/1]` switches | `primitives.tsx`                 | `<SwissButton>` (`signal`/`ink`/`outline`/`ghost`, `loading`), `<SwissField>` (`error`, `aria-invalid`), `<SwissLoadingBar>`, `<SwissIndexBadge>`, `<SwissSegmentedTabs>`, `<SwissRuleSwitch>`, `<SwissCallout>`, `<SwissIcon>` (`1.5px` square-cap), `<SwissGeometricAnchor>`, `<SwissGridOverlay>` |
| Asymmetrical `12`-column exhibition poster hero & schedule                              | `examples/landing.tsx`           | Monumental `-0.04em` display headline, flush-left manifesto grid, Bauhaus geometric counterweights                                                                                                                                                                                                   |
| Filterable archive catalog table with specimen detail pane                              | `examples/workspace.tsx`         | Exposed hairline table, live 12-column overlay toggle, tabular catalog IDs                                                                                                                                                                                                                           |
| Long-form monograph essay with linked marginalia                                        | `examples/content-or-chat.tsx`   | Flush-left `64ch` reading column, baseline grid toggle, marginalia rail                                                                                                                                                                                                                              |
| Timed exhibition ticketing with validation & guide prefs                                | `examples/auth-and-settings.tsx` | `5:7` split reservation form with `<SwissField>` validation & `<SwissLoadingBar>`, language/DIN/grid switches                                                                                                                                                                                        |

### Boundary-State Rules (Mandatory)

1. **Focus-Visible**: Every button, input, tab, and switch MUST expose `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sws-red)]` with sharp `0px` corners.
2. **Hover & Polarity**: Hover triggers instant `90ms linear` figure-ground inversion (`.sws-snap`), never soft scale-bounce or floating elevation shadow.
3. **Loading & Disabled**: Async actions set `loading` on `<SwissButton>` or render `<SwissLoadingBar />` (linear horizontal `.sws-track-sweep`, zero bouncing spinners); disabled elements reduce to `opacity-45`.
4. **Validation Errors**: Invalid form fields switch border to `var(--sws-red)`, set `aria-invalid="true"`, and print crisp `[ERR]` feedback with `role="alert"`.

---

## Step 3: Swiss International Do / Don't Code Anti-Patterns

### Anti-Pattern 1 — Soft SaaS Cards & Rounded Pills

```tsx
// DON'T: Rounded corners, blurred drop shadows, and centered SaaS badges
<div className="rounded-xl bg-white p-6 text-center shadow-lg">
  <span className="rounded-full bg-red-100 px-3 py-1 text-red-600">01</span>
</div>

// DO: Strict 0px geometry, exposed architectural hairlines, flush-left alignment
<section style={{ borderColor: "var(--sws-rule)" }} className="border-2 bg-[var(--sws-bg-elevated)] p-6 text-left">
  <SwissIndexBadge index="01" tone="red" />
</section>
```

### Anti-Pattern 2 — Hardcoding White Ink on Dark Signal Red

```tsx
// DON'T: White text over bright dark-mode red (#ff2a22) fails contrast
<button className="bg-[var(--sws-red)] text-white">RESERVE</button>

// DO: Always pair --sws-red with calibrated --sws-red-ink (#ffffff light / #0e0e0e dark)
<SwissButton variant="signal">RESERVE</SwissButton>
```

---

## Step 4: Host-App Integration & Anti-Breakage Checklist

1. **Zero Radius Audit**: Strip `rounded-*`, `shadow-*`, and `backdrop-blur-*` across buttons, cards, badges, and inputs when mapping host components to `tokens.css`.
2. **Asymmetrical Grid Discipline**: Favor `5:7`, `3:9`, or `4:8` desktop splits with `min-w-0` on every grid child so mobile (`390px`) stacks cleanly with zero horizontal overflow.
3. **90 / 8 / 2 Color Discipline**: Keep 90% of viewport area in `--sws-bg` and `--sws-ink`; ration `--sws-red` for decisive actions and focus indicators only.
4. **Typography & CJK Alignment**: Load `Inter`, `IBM Plex Mono`, and `Noto Sans SC`; keep CJK headings on bold Neo-Grotesque (`700–900`, zero Songti) and apply `.sws-mono` (`tabular-nums`) to every index, date, and metric.
5. **Respect Reduced Motion**: All `.sws-snap`, `.sws-slide-rule`, and keyframe utilities automatically collapse under `@media (prefers-reduced-motion: reduce)`.
