# Microsoft Fluent 2 — Agent Execution Protocol (`fluent-2`)

> **Use when**: Building cross-platform productivity suites, Windows-grade settings views, collaborative document + AI Copilot workspaces, or enterprise web apps aligned to **Microsoft Fluent 2 (`@fluentui/tokens` v9)**.
> **Mode provenance**: Both Light and Dark modes follow official Fluent 2 / `@fluentui/tokens` specifications.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                              | CSS Variable                                    | Light (`:root`)                                               | Dark (`.dark`)                                |
| :-------------------------------- | :---------------------------------------------- | :------------------------------------------------------------ | :-------------------------------------------- |
| Mica Window Canvas                | `--fl2-mica-base`                               | `#f3f3f3`                                                     | `#1f1f1f`                                     |
| Neutral Elevation 1 -> 4          | `--fl2-surface-1` / `-2` / `-3` / `-4`          | `#f5f5f5` / `#ffffff` / `#fafafa` / `#f0f0f0`                 | `#1f1f1f` / `#292929` / `#333333` / `#3d3d3d` |
| Stroke Hierarchy                  | `--fl2-stroke-1` / `--fl2-stroke-2`             | `#d1d1d1` / `#e0e0e0`                                         | `#666666` / `#3d3d3d`                         |
| Primary / Secondary / Caption Ink | `--fl2-ink-1` / `-2` / `-3`                     | `#242424` / `#424242` / `#616161`                             | `#ffffff` / `#d6d6d6` / `#adadad`             |
| Communication Blue Fill / FG      | `--fl2-brand` / `--fl2-brand-fg`                | `#0f6cbd` / `#0f6cbd`                                         | `#115ea3` / `#479ef5`                         |
| Danger Validation                 | `--fl2-danger-bg` / `--fl2-danger-fg`           | `#fdf3f4` / `#b10e1c`                                         | `rgba(220,98,109,0.18)` / `#f08e97`           |
| Acrylic Overlay                   | `--fl2-acrylic-bg`                              | `rgba(252,252,252,0.78)`                                      | `rgba(44,44,44,0.76)`                         |
| Radii                             | `--fl2-radius-md` / `-lg` / `-xl`               | `4px` / `8px` / `12px`                                        | `4px` / `8px` / `12px`                        |
| Motion Curves                     | `--fl2-ease-standard` / `--fl2-ease-decelerate` | `cubic-bezier(0.33,0,0.67,1)` / `cubic-bezier(0.1,0.9,0.2,1)` | Same                                          |

---

## 2. Reusable Primitives & Reference Scenes

- **Core primitives (`primitives.tsx`)**: `<FluentCard>` (`interactive`, `elevation`), `<FluentButton>` (`primary | secondary | outline | subtle | transparent`, supports `loading`), `<FluentCompoundButton>`, `<FluentTabList>` (official Fluent 2 TabList), `<FluentRibbonBar>`, `<FluentInput>` (with `label`, `error`, `aria-invalid`, `2px` animated focus bar), `<FluentSwitch>`, `<FluentBadge>`, `<FluentPersona>`, `<FluentPresenceBadge>`, `<FluentSpinner>`, `<FluentSkeleton>`, `<FluentIcon>` (`1.5px`), `<FluentPrismMark>`.
- **Reference compositions**:
  - Cross-Platform Suite Showcase: `examples/landing.tsx` (Mica vs Acrylic live stage, Compound Buttons, `<FluentCard interactive>` grid).
  - Productivity Workspace: `examples/workspace.tsx` (multi-tab `<FluentRibbonBar>`, Navigation Pane with `3px` brand bar, Presence switcher, `<FluentTabList>`).
  - Collaborative Document & Copilot: `examples/content-or-chat.tsx` (opaque paper sheet on Mica canvas + frosted `.fl2-acrylic` AI Copilot side pane).
  - Sync Settings & Work Auth: `examples/auth-and-settings.tsx` (expandable grouped settings cards, `<FluentTabList>`, validated `Shadow28` Acrylic sign-in dialog).

---

## 3. Interaction & Boundary State Rules

1. **Mica, Acrylic & Stroke Discipline**: Use `.fl2-mica-canvas` for window backgrounds, `.fl2-card` (`--fl2-surface-2`) for primary content, `.fl2-card-interactive` for calm Stroke-upgraded hover tiles, and `.fl2-acrylic` strictly for transient flyouts, Copilot panes, and dialogs.
2. **Monotonic Dark Surfaces**: Never invert dark luminance order—always step lighter from `--fl2-surface-1` (`#1f1f1f`) -> `--fl2-surface-2` (`#292929`) -> `--fl2-surface-3` (`#333333`) -> `--fl2-surface-4` (`#3d3d3d`).
3. **Loading, Error & Focus**: Use `<FluentButton loading>` (embedded `<FluentSpinner>`, `aria-busy`), `<FluentSkeleton>` (`4px` bars), `<FluentInput error="..." />` (`.fl2-input-error` `2px` `--fl2-danger-fg` underline + inline error), and `.fl2-focus` (`2px solid var(--fl2-stroke-focus)`).
4. **Reduced Motion**: `.fl2-card-interactive`, `.fl2-control`, `.fl2-flyout-enter`, `.fl2-spinner`, and `.fl2-skeleton` automatically clamp under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Do / Don't Anti-Examples

### 1) No Deprecated Fluent 1 Reveal Highlight

```tsx
// DON'T: attach Fluent 1 cursor-tracking radial border spotlights
<FluentRevealCard onPointerMove={trackCursorSpotlight} />

// DO: use Fluent 2 Stroke-layered cards with calm neutral hover
<FluentCard interactive elevation="2">...</FluentCard>
```

### 2) Monotonic Dark Mode Surface Ladder

```css
/* DON'T: make surface-2 darker than surface-1 in Dark Mode */
.dark {
  --fl2-surface-1: #292929;
  --fl2-surface-2: #242424;
}

/* DO: lighten monotonically with elevation (#1f1f1f -> #292929 -> #333333 -> #3d3d3d) */
.dark {
  --fl2-surface-1: #1f1f1f;
  --fl2-surface-2: #292929;
  --fl2-surface-3: #333333;
  --fl2-surface-4: #3d3d3d;
}
```

### 3) Official Fluent 2 TabList (Not Legacy v8 Pivot)

```tsx
// DON'T: import legacy Fluent UI v8 Pivot
<FluentPivot value={tab} onChange={setTab} items={tabs} />

// DO: use Fluent 2 official TabList
<FluentTabList value={tab} onChange={setTab} items={tabs} />
```

---

## 5. Host Project Adoption Checklist

- [ ] Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` (`Segoe UI Variable` activates natively on Windows).
- [ ] Import `tokens.css` once globally and verify Dark Mode surface cards (`#292929`) lift cleanly off `#1f1f1f` Mica canvas while nested trays step up to `#333333` / `#3d3d3d`.
- [ ] Verify zero `Reveal` mouse-tracking light sweeps or legacy `Pivot` imports exist in host code.
- [ ] Verify Primary buttons use `#0f6cbd` (Light) / `#115ea3` (Dark) with `#ffffff` ink, while links/TabList indicators use `--fl2-brand-fg` (`#0f6cbd` / `#479ef5`).
- [ ] Verify Work Sign-In rejects empty/invalid organization emails with an inline `--fl2-danger-fg` validation error.
