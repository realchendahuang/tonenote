# GitHub Primer Engineering & Code-Review System — AI Coding Skill (`github-primer`)

Use this skill when building developer platforms, code repositories, pull request diff viewers, issue discussion threads, CI merge queues, or developer security settings in the visual language of **GitHub Primer**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Quad-theme architecture (`Light`, `Dark Default #0d1117`, `Dark Dimmed #22272e`, `Dark High Contrast #0a0c10`), `6px` radii, Action Green / Link Blue / Merged Purple / Danger Red semantics, Diff Blob grammar, and Anti-Slop redlines.
2. `tokens.css` — Complete `--prm-*` variables for `:root`, `.dark`, `.prm-theme-dark-default`, `.prm-theme-dark-dimmed`, `.prm-theme-dark-hc`, diff tokens (`--prm-diff-*`), `2px solid` focus rings, and live-measured `80ms–120ms` Primer motion curves.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 3-mode Dark Theme switcher, Diff Token Matrix, State Pills, Buttons, 1.5px icons, 120ms motion | `primitives.tsx` | `<PrimerThemeWrapper>`, `<PrimerThemeSwitcher>`, `<PrimerCodeDiffEngine>` (Unified/Split + inline comments), `<PrimerStatePill status="open/merged/closed/draft">`, `<PrimerButton>`, focus ring tester |
| Developer platform hero, interactive PR Merge Box, dark sub-theme preview | `examples/landing.tsx` | Code-first hero with live PR Merge Box (switch Merge / Squash / Rebase, click Merge to transition Green `Open` → Purple `Merged`) |
| Repository file tree, branch selector, Files Changed Diff, Checks & Merge Queue | `examples/workspace.tsx` | Multi-tab PR & Repo workspace (`Code` file tree + `Files changed` Unified/Split diff + inline review thread + `Checks` & Merge Queue) |
| Issue thread, Markdown prose, task lists, Emoji reactions, label sidebar | `examples/content-or-chat.tsx` | Interactive Markdown task checkboxes, live Emoji reaction toggles (`👍 🚀 👀 ❤️`), Write/Preview comment composer, Assignees & Labels sidebar |
| SSH/GPG keys, branch protection rules, Passkey/2FA & developer sign-in | `examples/auth-and-settings.tsx` | SSH/GPG key fingerprint list with add/revoke, `main` branch protection switches, Passkey/2FA security card & GitHub-style sign-in |

---

## Step 3: Non-Negotiable Primer Execution Rules

1. **Support All Dark Sub-Themes + Crisp Light**: Default to inherited `:root` (Light `#ffffff`) / `.dark` (`#0d1117`), and provide `<PrimerThemeSwitcher>` so engineers can inspect `Dark Default #0d1117`, `Dark Dimmed #22272e`, and `Dark High Contrast #0a0c10` live.
2. **Strict `6px` Radii & `1px` Borders**: Keep boxes, buttons, diffs, and inputs at `6px` radius with crisp `1px solid var(--prm-border)` dividers; reserve full pills for State Pills and Labels.
3. **Authentic Code Diff Optics**: Always pair tabular old/new line-number gutters (`--prm-diff-add-gutter` / `--prm-diff-del-gutter`) with tinted line backgrounds (`--prm-diff-add-line` / `--prm-diff-del-line`), hunk headers, and `overflow-x-auto` + `min-w-0` wrappers.
4. **Sharp Keyboard Accessibility & Crisp `80ms–120ms` Motion**: Apply `.prm-focus` (`2px solid var(--prm-focus)`) on all interactive controls, keep transitions snappy (`80ms–120ms cubic-bezier(0.65, 0, 0.35, 1)`), and never bounce code UI.
5. **Clean-Room Only**: Use `PrimerForgeMark` and fictional repo `foundry-org/edge-runtime`; zero proprietary GitHub Octocat logos or Songti CJK fonts.
