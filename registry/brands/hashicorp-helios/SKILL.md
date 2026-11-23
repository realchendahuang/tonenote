# HashiCorp Helios IaC Console — AI Coding Skill (`hashicorp-helios`)

Use this skill to craft infrastructure-as-code consoles, multi-product cloud control planes, HCL plan diff viewers, policy-as-code gates, and OIDC credential settings inspired by **HashiCorp Helios** (100% clean-room authored under MIT; zero MPL-2.0 upstream files copied): restrained neutral canvas (`#f7f8fa` / `#ffffff` Light, `#0f131a` / `#161b24` Dark), Action Cobalt (`#0c56e9`), four-domain multi-product accent badges, and crisp security/policy state tags.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic tokens instead of hardcoding raw hex values:

| Role                      | CSS Token (`tokens.css`)                                                                         | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------ | :----------------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Neutral Canvas & Card     | `--hls-bg` / `--hls-surface`                                                                     | `#f7f8fa` / `#ffffff`                         | `#0f131a` / `#161b24`                         |
| Subtle / HCL Code Well    | `--hls-surface-subtle` / `--hls-surface-code`                                                    | `#eff1f4` / `#f3f5f8`                         | `#1e2532` / `#121720`                         |
| Action Cobalt Primary     | `--hls-action` / `--hls-action-ink` / `--hls-ink-on-action`                                      | `#0c56e9` / `#0a49c6` / `#ffffff`             | `#1b64f2` / `#8ab8ff` / `#ffffff`             |
| Multi-Product Inks        | `--hls-prod-iac-ink` / `--hls-prod-secrets-ink` / `--hls-prod-mesh-ink` / `--hls-prod-fleet-ink` | `#5c2b96` / `#784900` / `#9c1454` / `#086143` | `#cca6ff` / `#f5c458` / `#ff8fc2` / `#6ae6ba` |
| Policy Semantic Inks      | `--hls-success-ink` / `--hls-warning-ink` / `--hls-critical-ink`                                 | `#07623b` / `#824500` / `#a3161f`             | `#6be3a8` / `#f7bd63` / `#ff9197`             |
| Ink Hierarchy (1 / 2 / 3) | `--hls-ink` / `--hls-ink-secondary` / `--hls-ink-muted`                                          | `#11161f` / `#3b4351` / `#586173`             | `#f2f5f9` / `#c0c9d6` / `#98a4b8`             |
| Borders & Focus           | `--hls-border` / `--hls-border-strong` / `--hls-border-focus`                                    | `#d7dce3` / `#adb6c4` / `#0c56e9`             | `#2a3342` / `#3f4b61` / `#8ab8ff`             |
| Radii & Motion            | `--hls-radius-sm` (`4px`), `--hls-radius-md` (`6px`), `--hls-dur-fast` (`110ms`)                 | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                  | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                   |
| :---------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Action buttons, multi-product badges, policy tags, alerts, fields | `primitives.tsx`                 | `<HlsButton variant="primary \| secondary \| critical \| tertiary" loading>`, `<HlsBadge tone="iac \| secrets \| mesh \| fleet \| success \| warning \| critical \| action \| neutral">`, `<HlsCard>`, `<HlsAlert>`, `<HlsField error>`, `<HlsToggle>`, `<HlsSkeleton>` |
| Multi-product IaC cloud overview & suite switcher                 | `examples/landing.tsx`           | Restrained neutral control-plane overview, 4-product accent cards (`StrataPlan`, `KeyKeep`, `MeshLink`, `RunFleet`), and compliance posture bar                                                                                                                         |
| Infrastructure workspace runs & drift inspection table            | `examples/workspace.tsx`         | Searchable workspace run table, product & policy filters, drift inspector card, and one-click zero-match recovery banner                                                                                                                                                |
| HCL plan diff & policy-as-code gate review                        | `examples/content-or-chat.tsx`   | Structured `+ / ~ / -` resource diff viewer, collapsible HCL attributes, Advisory vs Hard-Mandatory policy gate matrix, and apply simulation                                                                                                                            |
| OIDC federation & dynamic secret lease config                     | `examples/auth-and-settings.tsx` | Validated OIDC issuer & TTL lease form (`aria-invalid` + `role="alert"`), policy enforcement toggles, and webhook verification card                                                                                                                                     |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Dual-Ring Focus (`focus-visible`)**: Every button, product filter badge, toggle, and input MUST expose `.hls-focus-ring` using `--hls-shadow-focus`.
2. **Loading & Plan Execution**: Display `<HlsButton loading>` (`<HlsSpinner>` + `aria-busy`) during plan runs or OIDC validation, and `<HlsSkeleton>` while workspace states load.
3. **Inline Validation Errors**: Pair invalid fields with `.hls-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--hls-critical-ink`.
4. **Disabled & Empty States**: Dim disabled actions (`opacity-45`) and render a structured recovery `<HlsAlert>` with a reset CTA whenever workspace filters return zero rows.
5. **Reduced Motion**: Collapse `.hls-btn-motion`, `.hls-input-shell`, `.hls-panel-in`, `.hls-pulse-run`, `.hls-spinner`, and `.hls-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** keep the console surface neutral and distinguish infrastructure domains via calibrated multi-product badges:
  ```tsx
  <HlsCard title="prod-eu-network" right={<HlsBadge tone="iac">StrataPlan</HlsBadge>}>
    <HlsBadge tone="warning" dot>
      Drift Detected
    </HlsBadge>
  </HlsCard>
  ```
- **DON'T** saturate entire panels with neon product backgrounds or omit `+ / ~ / -` symbols on resource diffs:
  ```tsx
  {
    /* BAD: loud non-neutral chrome and inaccessible color-only diff */
  }
  <div className="bg-purple-600 text-yellow-200 rounded-3xl p-6">subnet changed</div>;
  ```
- **DO** apply `.hls-tabular` and `--hls-font-mono` to run IDs, resource addresses, TTL counters, and state serials.
- **DON'T** copy any MPL-2.0 upstream files or proprietary HashiCorp trademarks — keep `StrataPrismMark` and `StrataGrid Cloud` 100% clean-room.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state engine, and IaC backend adapters.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Verify both Light (`:root`, default) and Dark (`.dark`) modes, `390px` horizontal safety (`overflow-x-auto` on tables & HCL diffs), dual-ring keyboard focus, and inline form errors before shipping.
