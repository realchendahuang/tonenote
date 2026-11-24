# AWS Cloudscape Cloud Console — AI Coding Skill (`aws-cloudscape`)

Use this skill to build cloud-scale operations consoles, split-panel resource tables, collapsible navigation & help drawers, Alert Flashbars, and VPC/IAM settings grounded in **AWS Cloudscape Design System** (`cloudscape-design/components` & `cloudscape-design/design-tokens`, `Apache-2.0`): persistent `#0f1b2a` slate-blue top bar, `16px` Visual Refresh containers, pill buttons (`#0972d3` / `#539fe5`), and high-density tabular telemetry.

---

## Step 1: Verified Token Quick Reference (`tokens.css`)

| Role                      | CSS Token (`tokens.css`)                                                        | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :------------------------ | :------------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Persistent Slate TopNav   | `--cld-nav-bg` / `--cld-nav-ink`                                                | `#0f1b2a` / `#f2f5f8`             | `#0a121d` / `#f2f5f8`             |
| Console Canvas / Card     | `--cld-bg` / `--cld-surface`                                                    | `#f4f6f8` / `#ffffff`             | `#0f1b2a` / `#162436`             |
| Table Header / Selected   | `--cld-surface-alt` / `--cld-surface-selected`                                  | `#fafafa` / `#eaf3fc`             | `#1c2d42` / `#182d47`             |
| Primary Blue / On-Blue    | `--cld-blue` / `--cld-ink-on-blue`                                              | `#0972d3` / `#ffffff`             | `#539fe5` / `#000716`             |
| Blue Soft / Link Ink      | `--cld-blue-soft` / `--cld-blue-ink`                                            | `#eaf3fc` / `#065fb0`             | `#182d47` / `#8ac4f8`             |
| Service Orange Accent     | `--cld-orange` / `--cld-orange-soft` / `--cld-orange-ink`                       | `#ec7211` / `#fff4eb` / `#a84300` | `#ff9900` / `#36220c` / `#ffb347` |
| Healthy / Warning / Error | `--cld-green-ink` / `--cld-amber-ink` / `--cld-red-ink`                         | `#036b12` / `#804d00` / `#b5121b` | `#6be088` / `#f5c45e` / `#ff9692` |
| Ink Hierarchy (1 / 2 / 3) | `--cld-ink` / `--cld-ink-secondary` / `--cld-ink-muted`                         | `#000716` / `#414d5c` / `#596573` | `#edf2f7` / `#b8c7d9` / `#9eb1c7` |
| Borders                   | `--cld-border` / `--cld-border-strong`                                          | `#d5dbdb` / `#879596`             | `#2e4259` / `#4e6785`             |
| Radii                     | `--cld-radius-md` / `--cld-radius-lg` / `--cld-radius-pill`                     | `8px` / `16px` / `9999px`         | same                              |
| Motion                    | `--cld-dur-fast` (`115ms`), `--cld-dur-drawer` (`180ms`), `--cld-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & patterns                                                                                                                                                                                               |
| :--------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual Refresh cards, Flashbars, pill CTAs, 7-state fields | `primitives.tsx`                 | `<CldButton variant="primary \| normal \| link \| danger" loading>`, `<CldContainer header>`, `<CldFlashbar tone="info \| success \| warning \| error">`, `<CldStatusIndicator>`, `<CldTextField error>`, `<CldSwitch>` |
| Console home dashboard & multi-region overview             | `examples/landing.tsx`           | Slate-blue TopNav (`--cld-nav-bg`), live Flashbar, regional capacity metrics, quick-launch wizard cards                                                                                                                 |
| AppLayout collapsible drawer & Split-Panel table           | `examples/workspace.tsx`         | Collapsible side drawer navigation, stacked Flashbars, dense filterable compute table (`overflow-x-auto`) + interactive Split Panel tabs                                                                                |
| Ops runbook & toggleable Help Panel drawer                 | `examples/content-or-chat.tsx`   | Step-by-step troubleshooting playbook, CLI snippet switcher, collapsible right Help Panel drawer                                                                                                                        |
| VPC CIDR / IAM policy validation & quota settings          | `examples/auth-and-settings.tsx` | Validated CIDR/role form (`aria-invalid` + `role="alert"`), cross-region toggles, scrollable quota table                                                                                                                |

---

## Step 3: 7-State Interactive & Accessibility Rules

1. **Keyboard Focus**: Bind `.cld-focus-ring` (`--cld-shadow-focus`) on pill buttons, drawer items, Flashbar close triggers, and table row selectors; bind `.cld-input-shell` on inputs.
2. **Loading & Async Provisioning**: Use `<CldButton loading>` (`aria-busy="true"` + `<CldSpinner />`) and `<CldSkeleton>` for resource polling states.
3. **Inline Validation Errors**: Set `aria-invalid="true"`, `.cld-input-error`, and `role="alert"` copy in `--cld-red-ink`.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.cld-btn-motion`, `.cld-drawer-in`, `.cld-flash-in`, `.cld-spinner`, and `.cld-skeleton`.

---

## Step 4: Do / Don't TSX Patterns

```tsx
// DO: Visual Refresh 16px container, pill primary CTA, and stacked Flashbar
<CldFlashbar tone="info" title="Kernel patch ready" message="us-east-1 nodes staged for zero-downtime rollover." />
<CldContainer title="Compute Instances" actions={<CldButton variant="primary">Launch Instance</CldButton>}>
  {/* overflow-x-auto resource table */}
</CldContainer>

// DON'T: Never render white ink on dark sky-blue or omit overflow-x-auto on wide tables
// BAD: <button className="bg-[#539fe5] text-white rounded-none">Launch</button>
```

- **DO** keep the top global bar anchored in `--cld-nav-bg` (`#0f1b2a` / `#0a121d`) across both themes.
- **DO** apply `--cld-font-mono` and `.cld-tabular` to every instance ID, CIDR block, IPv4, and throughput column.
- **DON'T** include proprietary AWS logos or Amazon Ember binary font files.

---

## Step 5: Host Adoption Checklist

- Load `Open Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` in `pack.json`.
- Verify both Light (`:root`) and Dark (`.dark`) themes maintain `>= 4.5:1` contrast with zero hardcoded polarity hex leaks.
- Confirm collapsible drawer toggles, Flashbar dismissal, Split Panel tab switching, and `390px` horizontal safety.
