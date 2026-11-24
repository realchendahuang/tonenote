# DESIGN.md — MongoDB LeafyGreen Design System Specification

> Unofficial open-source token normalization of **MongoDB LeafyGreen UI** (`github.com/mongodb/leafygreen-ui`, `mongodb.design`, Apache-2.0). Anchored by **MongoDB Black** (`#001E2B`), **Spring Green** (`#00ED64`), **Forest Green** (`#00684A`), **Soft Green** (`#E3FCF7`), **Gray Dark 4 / Elevated Slate** (`#112733` / `#1C2D38` / `#3D4F58`), **Botanical Paper** (`#F9FBFA` / `#FFFFFF` / `#E8EDEB`), and **LeafyGreen Blue** (`#016BF8`), paired with a signature three-tier typographic voice: `Source Serif 4` display headings (echoing MongoDB Value Serif), `Plus Jakarta Sans` UI copy (echoing Euclid Circular A), and `Source Code Pro` for BSON documents and aggregation pipelines.

---

## 1. Philosophy & Visual Thesis: Botanical Authority Meets Document Precision

Developer database consoles frequently collapse into indistinguishable black-and-cobalt dashboards. LeafyGreen breaks that pattern through four architectural principles tailored to Atlas Cloud, Compass, and vector-search data platforms:

1. **MongoDB Black (`#001E2B`) + Gray Dark Ladder (`#112733` → `#1C2D38`)**: Dark Mode replaces sterile neutral charcoal with deep teal-undertoned forest slate (`--lfg-bg: #001e2b`), stepping smoothly to Gray Dark 4 (`--lfg-surface: #112733`) and elevated dark cards (`--lfg-surface-elevated: #1c2d38`) framed by Gray Dark 2 (`--lfg-border-strong: #3d4f58`).
2. **Polarity-Calibrated Botanical Greens**: In Dark Mode, **Spring Green** (`--lfg-spring: #00ed64`) drives primary actions and live replica indicators, ALWAYS paired with `#001E2B` deep ink (`--lfg-ink-on-spring`). In Light Mode (`:root`), primary CTAs shift automatically via `--lfg-primary` to **Forest Green** (`--lfg-forest: #00684a`) with pure `#FFFFFF` ink (`--lfg-ink-on-forest`), while Soft Green (`--lfg-surface-green: #e3fcf7`) washes callouts and active sidebar rails.
3. **Three-Tier Editorial + Geometric + BSON Typography**: Display `H1`/`H2` headlines render in `Source Serif 4` / `Noto Serif SC` (`--lfg-font-serif`), giving MongoDB Atlas and Compass pages unmistakable editorial authority. UI controls and navigation adopt `Plus Jakarta Sans` (`--lfg-font-sans`), while BSON documents, `$vectorSearch` pipelines, and `explain()` metrics lock to `Source Code Pro` (`--lfg-font-mono`).
4. **Structured Document & Multi-Cloud Legibility**: Crisp `6px` interactive controls (`--lfg-radius-sm`) nest inside `12px–20px` cluster surfaces (`--lfg-radius-md`, `--lfg-radius-lg`) with `1px` borders (`--lfg-border`) and LeafyGreen Blue (`--lfg-blue: #016bf8`) guiding links, focus rings, and `IXSCAN` index badges.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, botanical green accent, semantic status, and ink step is normalized symmetrically across Dark Mode (`.dark`, default Atlas console posture) and Light Mode (`:root`, documentation & light console posture):

| CSS Token (`tokens.css`)                    | Dark Mode (`.dark`, Default)            | Light Mode (`:root`)                  | Atlas & Compass UI Role                                                          |
| :------------------------------------------ | :-------------------------------------- | :------------------------------------ | :------------------------------------------------------------------------------- |
| `--lfg-bg`                                  | `#001e2b`                               | `#f9fbfa`                             | Root application canvas (MongoDB Black dark / Botanical Paper light)             |
| `--lfg-surface`                             | `#112733`                               | `#ffffff`                             | Primary cards, Atlas sidebar panels, collection tables, stage cards              |
| `--lfg-surface-elevated`                    | `#1c2d38`                               | `#e8edeb`                             | Elevated inspector cards, Gray Light 3 table headers, secondary fills, skeletons |
| `--lfg-surface-hover`                       | `#243946`                               | `#dde5e2`                             | Table row hover wash, sidebar item hover, secondary button hover                 |
| `--lfg-surface-code`                        | `#081822`                               | `#f3f7f5`                             | Recessed BSON/JSON code editors, `$vectorSearch` wells, SRV connection URIs      |
| `--lfg-surface-green`                       | `#05332a`                               | `#e3fcf7`                             | Soft Green active navigation highlight, botanical callout banner wash            |
| `--lfg-primary` / `--lfg-primary-hover`     | `#00ed64` / `#26f37d`                   | `#00684a` / `#00553c`                 | Polarity-aware primary CTA fill (Spring Green dark / Forest Green light)         |
| `--lfg-ink-on-primary`                      | `#001e2b`                               | `#ffffff`                             | Guaranteed AA/AAA foreground text over `--lfg-primary`                           |
| `--lfg-forest` / `--lfg-forest-hover`       | `#00684a` / `#007d59`                   | `#00684a` / `#00553c`                 | Explicit Forest Green CTA (`--lfg-ink-on-forest`: `#ffffff`)                     |
| `--lfg-spring` / `--lfg-spring-hover`       | `#00ed64` / `#26f37d`                   | `#00ed64` / `#26f37d`                 | Explicit Spring Green electric accent (`--lfg-ink-on-spring`: `#001e2b`)         |
| `--lfg-spring-ink` / `--lfg-spring-soft`    | `#00ed64` / `rgba(0, 237, 100, 0.14)`   | `#005a40` / `#e3fcf7`                 | Healthy replica badges, BSON operator highlights, active tab underlines          |
| `--lfg-blue` / `--lfg-blue-ink`             | `#4ba3ff` / `#7ec2ff`                   | `#016bf8` / `#0054c6`                 | Links, Light focus rings, `IXSCAN` index badges (`--lfg-blue-soft`)              |
| `--lfg-warn` / `--lfg-warn-ink`             | `#ffc010` / `#ffc010`                   | `#c47200` / `#8a4b00`                 | Performance Advisor `COLLSCAN` warnings, replica lag (`--lfg-warn-soft`)         |
| `--lfg-error` / `--lfg-error-hover`         | `#cf222e` / `#b01a23`                   | `#cf222e` / `#b01a23`                 | Destructive cluster/collection actions (`--lfg-ink-on-error`: `#ffffff`)         |
| `--lfg-error-ink` / `--lfg-error-soft`      | `#ff8f87` / `rgba(255, 143, 135, 0.16)` | `#b01a23` / `rgba(207, 34, 46, 0.1)`  | Invalid CIDR warnings, SCRAM auth failures, inline form error text               |
| `--lfg-purple` / `--lfg-purple-ink`         | `#b68cff` / `#d4b5ff`                   | `#741db8` / `#5e0c9e`                 | Atlas Vector Search (`$vectorSearch`), HNSW embeddings (`--lfg-purple-soft`)     |
| `--lfg-ink`                                 | `#f9fbfa`                               | `#001e2b`                             | Primary display headlines, active nav items, primary table cells                 |
| `--lfg-ink-secondary`                       | `#c1c7c6`                               | `#3d4f58`                             | Descriptive prose, pipeline annotations, secondary metadata                      |
| `--lfg-ink-muted`                           | `#9fb1ad`                               | `#53636b`                             | Table column headers, helper copy, timestamps, breadcrumb separators             |
| `--lfg-border` / `--lfg-border-strong`      | `#2a3e49` / `#3d4f58`                   | `#d5dedb` / `#889397`                 | Card edges, input borders, sidebar seams, table frames                           |
| `--lfg-border-focus` / `--lfg-border-error` | `#00ed64` / `rgba(255, 143, 135, 0.6)`  | `#016bf8` / `rgba(207, 34, 46, 0.55)` | Mode-aware dual focus ring border and invalid form field outline                 |
| `--lfg-divider`                             | `rgba(249, 251, 250, 0.1)`              | `rgba(0, 30, 43, 0.1)`                | Internal card header dividers and table row hairlines                            |

---

## 3. Three-Tier Typography & CJK Discipline

LeafyGreen's three-tier font system separates marketing/editorial authority, console ergonomics, and BSON data clarity:

- **Tier 1 — Editorial Display Serif (`--lfg-font-serif`, `.lfg-serif`)**: `"Source Serif 4", "Noto Serif SC", Georgia, serif`. Echoes MongoDB Value Serif on `H1`/`H2` platform headlines, Atlas deployment headers, and section titles (`24px–44px`, weight `600`, tight `-0.02em` Latin tracking). Pairing `"Noto Serif SC"` preserves literary elegance for Simplified Chinese titles.
- **Tier 2 — Geometric UI Sans (`--lfg-font-sans`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Echoes Euclid Circular A for sidebar navigation, segmented controls, tabs, buttons, and form labels (`12px–15px`).
- **Tier 3 — BSON / Pipeline Monospace (`--lfg-font-mono`, `.lfg-mono`)**: `"Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace`. Official MongoDB monospace for JSON/BSON documents, `$vectorSearch`/`$match`/`$project`/`$limit` stages, ObjectIds, CIDR blocks, and `mongodb+srv://` URIs.
- **Tabular Precision (`.lfg-tabular`)**: Applied to query execution latencies (`3.8 ms`), index hit ratios (`99.4%`), vector cosine scores (`0.964`), and cluster ops/sec counters.

| Type Tier                 | Font Token         | Size / Line-Height   | Weight    | Application                                                          |
| :------------------------ | :----------------- | :------------------- | :-------- | :------------------------------------------------------------------- |
| **Platform Hero Display** | `--lfg-font-serif` | `30px–44px` / `1.08` | `600`     | Atlas landing `H1`, flagship documentation banners                   |
| **Console Page Title**    | `--lfg-font-serif` | `20px–26px` / `1.2`  | `600`     | Deployment console title, Compass Pipeline Studio, Security headings |
| **UI Navigation & Label** | `--lfg-font-sans`  | `13px–14px` / `1.4`  | `500–600` | Left sidebar links, tabs, buttons, form field labels                 |
| **Metadata & Caption**    | `--lfg-font-sans`  | `11px–12px` / `1.45` | `400–500` | Breadcrumbs, helper copy, table headers (`--lfg-ink-muted`)          |
| **BSON & Pipeline Code**  | `--lfg-font-mono`  | `12px` / `1.55`      | `400–500` | Aggregation stages, BSON documents, CIDR ranges, `explain()` metrics |

---

## 4. Layout Rhythm, App Chrome & Responsive Safety

1. **Authentic Platform Chrome**:
   - Marketing & platform pages (`landing.tsx`) use an edge-to-edge `<header>` with primary `<nav>`, asymmetric editorial serif + live terminal hero split, multi-cloud replica SVG diagram, developer capability bento, and full multi-column `<footer>`.
   - Console views (`workspace.tsx`, `auth-and-settings.tsx`) pair a persistent top organization/project breadcrumb strip with a structured **Left Sidebar Navigation Rail** that collapses gracefully on narrow viewports.
   - Studio tools (`content-or-chat.tsx`) employ a split-pane interactive pipeline builder beside live BSON/JSON/Explain document inspection.
2. **Radius Ladder**: `--lfg-radius-sm` (`6px`) for buttons, inputs, tabs, segmented controls, badges, and code wells; `--lfg-radius-md` (`12px`) for cluster cards, banners, and data tables; `--lfg-radius-lg` (`20px`) for flagship hero panels; `--lfg-radius-pill` (`9999px`) for status dots and toggle switch thumbs.
3. **Narrow Viewport Integrity**: Scene containers apply `overflow-x-hidden`, grid items apply `min-w-0`, and wide tables, BSON code blocks, and connection strings scroll cleanly inside `overflow-x-auto`.

---

## 5. Component Anatomy, Interactive States & Motion Choreography

### Canonical LeafyGreen Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Icons**: `AtlasDocumentMark` (geometric document braces framing a botanical emerald diamond) and `LfgIcon` (`lucide-react` at `1.7px` optical stroke across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Buttons (`LfgButton`)**: `primary` (polarity-aware Forest Green `#00684A` Light / Spring Green `#00ED64` Dark), `spring`, `forest`, `default` (subtle bordered secondary), `danger`, and `ghost`, complete with `.lfg-btn-motion`, `.lfg-focus-ring`, and embedded `LfgSpinner`.
- **Navigation & Controls**: `LfgSegmentedControl`, `LfgTabs`, `LfgToggle`, `LfgBadge`, `LfgBanner` (LeafyGreen Callout/Banner with `info`, `success`, `warning`, `danger`), `LfgCodeBlock` (`Source Code Pro` header bar with language tag and copy button), `LfgField` (inline validation with `aria-invalid`, `aria-describedby`, `role="alert"`), `LfgCard`, and `LfgSkeleton`.

### Interactive Boundary Matrix

| Component                   | Default                                                      | Hover                         | Focus-Visible                               | Active / Selected                           | Disabled / Loading / Error                                                 |
| :-------------------------- | :----------------------------------------------------------- | :---------------------------- | :------------------------------------------ | :------------------------------------------ | :------------------------------------------------------------------------- |
| **`LfgButton` (`primary`)** | `--lfg-primary` fill, `--lfg-ink-on-primary` ink, `6px`      | `--lfg-primary-hover` (120ms) | Dual halo `--lfg-shadow-focus`              | Crisp active contrast                       | `opacity-45`; `loading` renders `LfgSpinner` + `aria-busy`                 |
| **`LfgButton` (`default`)** | `--lfg-surface-elevated` fill, `--lfg-border-strong` rim     | `--lfg-surface-hover`         | Dual halo `--lfg-shadow-focus`              | Subtle inset press                          | `disabled:cursor-not-allowed disabled:opacity-45`                          |
| **`LfgField`**              | `--lfg-surface-code` fill, `1px` `--lfg-border-strong`       | `--lfg-ink-muted` border      | `--lfg-border-focus` + `--lfg-shadow-focus` | Live cursor                                 | `.lfg-input-error` (`--lfg-error` + `--lfg-shadow-error`) + `role="alert"` |
| **`LfgSegmentedControl`**   | `--lfg-surface-code` track, `1px` `--lfg-border`             | `--lfg-surface-hover` tab     | `.lfg-focus-ring`                           | `--lfg-surface` elevated pill + `--lfg-ink` | Clean `aria-selected` / `role="tab"` semantics                             |
| **`LfgTabs`**               | Bottom `--lfg-divider` hairline, `--lfg-ink-secondary` label | `--lfg-ink` text              | `.lfg-focus-ring`                           | `2px` `--lfg-spring-ink` bottom indicator   | Keyboard navigable tablist                                                 |

### Motion Choreography

| Token                  | Value                        | Role                                                                                   |
| :--------------------- | :--------------------------- | :------------------------------------------------------------------------------------- |
| `--lfg-dur-fast`       | `120ms`                      | Button hover, segmented controls, tabs, toggle thumbs, input focus (`.lfg-btn-motion`) |
| `--lfg-dur-panel`      | `200ms`                      | BSON output updates, pipeline stage cards, explain plan reveals (`.lfg-panel-in`)      |
| `--lfg-ease-botanical` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp engineering deceleration with zero spring bounce                                 |

All transitions and keyframes (`lfg-panel-in`, `lfg-pulse-node`, `lfg-spin`, `lfg-shimmer`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground/background pairing across Dark Mode (`.dark`, default) and Light Mode (`:root`) clears **WCAG 2.1 AA (`>= 4.5:1`)**:

| Mode & Pairing                                                            | Hex Pair                           | Contrast Ratio            | Rating    |
| :------------------------------------------------------------------------ | :--------------------------------- | :------------------------ | :-------- |
| **Dark**: `--lfg-ink` on `--lfg-bg` (MongoDB Black)                       | `#f9fbfa` on `#001e2b`             | **16.56:1**               | AAA       |
| **Dark**: `--lfg-ink` on `--lfg-surface` (Gray Dark 4)                    | `#f9fbfa` on `#112733`             | **14.84:1**               | AAA       |
| **Dark**: `--lfg-ink` on `--lfg-surface-elevated`                         | `#f9fbfa` on `#1c2d38`             | **13.64:1**               | AAA       |
| **Dark**: `--lfg-ink-secondary` on `--lfg-surface`                        | `#c1c7c6` on `#112733`             | **9.00:1**                | AAA       |
| **Dark**: `--lfg-ink-muted` on `--lfg-bg` / `--lfg-surface`               | `#9fb1ad` on `#001e2b` / `#112733` | **7.67:1** / **6.88:1**   | AAA / AA+ |
| **Dark**: `--lfg-ink-muted` on `--lfg-surface-elevated`                   | `#9fb1ad` on `#1c2d38`             | **6.32:1**                | AA+       |
| **Light**: `--lfg-ink` on `--lfg-bg` / `--lfg-surface`                    | `#001e2b` on `#f9fbfa` / `#ffffff` | **16.56:1** / **17.20:1** | AAA       |
| **Light**: `--lfg-ink-secondary` on `--lfg-surface`                       | `#3d4f58` on `#ffffff`             | **8.54:1**                | AAA       |
| **Light**: `--lfg-ink-muted` on `--lfg-bg` / `--lfg-surface`              | `#53636b` on `#f9fbfa` / `#ffffff` | **6.01:1** / **6.24:1**   | AA+       |
| **Light**: `--lfg-ink-muted` on `--lfg-surface-elevated`                  | `#53636b` on `#e8edeb`             | **5.27:1**                | AA        |
| **CTA (Spring Green)**: `--lfg-ink-on-spring` on `--lfg-spring`           | `#001e2b` on `#00ed64`             | **10.89:1**               | AAA       |
| **CTA (Forest Green)**: `--lfg-ink-on-forest` on `--lfg-forest`           | `#ffffff` on `#00684a`             | **6.82:1**                | AA+       |
| **CTA (Danger)**: `--lfg-ink-on-error` on `--lfg-error`                   | `#ffffff` on `#cf222e`             | **5.36:1**                | AA        |
| **Soft Green Badge (Light)**: `--lfg-spring-ink` on `--lfg-surface-green` | `#005a40` on `#e3fcf7`             | **7.70:1**                | AAA       |
| **Blue Link (Light)**: `--lfg-blue` / `--lfg-blue-ink` on `#ffffff`       | `#016bf8` / `#0054c6` on `#ffffff` | **4.71:1** / **6.81:1**   | AA / AA+  |

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#FFFFFF` white text onto Spring Green `--lfg-spring` (`#00ed64`) — contrast collapses to `1.5:1`. Always pair `#00ED64` fills with `--lfg-ink-on-spring` (`#001e2b`, `10.89:1`).
2. **NEVER** render raw `#00ED64` text directly on Light Mode `#FFFFFF` or `#F9FBFA` backgrounds — route all Light Mode botanical text and accents through `--lfg-spring-ink` (`#005a40`) or `--lfg-forest` (`#00684a`).
3. **NEVER** substitute pure black `#000000` or cold zinc `#09090b` for LeafyGreen's teal-tinted forest-slate hierarchy (`#001E2B` → `#112733` → `#1C2D38`).
4. **NEVER** flatten the three-tier typographic system into a single generic sans-serif — keep `--lfg-font-serif` (`Source Serif 4`) on `H1`/`H2` display headlines, `--lfg-font-sans` (`Plus Jakarta Sans`) on UI chrome, and `--lfg-font-mono` (`Source Code Pro`) on BSON/pipelines.
5. **NEVER** wrap marketing landing pages or database consoles in floating boxed headers without authentic `<nav>` or left sidebar rails, and never leak meta/demo boilerplate copy inside product screens.
6. **NEVER** omit `overflow-x-auto` on BSON document viewers, aggregation stages, CIDR tables, or `mongodb+srv://` URIs.
7. **NEVER** copy proprietary MongoDB leaf trademarks, Value Serif binaries, or Euclid Circular A font binaries — always use clean-room `AtlasDocumentMark` and open-source web fonts.
