# GitLab Pajamas DevSecOps — AI Coding Skill (`gitlab-pajamas`)

Use this skill to build GitLab DevSecOps platforms, Super Sidebar workspaces, interactive CI/CD pipeline DAG visualizers, Merge Request approval & SAST security diff widgets, and Runner/Protected Branch settings grounded in **GitLab Pajamas (`design.gitlab.com`, `gitlab-org/gitlab-ui`)**: neutral Light surfaces (`#FFFFFF` / `#FBFBFD` / `#ECECEF`) and charcoal-violet Dark surfaces (`#18171D` / `#1F1E24` / `#28272D`), energized by Tanuki Orange (`#FC6D26`), Flame (`#E24329`), Gold (`#FCA326`), GitLab Purple (`#6B4FBB` / `#7759C2`), Confirm Blue (`#1F75CB`), Passed Green (`#108548`), and Danger Red (`#DD2B0E`), with `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`.

---

## Step 1: Consume Semantic Pajamas Tokens

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume these CSS custom properties instead of hardcoding hex values:

| Role                    | CSS Token (`tokens.css`)                                                         | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :---------------------- | :------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas & Card Surfaces  | `--glp-bg` / `--glp-bg-canvas` / `--glp-bg-surface`                              | `#ffffff` / `#fbfbfd` / `#ffffff`             | `#18171d` / `#18171d` / `#1f1e24`             |
| Subtle & Code Wells     | `--glp-bg-subtle` / `--glp-bg-code` / `--glp-bg-hover`                           | `#ececef` / `#f7f6fa` / `#f2f1f6`             | `#28272d` / `#141318` / `#302f36`             |
| GitLab Purple & Duo     | `--glp-indigo` / `--glp-indigo-vivid` / `--glp-ink-on-indigo`                    | `#6b4fbb` / `#7759c2` / `#ffffff`             | `#a989f5` / `#b69af7` / `#18171d`             |
| Tanuki Brand Trio       | `--glp-orange` / `--glp-flame` / `--glp-gold` / `--glp-orange-ink`               | `#fc6d26` / `#e24329` / `#fca326` / `#ad3d00` | `#fc6d26` / `#f0654e` / `#fca326` / `#ffa070` |
| Confirm Blue            | `--glp-blue` / `--glp-blue-ink` / `--glp-ink-on-blue`                            | `#1f75cb` / `#1068bf` / `#ffffff`             | `#63a6e9` / `#83baf0` / `#18171d`             |
| CI/CD & Security States | `--glp-passed` / `--glp-warning` / `--glp-failed` / `--glp-manual`               | `#108548` / `#ab6100` / `#dd2b0e` / `#5e5d64` | `#52b87a` / `#e99b40` / `#f57f6c` / `#a4a3a8` |
| Ink Ladder (1 / 2 / 3)  | `--glp-ink` / `--glp-ink-secondary` / `--glp-ink-muted`                          | `#1f1e24` / `#4c4b51` / `#5e5d64`             | `#ececef` / `#c4c3c8` / `#9e9da5`             |
| Borders & Connectors    | `--glp-border` / `--glp-border-strong` / `--glp-connector`                       | `#dcdcde` / `#bfbfc3` / `#bfbfc3`             | `#3a3840` / `#535158` / `#535158`             |
| Typography              | `--glp-font-display` / `--glp-font-sans` / `--glp-font-mono`                     | Plus Jakarta Sans / Inter / JetBrains Mono    | same                                          |
| Radii & Motion          | `--glp-radius-sm` (`4px`), `--glp-radius-md` (`6px`), `--glp-dur-fast` (`120ms`) | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Reference Map

| When building...                                                              | Read first                       | Key primitives & architectural patterns                                                                                                                                                                                      |
| :---------------------------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GlButton, GlBadge, Scoped GlLabel, GlAlert, Pipeline Mini-Graph, Tabs, Inputs | `primitives.tsx`                 | `<GlButton variant="confirm \| indigo \| default \| dashed \| danger">`, `<GlBadge>`, `<GlLabel scope value>`, `<GlAlert>`, `<GlPipelineMiniGraph>`, `<GlFormInput>`, `<GlToggle>`, `<GlTabs>`, `<GlCard>`, `<GlBreadcrumb>` |
| DevSecOps platform landing & lifecycle `.gitlab-ci.yml` explorer              | `examples/landing.tsx`           | Edge-to-edge `<header>` + `<nav>`, Tanuki Orange + Purple ribbon `<h1>`, 6-stage lifecycle explorer (`Plan` → `Monitor`) with live `.gitlab-ci.yml` + Security Scan preview, DORA metrics, multi-column `<footer>`           |
| Super Sidebar workspace & interactive CI/CD pipeline DAG visualizer           | `examples/workspace.tsx`         | Left Super Sidebar (`Plan / Code / Build / Secure / Deploy / Operate` with counters), project breadcrumbs, 6-stage SVG DAG (`Lint → Prod`), live retry/manual play, job trace drawer, MR/Issue board switcher                |
| Merge Request approval, SAST vulnerability diff & inline code review          | `examples/content-or-chat.tsx`   | MR `!1842` header (`feat/mtls-rotation → main`), Pipeline mini-graph widget, interactive `2/2` Code Owner Approvals, expandable SAST Vulnerability Diff widget, inline diff review threads with Reply/Resolve                |
| CI/CD Runners, Protected Branches & Deploy Tokens settings                    | `examples/auth-and-settings.tsx` | Left-rail GitLab Settings shell with `<h1>`, validated Runner registration & tag manager, Protected Branch rule matrix (`Allowed to merge` / `Allowed to push`), and scoped Deploy Token controls                            |

---

## Step 3: Interactive & Accessibility Rules

1. **Dual-Ring Keyboard Focus**: Apply `.glp-focus-ring` or `.glp-input-shell` to every button, pipeline stage circle, sidebar link, toggle, and input so `:focus-visible` shows `--glp-shadow-focus`.
2. **Inline Validation Errors**: Mark invalid runner names, tags, endpoints, or timeouts with `.glp-input-error`, `aria-invalid="true"`, and a `role="alert"` helper in `--glp-failed-ink`.
3. **Loading & Async Mutations**: Use `<GlButton loading>` (`<GlSpinner>` + `aria-busy`) while approving MRs, retrying failed jobs, or registering runners, and `<GlSkeleton>` for pending logs.
4. **Reduced Motion**: Collapse `.glp-btn-motion`, `.glp-stage-node`, `.glp-running-ring`, `.glp-panel-in`, `.glp-spinner`, and `.glp-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Patterns

- **DO** pair Pajamas Confirm Blue `GlButton`, `4px` `GlBadge`, and scoped `GlLabel` (`workflow::in-review`) inside `GlCard`:
  ```tsx
  <GlCard header="Merge Request !1842" actions={<GlBadge status="passed" />}>
    <GlLabel scope="workflow" value="in-review" tone="indigo" />
    <GlButton variant="confirm">Merge</GlButton>
  </GlCard>
  ```
- **DON'T** put raw `#FC6D26` small text on light backgrounds or inflate `4px` DevSecOps pills into oversized rounded blobs:
  ```tsx
  {
    /* BAD: fails small-text contrast on light surface */
  }
  <span className="rounded-3xl bg-white text-[#fc6d26]">Manual Deploy</span>;
  ```
- **DO** wrap pipeline DAG graphs, `.gitlab-ci.yml` code blocks, and inline code diffs in `overflow-x-auto` with `.glp-mono` and `.glp-tabular`.
- **DON'T** embed trademarked GitLab fox logos — use clean-room `TanukiPrismMark`.

---

## Step 5: Host Integration Checklist

- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Keep the host app's existing router, Git/CI API layer, and authentication flow untouched.
- Verify both Light (`:root`, default) and Dark (`.dark`) themes, narrow-viewport horizontal safety, keyboard focus rings, and form validation alerts.
