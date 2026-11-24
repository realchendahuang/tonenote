# Ant Design 5 — Agent Execution Protocol (`ant-design`)

> **Use when**: Building enterprise middle-platform consoles, ProTable CRUD tools, multi-step release wizards, or dynamically themed admin systems aligned to **Ant Design v5**.
> **Mode provenance**: Both Light (`defaultAlgorithm`) and Dark (`darkAlgorithm`) modes are official Ant Design v5 palettes.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                               | CSS Variable                                           | Light (`:root`)                                  | Dark (`.dark`)                                      |
| :--------------------------------- | :----------------------------------------------------- | :----------------------------------------------- | :-------------------------------------------------- |
| Layout Canvas                      | `--ant-bg-layout`                                      | `#f5f5f5`                                        | `#141414`                                           |
| Container Card                     | `--ant-bg-container`                                   | `#ffffff`                                        | `#1f1f1f`                                           |
| Elevated Drawer / Popup            | `--ant-bg-elevated`                                    | `#ffffff`                                        | `#262626`                                           |
| Spotlight / Table Header           | `--ant-bg-spotlight`                                   | `#fafafa`                                        | `#1a1a1a`                                           |
| Primary Ink / Secondary            | `--ant-text` / `--ant-text-secondary`                  | `rgba(0,0,0,0.88)` / `rgba(0,0,0,0.65)`          | `rgba(255,255,255,0.88)` / `rgba(255,255,255,0.65)` |
| Primary Action (`blue-6`)          | `--ant-primary`                                        | `#1677ff`                                        | `#1668dc`                                           |
| Primary Hover (`blue-5`)           | `--ant-primary-hover`                                  | `#4096ff`                                        | `#3c89e8`                                           |
| Primary Active (`blue-7`)          | `--ant-primary-active`                                 | `#0958d9`                                        | `#1554ad`                                           |
| Primary Tint / Border              | `--ant-primary-bg` / `--ant-primary-border`            | `#e6f4ff` / `#91caff`                            | `#111a2c` / `#15395b`                               |
| Borders                            | `--ant-border` / `--ant-border-secondary`              | `#d9d9d9` / `#f0f0f0`                            | `#424242` / `#303030`                               |
| Control Height (Default / Compact) | `--ant-control-h` / `--ant-control-h-lg`               | `32px` / `40px` (`28px` / `36px` compact)        | Same                                                |
| Base Font (Default / Compact)      | `--ant-font-base`                                      | `14px` (`12px` compact)                          | Same                                                |
| Radii                              | `--ant-radius-sm` / `--ant-radius` / `--ant-radius-lg` | `4px` / `6px` / `8px`                            | Same                                                |
| Primary Motion Curve               | `--ant-ease-in-out` / `--ant-dur-mid`                  | `cubic-bezier(0.645, 0.045, 0.355, 1)` / `200ms` | Same                                                |

Seed scopes (`[data-ant-seed="..."]`): `blue` (`#1677ff` Daybreak Blue), `purple` (`#722ed1` Golden Purple), `green` (`#52c41a` Polar Green), `volcano` (`#fa541c` Volcano).

---

## 2. Reusable Primitives & Reference Scenes

- **Core primitives (`primitives.tsx`)**: `<AntThemeScope>`, `<AntSeedToolbar>` (for lab/config contexts), `<AntButton>` (`primary | default | dashed | text | danger`, supports `loading`), `<AntTag>`, `<AntStatusDot>`, `<AntAlert>`, `<AntInputField>` (`default | success | warning | error`), `<AntSteps>`, `<AntDrawer>`, `<AntSpinner>`, `<AntSkeleton>`, `<AntPrismMark>`.
- **Reference compositions**:
  - Enterprise Portal: `examples/landing.tsx` (`64px` navbar, cluster status card, `8px` capability grid).
  - ProTable Console: `examples/workspace.tsx` (query filters, built-in table density toggle, status dots, batch bar, pagination, `<AntDrawer>`).
  - Release Steps Wizard: `examples/content-or-chat.tsx` (`<AntSteps>`, live validation, notification stack).
  - Auth & Tenant Governance: `examples/auth-and-settings.tsx` (tabbed sign-in with real validation errors, tenant accent picker, security switches).

---

## 3. Interaction & Boundary State Rules

1. **Hover Brightening Rule**: Primary buttons in Ant Design v5 lighten on `:hover` (`#1677ff → #4096ff` in Light; `#1668dc → #3c89e8` in Dark) and deepen on `:active` (`#0958d9` / `#1554ad`).
2. **Compact Density Coupling**: Always size buttons, inputs, pagination controls, cards, and table cells via `--ant-control-h`, `--ant-card-pad`, `--ant-cell-py`, and `--ant-font-base` so toggling `[data-ant-density="compact"]` smoothly transitions to `28px` / `12px`.
3. **Loading & Validation**: Use `<AntButton loading>` (embedded `<AntSpinner>`, `aria-busy`) during async submissions, `<AntSkeleton>` for delayed card/table loads, and `<AntInputField status="error" feedback="..." />` paired with `<AntAlert type="error" />` on submit failure.
4. **Focus Ring**: Apply `.ant-focus` to all custom interactive controls for consistent keyboard focus visibility (`2px solid var(--ant-primary-border)` + `3px var(--ant-primary-ring)`).

---

## 4. Do / Don't Anti-Examples

### 1) Primary Hover Direction & Light/Dark Separation

```css
/* DON'T: use Dark #1668dc in Light mode or darken primary buttons on hover */
:root {
  --ant-primary: #1668dc;
  --ant-primary-hover: #0958d9;
}

/* DO: use official Light #1677ff with lighter hover #4096ff */
:root {
  --ant-primary: #1677ff;
  --ant-primary-hover: #4096ff;
  --ant-primary-active: #0958d9;
}
```

### 2) Official Compact Control Height

```css
/* DON'T: invent 24px or 26px compact control heights */
[data-ant-density="compact"] {
  --ant-control-h: 26px;
  --ant-font-base: 13px;
}

/* DO: align to official AntD v5 compactAlgorithm (28px / 12px) */
[data-ant-density="compact"] {
  --ant-control-h: 28px;
  --ant-font-base: 12px;
}
```

### 3) Immersion on End-User Business Pages

```tsx
// DON'T: slap a floating Seed/Density theme-switcher toolbar on top of a business dashboard
<AntSeedToolbar seed={seed} onSeedChange={setSeed} density={density} onDensityChange={setDensity} />

// DO: keep business consoles clean; place table density inside the table toolbar and brand color in tenant settings
<button onClick={() => setDensity(d => d === "default" ? "compact" : "default")}>Compact rows</button>
```

---

## 5. Host Project Adoption Checklist

- [ ] Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls`.
- [ ] Import `tokens.css` once globally and wrap tenant workspaces in `<AntThemeScope seed="blue" density="default">`.
- [ ] Verify Light primary buttons render `#1677ff` resting and `#4096ff` on hover, and Dark primary buttons render `#1668dc` resting and `#3c89e8` on hover.
- [ ] Verify `[data-ant-density="compact"]` sets control height to `28px` and base font to `12px` with zero clipped labels.
- [ ] Verify form submission with invalid credentials blocks navigation and surfaces both inline field errors and an `<AntAlert type="error">` summary.
