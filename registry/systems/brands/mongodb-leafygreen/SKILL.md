# MongoDB LeafyGreen — AI Coding Skill (`mongodb-leafygreen`)

Use this skill to build MongoDB Atlas developer consoles, Compass collection & index explorers, interactive `$vectorSearch` aggregation pipeline studios, and database RBAC/PrivateLink security panels grounded in **MongoDB LeafyGreen UI** (`mongodb.design`, `github.com/mongodb/leafygreen-ui`): **MongoDB Black** `#001E2B`, **Spring Green** `#00ED64` (paired strictly with `#001E2B` ink), **Forest Green** `#00684A` (paired with `#FFFFFF` ink), **Soft Green** `#E3FCF7`, **Gray Dark 4** `#112733`, **Elevated Slate** `#1C2D38`, and **LeafyGreen Blue** `#016BF8`, backed by a three-tier typographic stack (`Source Serif 4`, `Plus Jakarta Sans`, `Source Code Pro`).

---

## Step 1: Consume Semantic LeafyGreen Tokens

Read `DESIGN.md` and `tokens.css` before authoring UI code. Reference CSS variables instead of hardcoding hex values:

| Role                       | CSS Token (`tokens.css`)                                                          | Dark (`.dark`, Default)                              | Light (`:root`)                               |
| :------------------------- | :-------------------------------------------------------------------------------- | :--------------------------------------------------- | :-------------------------------------------- |
| Forest-Slate / Paper Base  | `--lfg-bg` / `--lfg-surface`                                                      | `#001e2b` / `#112733`                                | `#f9fbfa` / `#ffffff`                         |
| Elevated / Code / Tint     | `--lfg-surface-elevated` / `--lfg-surface-code` / `--lfg-surface-green`           | `#1c2d38` / `#081822` / `#05332a`                    | `#e8edeb` / `#f3f7f5` / `#e3fcf7`             |
| Polarity-Aware Primary CTA | `--lfg-primary` / `--lfg-ink-on-primary`                                          | `#00ed64` / `#001e2b`                                | `#00684a` / `#ffffff`                         |
| Explicit Greens            | `--lfg-spring` / `--lfg-forest` / `--lfg-spring-ink`                              | `#00ed64` / `#00684a` / `#00ed64`                    | `#00ed64` / `#00684a` / `#005a40`             |
| Semantic Database States   | `--lfg-blue-ink` / `--lfg-warn-ink` / `--lfg-error-ink` / `--lfg-purple-ink`      | `#7ec2ff` / `#ffc010` / `#ff8f87` / `#d4b5ff`        | `#0054c6` / `#8a4b00` / `#b01a23` / `#5e0c9e` |
| Ink Ladder (1 / 2 / 3)     | `--lfg-ink` / `--lfg-ink-secondary` / `--lfg-ink-muted`                           | `#f9fbfa` / `#c1c7c6` / `#9fb1ad`                    | `#001e2b` / `#3d4f58` / `#53636b`             |
| Borders & Focus            | `--lfg-border` / `--lfg-border-strong` / `--lfg-border-focus`                     | `#2a3e49` / `#3d4f58` / `#00ed64`                    | `#d5dedb` / `#889397` / `#016bf8`             |
| Three-Tier Fonts           | `--lfg-font-serif` / `--lfg-font-sans` / `--lfg-font-mono`                        | Source Serif 4 / Plus Jakarta Sans / Source Code Pro | same                                          |
| Radii & Motion             | `--lfg-radius-sm` (`6px`), `--lfg-radius-md` (`12px`), `--lfg-dur-fast` (`120ms`) | `cubic-bezier(0.2, 0, 0, 1)`                         | same                                          |

---

## Step 2: Progressive Reference Map

| When building...                                                            | Read first                       | Key primitives & architectural patterns                                                                                                                                                                                  |
| :-------------------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons, Badges, Banners, Code Blocks, SegmentedControl, Toggle, Tabs, Type | `primitives.tsx`                 | `<LfgButton variant="primary \| spring \| forest \| default \| danger \| ghost">`, `<LfgBadge>`, `<LfgBanner>`, `<LfgCodeBlock>`, `<LfgField>`, `<LfgSegmentedControl>`, `<LfgToggle>`, `<LfgTabs>`, `<LfgCard>`         |
| Atlas developer data platform landing & multi-cloud replica topology        | `examples/landing.tsx`           | Edge-to-edge `<header>` + `<nav>`, serif `<h1>` hero with live BSON vs `$vectorSearch` / Multi-Cloud switcher, AWS/GCP/Azure replica topology SVG, capability bento, multi-column `<footer>`                             |
| Atlas & Compass database console with sidebar rail & collection explorer    | `examples/workspace.tsx`         | Top org/project breadcrumb + Atlas Left Sidebar (`Deployments`, `Vector Search`, `Collections`, `Triggers`, `Performance Advisor`, `Network Access`), Collection & Index table, explain-plan meters, BSON schema preview |
| Compass aggregation pipeline & `$vectorSearch` studio                       | `examples/content-or-chat.tsx`   | Multi-stage pipeline builder (`$vectorSearch` → `$match` → `$project` → `$limit`) with enable toggles, reorder/add presets, BSON/JSON/Explain switcher, split input-vs-output preview, and cosine similarity bars        |
| Atlas Database Access & PrivateLink Network Security settings               | `examples/auth-and-settings.tsx` | Atlas security settings shell with `<h1>`, SCRAM / X.509 / AWS IAM role form with live validation, IP Access List CIDR table, Encryption-at-Rest KMS and PrivateLink VPC Peering toggles                                 |

---

## Step 3: Interactive & Accessibility Rules

1. **Dual-Ring Keyboard Focus**: Apply `.lfg-focus-ring` or `.lfg-input-shell` to every interactive control so `:focus-visible` shows `--lfg-shadow-focus` (`#00ed64` dark / `#016bf8` light).
2. **Inline Form Validation**: Mark invalid database roles, CIDR entries, or KMS key ARNs with `.lfg-input-error`, `aria-invalid="true"`, and a `role="alert"` helper in `--lfg-error-ink`.
3. **Loading & Async States**: Show `<LfgButton loading>` (`<LfgSpinner>` + `aria-busy`) while executing pipelines or syncing cluster policies, and `<LfgSkeleton>` during collection hydration.
4. **Reduced Motion**: Collapse `.lfg-btn-motion`, `.lfg-input-shell`, `.lfg-panel-in`, `.lfg-pulse-node`, `.lfg-spinner`, and `.lfg-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Patterns

- **DO** pair `.lfg-serif` display headings with polarity-aware `LfgButton variant="primary"` and `Source Code Pro` code blocks:
  ```tsx
  <LfgCard
    title="atlas-prod-eu01"
    serifTitle
    right={
      <LfgBadge tone="spring" dot pulse>
        PRIMARY
      </LfgBadge>
    }
  >
    <LfgCodeBlock
      language="BSON"
      code={`{ "$vectorSearch": { "index": "vec_v3", "path": "embedding", "limit": 8 } }`}
    />
    <LfgButton variant="primary">Run Pipeline</LfgButton>
  </LfgCard>
  ```
- **DON'T** put white ink on `#00ED64` or use raw `#00ED64` as light-mode body text:
  ```tsx
  {
    /* BAD: 1.5:1 contrast failure */
  }
  <button className="bg-[#00ed64] text-white">Create Cluster</button>;
  ```
- **DO** wrap BSON document trees, CIDR tables, and connection URIs in `overflow-x-auto` with `.lfg-mono` and `.lfg-tabular`.
- **DON'T** copy proprietary MongoDB leaf trademarks or binary font files — use `AtlasDocumentMark` and the Google Fonts declared in `pack.json`.

---

## Step 5: Host Integration Checklist

- Load `Source Serif 4`, `Noto Serif SC`, `Plus Jakarta Sans`, `Source Code Pro`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Keep the host app's existing router, database driver, and authentication logic intact.
- Verify both Dark (`.dark`, default) and Light (`:root`) polarity, narrow-viewport horizontal safety, dual-ring focus visibility, and inline validation states.
