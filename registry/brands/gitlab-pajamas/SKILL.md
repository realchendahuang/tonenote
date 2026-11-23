# GitLab Pajamas DevSecOps UI — AI Coding Skill (`gitlab-pajamas`)

Use this skill to craft Merge Request approval workflows, connected circular CI/CD pipeline chains, issue boards with weight badges, and runner/branch protection settings grounded in **GitLab Pajamas (`design.gitlab.com` / `gitlab-ui`)**: clean neutral DevSecOps surfaces (`#ffffff` / `#fbfafd` / `#ececef` in Light Mode; `#18171d` / `#1f1e24` / `#28272d` in Dark Mode), GitLab Indigo (`#6b4fbb` / `#a989f5`), warm pipeline orange (`#fc6d26` / AA `#c44700` light text), and crisp `4px` status pills (`Passed` / `Running` / `Failed` / `Manual`).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Reference these semantic CSS variables instead of raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                      | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------ | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Neutral Canvas            | `--glp-bg-canvas` / `--glp-bg`                                                | `#fbfafd` / `#ffffff`                         | `#18171d` / `#18171d`                         |
| Card Surface              | `--glp-bg-surface`                                                            | `#ffffff`                                     | `#1f1e24`                                     |
| Subtle / Code Well        | `--glp-bg-subtle` / `--glp-bg-code`                                           | `#ececef` / `#f7f6fa`                         | `#28272d` / `#141318`                         |
| GitLab Indigo             | `--glp-indigo` / `--glp-indigo-ink` / `--glp-ink-on-indigo`                   | `#6b4fbb` / `#5943b6` / `#ffffff`             | `#a989f5` / `#c6b0fa` / `#18171d`             |
| Pipeline Orange           | `--glp-orange` / `--glp-orange-ink`                                           | `#fc6d26` / `#c44700`                         | `#fc6d26` / `#ff9c69`                         |
| Confirm / Running Blue    | `--glp-blue` / `--glp-blue-ink` / `--glp-ink-on-blue`                         | `#1f75cb` / `#1068bf` / `#ffffff`             | `#63a6e9` / `#83baf0` / `#18171d`             |
| CI Statuses               | `--glp-passed` / `--glp-warning` / `--glp-failed` / `--glp-manual`            | `#108548` / `#ab6100` / `#dd2b0e` / `#626168` | `#52b87a` / `#e99b40` / `#f57f6c` / `#a4a3a8` |
| Ink Hierarchy (1 / 2 / 3) | `--glp-ink` / `--glp-ink-secondary` / `--glp-ink-muted`                       | `#1f1e24` / `#4c4b51` / `#626168`             | `#ececef` / `#bfbfc3` / `#9a99a0`             |
| Borders & Connectors      | `--glp-border` / `--glp-border-strong` / `--glp-connector`                    | `#dcdcde` / `#bfbfc3` / `#bfbfc3`             | `#3a3840` / `#535158` / `#535158`             |
| Radii                     | `--glp-radius-sm` / `--glp-radius-md` / `--glp-radius-lg`                     | `4px` / `6px` / `8px`                         | same                                          |
| Motion                    | `--glp-dur-fast` (`120ms`), `--glp-dur-pipeline` (`240ms`), `--glp-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                            |
| :----------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI/CD stage chains, 4px pills, weight badges, 7-state fields | `primitives.tsx`                 | `<GlpButton variant="confirm \| indigo \| default \| dashed \| danger" loading>`, `<GlpCard>`, `<GlpStatusPill status="passed \| running \| failed \| manual \| warning \| indigo \| orange">`, `<GlpPipelineChain>`, `<GlpWeightBadge>`, `<GlpTextField error>`, `<GlpSwitch>`, `<GlpSkeleton>` |
| DevSecOps hero & interactive pipeline explorer               | `examples/landing.tsx`           | Neutral DevSecOps hero, interactive connected circular CI/CD pipeline stages, MR approval preview, and SAST/DAST security scan summary                                                                                                                                                           |
| Issue queue, weight badges & empty recovery                  | `examples/workspace.tsx`         | Searchable MR & issue queue with inline circular pipeline chains, issue weight badges, scoped labels, 4px status filters, and one-click empty recovery                                                                                                                                           |
| Merge Request approval widget & review thread                | `examples/content-or-chat.tsx`   | Full MR header (`!1842`), 5-stage clickable CI pipeline with manual trigger/retry, live Approve/Revoke MR approval widget, and resolvable review comments                                                                                                                                        |
| CI Runner registration & branch protection                   | `examples/auth-and-settings.tsx` | Validated Runner registration & HTTPS endpoint form (`aria-invalid` + `role="alert"`), branch protection/SAST policy switches, and scoped deploy tokens                                                                                                                                          |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, pipeline stage button, status filter pill, switch, and form input MUST show a dual-offset focus halo via `.glp-focus-ring` or `.glp-input-shell` bound to `--glp-shadow-focus`.
2. **Loading & Async Mutations**: Show `<GlpButton loading>` (embedded `<GlpSpinner>`) during MR approval updates, pipeline retries, or Runner registrations, and `<GlpSkeleton>` for pending job logs.
3. **Inline Validation Errors**: Validate runner tags, HTTPS endpoints, and timeouts inline with `.glp-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--glp-failed-ink`.
4. **Disabled & Empty Recovery**: Dim disabled controls cleanly (`opacity-45`) and present a recovery empty state with a reset CTA whenever pipeline status or text filters match zero items.
5. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.glp-btn-motion`, `.glp-stage-node`, `.glp-running-ring`, `.glp-panel-in`, `.glp-spinner`, and `.glp-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair crisp `4px` `<GlpStatusPill>` statuses with connected circular `<GlpPipelineChain>` stages and `--glp-orange-ink` (`#c44700` Light AA):
  ```tsx
  <GlpCard header="Pipeline #904218">
    <GlpStatusPill status="passed" />
    <GlpWeightBadge weight={5} />
  </GlpCard>
  ```
- **DON'T** put raw `#fc6d26` small text on white backgrounds or bloat pipeline pills into oversized rounded-3xl marketing blobs:
  ```tsx
  {
    /* BAD: fails WCAG AA small-text contrast on light surface */
  }
  <span className="rounded-3xl bg-white text-[#fc6d26]">Manual Job</span>;
  ```
- **DO** apply `.glp-tabular` and `--glp-font-mono` to every MR IID (`!1842`), pipeline ID (`#904218`), commit SHA, and weight integer.
- **DON'T** use GitLab fox/tanuki silhouettes — stick strictly to clean-room `ForgeFlowMark` geometry.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, Git/CI API layer, authentication provider, and TypeScript models.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all emblems clean-room (`ForgeFlowMark` or host brand emblem — zero GitLab logos or trademarks).
- Verify both Light (`:root`, default) and Dark (`.dark`) themes, `390px` mobile horizontal safety (`min-w-0` + `overflow-x-auto` on pipeline chains/tables), keyboard focus rings, and form validation errors before finishing.
