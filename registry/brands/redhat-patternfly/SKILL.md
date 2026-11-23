# Red Hat PatternFly Hybrid-Cloud Console — AI Coding Skill (`redhat-patternfly`)

Use this skill to craft hybrid-cloud consoles, Kubernetes/OpenShift cluster topologies, slide-out resource drawers, Operator diagnostic streams, and RBAC identity dashboards grounded in **Red Hat PatternFly v6**: persistent charcoal masthead (`#151515`) with a `3px` crimson top bar (`#ee0000`), cool industrial neutral layers (`#f2f2f2` / `#ffffff` Light; `#151515` / `#1f2226` / `#292d33` Dark), high-contrast PatternFly Blue (`#0066cc` Light with `#ffffff` ink; `#73bcf7` Dark with `#11161c` ink), and SIL OFL `Red Hat Display` + `Red Hat Text` + `Red Hat Mono`.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before writing UI code. Consume these exact `--pfy-*` CSS custom properties instead of hardcoding raw hex literals:

| Role                         | CSS Token (`tokens.css`)                                                            | Light (`:root`)                                     | Dark (`.dark`)                                |
| :--------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------------- | :-------------------------------------------- |
| Canvas / Card / Alt / Inset  | `--pfy-bg` / `--pfy-surface` / `--pfy-surface-alt` / `--pfy-surface-inset`          | `#f2f2f2` / `#ffffff` / `#f5f5f5` / `#e8eaed`       | `#151515` / `#1f2226` / `#292d33` / `#191c20` |
| Persistent Charcoal Masthead | `--pfy-masthead-bg` / `--pfy-masthead-ink` / `--pfy-red-bar`                        | `#151515` / `#f2f2f2` / `#ee0000`                   | `#0f1114` / `#f2f2f2` / `#ee0000`             |
| Primary Action Blue & Ink    | `--pfy-blue` / `--pfy-blue-hover` / `--pfy-ink-on-blue`                             | `#0066cc` / `#004d99` / `#ffffff`                   | `#73bcf7` / `#92ccf9` / `#11161c`             |
| Blue Link & Soft Chip        | `--pfy-blue-ink` / `--pfy-blue-soft` / `--pfy-blue-soft-ink`                        | `#0066cc` / `#e7f1fa` / `#004d99`                   | `#73bcf7` / `#162a3d` / `#92ccf9`             |
| Crimson Danger CTA & Ink     | `--pfy-red` / `--pfy-red-hover` / `--pfy-ink-on-red`                                | `#c9190b` / `#a30000` / `#ffffff`                   | `#ff7a70` / `#ff9a92` / `#151515`             |
| Ink Hierarchy                | `--pfy-ink` / `--pfy-ink-secondary` / `--pfy-ink-muted`                             | `#151515` / `#444950` / `#4f555d`                   | `#f2f2f2` / `#c7ccd1` / `#a2aab3`             |
| Borders & Focus              | `--pfy-border` / `--pfy-border-strong` / `--pfy-focus`                              | `#d2d6dc` / `#6a7078` / `#0066cc`                   | `#3b4048` / `#737b86` / `#73bcf7`             |
| Semantic Status Soft & Ink   | `--pfy-success-ink` / `--pfy-warning-ink` / `--pfy-danger-ink` / `--pfy-purple-ink` | `#1e4f18` / `#795600` / `#a30000` / `#4c2c92`       | `#86e07e` / `#f5c75d` / `#ff948c` / `#c8b0ff` |
| Radii & Motion               | `--pfy-radius-sm` / `--pfy-radius-lg` / `--pfy-dur-fast` / `--pfy-ease-standard`    | `4px` / `12px` / `100ms`                            | same                                          |
| Typography                   | `--pfy-font-display` / `--pfy-font-sans` / `--pfy-font-mono`                        | `Red Hat Display` / `Red Hat Text` / `Red Hat Mono` | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                            | Read first                       | Key primitives & interaction patterns                                                                                                                         |
| :------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Console chrome, CTAs, labels, alerts, forms | `primitives.tsx`                 | `<ClusterHexMark>`, `<PfyMasthead>`, `<PfyButton>`, `<PfyLabel>`, `<PfyAlert>`, `<PfyTextField>`, `<PfyTabs>`, `<PfySwitch>`, `<PfySpinner>`, `<PfySkeleton>` |
| Multi-cluster platform overview & catalog   | `examples/landing.tsx`           | Persistent dark masthead + `3px` crimson bar, cluster health cards, environment filter bar, OperatorHub quick-launch cards                                    |
| Kubernetes topology & slide-out drawer      | `examples/workspace.tsx`         | Interactive SVG cluster topology on `.pfy-topology-grid`, clickable nodes opening `.pfy-drawer-panel` with live replica scaler, workload table                |
| Event stream & CLI/YAML diagnostics         | `examples/content-or-chat.tsx`   | Severity-filtered Pod events, top-accented `PfyAlert` banners, interactive YAML/CLI snippet viewer, expandable Operator runbook                               |
| Cluster OAuth, RBAC & namespace quotas      | `examples/auth-and-settings.tsx` | Validated OAuth identity provider sign-in, autoscaling/network-policy switches, API token audit trail, RBAC bindings table                                    |

---

## Step 3: Interactive States & 7-State Boundary Rules

1. **Default**: Rest `.pfy-card` containers (`--pfy-surface`) on `--pfy-bg` with `1px solid var(--pfy-border)` and clean `4px–12px` radii.
2. **Hover**: Primary buttons transition to `--pfy-blue-hover` in `--pfy-dur-fast` (`100ms`); table rows wash to `--pfy-surface-hover`; `.pfy-input` bottom borders highlight in `--pfy-blue`.
3. **Active**: Primary buttons deepen/brighten to `--pfy-blue-active` with zero spring bounce.
4. **Keyboard Focus (`focus-visible`)**: Every interactive control renders a crisp `2px solid var(--pfy-focus)` outline with `2px` offset.
5. **Disabled**: Apply `disabled` (`opacity-50 cursor-not-allowed`) and suppress hover washes.
6. **Loading**: Use `<PfyButton loading>` (`aria-busy="true"` + `<PfySpinner>`) for cluster mutations and `<PfySkeleton>` placeholders during pod reconciliation.
7. **Error & Empty Recovery**: Invalid inputs apply `.pfy-input-error`, `aria-invalid="true"`, and an inline `role="alert"` message in `--pfy-danger-ink`; filtered tables with zero rows render an explicit empty state with a reset button.

---

## Step 4: Do / Don't Anti-Examples

- **DO** rely on `--pfy-blue` and `--pfy-ink-on-blue` so dark mode flips smoothly to `#73bcf7` fill with `#11161c` ink:
  ```tsx
  <PfyButton variant="primary">Scale deployment</PfyButton>
  ```
- **DON'T** hardcode white ink over dark Sky Blue or apply bubbly neon shadows:
  ```tsx
  {
    /* BAD: fails WCAG AA in dark mode and breaks PatternFly's industrial console language */
  }
  <button className="rounded-full bg-[#73bcf7] text-white shadow-xl">Scale</button>;
  ```
- **DO** anchor alerts with a `3px` top status stripe and pair every status pill with readable text + icon (`<PfyAlert>`, `<PfyLabel>`).
- **DON'T** wrap workload tables without `overflow-x-auto` or embed proprietary Red Hat / OpenShift trademarks.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, API client, and state management; map PatternFly tokens cleanly into host layouts.
- Load `Red Hat Display`, `Red Hat Text`, `Red Hat Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json`.
- Use `<ClusterHexMark>` or the host product's own clean-room emblem — zero Red Hat fedora/shadowman logos.
- Verify Light (`:root`) and Dark (`.dark`) contrast (`>= 4.5:1`), `390px` viewport safety (`min-w-0`, `overflow-x-auto` on tables), keyboard focus rings, and `prefers-reduced-motion` before shipping.
