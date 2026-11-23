# Cursor AI Code Editor — AI Coding Skill (`cursor`)

Use this skill to build AI-native code editors, multi-file agent diff review panels, floating `⌘K` inline refactor composers, Tab-autocomplete ghost previews, and repository privacy settings grounded in **Cursor's warm charcoal obsidian language**: `#14120b` / `#1c1a14` / `#26231b` dark surfaces (`#f7f7f4` / `#eeeee8` archival cream light), `#edecec` warm alabaster ink, emerald/rose monospace diff ribbons, and keyboard-first precision.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume semantic CSS custom properties instead of raw hex literals:

| Role                            | CSS Token (`tokens.css`)                                                            | Dark (`.dark` · Default)                        | Light (`:root`)                                |
| :------------------------------ | :---------------------------------------------------------------------------------- | :---------------------------------------------- | :--------------------------------------------- |
| Editor Canvas                   | `--crs-bg-canvas` / `--crs-bg`                                                      | `#14120b`                                       | `#f7f7f4`                                      |
| Panel / Sidebar                 | `--crs-bg-panel`                                                                    | `#1c1a14`                                       | `#eeeee8`                                      |
| Elevated Tab / Card             | `--crs-bg-elevated` / `--crs-bg-subtle`                                             | `#26231b`                                       | `#ffffff` / `#e5e4dc`                          |
| Primary / Secondary / Ghost Ink | `--crs-ink` / `--crs-ink-secondary` / `--crs-ink-ghost`                             | `#edecec` / `#b5b2a8` / `#66635a`               | `#1b1913` / `#545147` / `#9b978b`              |
| Primary CTA Fill / Ink          | `--crs-action` / `--crs-action-ink`                                                 | `#edecec` / `#14120b`                           | `#1b1913` / `#f7f7f4`                          |
| Diff Insert Ribbon              | `--crs-diff-add-bg` / `--crs-diff-add-ink` / `--crs-diff-add-bar`                   | `rgba(34,197,94,0.14)` / `#4ade80` / `#22c55e`  | `rgba(22,163,74,0.12)` / `#15803d` / `#16a34a` |
| Diff Delete Ribbon              | `--crs-diff-del-bg` / `--crs-diff-del-ink` / `--crs-diff-del-bar`                   | `rgba(244,63,94,0.14)` / `#fb7185` / `#f43f5e`  | `rgba(225,29,72,0.11)` / `#be123c` / `#e11d48` |
| Radii                           | `--crs-radius-xs` / `--crs-radius-sm` / `--crs-radius-md` / `--crs-radius-lg`       | `4px` / `6px` / `8px` / `12px`                  | same                                           |
| Motion                          | `--crs-dur-snap` (`110ms`), `--crs-dur-panel` (`180ms`), `--crs-dur-diff` (`240ms`) | `--crs-ease-editor: cubic-bezier(0.2, 0, 0, 1)` | same                                           |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                        | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                 |
| :------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Keycaps, diff lines, ⌘K pills, 7-state buttons & fields | `primitives.tsx`                 | `<CrsButton variant="primary \| subtle \| outline \| ghost \| accept \| reject" loading>`, `<CrsKbd>`, `<CrsDiffLine type="add \| del \| ctx">`, `<CrsTextField error>`, `<CrsBadge>`, `<CrsSwitch>`, `<CrsSpinner>`, `<CrsSkeleton>` |
| AI IDE hero & live Tab ghost preview                    | `examples/landing.tsx`           | Warm obsidian showcase, interactive Tab-autocomplete ghost suggestion with `Tab` accept / `Esc` dismiss, and floating `⌘K` composer preview                                                                                           |
| Multi-file agent diff review panel                      | `examples/workspace.tsx`         | Filterable file tree with `+N / -M` counters, inline emerald/rose hunk ribbons, per-hunk Accept/Reject, Apply All bar, and zero-match empty-state recovery                                                                            |
| Floating `⌘K` inline refactor & agent chat              | `examples/content-or-chat.tsx`   | Interactive code pane with floating `⌘K` composer pill over selected lines, ghost completion toggle, and context-aware `@file` agent thread                                                                                           |
| Privacy Mode, `.traceignore` & model routing            | `examples/auth-and-settings.tsx` | Validated custom API endpoint and ignore-glob form with `aria-invalid` + `role="alert"` errors, Privacy Mode switches, and Tab model controls                                                                                         |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every tab, file row, hunk action, keycap button, and input MUST expose a sharp focus ring via `--crs-border-focus` and `--crs-shadow-focus` (or `.crs-input-ring`).
2. **Async Agent & Indexing States**: Use `<CrsButton loading>` (embedded `<CrsSpinner>`) when applying multi-file edits or validating endpoints, and `<CrsSkeleton>` while streaming diff hunks.
3. **Inline Validation Errors**: Validate custom base URLs, API tokens, and glob patterns explicitly; apply `.crs-input-error`, `aria-invalid="true"`, and a concise `role="alert"` fix hint in `--crs-diff-del-ink`.
4. **Reduced Motion**: Collapse `.crs-caret`, `.crs-ghost-in`, `.crs-diff-settle`, and `.crs-btn` transitions under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair warm charcoal obsidian (`#14120b` / `#1c1a14`) with restrained emerald/rose diff ribbons (`.crs-diff-add` / `.crs-diff-del`):
  ```tsx
  <CrsDiffLine
    lineNo={42}
    type="add"
    code="return await streamWithAbort(req, controller.signal);"
  />
  ```
- **DON'T** use cold neon blue-purple cyberpunk glows or harsh `#000000` pure black backgrounds:
  ```tsx
  {
    /* BAD: cold neon glow violates warm charcoal editor calm */
  }
  <div className="bg-black shadow-[0_0_40px_#a855f7] border-purple-500">Diff</div>;
  ```
- **DO** format line numbers, `+N / -M` file counters, and token context meters in `--crs-font-mono` with `.crs-tabular`.
- **DON'T** hardcode raw hex values in TSX components or let horizontal code panes break `390px` mobile width (always apply `min-w-0` and `overflow-x-auto` on `<pre>`).

---

## Step 5: Host Adoption Checklist

- Preserve the host app's existing editor engine, LSP state, diff store, and TypeScript interfaces.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all identity marks clean-room (`TraceMark` / host brand emblem — zero Cursor isometric cube logos).
- Verify default Dark (`.dark`) and warm cream Light (`:root`) modes, `390px` responsiveness, keyboard navigation, and inline validation errors before shipping.
