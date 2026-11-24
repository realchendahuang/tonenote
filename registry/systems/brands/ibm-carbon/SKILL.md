# IBM Carbon & Carbon for AI — Executable Design Skill (`ibm-carbon`)

Build high-density enterprise cloud consoles, telemetry tables, IAM security portals, and auditable AI workspaces aligned with **IBM Carbon Design System v11** (`@carbon/themes`, `@carbon/motion`) and **Carbon for AI (`AILabel`)**.

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                    | CSS Variable                                         | White (`:root`)                         | Gray 10 (`.cbn-theme-g10`)        | Gray 90 (`.cbn-theme-g90`)        | Gray 100 (`.dark`)                |
| :---------------------- | :--------------------------------------------------- | :-------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas                  | `--cbn-bg`                                           | `#ffffff`                               | `#f4f4f4`                         | `#262626`                         | `#161616`                         |
| Layer 01 / 02 / 03      | `--cbn-layer-01` / `02` / `03`                       | `#f4f4f4` / `#ffffff` / `#f4f4f4`       | `#ffffff` / `#f4f4f4` / `#ffffff` | `#393939` / `#525252` / `#6f6f6f` | `#262626` / `#393939` / `#525252` |
| Table Header / Track    | `--cbn-layer-accent-01`                              | `#e0e0e0`                               | `#e0e0e0`                         | `#525252`                         | `#393939`                         |
| Global UI Shell         | `--cbn-shell-bg` / `--cbn-shell-ink`                 | `#161616` / `#f4f4f4`                   | `#161616` / `#f4f4f4`             | `#161616` / `#f4f4f4`             | `#161616` / `#f4f4f4`             |
| Ink Primary / Secondary | `--cbn-ink` / `--cbn-ink-secondary`                  | `#161616` / `#525252`                   | `#161616` / `#525252`             | `#f4f4f4` / `#c6c6c6`             | `#f4f4f4` / `#c6c6c6`             |
| Primary Brand Action    | `--cbn-blue-60` / `--cbn-blue-60-hover`              | `#0f62fe` / `#0353e9`                   | `#0f62fe` / `#0353e9`             | `#0f62fe` / `#0353e9`             | `#0f62fe` / `#0353e9`             |
| Focus Ring              | `--cbn-focus` / `--cbn-focus-inset`                  | `#0f62fe` / `#ffffff`                   | `#0f62fe` / `#ffffff`             | `#ffffff` / `#161616`             | `#ffffff` / `#161616`             |
| Support Error / Success | `--cbn-support-error` / `--cbn-support-success`      | `#da1e28` / `#24a148`                   | `#da1e28` / `#24a148`             | `#ff8389` / `#42be65`             | `#fa4d56` / `#42be65`             |
| Geometry & Fonts        | `--cbn-radius`, `--cbn-font-sans`, `--cbn-font-mono` | `0px`, `IBM Plex Sans`, `IBM Plex Mono` | same                              | same                              | same                              |

## 2. Core Primitives & 7-State Contract (`primitives.tsx`)

Exported components: `<CarbonGridMark>`, `<CarbonIcon>`, `<CarbonButton>`, `<CarbonTag>`, `<CarbonAiLabel>`, `<CarbonAiSurface>`, `<CarbonToggle>`, `<CarbonTabs>`, `<CarbonNotification>`, `<CarbonInput>`, `<CarbonSpinner>`, `<CarbonSkeleton>`.

| State                 | Required Implementation                                                                                                         |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Default**           | Strict `border-radius: 0px` (`--cbn-radius`), `1px` `--cbn-border-subtle` hairlines, zero drop shadow                           |
| **Hover**             | `70ms–110ms` (`--cbn-dur-fast-01` / `--cbn-dur-fast-02`) Productive tint shift (`--cbn-layer-hover-01` / `--cbn-blue-60-hover`) |
| **Active / Selected** | `3px` solid `--cbn-blue-60` rail indicator, `2px` active tab rule, `--cbn-layer-selected-01` row fill                           |
| **Focus-Visible**     | `.cbn-focus` (`2px solid var(--cbn-focus)` with `-2px` offset + `3px` `--cbn-focus-inset` halo)                                 |
| **Loading**           | `<CarbonButton loading>` (`aria-busy="true"` + `<CarbonSpinner size="sm" />`) and `0px` `<CarbonSkeleton>`                      |
| **Error**             | `<CarbonInput errorText="...">` sets `aria-invalid="true"`, `2px` `--cbn-support-error` bottom border, `role="alert"` copy      |
| **Disabled**          | `disabled:opacity-45 disabled:cursor-not-allowed`, zero pointer hover transitions                                               |

## 3. Do / Don't Patterns

```tsx
// DO: 0px sharp asymmetric primary action + Carbon for AI AILabel governance
<CarbonAiSurface title="Capacity Forecast" meta={aiMeta}>
  <CarbonButton
    variant="primary"
    asymmetric
    loading={saving}
    trailingIcon={<CarbonIcon icon={ArrowRight} />}
  >
    Deploy plan
  </CarbonButton>
</CarbonAiSurface>

// DO NOT: Never round Carbon containers, add soft blur shadows, or hardcode hex colors
// BAD: <div className="rounded-xl shadow-lg bg-white text-[#161616] hover:bg-[#0353e9]">
```

- **DO** use `--cbn-layer-accent-01` (`#e0e0e0` light / `#393939` g100) for DataTable header bars and progress tracks, while alternating `--cbn-layer-01` / `02` / `03` for nested cards and drawers.
- **DO** keep the top global bar anchored to `--cbn-shell-bg` (`#161616`, `48px` height) across both light and dark modes.
- **DO NOT** use deprecated `AISlug` naming or purple/pink AI gradients—always use `<CarbonAiLabel>` and `.cbn-ai-surface`.
- **DO NOT** apply spring bounce or overshoot to enterprise tables, buttons, or notifications; stick to `--cbn-ease-productive-standard` (`70–150ms`) and `--cbn-ease-expressive-entrance` (`240–400ms`).

## 4. Reference Scenes & Host Adoption Checklist

- `examples/landing.tsx` — 48px dark shell, sovereign cloud portal, interactive domain matrix, AI forecast tile.
- `examples/workspace.tsx` — Sortable DataTable, density toggle, solid `--cbn-blue-60` batch action bar, expandable AI diagnosis rows.
- `examples/content-or-chat.tsx` — Runbook spec, `.cbn-ai-surface` executive brief with `<CarbonAiLabel>`, CLI/REST/Terraform tabs, RAG co-pilot drawer.
- `examples/auth-and-settings.tsx` — Split SSO/FIDO2 sign-in with full email/tenant validation & loading state, RBAC toggle matrix, key rotation, audit stream.

**Host Integration Checklist**:

1. Import `tokens.css` and load `IBM Plex Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls`.
2. Verify Light (`:root` or `.cbn-theme-g10`) and Dark (`.dark` / `.cbn-theme-g90` / `.cbn-theme-g100`) switches leave zero hardcoded hex or `bg-white` leaks.
3. Confirm every interactive button, tab, input, and toggle exposes `.cbn-focus` (`:focus-visible`) and respects `prefers-reduced-motion: reduce`.
