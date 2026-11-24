# HashiCorp Helios Console — AI Coding Skill (`hashicorp-helios`)

Use this skill to craft HashiCorp Cloud Platform (HCP) consoles, Terraform workspace & drift dashboards, HCL plan diff + Sentinel policy gates, and Vault OIDC settings grounded in **HashiCorp Helios** (100% clean-room MIT study; zero MPL-2.0 upstream files copied): stark `#000000` HCP top chrome, calm neutral canvas (`#f7f8fa` / `#ffffff` Light, `#0d0e12` / `#15171e` Dark), Action Blue (`#1060ff` / `#0c56e9`), and the six official product hues (Terraform, Vault, Consul, Nomad, Packer, Boundary).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume these semantic CSS custom properties instead of hardcoding hex literals:

| Role                       | CSS Token (`tokens.css`)                                                               | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------- | :------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| HCP Top Chrome & Rail      | `--hls-chrome-bg` / `--hls-chrome-ink` / `--hls-sidebar-bg`                            | `#000000` / `#ffffff` / `#12141b`             | `#000000` / `#ffffff` / `#111319`             |
| Neutral Canvas & Card      | `--hls-bg` / `--hls-surface`                                                           | `#f7f8fa` / `#ffffff`                         | `#0d0e12` / `#15171e`                         |
| Subtle / HCL Code Well     | `--hls-surface-subtle` / `--hls-surface-code`                                          | `#eff1f4` / `#f3f5f8`                         | `#1d202a` / `#101218`                         |
| Action Blue Primary        | `--hls-action` / `--hls-action-hover` / `--hls-action-ink` / `--hls-ink-on-action`     | `#1060ff` / `#0c56e9` / `#0a49c6` / `#ffffff` | `#1060ff` / `#0c56e9` / `#8ab8ff` / `#ffffff` |
| Terraform & Vault          | `--hls-prod-terraform` / `--hls-prod-vault` / `--hls-ink-on-vault`                     | `#7b42bc` / `#ffcf25` / `#1a1600`             | `#a879e0` / `#ffcf25` / `#1a1600`             |
| Consul, Nomad, Packer, Bnd | `--hls-prod-consul` / `--hls-prod-nomad` / `--hls-prod-packer` / `--hls-prod-boundary` | `#e03875` / `#06d092` / `#02a8ef` / `#f24c53` | `#ec5e92` / `#06d092` / `#02a8ef` / `#f24c53` |
| Policy Semantic Inks       | `--hls-success-ink` / `--hls-warning-ink` / `--hls-critical-ink`                       | `#006b4d` / `#7d4700` / `#a3161f`             | `#6be3a8` / `#f7bd63` / `#ff9197`             |
| Ink Hierarchy (1 / 2 / 3)  | `--hls-ink` / `--hls-ink-secondary` / `--hls-ink-muted`                                | `#11161f` / `#3b4351` / `#586173`             | `#f2f5f9` / `#c2cad8` / `#99a3b7`             |
| Borders & Focus            | `--hls-border` / `--hls-border-strong` / `--hls-border-focus`                          | `#d7dce3` / `#adb6c4` / `#1060ff`             | `#2a2e3b` / `#41485c` / `#8ab8ff`             |
| Typography                 | `--hls-font-display` / `--hls-font-sans` / `--hls-font-mono`                           | Plus Jakarta Sans / Inter / JetBrains Mono    | same                                          |
| Radii & Motion             | `--hls-radius-sm` (`4px`), `--hls-radius-md` (`6px`), `--hls-dur-fast` (`110ms`)       | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                             |
| :--------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HDS buttons, badges, AppFrame, forms, pagination, snippets | `primitives.tsx`                 | `<HlsButton>`, `<HlsBadge>`, `<HlsBadgeCount>`, `<HlsPageHeader>`, `<HlsAlert>`, `<HlsField>`, `<HlsSelect>`, `<HlsToggle>`, `<HlsCopySnippet>`, `<HlsReveal>`, `<HlsPagination>` |
| HCP developer platform landing & product lifecycle tabs    | `examples/landing.tsx`           | Full-width `#000000` HCP header & nav, geometric display `<h1>` hero, 6-product Terraform/Vault/Consul/Nomad/Packer/Boundary switcher with live HCL, multi-region strip & footer  |
| HCP AppFrame workspace runs & drift diff drawer            | `examples/workspace.tsx`         | `#000000` utility bar + left dark navigation sidebar, org/project breadcrumb, workspace run queue, interactive state lock toggle, and live drift diff drawer                      |
| Terraform HCL plan diff & Sentinel policy override         | `examples/content-or-chat.tsx`   | Expandable `+ / ~ / -` resource diff tree, HCL module inspector tabs, Sentinel hard/soft-mandatory override flow, and live Confirm & Apply timeline                               |
| Vault dynamic secret leases & OIDC workload identity       | `examples/auth-and-settings.tsx` | Tabbed HCP settings shell, Vault dynamic TTL controls, validated AWS/GCP OIDC trust policy editor, service principal keys, and audit stream toggles                               |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Dual-Ring Focus (`focus-visible`)**: Every button, filter badge, select, toggle, and input MUST expose `.hls-focus-ring` or `.hls-input-shell` bound to `--hls-shadow-focus`.
2. **Loading & Run Execution**: Render `<HlsButton loading>` (`<HlsSpinner>` + `aria-busy`) while queueing plans or validating OIDC policies, and `<HlsSkeleton>` for pending rows.
3. **Inline Validation Errors**: Invalid fields apply `.hls-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--hls-critical-ink`.
4. **Disabled & Empty States**: Dim disabled controls (`opacity-45`) and present a clear `<HlsAlert>` recovery action when a filter narrows results to zero rows.
5. **Reduced Motion**: Collapse `.hls-btn-motion`, `.hls-input-shell`, `.hls-panel-in`, `.hls-pulse-run`, `.hls-spinner`, and `.hls-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair Vault Gold `#ffcf25` with `--hls-ink-on-vault` (`#1a1600`) and keep console surfaces calm:
  ```tsx
  <HlsCard title="prod-eu-core-vpc" right={<HlsBadge tone="terraform">Terraform</HlsBadge>}>
    <HlsBadge tone="vault" solid>
      Vault OIDC
    </HlsBadge>
  </HlsCard>
  ```
- **DON'T** put white text on Vault Gold or omit `+ / ~ / -` diff prefixes:
  ```tsx
  {
    /* BAD: illegible white-on-yellow and color-only diff */
  }
  <div className="bg-[#ffcf25] text-white rounded-3xl p-6">subnet changed</div>;
  ```
- **DO** apply `.hls-tabular` and `--hls-font-mono` to run IDs, resource addresses, TTL counters, and state serials.
- **DON'T** copy upstream MPL-2.0 files or proprietary SVG logos — always render `HeliosPrismMark` and clean-room `lucide-react` strokes.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state engine, and IaC backend adapters.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URL declared in `pack.json`.
- Verify both Light (`:root`, default) and Dark (`.dark`) modes, narrow viewport horizontal safety (`overflow-x-auto` on tables & HCL diffs), dual-ring keyboard focus, and inline form validation before shipping.
