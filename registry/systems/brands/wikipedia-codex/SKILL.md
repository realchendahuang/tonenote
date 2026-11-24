# Wikipedia Codex & Vector 2022 System — AI Coding Skill (`wikipedia-codex`)

Use this skill to build open encyclopedias, reference wikis, documentation portals, revision-diff patrol queues, and citation-rich reading interfaces grounded in **Wikimedia Codex** (`doc.wikimedia.org/codex/latest/`) and **Wikipedia Vector 2022**: pure white `#ffffff` + `#f8f9fa` Infobox/TOC surfaces (`#101418` / `#202122` / `#27292d` official Wikimedia Night Mode), `1px` `#eaecf0` borders, progressive blue `#3366cc` (`#6b9eff` dark), visited purple `#795cb2` (`#a799e0` dark), destructive red `#d73333` (`#ff6b6b` dark), `2px` Codex radii, ruled serif headings, and three-column reading ergonomics.

---

## Step 1: Verified Decision Token Map (`tokens.css`)

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume the semantic `--wki-*` decision tokens below rather than hardcoding raw hex colors:

| Role                                   | CSS Token (`tokens.css`)                                                              | Light (`:root`)                                     | Dark (`.dark`)                    |
| :------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------------- | :-------------------------------- |
| Reading Canvas                         | `--wki-bg` / `--wki-bg-canvas`                                                        | `#ffffff`                                           | `#101418`                         |
| Infobox & TOC Surface                  | `--wki-bg-infobox` / `--wki-bg-toc`                                                   | `#f8f9fa`                                           | `#202122`                         |
| Elevated / Hover Neutral               | `--wki-bg-elevated` / `--wki-bg-hover`                                                | `#ffffff` / `#eaecf0`                               | `#27292d`                         |
| Main Page Portal Boxes (A / B / C)     | `--wki-bg-portal-a` / `--wki-bg-portal-b` / `--wki-bg-portal-c`                       | `#f5fffa` / `#f5faff` / `#faf5ff`                   | `#151f1c` / `#151c26` / `#1c1824` |
| Ink (Primary / Subtle / Muted)         | `--wki-ink` / `--wki-ink-subtle` / `--wki-ink-muted`                                  | `#202122` / `#54595d` / `#64696e`                   | `#eaecf0` / `#a2a9b1` / `#969ea6` |
| Borders (Subtle / Heading / Control)   | `--wki-border` / `--wki-border-heading` / `--wki-border-interactive`                  | `#eaecf0` / `#a2a9b1` / `#72777d`                   | `#3a3d42` / `#54595d` / `#72777d` |
| Progressive Action & Ink               | `--wki-progressive` / `--wki-ink-on-progressive`                                      | `#3366cc` / `#ffffff`                               | `#6b9eff` / `#101418`             |
| Visited Link                           | `--wki-visited`                                                                       | `#795cb2`                                           | `#a799e0`                         |
| Destructive Action & Ink               | `--wki-destructive` / `--wki-ink-on-destructive`                                      | `#d73333` / `#ffffff`                               | `#ff6b6b` / `#101418`             |
| Codex Message (Success / Warn / Error) | `--wki-success-bg` / `--wki-warning-bg` / `--wki-error-bg`                            | `#dff2eb` / `#fdf2d5` / `#fee7e6`                   | `#132a24` / `#2b2413` / `#31191a` |
| Diff Lines (Add / Del)                 | `--wki-diff-add-bg` / `--wki-diff-del-bg`                                             | `#d8ecff` / `#feeec8`                               | `#15253a` / `#332714`             |
| Citation Target Highlight              | `--wki-citation-highlight`                                                            | `#eaf3ff`                                           | `#192942`                         |
| Typography                             | `--wki-font-serif` / `--wki-font-sans` / `--wki-font-mono`                            | EB Garamond / Inter + Noto Sans SC / JetBrains Mono | same                              |
| Radii & Motion                         | `--wki-radius-base` (`2px`), `--wki-dur-fast` (`100ms`), `--wki-dur-medium` (`200ms`) | `--wki-ease-system`                                 | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                              | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                      |
| :------------------------------------------------------------ | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex buttons, notices, inputs, citations, toggles, skeletons | `primitives.tsx`                 | `<OpenPediaMark>`, `<WkiIcon>`, `<WkiButton variant="progressive \| destructive \| normal \| quiet" loading>`, `<WkiTextField error>`, `<WkiNoticeBanner tone="notice \| warning \| error \| success">`, `<WkiCitationChip>`, `<WkiSwitch>`, `<WkiSpinner>`, `<WkiSkeleton>`, `<WkiByteDelta>` |
| Wikipedia Main Page & featured portals                        | `examples/landing.tsx`           | Vector header with TypeaheadSearch, namespace tabs, twin pastel mint/blue Main Page columns (`--wki-bg-portal-a` / `--wki-bg-portal-b`), interactive lavender Featured Picture SVG diagram (`--wki-bg-portal-c`), multilingual strip & CC footer                                               |
| Recent-changes patrol & Wikitext diff                         | `examples/workspace.tsx`         | Recent Changes / Watchlist toggle, Codex filter chips, side-by-side & inline Wikitext diff (`.wki-diff-del` / `.wki-diff-add`), tabular byte deltas (`+248` / `-64`), Mark Patrolled / Undo, empty-state reset                                                                                 |
| Three-column Vector 2022 encyclopedia article                 | `examples/content-or-chat.tsx`   | Left sticky collapsible TOC, center ruled serif `<h1>` + Article/Talk & Read/Edit/View history tabs + right-floated Infobox + interactive `[1]` citation popovers + collapsible References, right live Appearance panel (Text Size / Width / Color)                                            |
| Reading preferences & contributor login                       | `examples/auth-and-settings.tsx` | Live text-scale & width preview, citation popover & underline switches, Watchlist digest controls, validated contributor sign-in & session summary form                                                                                                                                        |

---

## Step 3: Seven Interactive States & Accessibility Rules

1. **Default**: Crisp `1px` borders (`--wki-border-interactive` on inputs and `normal` buttons; `--wki-border` on panels) and `2px` radius (`--wki-radius-base`).
2. **Hover**: Subtle fill shift (`--wki-bg-hover`, `--wki-progressive-hover`, `--wki-destructive-hover`) over `100ms` (`--wki-dur-fast`)—never vertical hover-lift transforms.
3. **Active / Pressed**: Instant deeper press tint (`--wki-progressive-active`, `--wki-destructive-active`, `--wki-bg-active`).
4. **Focus-Visible**: Sharp Codex focus ring via `--wki-shadow-focus` and `--wki-border-focus`.
5. **Disabled**: Apply `disabled`, `--wki-bg-disabled`, and `--wki-ink-disabled` with `cursor: not-allowed`.
6. **Loading**: Use `<WkiButton loading>` (`aria-busy="true"` + `<WkiSpinner>`) and `<WkiSkeleton>` while fetching diffs or revisions.
7. **Error & Validation**: Attach `aria-invalid="true"`, `aria-describedby`, `.wki-input-error` (`--wki-shadow-error`), and an inline `role="alert"` message in `--wki-error-ink`.
8. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.wki-citation-target`, `.wki-popover-in`, `.wki-spinner`, and `.wki-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** use Codex `2px` progressive buttons and ruled serif headings for encyclopedic actions:
  ```tsx
  <h1 className="wki-heading-ruled text-3xl font-normal">Conformal map projection</h1>
  <WkiButton variant="progressive">Publish changes</WkiButton>
  <WkiButton variant="destructive">Undo revision</WkiButton>
  ```
- **DON'T** replace encyclopedic grammar with glossy gradient pill buttons or SaaS KPI grids:
  ```tsx
  {
    /* BAD: breaks 2px Codex geometry and fails night mode */
  }
  <button className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl">
    Publish
  </button>;
  ```
- **DO** preserve semantic link states (`wki-link` progressive blue, `wki-link-visited` purple, `wki-link-red` destructive redlink) and pair inline `[1]` footnotes with `<WkiCitationChip>`.
- **DON'T** use raw white ink on `--wki-progressive` in `.dark` mode—always pair `--wki-progressive` with `--wki-ink-on-progressive`.
- **DO** keep diffs color-vision safe using amber-parchment removals (`.wki-diff-del`) and ice-blue additions (`.wki-diff-add`) with explicit `−` / `+` markers and `.wki-tabular` byte counts.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state store, backend API, and data contracts.
- Load `EB Garamond`, `Newsreader`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json`.
- Keep all emblems clean-room (`OpenPediaMark` or the host project's own mark—never use the Wikipedia puzzle-globe logo).
- Verify Light (`:root`) and official Wikimedia Night Mode (`.dark`), `390px` mobile stacking (`min-w-0` and `overflow-x-hidden`), keyboard tab traversal, citation jump highlights, live Appearance controls, and form `role="alert"` validation.
