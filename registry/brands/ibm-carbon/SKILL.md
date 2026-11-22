# IBM Carbon & Carbon for AI — AI Coding Skill (`ibm-carbon`)

Use this skill when building enterprise platforms, telemetry consoles, IAM security portals, or explainable AI workflows grounded in **IBM Carbon Design System (v11)** and **Carbon for AI**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Strict `0px` sharp geometry, 2x Grid (`8px`/`16px`) cadence, 4-layer shadowless surface ladder (`#ffffff/#f4f4f4/#e0e0e0` light; `#161616/#262626/#393939` dark), Carbon for AI explainability contract, and `@carbon/motion` Productive vs Expressive tracks.
2. `tokens.css` — All `--cbn-*` layer, IBM Blue 60 (`#0f62fe`), operational status, and Carbon for AI tokens, `.cbn-focus` 2px inset focus ring, `.cbn-ai-surface` gradient shimmer border, `.cbn-2x-grid-bg`, and motion utility classes.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 4-layer matrix, AI explainability widget, 1.5px icons, dual-track motion lab | `primitives.tsx` | `<CarbonButton>` (`0px` asymmetric layout), `<CarbonAiSlug>` + `<CarbonAiSurface>` explainability popover, `<CarbonTag>`, `<CarbonToggle>`, `<CarbonTabs>`, `<CarbonNotification>`, Productive vs Expressive Motion Lab |
| Enterprise platform portal, 2x Grid hero, seamless capability tiles | `examples/landing.tsx` | `48px` Gray 100 UI Shell, live toggleable 16-column 2x Grid overlay, Light 300-weight IBM Plex Sans hero, interactive architecture switcher with AI forecast tile, `1px`-bordered sharp tiles |
| High-density data table, batch actions, row expansion, telemetry console | `examples/workspace.tsx` | Collapsible rail with `3px` Blue 60 active bar, sortable DataTable, compact/short/normal density switcher, solid `#0f62fe` Batch Selection Bar, `0fr→1fr` expandable rows with embedded AI diagnosis |
| Explainable AI assistant, technical runbook & documentation drawer | `examples/content-or-chat.tsx` | `.cbn-ai-surface` runbook summary with clickable `AI` slug (model, confidence, citations, revert action), tabbed `REST/CLI/Terraform` code blocks, interactive explainable AI co-pilot drawer |
| Enterprise SSO login, IAM RBAC policy matrix, API keys & audit log | `examples/auth-and-settings.tsx` | Split Gray 100 / Canvas enterprise SSO sign-in, bottom-bordered `0px` inputs, RBAC permission toggle matrix, masked monospace key rotation, filterable immutable audit stream |

---

## Step 3: Non-Negotiable IBM Carbon Execution Rules

1. **Maintain strict `0px` sharp corners** on all buttons, inputs, tables, tiles, drawers, notifications, and AI popovers. Reserve rounded pills strictly for `<CarbonTag>` and `<CarbonToggle>`.
2. **Layer with neutral tone steps, not drop shadows**: alternate `--cbn-bg` → `--cbn-layer-01` → `--cbn-layer-02` → `--cbn-layer-03` separated by `1px` `--cbn-border-subtle` hairlines.
3. **Make every AI surface accountable**: wrap AI-generated output in `.cbn-ai-surface` and pair it with an interactive `<CarbonAiSlug>` explainability popover showing model provenance, confidence score, and source citations.
4. **Respect Productive vs Expressive motion**: use `70–150ms cubic-bezier(0.2, 0, 0.38, 0.9)` for operational tasks and `240–400ms cubic-bezier(0.4, 0.14, 0.3, 1)` for drawers/reveals—never rubber-band springs.
5. **Keep typography on `IBM Plex Sans` + `IBM Plex Mono` + `Noto Sans SC`** (zero Songti on CJK) and keep all marks clean-room with zero proprietary IBM logos.
