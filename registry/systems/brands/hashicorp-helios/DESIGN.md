# DESIGN.md — HashiCorp Helios Design System (HDS & HCP Console Spec)

> Unofficial **100% clean-room** MIT study inspired by the **HashiCorp Helios Design System** (`helios.hashicorp.design`, `github.com/hashicorp/design-system`, `@hashicorp/design-system-tokens`) and the **HashiCorp Cloud Platform (HCP)** console grammar. Because the upstream repository is licensed under `MPL-2.0`, every CSS custom property, specification table, clean-room geometric mark (`HeliosPrismMark`), and React component in this pack is authored from scratch with zero copied upstream files, icons, or font binaries.

---

## 1. Philosophy & Visual Thesis: Stark Utility Chrome Meets Restrained Cloud Neutrality

Infrastructure lifecycle platforms execute high-consequence mutations: provisioning multi-region VPC topologies in Terraform, rotating dynamic root leases in Vault, enforcing default-deny service intentions in Consul, scheduling heterogeneous workloads in Nomad, baking immutable machine images in Packer, and brokering zero-trust sessions in Boundary. Decorative visual noise erodes operator confidence. Helios solves multi-product cloud governance through four architectural commitments:

1. **Stark `#000000` HCP Global Chrome (`--hls-chrome-bg`)**: The top utility bar (`#000000` with `#ffffff` navigation labels and `#262932` structural hairlines) and dark charcoal AppFrame navigation rail (`--hls-sidebar-bg: #12141b`) establish unmistakable HashiCorp Cloud Platform authority across both light and dark content themes.
2. **Restrained Neutral Content Canvas (`#f7f8fa` → `#ffffff`, Dark `#0d0e12` → `#15171e` → `#1d202a`)**: Workspace tables, Terraform run diffs, and Vault lease panels live on calm, quiet surfaces separated by crisp `1px` borders (`--hls-border`) and delicate `--hls-shadow-low` elevation so semantic signals (`+ create`, `~ update`, `- destroy`, `Hard-Mandatory`) read instantaneously.
3. **Official Six-Product Color Taxonomy**: Rather than painting entire layouts in competing brand gradients, Helios anchors all six products inside one unified shell using calibrated accent badges, subtle surface washes, and top-hairline bars:
   - **Terraform** (`--hls-prod-terraform`: `#7b42bc` light / `#a879e0` dark)
   - **Vault** (`--hls-prod-vault`: `#ffcf25` paired with `#1a1600` ink on gold; `#7a5600` light text ink)
   - **Consul** (`--hls-prod-consul`: `#e03875` / `#d01c5b` strong; `#ec5e92` dark)
   - **Nomad** (`--hls-prod-nomad`: `#06d092` / `#008661` strong; `#042219` ink on fill)
   - **Packer** (`--hls-prod-packer`: `#02a8ef` with `#041926` ink on fill; `#006494` light text ink)
   - **Boundary** (`--hls-prod-boundary`: `#f24c53` with `#1f0406` ink on fill; `#b21b22` light text ink)
4. **Action Blue Exclusivity (`--hls-action`)**: Interactive primary buttons, active tabs, and dual-ring keyboard focus indicators anchor exclusively to Action Blue (`#1060ff`, hover `#0c56e9`), cleanly separated from product accents and destructive crimson (`--hls-critical`).

---

## 2. Color & Surface Hierarchy (`:root` Light Default + `.dark`)

All semantic tokens map deterministically between Helios's default Light Console (`:root`) and calibrated Deep HCP Dark Mode (`.dark`):

| CSS Token (`tokens.css`)                            | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                     | Console Semantic Role                                                                        |
| :-------------------------------------------------- | :------------------------------------ | :-------------------------------------- | :------------------------------------------------------------------------------------------- |
| `--hls-chrome-bg` / `--hls-chrome-ink`              | `#000000` / `#ffffff`                 | `#000000` / `#ffffff`                   | Stark HCP top utility bar & navigation ink                                                   |
| `--hls-chrome-surface` / `--hls-chrome-hover`       | `#14161d` / `#222633`                 | `#12141b` / `#212533`                   | HCP top bar switcher pills, command triggers, dark utility wells                             |
| `--hls-chrome-muted` / `--hls-chrome-border`        | `#a8b0be` / `#262932`                 | `#a8b0be` / `#252833`                   | Secondary chrome breadcrumbs and dark header hairlines                                       |
| `--hls-sidebar-bg` / `--hls-sidebar-hover`          | `#12141b` / `#1e212d`                 | `#111319` / `#1a1e28`                   | HCP AppFrame product sidebar rail & hover item fill                                          |
| `--hls-sidebar-active` / `--hls-sidebar-border`     | `#262b3b` / `#252936`                 | `#232836` / `#232734`                   | Selected AppFrame nav item & sidebar hairline divider                                        |
| `--hls-sidebar-ink` / `--hls-sidebar-muted`         | `#f1f4f9` / `#98a2b3`                 | `#f2f5f9` / `#99a3b7`                   | AppFrame sidebar primary labels & section headings                                           |
| `--hls-bg`                                          | `#f7f8fa`                             | `#0d0e12`                               | Primary restrained console page canvas                                                       |
| `--hls-surface`                                     | `#ffffff`                             | `#15171e`                               | Workspace cards, plan panels, form containers, table bodies                                  |
| `--hls-surface-subtle`                              | `#eff1f4`                             | `#1d202a`                               | Table headers, filter wells, secondary surfaces, skeleton placeholders                       |
| `--hls-surface-hover`                               | `#e7ebf0`                             | `#262a36`                               | Interactive row washes and secondary hover states                                            |
| `--hls-surface-code`                                | `#f3f5f8`                             | `#101218`                               | HCL plan diffs, CLI snippets, OIDC JSON trust policies                                       |
| `--hls-ink`                                         | `#11161f`                             | `#f2f5f9`                               | Primary headings, workspace names, active resource addresses                                 |
| `--hls-ink-secondary`                               | `#3b4351`                             | `#c2cad8`                               | Body copy, Sentinel policy descriptions, secondary table metadata                            |
| `--hls-ink-muted`                                   | `#586173`                             | `#99a3b7`                               | Column labels, timestamps, helper text, run serials                                          |
| `--hls-action` / `--hls-action-hover`               | `#1060ff` / `#0c56e9`                 | `#1060ff` / `#0c56e9`                   | Primary CTA fill (Confirm & Apply, Save OIDC Policy)                                         |
| `--hls-action-ink` / `--hls-action-soft`            | `#0a49c6` / `rgba(16, 96, 255, 0.1)`  | `#8ab8ff` / `rgba(75, 145, 255, 0.18)`  | Inline action links, active tabs (`--hls-ink-on-action`: `#ffffff`)                          |
| `--hls-prod-terraform` / `--hls-prod-terraform-ink` | `#7b42bc` / `#5c2b96`                 | `#a879e0` / `#cca6ff`                   | Terraform accent & badge ink (`--hls-prod-terraform-soft`, `--hls-ink-on-terraform`)         |
| `--hls-prod-vault` / `--hls-prod-vault-ink`         | `#ffcf25` / `#7a5600`                 | `#ffcf25` / `#ffd95a`                   | Vault gold & text ink (`--hls-prod-vault-soft`, `--hls-ink-on-vault`: `#1a1600`)             |
| `--hls-prod-consul` / `--hls-prod-consul-ink`       | `#e03875` / `#a8144b`                 | `#ec5e92` / `#ff8ab4`                   | Consul magenta (`--hls-prod-consul-strong`, `--hls-prod-consul-soft`, `--hls-ink-on-consul`) |
| `--hls-prod-nomad` / `--hls-prod-nomad-ink`         | `#06d092` / `#006b4d`                 | `#06d092` / `#5ce6ba`                   | Nomad emerald (`--hls-prod-nomad-strong`, `--hls-prod-nomad-soft`, `--hls-ink-on-nomad`)     |
| `--hls-prod-packer` / `--hls-prod-packer-ink`       | `#02a8ef` / `#006494`                 | `#02a8ef` / `#63cdff`                   | Packer sky (`--hls-prod-packer-soft`, `--hls-ink-on-packer`: `#041926`)                      |
| `--hls-prod-boundary` / `--hls-prod-boundary-ink`   | `#f24c53` / `#b21b22`                 | `#f24c53` / `#ff8c91`                   | Boundary coral (`--hls-prod-boundary-soft`, `--hls-ink-on-boundary`: `#1f0406`)              |
| `--hls-critical` / `--hls-critical-hover`           | `#c01a24` / `#9e131b`                 | `#c8232d` / `#a81a23`                   | Destructive CTA fill (`--hls-ink-on-critical`: `#ffffff`)                                    |
| `--hls-critical-ink` / `--hls-critical-soft`        | `#a3161f` / `rgba(192, 26, 36, 0.1)`  | `#ff9197` / `rgba(235, 76, 86, 0.2)`    | Hard-Mandatory policy failure, `- destroy` diff lines, form errors                           |
| `--hls-warning` / `--hls-warning-ink`               | `#c47200` / `#7d4700`                 | `#e8982a` / `#f7bd63`                   | Drift alerts, Soft-Mandatory overrides, `~ update` diff (`--hls-warning-soft`)               |
| `--hls-success` / `--hls-success-ink`               | `#008661` / `#006b4d`                 | `#2abd76` / `#6be3a8`                   | Applied runs, Sentinel passes, `+ create` diff lines (`--hls-success-soft`)                  |
| `--hls-border` / `--hls-border-strong`              | `#d7dce3` / `#adb6c4`                 | `#2a2e3b` / `#41485c`                   | `1px` panel edges, form borders, secondary button strokes                                    |
| `--hls-border-focus` / `--hls-border-critical`      | `#1060ff` / `rgba(192, 26, 36, 0.58)` | `#8ab8ff` / `rgba(255, 145, 151, 0.62)` | Dual-ring focus border and invalid input outline                                             |
| `--hls-divider`                                     | `rgba(17, 22, 31, 0.09)`              | `rgba(242, 245, 249, 0.09)`             | Horizontal row separators and panel header dividers                                          |

---

## 3. Typography & CJK Discipline

HashiCorp surfaces combine geometric editorial headings on developer marketing pages with ultra-crisp neutral console tables and monospaced HCL/CLI payloads:

- **Display Stack (`--hls-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Tight `-0.03em` tracking at `32px–48px` captures the crisp geometric authority of HashiCorp Cloud Platform hero headlines.
- **Console UI Stack (`--hls-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Engineered for dense `12px–14px` workspace tables, AppFrame navigation items, and Sentinel policy descriptions.
- **HCL & CLI Monospace (`--hls-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly enforces column alignment for resource addresses (`module.edge_vpc.aws_subnet.private[0]`), diff prefixes (`+`, `~`, `-`), Vault lease IDs, and OIDC subject templates.
- **Tabular Numerals (`.hls-tabular`)**: Always apply `.hls-tabular` to resource counts (`+4 / ~2 / -1`), lease TTL durations (`900s`), state serial numbers (`#419`), and pagination ranges.

| Type Role                  | Font Token           | Size / Line-Height   | Weight    | Application                                                     |
| :------------------------- | :------------------- | :------------------- | :-------- | :-------------------------------------------------------------- |
| **Platform Hero Display**  | `--hls-font-display` | `32px–46px` / `1.08` | `700`     | HCP landing hero headline, architectural section banners        |
| **AppFrame Page Title**    | `--hls-font-display` | `20px–26px` / `1.2`  | `600–700` | PageHeader `<h1>` across Workspaces, Runs, and Vault Settings   |
| **Card / Section Header**  | `--hls-font-sans`    | `14px–15px` / `1.35` | `600`     | Plan diff panels, Sentinel policy gates, OIDC form sections     |
| **UI Body & Table Row**    | `--hls-font-sans`    | `13px` / `1.45`      | `400–500` | Workspace rows, sidebar links, alerts, button labels            |
| **Caption & Table Header** | `--hls-font-sans`    | `11px` / `1.3`       | `600`     | Tracked uppercase column headers, metadata (`--hls-ink-muted`)  |
| **HCL Diff & Run ID**      | `--hls-font-mono`    | `12px` / `1.55`      | `400–500` | HCL blocks, `+ / ~ / -` resource diffs, CLI commands, OIDC JSON |

---

## 4. Layout Rhythm, HCP AppFrame Anatomy & Responsive Safety

1. **HCP AppFrame Shell**: Console screens anchor to a full-bleed `48px` `#000000` top utility bar (`--hls-chrome-bg`) carrying the product switcher, `org / project` breadcrumb, and global controls, paired with a collapsible `232px` dark AppFrame sidebar (`--hls-sidebar-bg`) on desktop (`lg:flex`) and a compact drawer toggle on narrow viewports.
2. **Structured Radius Scale**: `--hls-radius-sm` (`4px`) for inline badges, diff code chips, and compact controls; `--hls-radius-md` (`6px`) for primary buttons, text inputs, selects, and alert banners; `--hls-radius-lg` (`8px`) for outer console cards and drawers; `--hls-radius-pill` (`9999px`) solely for live run dots, badge counts, and toggle thumbs.
3. **Shallow Tactile Elevation**: Standard cards sit flat with `1px solid var(--hls-border)` and `--hls-shadow-low`; active inspect drawers and featured suite panels step up to `--hls-shadow-mid`.
4. **Narrow Viewport Safety**: All root containers enforce `overflow-x-hidden`, grid children use `min-w-0`, wide workspace tables and monospace HCL/JSON blocks sit inside `overflow-x-auto` wrappers, and filter toolbars wrap cleanly without horizontal overflow at `390px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Mark & Icons**: `HeliosPrismMark` (layered geometric hexagon prism) and `HlsIcon` (`lucide-react` at `1.65px` stroke width across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Buttons & Actions**: `HlsButton` (`primary`, `secondary`, `critical`, `tertiary`; sizes `sm`, `md`, `lg`; embedded `HlsSpinner` loading state) and `HlsCopySnippet` (one-click CLI/HCL copy bar).
- **Badges & Counters**: `HlsBadge` covering all six product accents (`terraform`, `vault`, `consul`, `nomad`, `packer`, `boundary`) plus semantic states (`neutral`, `action`, `success`, `warning`, `critical`), and `HlsBadgeCount` for tabular counters.
- **Navigation & Structure**: `HlsPageHeader`, `HlsCard`, `HlsAlert`, `HlsReveal` (expandable disclosure), `HlsPagination`, and styled data tables.
- **Forms & Governance Controls**: `HlsField` (with `aria-invalid`, `aria-describedby`, and `role="alert"`), `HlsSelect`, `HlsToggle`, and `HlsSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                    | Default                                                       | Hover                          | Focus-Visible                               | Active / Selected                         | Disabled / Loading / Error                                                       |
| :--------------------------- | :------------------------------------------------------------ | :----------------------------- | :------------------------------------------ | :---------------------------------------- | :------------------------------------------------------------------------------- |
| **`HlsButton` (Primary)**    | `--hls-action` bg, `--hls-ink-on-action` ink, `6px` radius    | `--hls-action-hover` (`110ms`) | Dual ring `--hls-shadow-focus`              | Deep cobalt press                         | `opacity-45`; `loading` renders `HlsSpinner` + `aria-busy`                       |
| **`HlsButton` (Secondary)**  | `--hls-surface` bg, `1px` `--hls-border-strong`, `--hls-ink`  | `--hls-surface-subtle`         | Dual ring `--hls-shadow-focus`              | `--hls-surface-hover`                     | Clean dim without height shift                                                   |
| **`HlsButton` (Critical)**   | `--hls-critical` bg, `--hls-ink-on-critical` ink              | `--hls-critical-hover`         | Dual ring `--hls-shadow-focus`              | Deep crimson press                        | Protected confirmation for destroy runs                                          |
| **`HlsField` / `HlsSelect`** | `--hls-surface` bg, `1px` `--hls-border-strong`, `6px` radius | `--hls-ink-muted` border       | `--hls-border-focus` + `--hls-shadow-focus` | Caret / open menu                         | `.hls-input-error` (`--hls-critical` + `--hls-shadow-critical`) + `role="alert"` |
| **`HlsBadge` (Filter)**      | Soft domain tint + AA `-ink`, `4px` radius                    | Subtle border emphasis         | `.hls-focus-ring`                           | Solid border ring + `aria-pressed="true"` | Tabular count support                                                            |

### Utilitarian Motion Choreography

| Token                 | Value                        | Choreography Role                                                                                            |
| :-------------------- | :--------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `--hls-dur-fast`      | `110ms`                      | Button, tab, badge filter, toggle switch, and focus ring transitions (`.hls-btn-motion`, `.hls-input-shell`) |
| `--hls-dur-panel`     | `180ms`                      | Plan diff disclosures, Sentinel alerts, and drift drawers (`.hls-panel-in`)                                  |
| `--hls-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp zero-overshoot console deceleration                                                                    |

All animations and keyframes (`hls-panel-in`, `hls-pulse-run`, `hls-spin`, `hls-shimmer`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background, muted label, CTA, HCP chrome bar, and product badge pair exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both Light (`:root`) and Dark (`.dark`) modes:

| Pair Checked                                                       | Light Mode Ratio     | Dark Mode Ratio       | Grade |
| :----------------------------------------------------------------- | :------------------- | :-------------------- | :---- |
| `--hls-ink` on `--hls-bg`                                          | `17.06:1`            | `17.64:1`             | AAA   |
| `--hls-ink` on `--hls-surface`                                     | `18.13:1`            | `16.37:1`             | AAA   |
| `--hls-ink-muted` on `--hls-bg`                                    | `5.86:1`             | `7.60:1`              | AA+   |
| `--hls-ink-muted` on `--hls-surface`                               | `6.23:1`             | `7.06:1`              | AA+   |
| `--hls-ink-on-action` (`#ffffff`) on `--hls-action` (`#1060ff`)    | `5.07:1`             | `5.07:1`              | AA    |
| `--hls-chrome-ink` (`#ffffff`) on `--hls-chrome-bg` (`#000000`)    | `21.00:1`            | `21.00:1`             | AAA   |
| `--hls-ink-on-vault` (`#1a1600`) on `--hls-prod-vault` (`#ffcf25`) | `12.26:1`            | `12.26:1`             | AAA   |
| `--hls-prod-vault-ink` on `--hls-surface`                          | `6.65:1` (`#7a5600`) | `11.86:1` (`#ffd95a`) | AA+   |
| `--hls-prod-terraform-ink` on `--hls-surface`                      | `9.37:1` (`#5c2b96`) | `8.10:1` (`#cca6ff`)  | AAA   |
| `--hls-prod-consul-ink` on `--hls-surface`                         | `7.33:1` (`#a8144b`) | `7.39:1` (`#ff8ab4`)  | AAA   |
| `--hls-prod-nomad-ink` on `--hls-surface`                          | `6.54:1` (`#006b4d`) | `10.43:1` (`#5ce6ba`) | AA+   |
| `--hls-prod-packer-ink` on `--hls-surface`                         | `6.46:1` (`#006494`) | `9.06:1` (`#63cdff`)  | AA+   |
| `--hls-prod-boundary-ink` on `--hls-surface`                       | `6.83:1` (`#b21b22`) | `7.28:1` (`#ff8c91`)  | AA+   |
| `--hls-ink-on-critical` on `--hls-critical`                        | `6.15:1`             | `5.62:1`              | AA+   |

Light-to-dark canvas relative luminance separation is `0.934` (`#f7f8fa` vs `#0d0e12`), ensuring unmistakable polarity switching without washing out borders or diff prefixes.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** copy source CSS, Flight icon SVGs, brand trademark logos, or font files from `hashicorp/design-system` (`MPL-2.0`) — keep every token, icon, and component 100% clean-room authored under MIT.
2. **NEVER** place white text on Vault Gold (`#ffcf25`), Nomad Emerald (`#06d092`), or Packer Sky (`#02a8ef`) fills — always pair bright product fills with their calibrated dark inks (`--hls-ink-on-vault: #1a1600`, `--hls-ink-on-nomad: #042219`, `--hls-ink-on-packer: #041926`) and use `-ink` tokens for text on neutral cards.
3. **NEVER** replace the stark `#000000` HCP top utility bar with a floating rounded marketing pill header inside console pages — AppFrame chrome is flush, architectural, and authoritative.
4. **NEVER** omit explicit `+`, `~`, `-` text prefixes inside Terraform plan diffs — color alone cannot carry destructive diff semantics for color-vision-deficient operators.
5. **NEVER** inflate console controls into `24px` pill cards or apply playful spring bounce hover animations.
6. **NEVER** skip accessible inline validation (`aria-invalid="true"`, `role="alert"`) on Vault OIDC or Sentinel policy override inputs, or `overflow-x-auto` wrappers on wide tables and HCL diffs.
7. **NEVER** leave console landing pages with abrupt vertical voids — pair hero, product lifecycle suite, architecture telemetry, and a complete developer footer.
