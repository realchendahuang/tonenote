# JetBrains Ring UI Developer Ecosystem — AI Coding Skill (`jetbrains-ring`)

Use this skill to build high-density developer web tools, YouTrack-style issue trackers with structured Query Assist bars, TeamCity-style CI/CD build pipeline inspectors, and Hub VCS/permission consoles grounded in **JetBrains Ring UI** (`JetBrains/ring-ui`, Apache-2.0) and the **IntelliJ Islands** surface grammar: `#1e1f22` / `#2b2d30` / `#393b40` dark island surfaces (paired with `#f7f8fa` / `#ffffff` Light mode), `#3574f0` cobalt focus accents, `28px–32px` compact IDE toolbars, and `JetBrains Mono` + `Inter` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume these semantic tokens instead of hardcoding polarity-bound colors:

| Role                      | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                       | Light (`:root`)                               |
| :------------------------ | :------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- |
| Islands Canvas Backdrop   | `--jbr-bg`                                                                      | `#1e1f22`                                     | `#f7f8fa`                                     |
| Tool Window / Island Card | `--jbr-surface` / `--jbr-surface-elevated`                                      | `#2b2d30` / `#393b40`                         | `#ffffff` / `#ebecf0`                         |
| Query Assist / Log Well   | `--jbr-surface-inset` / `--jbr-surface-code`                                    | `#18191c` / `#1a1b1e`                         | `#f0f1f4` / `#f2f3f6`                         |
| Islands Cobalt & Primary  | `--jbr-brand-cobalt` / `--jbr-primary` / `--jbr-primary-ink`                    | `#3574f0` / `#2a63d4` / `#96bdff`             | `#3574f0` / `#2a63d4` / `#2155bd`             |
| Build & QA Status Fills   | `--jbr-success` / `--jbr-warning` / `--jbr-danger` / `--jbr-purple`             | `#207a43` / `#e08b1f` / `#c9343b` / `#9d7cf0` | `#207a43` / `#e08b1f` / `#c9343b` / `#7346c9` |
| Ink Hierarchy (1 / 2 / 3) | `--jbr-ink` / `--jbr-ink-secondary` / `--jbr-ink-muted`                         | `#f2f3f5` / `#c6c9d2` / `#a5aab8`             | `#1e1f22` / `#494b57` / `#5b5f6e`             |
| Hairlines & Dividers      | `--jbr-border` / `--jbr-border-strong` / `--jbr-border-focus` / `--jbr-divider` | `#393b40` / `#4e5157` / `#6b9eff` / 10%       | `#d3d5db` / `#b4b8c2` / `#3574f0` / 10%       |
| Compact IDE Geometry      | `--jbr-control-h-sm` / `--jbr-control-h` / `--jbr-control-h-lg`                 | `24px` / `28px` / `32px`                      | same                                          |
| Island Radii              | `--jbr-radius-xs` / `--jbr-radius-sm` / `--jbr-radius-md` / `--jbr-radius-lg`   | `3px` / `4px` / `6px` / `8px`                 | same                                          |
| Motion                    | `--jbr-dur-fast` (`100ms`), `--jbr-dur-panel` (`160ms`), `--jbr-ease-snap`      | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                          | Read first                       | Key primitives & interaction patterns                                                                                                                                                                          |
| :-------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28px–32px IDE buttons, Query Assist bar, badges, islands  | `primitives.tsx`                 | `<JbrButton variant="default \| primary \| success \| warning \| danger \| ghost" loading>`, `<JbrIsland>`, `<JbrQueryBar>`, `<JbrTag>`, `<JbrAlert>`, `<JbrSegmentedTabs>`, `<JbrInput error>`, `<JbrSwitch>` |
| IDE ecosystem overview & module switcher                  | `examples/landing.tsx`           | Islands dark-slate hero strip, `28px` module toolbar (`YouTrack` / `TeamCity` / `Space` equivalents), interactive build-chain preview, and compact tabular engineering metrics                                 |
| Structured issue query tracker & detail inspector         | `examples/workspace.tsx`         | Live Query Assist token bar (`project: CORE state: Open`), clickable filter chips, dense issue table with `overflow-x-auto`, split detail island, and zero-match recovery                                      |
| Multi-stage CI/CD build pipeline & compiler log inspector | `examples/content-or-chat.tsx`   | Connected pipeline stage cards (Compile → Unit Tests → Sign & Publish), live console output switcher, artifact checksums, and single-stage rerun loading state                                                 |
| Hub access tokens, VCS connections & runner quotas        | `examples/auth-and-settings.tsx` | Validated PAT & Git SSH endpoint form (`aria-invalid` + `role="alert"`), RBAC scope toggles, and tabular build agent quota table                                                                               |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every `28px–32px` button, query chip, island tab, switch, and recessed field MUST display `.jbr-focus-ring` using `--jbr-border-focus` and `--jbr-shadow-focus`.
2. **Loading & Async Execution**: Use `<JbrButton loading>` (rendering `<JbrSpinner>`) while triggering pipeline reruns or query refreshes, and `<JbrSkeleton>` when detail islands hydrate.
3. **Inline Validation Errors**: Invalid VCS URLs, query syntax errors, or token scopes MUST apply `.jbr-input-error`, `aria-invalid="true"`, and a `role="alert"` message styled in `--jbr-danger-ink`.
4. **Disabled & Empty States**: Render disabled actions at `opacity-45` with `cursor-not-allowed`, and provide a clean recovery callout with a one-click query reset when filters return zero issues.
5. **Reduced Motion**: Collapse `.jbr-btn-motion`, `.jbr-input-shell`, `.jbr-panel-in`, `.jbr-pulse-runner`, `.jbr-spinner`, and `.jbr-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair `28px` compact controls with recessed `--jbr-surface-inset` Query Assist bars and `JetBrains Mono` issue keys:
  ```tsx
  <JbrIsland
    title="CORE · Active Sprint Issues"
    headerRight={<JbrTag tone="primary">CORE-2418</JbrTag>}
  >
    <JbrButton variant="primary" size="md">
      Run Query
    </JbrButton>
  </JbrIsland>
  ```
- **DON'T** put white text directly on raw `#3574f0` small buttons (`4.28:1` fails AA) or raw amber warning fills (`--jbr-warning`):
  ```tsx
  {
    /* BAD: fails WCAG AA for small button labels and breaks IDE density */
  }
  <button className="rounded-full bg-[#3574f0] px-6 py-4 text-white">Deploy</button>;
  ```
  Always use `--jbr-primary` (`#2a63d4`, `5.48:1`) with `--jbr-ink-on-primary` (`#ffffff`) for primary CTAs, reserve `--jbr-brand-cobalt` (`#3574f0`) for active focus lines and visual accents, and pair `--jbr-warning` with `--jbr-ink-on-warning` (`#18191c` / `#1e1f22`).
- **DO** wrap every multi-column issue or build-agent table in `overflow-x-auto` and apply `.jbr-tabular` + `--jbr-font-mono` to build numbers, durations, and SHAs.
- **DON'T** include JetBrains logos or trademarked product icons — always use clean-room `ForgelineMark` and fictional Forgeline DevSuite copy.

---

## Step 5: Host Adoption Checklist

- Preserve the host repository's router, issue/CI API client, and authentication hooks.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the font stylesheet URLs declared in `brand.json`.
- Audit both Dark (`.dark`, default) and Light (`:root`) modes, `390px` viewport wrapping (`min-w-0` + `overflow-x-auto`), keyboard focus indicators, and inline `role="alert"` validation before merging.
