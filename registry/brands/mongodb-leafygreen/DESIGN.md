# DESIGN.md — MongoDB LeafyGreen Design System (CanopyDoc Cloud Spec)

> Unofficial clean-room open-source token normalization inspired by **MongoDB LeafyGreen UI** (`github.com/mongodb/leafygreen-ui`, `mongodb.design/`, Apache-2.0). Signature deep forest-slate (`#001e2b` / `#062836` / `#0e3546`) paired with luminous Spring Green (`#00ed64`) and Forest Green (`#00684a`), editorial serif display headings (`Source Serif 4` / `Noto Serif SC`), crisp geometric UI sans (`Inter`), and structured JSON/BSON document tooling (`JetBrains Mono`). All clusters, collections, and schemas belong to clean-room fictional platform **CanopyDoc Cloud** (翠冠文档库) with zero MongoDB logos or trademarks.

---

## 1. Philosophy & Visual Thesis: Botanical Authority Meets Document Clarity

Most developer databases converge on sterile black-and-cobalt templates. LeafyGreen breaks that monotony with a deliberate botanical-editorial synthesis engineered for developers building data-intensive document, time-series, and vector-search applications:

1. **Deep Forest-Slate (`#001e2b`) + Luminous Spring Green (`#00ed64`)**: Dark Mode replaces cold neutral charcoal with deep teal-undertoned Forest Slate (`--lfg-bg: #001e2b`), stepping gently to `--lfg-surface` (`#062836`) and `--lfg-surface-elevated` (`#0e3546`). Against that tranquil deep ground, Spring Green (`--lfg-spring: #00ed64`) illuminates primary CTAs, active replica nodes, and `$vectorSearch` pipeline stages with unmistakable vitality.
2. **Editorial Serif Display Meets Technical Monospace**: Major headings render in authoritative serif typography (`--lfg-font-serif`: `Source Serif 4` / `Noto Serif SC`), immediately elevating cluster overviews and documentation banners above generic utilitarian tables, while JSON/BSON documents, ObjectIds, and `explain()` diagnostics lock cleanly to `--lfg-font-mono`.
3. **Polarity-Aware Green Restraint**: Raw `#00ed64` never appears as text on white Light Mode surfaces. In Light Mode (`:root`), buttons and inline accents shift to rich Forest Green (`--lfg-forest: #00684a`, `--lfg-spring-ink: #005c41`), preserving brand identity while surpassing WCAG 2.1 AA contrast.
4. **Structured Document & Replica Legibility**: Rounded `6px` controls (`--lfg-radius-sm`) sit comfortably inside calm `12px–20px` cluster cards (`--lfg-radius-md`, `--lfg-radius-lg`) framed by crisp `1px` teal-tinted hairlines (`--lfg-border`).

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, botanical green fill, semantic database status, and ink token is calibrated symmetrically across Dark Mode (`.dark`, default cluster console posture) and Light Mode (`:root`, botanical paper posture):

| CSS Token (`tokens.css`)                    | Dark Mode (`.dark`, Default)           | Light Mode (`:root`)                  | Database Console Role                                                                |
| :------------------------------------------ | :------------------------------------- | :------------------------------------ | :----------------------------------------------------------------------------------- |
| `--lfg-bg`                                  | `#001e2b`                              | `#f9fbfa`                             | Primary root canvas (Deep Forest-Slate dark / Botanical Paper light)                 |
| `--lfg-surface`                             | `#062836`                              | `#ffffff`                             | Cluster cards, collection tables, aggregation stage panels                           |
| `--lfg-surface-elevated`                    | `#0e3546`                              | `#edf3f0`                             | Elevated inspector panels, secondary controls, table headers, skeletons              |
| `--lfg-surface-hover`                       | `#144154`                              | `#e3ece8`                             | Interactive table row washes and secondary button hover fill                         |
| `--lfg-surface-code`                        | `#00151f`                              | `#f2f6f4`                             | Recessed JSON/BSON document inspectors, connection URIs, `explain()`                 |
| `--lfg-ink`                                 | `#f3f7f5`                              | `#001e2b`                             | Primary serif headings, collection names, active JSON values                         |
| `--lfg-ink-secondary`                       | `#bdd0ca`                              | `#374952`                             | Body descriptions, stage documentation, secondary table cells                        |
| `--lfg-ink-muted`                           | `#98b0aa`                              | `#53656e`                             | Column captions, shard timestamps, input helper copy                                 |
| `--lfg-spring` / `--lfg-spring-hover`       | `#00ed64` / `#26f37d`                  | `#00ed64` / `#26f37d`                 | Dark primary CTA fill, live primary node indicator, active accent bar                |
| `--lfg-spring-ink` / `--lfg-spring-soft`    | `#4ff293` / `rgba(0, 237, 100, 0.15)`  | `#005c41` / `rgba(0, 104, 74, 0.11)`  | Primary status badges, JSON key highlights, active stage links                       |
| `--lfg-ink-on-spring`                       | `#001e2b`                              | `#001e2b`                             | Deep Forest-Slate text over `--lfg-spring` (`10.89:1` AAA)                           |
| `--lfg-forest` / `--lfg-forest-hover`       | `#00684a` / `#007d59`                  | `#00684a` / `#00553c`                 | Light primary CTA fill & Dark secondary botanical button                             |
| `--lfg-ink-on-forest`                       | `#ffffff`                              | `#ffffff`                             | Pure white text over `--lfg-forest` (`6.82:1` AA+)                                   |
| `--lfg-blue` / `--lfg-blue-ink`             | `#54aeff` / `#85c7ff`                  | `#016bf8` / `#0052c2`                 | Index scans (`IXSCAN`), info callouts, Light focus rings (`--lfg-blue-soft`)         |
| `--lfg-warn` / `--lfg-warn-ink`             | `#ffc010` / `#ffd15c`                  | `#c47200` / `#7d4200`                 | Slow query advisories, `COLLSCAN` alerts, replica lag (`--lfg-warn-soft`)            |
| `--lfg-error` / `--lfg-error-hover`         | `#c92b33` / `#a82229`                  | `#c4202a` / `#a61722`                 | Drop collection / revoke user destructive CTA (`--lfg-ink-on-error`: `#ffffff`)      |
| `--lfg-error-ink` / `--lfg-error-soft`      | `#ff968f` / `rgba(255, 105, 96, 0.18)` | `#a61722` / `rgba(196, 32, 42, 0.11)` | Failed auth warnings, invalid CIDR alerts, inline form errors                        |
| `--lfg-purple` / `--lfg-purple-ink`         | `#b68cff` / `#d9c2ff`                  | `#741db8` / `#5e0c9e`                 | Vector embeddings (`$vectorSearch`), Atlas-style AI index tags (`--lfg-purple-soft`) |
| `--lfg-border` / `--lfg-border-strong`      | `#1c3f4f` / `#2c576b`                  | `#d0ddd7` / `#9fb4ab`                 | `1px` cluster card edges, input strokes, secondary button rims                       |
| `--lfg-border-focus` / `--lfg-border-error` | `#00ed64` / `rgba(255, 150, 143, 0.6)` | `#016bf8` / `rgba(196, 32, 42, 0.55)` | Mode-tuned dual focus ring and invalid input border                                  |
| `--lfg-divider`                             | `rgba(243, 247, 245, 0.11)`            | `rgba(0, 30, 43, 0.1)`                | Horizontal table dividers and card header seams                                      |

---

## 3. Typography & CJK Discipline

LeafyGreen's three-voice typographic system is central to its recognizable editorial personality:

- **Editorial Serif Display (`--lfg-font-serif`, `.lfg-serif`)**: `"Source Serif 4", "Noto Serif SC", Georgia, serif`. Reserved strictly for `H1` / `H2` hero titles, cluster names, and empty-state headings (`22px–34px`, weight `600`, tight `-0.02em` Latin tracking). Pairing `"Noto Serif SC"` ensures Simplified Chinese headlines carry the exact same literary authority without reverting to system sans.
- **UI Sans (`--lfg-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Powers buttons, tabs, collection tables, form labels, and help copy at crisp `12px–14px` sizes.
- **BSON / Pipeline Monospace (`--lfg-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Enforced on JSON documents, `$match`/`$vectorSearch`/`$group` operators, ObjectIds, CIDR blocks, and `canopydoc+srv://` URIs.
- **Tabular Metrics (`.lfg-tabular`)**: Applied to ops/sec counters, index coverage ratios, execution timings (`4.8 ms`), and storage footprints.

| Type Role                     | Font Token         | Size / Line-Height   | Weight    | Database Console Application                                       |
| :---------------------------- | :----------------- | :------------------- | :-------- | :----------------------------------------------------------------- |
| **Editorial Cluster Display** | `--lfg-font-serif` | `26px–34px` / `1.12` | `600`     | Overview hero, cluster title headers                               |
| **Section Serif Heading**     | `--lfg-font-serif` | `18px–22px` / `1.24` | `600`     | Pipeline builder title, security portal header                     |
| **UI Card / Table Header**    | `--lfg-font-sans`  | `13px–14px` / `1.35` | `600`     | Panel titles, form labels, action buttons                          |
| **Dense Metadata / Caption**  | `--lfg-font-sans`  | `11px–12px` / `1.45` | `400–500` | Helper descriptions, timestamps, table headers (`--lfg-ink-muted`) |
| **BSON / Pipeline Code**      | `--lfg-font-mono`  | `12px` / `1.55`      | `400–500` | JSON output, aggregation stages, CIDR allowlists, URIs             |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Botanical Radius Hierarchy**: `--lfg-radius-sm` (`6px`) for buttons, inputs, stage chips, and code containers; `--lfg-radius-md` (`12px`) for cluster cards, callouts, and collection tables; `--lfg-radius-lg` (`20px`) for flagship hero frames; `--lfg-radius-pill` (`9999px`) strictly for replica status dots and toggle switch thumbs.
2. **Calm Layered Elevation**: Cluster cards combine `1px solid var(--lfg-border)` with `--lfg-shadow-card`, elevating active inspection surfaces with `--lfg-shadow-elevated`.
3. **Structured Two-Column Tooling**: Pair interactive configuration or pipeline stage controls (`lg:col-span-5`) alongside live syntax-colored JSON/BSON output or replica topology diagrams (`lg:col-span-7`).
4. **390px & 540px Mobile Safety**: Every scene root enforces `overflow-x-hidden`; grid tracks apply `min-w-0`; wide collections tables, JSON document blocks, and connection URIs wrap in `overflow-x-auto` so narrow mobile viewports render cleanly with zero page-level horizontal scroll.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Icons**: `CanopyBracketMark` (geometric document braces with diamond core) and `LfgIcon` (`lucide-react` calibrated at `1.7px` stroke width across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Botanical Action Buttons**: `LfgButton` (`spring` — `#00ed64` with `#001e2b` ink; `forest` — `#00684a` with `#ffffff` ink; `secondary`; `danger`; `ghost`) with `.lfg-btn-motion`, `.lfg-focus-ring`, and embedded `LfgSpinner`.
- **Database Status & Stage Badges**: `LfgBadge` (`spring`, `blue`, `warn`, `error`, `purple`, `neutral`) supporting interactive filter states and replica heartbeat dots.
- **Document Surfaces & Form Controls**: `LfgCard`, `LfgCallout`, `LfgField` (validated input with `aria-invalid`, `aria-describedby`, `role="alert"`), `LfgToggle`, and `LfgSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                     | Default                                                    | Hover                          | Focus-Visible                               | Active / Selected                           | Disabled / Loading / Error                                                 |
| :---------------------------- | :--------------------------------------------------------- | :----------------------------- | :------------------------------------------ | :------------------------------------------ | :------------------------------------------------------------------------- |
| **`LfgButton` (Spring)**      | `--lfg-spring` bg, `--lfg-ink-on-spring` ink, `6px` radius | `--lfg-spring-hover` (`120ms`) | Dual ring `--lfg-shadow-focus`              | Crisp press state                           | `opacity-45`; `loading` embeds `LfgSpinner` + `aria-busy`                  |
| **`LfgButton` (Forest)**      | `--lfg-forest` bg, `--lfg-ink-on-forest` ink, `6px` radius | `--lfg-forest-hover`           | Dual ring `--lfg-shadow-focus`              | Deep forest press                           | Preserves exact `36px` button geometry                                     |
| **`LfgField`**                | `--lfg-surface-code` bg, `1px` `--lfg-border-strong`       | `--lfg-ink-muted` rim          | `--lfg-border-focus` + `--lfg-shadow-focus` | Active caret                                | `.lfg-input-error` (`--lfg-error` + `--lfg-shadow-error`) + `role="alert"` |
| **`LfgBadge` (Stage/Filter)** | Soft semantic tint + AA `-ink`, `6px` radius               | Border accent                  | `.lfg-focus-ring`                           | Solid `-ink` border + `aria-pressed="true"` | Optional `.lfg-pulse-node` live primary indicator                          |

### Motion Choreography

| Token                  | Value                        | Choreography Role                                                                                    |
| :--------------------- | :--------------------------- | :--------------------------------------------------------------------------------------------------- |
| `--lfg-dur-fast`       | `120ms`                      | Button hover, stage filter pills, toggle thumbs, input focus (`.lfg-btn-motion`, `.lfg-input-shell`) |
| `--lfg-dur-panel`      | `200ms`                      | Cluster panel mounts and JSON output updates (`.lfg-panel-in`)                                       |
| `--lfg-ease-botanical` | `cubic-bezier(0.2, 0, 0, 1)` | Smooth, grounded engineering deceleration with zero overshoot                                        |

All transitions and keyframes (`lfg-panel-in`, `lfg-pulse-node`, `lfg-spin`, `lfg-shimmer`) collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark (`.dark`, default) and Light (`:root`) modes clears **WCAG 2.1 AA (`>= 4.5:1`)** with generous headroom:

- **Dark Mode (`.dark`) Forest-Slate Hierarchy**:
  - `--lfg-ink` (`#f3f7f5`) on `--lfg-surface` (`#062836`) = **`14.24:1`** (AAA); on `--lfg-surface-elevated` (`#0e3546`) = **`12.02:1`**.
  - `--lfg-ink-secondary` (`#bdd0ca`) on `--lfg-surface` (`#062836`) = **`9.56:1`**; on `--lfg-surface-elevated` (`#0e3546`) = **`8.07:1`**.
  - `--lfg-ink-muted` (`#98b0aa`) on `--lfg-surface` (`#062836`) = **`6.69:1`**; on `--lfg-surface-elevated` (`#0e3546`) = **`5.65:1`**.
- **Light Mode (`:root`) Botanical Paper Hierarchy**:
  - `--lfg-ink` (`#001e2b`) on `--lfg-surface` (`#ffffff`) = **`17.20:1`** (AAA); on `--lfg-surface-elevated` (`#edf3f0`) = **`15.30:1`**.
  - `--lfg-ink-secondary` (`#374952`) on `--lfg-surface` (`#ffffff`) = **`9.39:1`**; on `--lfg-surface-elevated` (`#edf3f0`) = **`8.35:1`**.
  - `--lfg-ink-muted` (`#53656e`) on `--lfg-surface` (`#ffffff`) = **`6.08:1`**; on `--lfg-surface-elevated` (`#edf3f0`) = **`5.41:1`**.
- **Botanical & Destructive CTAs**:
  - Spring Green Button: `--lfg-ink-on-spring` (`#001e2b`) on `--lfg-spring` (`#00ed64`) = **`10.89:1`** (AAA; hover `#26f37d` = **`11.63:1`**).
  - Forest Green Button: `--lfg-ink-on-forest` (`#ffffff`) on `--lfg-forest` (`#00684a`) = **`6.82:1`** (Light hover `#00553c` = **`8.88:1`**).
  - Danger Button: `--lfg-ink-on-error` (`#ffffff`) on `--lfg-error` (`#c4202a` Light / `#c92b33` Dark) = **`5.85:1`** Light / **`5.42:1`** Dark.
- **Database Status Badges**:
  - Dark badges over `--lfg-surface` (`#062836`): Spring `#4ff293` = **`7.46:1`**, Blue `#85c7ff` = **`6.07:1`**, Warn `#ffd15c` = **`7.65:1`**, Error `#ff968f` = **`5.91:1`**, Purple `#d9c2ff` = **`7.15:1`**.
  - Light badges over `--lfg-surface` (`#ffffff`): Spring `#005c41` = **`6.80:1`**, Blue `#0052c2` = **`6.03:1`**, Warn `#7d4200` = **`6.75:1`**, Error `#a61722` = **`6.34:1`**, Purple `#5e0c9e` = **`8.59:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white `#ffffff` text on `--lfg-spring` (`#00ed64`) — contrast collapses to `1.5:1`! Always pair `#00ed64` fills with `--lfg-ink-on-spring` (`#001e2b`, `10.89:1`).
2. **NEVER** use raw `#00ed64` as inline text on white or `#f9fbfa` Light Mode surfaces — always route light text links and badges through `--lfg-spring-ink` (`#005c41`) or `--lfg-forest` (`#00684a`).
3. **NEVER** replace editorial serif headings (`--lfg-font-serif`) with generic sans-serif on cluster hero sections, or conversely put serif fonts inside dense JSON/BSON document blocks.
4. **NEVER** substitute cold pure-black `#000000` for LeafyGreen's signature deep forest-slate `--lfg-bg` (`#001e2b`).
5. **NEVER** omit `overflow-x-auto` on JSON document viewers, connection URI strips, or multi-column collections tables.
6. **NEVER** ship database access or IP CIDR forms without `aria-invalid`, `role="alert"`, and dual-ring `--lfg-shadow-focus`.
7. **NEVER** copy proprietary MongoDB leaf trademarks, Value Serif binaries, or Euclid Circular A font files — always use clean-room `CanopyBracketMark` and open-source web fonts.
