# Semi Design Enterprise System — AI Coding Skill (`semi-design`)

Use this skill to build high-density enterprise consoles, approval workbenches, AI operational copilots, and multi-tenant RBAC portals grounded in **Semi Design's official architecture**: cool neutral `#ffffff` / `#f9f9f9` Light and `#16161a` / `#232429` / `#2e3038` Dark surfaces, a 4-step translucent fill ladder (`--smi-fill-0` through `--smi-fill-3`), Royal Blue `#0064fa` (`#6eb8ff` in dark mode), crisp `3px–6px` control radii, collapsible side navigation, and scoped multi-skin overrides (`.smi-skin-teal`, `.smi-skin-indigo`).

---

## Step 1: Load Semantic Tokens First

Read `DESIGN.md` and `tokens.css` before authoring components. Never hardcode raw fills when a semantic variable exists:

| Role                        | CSS Variable (`tokens.css`)                                                            | Light (`:root`)                                 | Dark (`.dark`)                                      |
| :-------------------------- | :------------------------------------------------------------------------------------- | :---------------------------------------------- | :-------------------------------------------------- |
| Canvas / Surface / Elevated | `--smi-bg-canvas` / `--smi-bg-surface` / `--smi-bg-elevated`                           | `#f9f9f9` / `#ffffff` / `#ffffff`               | `#16161a` / `#232429` / `#2e3038`                   |
| 4-Step Translucent Fills    | `--smi-fill-0` / `--smi-fill-1` / `--smi-fill-2` / `--smi-fill-3`                      | `rgba(46,50,56, 0.05 / 0.08 / 0.105 / 0.13)`    | `rgba(255,255,255, 0.06 / 0.10 / 0.14 / 0.19)`      |
| Primary Brand / Ink         | `--smi-primary` / `--smi-ink-on-primary`                                               | `#0064fa` / `#ffffff`                           | `#6eb8ff` / `#0b1626`                               |
| Soft Brand Tint             | `--smi-primary-soft` / `--smi-primary-border`                                          | `rgba(0,100,250,0.09)` / `rgba(0,100,250,0.34)` | `rgba(110,184,255,0.16)` / `rgba(110,184,255,0.42)` |
| Content Ink                 | `--smi-ink` / `--smi-ink-secondary` / `--smi-ink-muted`                                | `#1c1f23` / `78%` / `66%`                       | `#f9f9f9` / `78%` / `66%`                           |
| Semantic Status             | `--smi-success` / `--smi-warning` / `--smi-danger`                                     | `#00b365` / `#fc8800` / `#f93920`               | `#3dd68c` / `#ffae42` / `#ff6b57`                   |
| Control Radii               | `--smi-radius-xs` / `--smi-radius-sm` / `--smi-radius-md` / `--smi-radius-lg`          | `3px` / `4px` / `6px` / `8px`                   | Same                                                |
| Motion                      | `--smi-dur-fast` (`120ms`) / `--smi-dur-base` (`180ms`) / `--smi-dur-drawer` (`220ms`) | `--smi-ease-standard` & `--smi-ease-drawer`     | Same                                                |

---

## Step 2: Reference Patterns by Scenario

| When building...                           | Read first                       | Key patterns & primitives                                                                                                                                                                                                             |
| :----------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Enterprise primitives & 7-state boundaries | `primitives.tsx`                 | `<SemiButton variant="primary \| secondary \| tertiary \| outline \| danger" loading>`, `<SemiTextField error>`, `<SemiTag>`, `<SemiCheckbox>`, `<SemiSwitch>`, `<SemiSpinner>`, `<SemiSkeleton>`, `<SemiCard>`, `<SemiSkinSwitcher>` |
| Enterprise operations portal               | `examples/landing.tsx`           | Collapsible left Navigation rail, top utility header with search & notifications, dismissible banner, 7-day interactive throughput bar chart, urgent approval queue, and business-line skin switcher cards                            |
| Bulk-approval data table & SideSheet       | `examples/workspace.tsx`         | Multi-select dense table, contextual bulk bar, tag/status/search filters with empty-state reset, and right-hand slide-over inspection drawer                                                                                          |
| AI ops copilot & release threads           | `examples/content-or-chat.tsx`   | Three-column thread switcher, Semi-style AI diagnostic dialogue cards with copyable YAML/JSON policy diffs, helpfulness & adopt actions, prompt chips, and right-hand release checklist                                               |
| Enterprise SSO & RBAC policies             | `examples/auth-and-settings.tsx` | Validated tenant domain + corporate email sign-in with accessible inline alerts, granular RBAC toggle matrix, and audit compliance controls                                                                                           |

---

## Step 3: Interactive States & Accessibility Rules

1. **Focus Rings**: Attach `.smi-input-focus` or `--smi-shadow-focus` on all inputs, buttons, checkboxes, and filter chips so keyboard navigation remains unmistakably clear.
2. **Translucent Progression**: Step neutral interactive states smoothly from `--smi-fill-0` (resting input/hover row) -> `--smi-fill-1` (resting tertiary control) -> `--smi-fill-2` (hover) -> `--smi-fill-3` (pressed).
3. **Async & Loading**: Use `<SemiButton loading>` with `<SemiSpinner>` during sign-off mutations and `<SemiSkeleton>` during table hydration.
4. **Validation & Recovery**: Mark invalid inputs with `.smi-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--smi-danger-ink`; provide a one-click reset action whenever table filters return zero results.

---

## Step 4: Do / Don't Examples

- **DO** rely on translucent neutral fills and crisp `3px–6px` control corners:
  ```tsx
  <SemiButton variant="primary" size="sm" onClick={handleApprove}>
    Approve Selected
  </SemiButton>
  ```
- **DON'T** inflate B2B controls into oversized consumer pills or wrap every cell in thick solid borders:
  ```tsx
  {
    /* BAD: consumer pill styling breaks Semi's crisp B2B scanline density */
  }
  <button className="rounded-full shadow-2xl px-8 py-4">Approve</button>;
  ```
- **DO** apply `.smi-skin-teal` or `.smi-skin-indigo` on a scoped wrapper to re-theme an entire business-line module cleanly.
- **DON'T** place white text on `#6eb8ff`, `#2dd4bf`, or `#a5b4fc` in `.dark` mode — always use `--smi-ink-on-primary`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, data-fetching layer, and state management; adopt Semi's CSS variables and component ergonomics cleanly.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json` so Chinese and English dense tables align vertically.
- Keep all emblems and product copy clean-room (zero ByteDance or Semi Design trademarks).
- Verify Light (`:root`), Dark (`.dark`), all three business skins, `390px` horizontal overflow safety (`min-w-0`), empty table recovery, and keyboard focus navigation before shipping.
