# DESIGN.md — HashiCorp Helios Design System (StrataGrid IaC Console Spec)

> Unofficial **100% clean-room** open-source study inspired by **HashiCorp Helios** (`github.com/hashicorp/design-system`, `helios.hashicorp.design/`). Because the upstream repository uses `MPL-2.0`, every CSS custom property, specification table, React primitive, and interactive scene in this pack is authored from scratch with zero copied upstream files, icons, or fonts. Fictional multi-product suite **StrataGrid Cloud** (岩层云控台: `StrataPlan`, `KeyKeep`, `MeshLink`, `RunFleet`) embodies Helios's restrained neutral canvas, multi-product accent badges, policy-as-code verdicts, and HCL plan diff clarity.

---

## 1. Philosophy & Visual Thesis: Restrained Neutrality & Multi-Product Clarity

Infrastructure-as-code platforms orchestrate dangerous, irreversible mutations: destroying VPC subnets, rotating root encryption keys, and shifting service-mesh traffic across regions. Visual flair actively harms operator judgment. Helios solves multi-product cloud governance through four architectural commitments:

1. **Restrained Neutral Canvas (`#f7f8fa` → `#ffffff`, Dark `#0f131a` → `#161b24`)**: The surrounding console chrome stays aggressively quiet. Crisp `1px` borders (`--hls-border`) and delicate `--hls-shadow-low` card separation allow diff markers (`+`, `~`, `-`) and policy verdicts (`Hard-Mandatory`, `Advisory`, `Passed`) to carry instant perceptual weight.
2. **Multi-Product Color Coding**: Rather than re-skinning the entire navigation bar per tool, StrataGrid keeps one unified neutral shell and identifies each product pillar via compact, high-contrast domain badges: **StrataPlan** IaC purple (`--hls-prod-iac`), **KeyKeep** Secrets amber-gold (`--hls-prod-secrets`), **MeshLink** Service-Mesh magenta (`--hls-prod-mesh`), and **RunFleet** Scheduler emerald (`--hls-prod-fleet`).
3. **Action Cobalt Exclusivity (`--hls-action`)**: Interactive controls, focus rings, and active console tabs anchor to one unmistakable Action Cobalt (`#0c56e9` Light / `#1b64f2` Dark), cleanly separated from decorative product accents and destructive red (`--hls-critical`).
4. **Policy-as-Code Legibility**: Every run, workspace, and HCL plan block communicates compliance state unambiguously using paired status icons, monochrome diffs, and AA-verified semantic tint pills rather than raw colored body text.

---

## 2. Color & Surface Hierarchy (`:root` Light Default + `.dark`)

All color roles map symmetrically between Helios's default Light Console (`:root`) and calibrated Deep Cloud Slate Dark Mode (`.dark`):

| CSS Token (`tokens.css`)                        | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                    | Console Semantic Role                                                            |
| :---------------------------------------------- | :------------------------------------ | :------------------------------------- | :------------------------------------------------------------------------------- |
| `--hls-bg`                                      | `#f7f8fa`                             | `#0f131a`                              | Primary restrained console page canvas                                           |
| `--hls-surface`                                 | `#ffffff`                             | `#161b24`                              | Workspace cards, plan panels, form containers, table bodies                      |
| `--hls-surface-subtle`                          | `#eff1f4`                             | `#1e2532`                              | Table headers, secondary buttons, filter wells, skeleton bars                    |
| `--hls-surface-hover`                           | `#e7ebf0`                             | `#262f40`                              | Interactive row washes and secondary control hover fills                         |
| `--hls-surface-code`                            | `#f3f5f8`                             | `#121720`                              | HCL plan diff blocks, CLI commands, OIDC claim payloads                          |
| `--hls-ink`                                     | `#11161f`                             | `#f2f5f9`                              | Primary page headings, resource addresses, active table cells                    |
| `--hls-ink-secondary`                           | `#3b4351`                             | `#c0c9d6`                              | Body prose, policy explanations, secondary metadata                              |
| `--hls-ink-muted`                               | `#586173`                             | `#98a4b8`                              | Column headings, run timestamps, field helper copy                               |
| `--hls-action` / `--hls-action-hover`           | `#0c56e9` / `#0942b8`                 | `#1b64f2` / `#1053d6`                  | Primary CTA fill (Apply Plan, Save OIDC Policy)                                  |
| `--hls-action-ink` / `--hls-action-soft`        | `#0a49c6` / `rgba(12, 86, 233, 0.11)` | `#8ab8ff` / `rgba(75, 145, 255, 0.18)` | Action text links, active tabs, info pills (`--hls-ink-on-action`: `#ffffff`)    |
| `--hls-prod-iac` / `--hls-prod-iac-ink`         | `#7b42bc` / `#5c2b96`                 | `#9a66e0` / `#cca6ff`                  | StrataPlan IaC domain badge & accent (`--hls-prod-iac-soft`)                     |
| `--hls-prod-secrets` / `--hls-prod-secrets-ink` | `#c47f00` / `#784900`                 | `#e8a824` / `#f5c458`                  | KeyKeep Secrets domain badge & accent (`--hls-prod-secrets-soft`)                |
| `--hls-prod-mesh` / `--hls-prod-mesh-ink`       | `#ca2171` / `#9c1454`                 | `#e34a93` / `#ff8fc2`                  | MeshLink Service-Mesh domain badge & accent (`--hls-prod-mesh-soft`)             |
| `--hls-prod-fleet` / `--hls-prod-fleet-ink`     | `#0b7a55` / `#086143`                 | `#2abd8a` / `#6ae6ba`                  | RunFleet Workload Scheduler domain badge (`--hls-prod-fleet-soft`)               |
| `--hls-critical` / `--hls-critical-hover`       | `#c01a24` / `#9e131b`                 | `#c8232d` / `#a81a23`                  | Destructive plan/destroy CTA fill (`--hls-ink-on-critical`: `#ffffff`)           |
| `--hls-critical-ink` / `--hls-critical-soft`    | `#a3161f` / `rgba(192, 26, 36, 0.11)` | `#ff9197` / `rgba(235, 76, 86, 0.2)`   | Hard-Mandatory policy fail, destroy `-` lines, inline form errors                |
| `--hls-warning` / `--hls-warning-ink`           | `#c47200` / `#824500`                 | `#e8982a` / `#f7bd63`                  | Infrastructure drift alerts, Advisory policy warnings (`--hls-warning-soft`)     |
| `--hls-success` / `--hls-success-ink`           | `#0b7a4b` / `#07623b`                 | `#2abd76` / `#6be3a8`                  | Applied runs, passed policy checks, create `+` diff lines (`--hls-success-soft`) |
| `--hls-border` / `--hls-border-strong`          | `#d7dce3` / `#adb6c4`                 | `#2a3342` / `#3f4b61`                  | `1px` panel edges, input borders, secondary button strokes                       |
| `--hls-border-focus` / `--hls-border-critical`  | `#0c56e9` / `rgba(192, 26, 36, 0.55)` | `#8ab8ff` / `rgba(255, 145, 151, 0.6)` | Dual-ring focus border and invalid input outline                                 |
| `--hls-divider`                                 | `rgba(17, 22, 31, 0.09)`              | `rgba(242, 245, 249, 0.1)`             | Horizontal row separators and panel header dividers                              |

---

## 3. Typography & CJK Discipline

Infrastructure consoles mix concise prose with long dot-delimited resource addresses and policy rules:

- **Primary UI Stack (`--hls-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Tight `-0.02em` tracking on `20px–26px` console headings pairs with crisp `13px–14px` body copy.
- **HCL & Resource Monospace (`--hls-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used exclusively for HCL plan diffs, resource addresses (`module.edge_vpc.subnet.private[0]`), run IDs (`run-8f92c1a`), state serials, and OIDC subject templates.
- **CJK Legibility**: `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` ensure clean Simplified Chinese rendering across dense policy tables and multi-line warning callouts (`line-height: 1.55` for prose, `1.3` for compact table cells).
- **Tabular Precision (`.hls-tabular`)**: Always pair `.hls-tabular` with resource counts (`+4 / ~2 / -1`), lease TTL durations (`3600s`), and state serial numbers.

| Type Role                  | Font Token        | Size / Line-Height   | Weight    | Console Application                                              |
| :------------------------- | :---------------- | :------------------- | :-------- | :--------------------------------------------------------------- |
| **Control-Plane Title**    | `--hls-font-sans` | `22px–26px` / `1.22` | `600`     | Overview header, workspace page title                            |
| **Card / Section Header**  | `--hls-font-sans` | `14px–15px` / `1.35` | `600`     | Plan diff panel title, OIDC section header                       |
| **UI Body & Table Row**    | `--hls-font-sans` | `13px` / `1.45`      | `400–500` | Workspace rows, policy rules, button labels                      |
| **Caption & Table Header** | `--hls-font-sans` | `11px` / `1.3`       | `600`     | Tracked uppercase column headers, timestamps (`--hls-ink-muted`) |
| **HCL Diff & Run ID**      | `--hls-font-mono` | `12px` / `1.5`       | `400–500` | Resource addresses, `+ / ~ / -` diff blocks, ARN/OIDC claims     |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Structured Radius Scale**: `--hls-radius-sm` (`4px`) for inline badges, diff code chips, and compact controls; `--hls-radius-md` (`6px`) for primary buttons, text inputs, and alert banners; `--hls-radius-lg` (`8px`) for outer console cards and drawers; `--hls-radius-pill` (`9999px`) solely for live run dots and toggle switch thumbs.
2. **Shallow Tactile Elevation**: Standard panels sit flat with `1px solid var(--hls-border)` and `--hls-shadow-low`; highlighted suite cards and floating summary drawers step up to `--hls-shadow-mid`. Never drown light canvases in heavy drop shadows.
3. **Calm Header + Actionable Body**: Pair a quiet top console header (product prism mark + workspace breadcrumb + primary CTA) with cleanly separated `16px` (`gap-4`) card grids.
4. **390px & 540px Safety Contract**: All root containers declare `overflow-x-hidden`, every grid child uses `min-w-0`, wide workspace tables and long monospace HCL diff lines reside inside `overflow-x-auto` containers, and multi-product filter strips wrap cleanly (`flex-wrap`) without overflowing narrow mobile widths.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Clean-Room Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Icons**: `StrataPrismMark` (layered geometric diamond prism) and `HlsIcon` (`lucide-react` calibrated at `1.65px` stroke width across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Console Buttons**: `HlsButton` (`primary`, `secondary`, `critical`, `tertiary`) with crisp `6px` radii, `.hls-btn-motion`, `.hls-focus-ring`, and embedded `HlsSpinner` loading feedback.
- **Multi-Product & Policy Badges**: `HlsBadge` covering all four product accents (`iac`, `secrets`, `mesh`, `fleet`) alongside semantic policy states (`neutral`, `action`, `success`, `warning`, `critical`), supporting both static and interactive filter states.
- **Structured Containers & Form Controls**: `HlsCard`, `HlsAlert` (top/left accent border + icon + title + concise remediation copy), `HlsField` (validated input with `aria-invalid`, `aria-describedby`, and `role="alert"`), `HlsToggle`, and `HlsSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                   | Default                                                       | Hover                          | Focus-Visible                               | Active / Selected                         | Disabled / Loading / Error                                                       |
| :-------------------------- | :------------------------------------------------------------ | :----------------------------- | :------------------------------------------ | :---------------------------------------- | :------------------------------------------------------------------------------- |
| **`HlsButton` (Primary)**   | `--hls-action` bg, `--hls-ink-on-action` ink, `6px` radius    | `--hls-action-hover` (`110ms`) | Dual ring `--hls-shadow-focus`              | Solid deep cobalt press                   | `opacity-45`; `loading` renders `HlsSpinner` + `aria-busy`                       |
| **`HlsButton` (Secondary)** | `--hls-surface` bg, `1px` `--hls-border-strong`, `--hls-ink`  | `--hls-surface-subtle`         | Dual ring `--hls-shadow-focus`              | `--hls-surface-hover`                     | Clean disabled dim without shifting height                                       |
| **`HlsButton` (Critical)**  | `--hls-critical` bg, `--hls-ink-on-critical` ink              | `--hls-critical-hover`         | Dual ring `--hls-shadow-focus`              | Deep crimson press                        | Protected confirmation state for destroy runs                                    |
| **`HlsField`**              | `--hls-surface` bg, `1px` `--hls-border-strong`, `6px` radius | `--hls-ink-muted` border       | `--hls-border-focus` + `--hls-shadow-focus` | Caret focus                               | `.hls-input-error` (`--hls-critical` + `--hls-shadow-critical`) + `role="alert"` |
| **`HlsBadge` (Filter)**     | Soft domain tint + AA `-ink`, `4px` radius                    | Subtle border emphasis         | `.hls-focus-ring`                           | Solid border ring + `aria-pressed="true"` | Tabular count support                                                            |

### Utilitarian Motion Choreography

| Token                 | Value                        | Choreography Role                                                                                       |
| :-------------------- | :--------------------------- | :------------------------------------------------------------------------------------------------------ |
| `--hls-dur-fast`      | `110ms`                      | Button, badge filter, toggle switch, and focus ring transitions (`.hls-btn-motion`, `.hls-input-shell`) |
| `--hls-dur-panel`     | `180ms`                      | Plan diff panels, policy gate alerts, and drawer mounts (`.hls-panel-in`)                               |
| `--hls-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp zero-bounce console deceleration                                                                  |

All animations and keyframes (`hls-panel-in`, `hls-pulse-run`, `hls-spin`, `hls-shimmer`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every text, muted metadata, primary/critical button, and multi-product badge pair exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both Light (`:root`, default) and Dark (`.dark`) modes:

- **Light Mode (`:root`) Neutral Hierarchy**:
  - `--hls-ink` (`#11161f`) on `--hls-surface` (`#ffffff`) = **`18.13:1`** (AAA); on `--hls-surface-subtle` (`#eff1f4`) = **`16.02:1`**.
  - `--hls-ink-secondary` (`#3b4351`) on `--hls-surface` (`#ffffff`) = **`9.96:1`**; on `--hls-surface-subtle` (`#eff1f4`) = **`8.81:1`**.
  - `--hls-ink-muted` (`#586173`) on `--hls-surface` (`#ffffff`) = **`6.23:1`**; on `--hls-surface-subtle` (`#eff1f4`) = **`5.50:1`**.
- **Dark Mode (`.dark`) Neutral Hierarchy**:
  - `--hls-ink` (`#f2f5f9`) on `--hls-surface` (`#161b24`) = **`15.79:1`**; on `--hls-surface-subtle` (`#1e2532`) = **`14.06:1`**.
  - `--hls-ink-secondary` (`#c0c9d6`) on `--hls-surface` (`#161b24`) = **`10.33:1`**; on `--hls-surface-subtle` (`#1e2532`) = **`9.20:1`**.
  - `--hls-ink-muted` (`#98a4b8`) on `--hls-surface` (`#161b24`) = **`6.85:1`**; on `--hls-surface-subtle` (`#1e2532`) = **`6.10:1`**.
- **Action & Critical CTAs**:
  - Light Action `--hls-ink-on-action` (`#ffffff`) on `--hls-action` (`#0c56e9`) = **`5.96:1`** (hover `#0942b8` = **`8.46:1`**); Critical `#ffffff` on `--hls-critical` (`#c01a24`) = **`6.15:1`**.
  - Dark Action `--hls-ink-on-action` (`#ffffff`) on `--hls-action` (`#1b64f2`) = **`5.06:1`** (hover `#1053d6` = **`6.50:1`**); Critical `#ffffff` on `--hls-critical` (`#c8232d`) = **`5.62:1`**.
- **Multi-Product & Policy Badges (Composited Over Card Surfaces)**:
  - Light badges: Action `#0a49c6` = **`6.39:1`**, IaC `#5c2b96` = **`7.85:1`**, Secrets `#784900` = **`6.50:1`**, Mesh `#9c1454` = **`6.58:1`**, Fleet `#086143` = **`6.34:1`**, Critical `#a3161f` = **`6.48:1`**, Warning `#824500` = **`6.39:1`**, Success `#07623b` = **`6.30:1`**.
  - Dark badges: Action `#8ab8ff` = **`6.53:1`**, IaC `#cca6ff` = **`6.72:1`**, Secrets `#f5c458` = **`7.54:1`**, Mesh `#ff8fc2` = **`6.51:1`**, Fleet `#6ae6ba` = **`8.19:1`**, Critical `#ff9197` = **`6.40:1`**, Warning `#f7bd63` = **`7.45:1`**, Success `#6be3a8` = **`7.94:1`**.
- **Dual-Ring Focus Visibility**: `--hls-shadow-focus` separates an inner surface halo from an outer `2px` cobalt ring so keyboard focus remains unmistakable across both white cards and solid blue primary buttons.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** copy any source CSS, icon SVG, font binary, or component code from `hashicorp/design-system` (MPL-2.0) — keep every line 100% clean-room authored.
2. **NEVER** paint entire console sidebars or headers in loud neon purple or magenta gradients — keep the canvas neutral (`--hls-bg` / `--hls-surface`) and restrict multi-product hues to disciplined badges and icons.
3. **NEVER** use raw `--hls-prod-secrets` (`#c47f00`) or `--hls-warning` (`#c47200`) as small text on white backgrounds — always route text through `--hls-prod-secrets-ink` (`#784900`) and `--hls-warning-ink` (`#824500`).
4. **NEVER** omit explicit `+`, `~`, `-` text prefixes inside HCL plan diff blocks — color alone cannot carry destructive diff semantics for color-vision-deficient operators.
5. **NEVER** inflate cloud console controls into `24px` pill cards or apply playful spring bounce hover effects.
6. **NEVER** skip inline validation (`aria-invalid="true"`, `role="alert"`) or `overflow-x-auto` table wrappers on workspace and OIDC configuration screens.
7. **NEVER** embed proprietary HashiCorp, Terraform, Vault, Consul, or Nomad logos or brand names — always use clean-room `StrataPrismMark` and `StrataGrid Cloud` product identities.
