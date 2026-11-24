# GitHub Primer Engineering System — Executable Design Skill (`github-primer`)

Build code repositories, Pull Request diff viewers, Issue timelines, CI merge queues, and developer security consoles aligned verbatim with **`@primer/primitives` v8+** and GitHub's open-source **`Mona Sans`** typeface.

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                | CSS Variable                                         | Light (`:root`)                      | Dark Default (`.dark`) | Dark Dimmed (`.prm-theme-dark-dimmed`) | Dark HC (`.prm-theme-dark-hc`) |
| :------------------ | :--------------------------------------------------- | :----------------------------------- | :--------------------- | :------------------------------------- | :----------------------------- |
| Canvas              | `--prm-bg`                                           | `#ffffff`                            | `#0d1117`              | `#212830`                              | `#010409`                      |
| Subtle Header       | `--prm-bg-subtle`                                    | `#f6f8fa`                            | `#151b23`              | `#262c36`                              | `#151b23`                      |
| Border              | `--prm-border`                                       | `#d1d9e0`                            | `#3d444d`              | `#3d444d`                              | `#b7bdc8`                      |
| Ink Primary / Muted | `--prm-fg` / `--prm-fg-muted`                        | `#1f2328` / `#59636e`                | `#f0f6fc` / `#9198a1`  | `#d1d7e0` / `#9198a1`                  | `#ffffff` / `#b7bdc8`          |
| Action Green        | `--prm-green` / `--prm-green-fg`                     | `#1f883d` / `#1a7f37`                | `#238636` / `#3fb950`  | `#347d39` / `#57ab5a`                  | `#006222` / `#2bd853`          |
| Link Blue / Focus   | `--prm-blue-fg` / `--prm-focus`                      | `#0969da` / `#0969da`                | `#4493f8` / `#1f6feb`  | `#478be6` / `#316dca`                  | `#74b9ff` / `#409eff`          |
| Merged / Danger     | `--prm-purple` / `--prm-red-fg`                      | `#8250df` / `#d1242f`                | `#8957e5` / `#f85149`  | `#8256d0` / `#f47067`                  | `#6921d7` / `#ff9492`          |
| Active Tab Rule     | `--prm-tab-underline`                                | `#fd8c73`                            | `#f78166`              | `#ec775c`                              | `#ff967d`                      |
| Geometry & Fonts    | `--prm-radius`, `--prm-font-sans`, `--prm-font-mono` | `6px`, `Mona Sans`, `JetBrains Mono` | same                   | same                                   | same                           |

## 2. Core Primitives & 7-State Contract (`primitives.tsx`)

Exported components: `<PrimerForgeMark>`, `<PrimerIcon>`, `<PrimerThemeWrapper>`, `<PrimerThemeSwitcher>`, `<PrimerCounter>`, `<PrimerButton>`, `<PrimerStatePill>`, `<PrimerLabel>`, `<PrimerKbd>`, `<PrimerToggle>`, `<PrimerInput>`, `<PrimerSpinner>`, `<PrimerSkeleton>`, `<PrimerCodeDiffEngine>`.

| State                 | Required Implementation                                                                                               |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| **Default**           | `6px` border-radius (`--prm-radius`), `1px solid var(--prm-border)`, zero decorative blur shadows                     |
| **Hover**             | `80ms` (`--prm-dur-fast`) `cubic-bezier(0.65, 0, 0.35, 1)` surface/border tint (`--prm-btn-hover` / `--prm-bg-hover`) |
| **Active / Selected** | `2px` `--prm-tab-underline` coral bar on active repo tabs; `--prm-blue-muted` tint on selected file/diff mode         |
| **Focus-Visible**     | `.prm-focus` / `.prm-btn:focus-visible` renders `2px solid var(--prm-focus)` (`outline-offset: -1px`)                 |
| **Loading**           | `<PrimerButton loading>` (`aria-busy="true"` + `<PrimerSpinner size="sm" />`) and `6px` `<PrimerSkeleton>`            |
| **Error**             | `<PrimerInput error="...">` sets `aria-invalid="true"`, `--prm-red-fg` border, and `role="alert"` helper copy         |
| **Disabled**          | `disabled:opacity-50 disabled:cursor-not-allowed`, preserving legibility without hover shifts                         |

## 3. Do / Don't Patterns

```tsx
// DO: 6px bordered engineering container, semantic Action Green primary CTA, Mona Sans + tabular-nums
<PrimerInput id="ssh-title" label="Key title" value={title} onChange={...} error={titleError} />
<PrimerButton variant="primary" loading={submitting}>
  <PrimerIcon icon={GitMerge} size="sm" />
  <span>Squash and merge</span>
</PrimerButton>

// DO NOT: Never use legacy v7 hexes (#161b22/#30363d/#58a6ff/#22272e/#0a0c10) or bubbly pill buttons
// BAD: <button className="rounded-full bg-[#238636] shadow-xl hover:-translate-y-1">Merge</button>
```

- **DO** wrap code blocks and Unified/Split diff tables in `min-w-0 overflow-x-auto` so narrow viewports never overflow horizontally.
- **DO** reserve full pill radii (`rounded-full`) strictly for `<PrimerStatePill>`, `<PrimerLabel>`, `<PrimerCounter>`, and `<PrimerToggle>`.
- **DO NOT** embed `<PrimerThemeSwitcher>` toolbars on top of production app screens—keep theme selectors inside settings or design labs while pages inherit `:root` / `.dark`.
- **DO NOT** bounce code trees, buttons, or merge boxes; stay within `80ms–180ms` (`--prm-ease` / `--prm-ease-out`).

## 4. Reference Scenes & Host Adoption Checklist

- `examples/landing.tsx` — Code-first developer landing page with interactive PR Merge Box (`Open` → `Merged`).
- `examples/workspace.tsx` — Multi-tab repository workspace: Code tree, Unified/Split Diff Engine with inline review thread, CI Checks & Merge Queue.
- `examples/content-or-chat.tsx` — Engineering Issue timeline with interactive Markdown task checklist, Emoji reactions, Write/Preview composer, and labels sidebar.
- `examples/auth-and-settings.tsx` — SSH/GPG key manager with validation, `main` branch protection toggles, Passkey/2FA status, and validated developer sign-in.

**Host Integration Checklist**:

1. Import `tokens.css` and load `Mona Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls`.
2. Wrap pages in `<PrimerThemeWrapper>` so `:root` (Light) and `.dark` (Dark Default) switch cleanly, and optionally apply `.prm-theme-dark-dimmed` or `.prm-theme-dark-hc` in user theme preferences.
3. Verify keyboard Tab navigation displays `2px solid var(--prm-focus)` on every control and honors `prefers-reduced-motion: reduce`.
