# MongoDB LeafyGreen Document DB — AI Coding Skill (`mongodb-leafygreen`)

Use this skill to craft document database consoles, replica-set cluster dashboards, interactive aggregation pipeline inspectors (`$match` / `$vectorSearch` / `$group`), and database RBAC/CIDR security forms normalized from **MongoDB LeafyGreen UI** (`mongodb/leafygreen-ui`, Apache-2.0): deep forest-slate `#001e2b` + luminous Spring Green `#00ed64` + editorial serif display headings (`Source Serif 4` / `Noto Serif SC`) paired with `Inter` UI sans and `JetBrains Mono` JSON/BSON code blocks.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic tokens instead of hardcoding raw hex values:

| Role                      | CSS Token (`tokens.css`)                                                          | Dark (`.dark`, Default)                       | Light (`:root`)                               |
| :------------------------ | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Deep Forest-Slate Canvas  | `--lfg-bg` / `--lfg-surface`                                                      | `#001e2b` / `#062836`                         | `#f9fbfa` / `#ffffff`                         |
| Elevated / BSON Code Well | `--lfg-surface-elevated` / `--lfg-surface-code`                                   | `#0e3546` / `#00151f`                         | `#edf3f0` / `#f2f6f4`                         |
| Spring Green Accent       | `--lfg-spring` / `--lfg-spring-ink` / `--lfg-ink-on-spring`                       | `#00ed64` / `#4ff293` / `#001e2b`             | `#00ed64` / `#005c41` / `#001e2b`             |
| Forest Green Primary      | `--lfg-forest` / `--lfg-ink-on-forest`                                            | `#00684a` / `#ffffff`                         | `#00684a` / `#ffffff`                         |
| Semantic DB Inks          | `--lfg-blue-ink` / `--lfg-warn-ink` / `--lfg-error-ink` / `--lfg-purple-ink`      | `#85c7ff` / `#ffd15c` / `#ff968f` / `#d9c2ff` | `#0052c2` / `#7d4200` / `#a61722` / `#5e0c9e` |
| Ink Hierarchy (1 / 2 / 3) | `--lfg-ink` / `--lfg-ink-secondary` / `--lfg-ink-muted`                           | `#f3f7f5` / `#bdd0ca` / `#98b0aa`             | `#001e2b` / `#374952` / `#53656e`             |
| Three-Voice Fonts         | `--lfg-font-serif` / `--lfg-font-sans` / `--lfg-font-mono`                        | Source Serif 4 / Inter / JetBrains Mono       | same                                          |
| Radii & Motion            | `--lfg-radius-sm` (`6px`), `--lfg-radius-md` (`12px`), `--lfg-dur-fast` (`120ms`) | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                               | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                       |
| :----------------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Serif/Sans/Mono specimen, Spring & Forest buttons, JSON blocks, 7-state fields | `primitives.tsx`                 | `<LfgButton variant="spring \| forest \| secondary \| danger \| ghost" loading>`, `<LfgBadge tone="spring \| blue \| warn \| error \| purple \| neutral">`, `<LfgCard>`, `<LfgCallout>`, `<LfgField error>`, `<LfgToggle>`, `<LfgSkeleton>` |
| Document cluster overview & replica-set SVG topology                           | `examples/landing.tsx`           | Deep forest-slate `#001e2b` editorial serif hero, deployment tier switcher (`Dedicated` / `Serverless` / `Vector`), and interactive 3-node replica-set topology                                                                             |
| Collections & index coverage console                                           | `examples/workspace.tsx`         | Searchable multi-region collections table, replica/index status filters, `IXSCAN` coverage bars, detail card, and zero-match recovery banner                                                                                                |
| Aggregation pipeline & BSON document inspector                                 | `examples/content-or-chat.tsx`   | Toggleable `$match` / `$vectorSearch` / `$group` / `$project` pipeline stages, live syntax-colored JSON preview, copy feedback, and `explain()` latency readout                                                                             |
| Database RBAC user & CIDR network security config                              | `examples/auth-and-settings.tsx` | Validated CIDR block, database role, and SCRAM/X.509 form (`aria-invalid` + `role="alert"`), TLS/audit toggles, and `canopydoc+srv://` URI panel                                                                                            |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Dual-Ring Focus (`focus-visible`)**: Every button, stage filter badge, switch, and input MUST show `.lfg-focus-ring` (`--lfg-shadow-focus`: Spring Green `#00ed64` in Dark, Index Blue `#016bf8` in Light).
2. **Loading & Query Execution**: Show `<LfgButton loading>` (`<LfgSpinner>` + `aria-busy`) while running pipelines or validating access rules, and `<LfgSkeleton>` during schema hydration.
3. **Inline Validation Errors**: Pair invalid fields with `.lfg-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--lfg-error-ink`.
4. **Disabled & Empty States**: Dim disabled controls cleanly (`opacity-45`) and provide a recovery callout with a one-click reset CTA whenever collection filters return zero documents.
5. **Reduced Motion**: Collapse `.lfg-btn-motion`, `.lfg-input-shell`, `.lfg-panel-in`, `.lfg-pulse-node`, `.lfg-spinner`, and `.lfg-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair editorial `.lfg-serif` display headings with deep forest-slate cards and `#001e2b` ink on `#00ed64` Spring Green buttons:
  ```tsx
  <LfgCard
    title="prod-atlas-eu"
    right={
      <LfgBadge tone="spring" dot>
        PRIMARY
      </LfgBadge>
    }
  >
    <h2 className="lfg-serif text-2xl font-semibold">Vector-ready document clusters.</h2>
    <LfgButton variant="spring">Run Aggregation</LfgButton>
  </LfgCard>
  ```
- **DON'T** put white text on `#00ed64` buttons or light neon green text on white backgrounds:
  ```tsx
  {
    /* BAD: 1.5:1 WCAG contrast failure */
  }
  <button className="bg-[#00ed64] text-white">Deploy</button>;
  ```
- **DO** wrap JSON/BSON code blocks, connection URIs, and collection tables in `overflow-x-auto` with `--lfg-font-mono` and `.lfg-tabular`.
- **DON'T** embed proprietary MongoDB leaf trademarks — always use clean-room `CanopyBracketMark` and `CanopyDoc Cloud` copy.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing database client, query layer, and router.
- Load `Source Serif 4`, `Noto Serif SC`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Verify both Dark (`.dark`, default) and Light (`:root`) modes, `390px` horizontal safety, dual-ring keyboard focus, and inline form validation before shipping.
