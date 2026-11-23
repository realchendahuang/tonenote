# Storybook UI Component Workshop — AI Coding Skill (`storybook-ui`)

Use this skill to author isolated UI component workshops, 3-pane explorer + canvas + addon inspector consoles, Autodocs ArgTypes specs, and visual QA review workflows inspired by **Storybook (`storybookjs/storybook`, MIT)**: vibrant WCAG AA calibrated **Coral-Pink** (`#C41455` Light / `#FF6B9E` Dark), **Secondary Cyan-Blue** (`#026AA7` Light / `#4DC4FF` Dark), crisp cool-slate explorer chrome (`#F6F9FC` Light ↔ `#1B1C1D` Dark), and live Controls / Actions / A11y addon ergonomics.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--sbk-*` CSS custom properties exclusively:

| Role                       | CSS Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                |
| :------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Explorer Shell & Stage     | `--sbk-bg` / `--sbk-bg-canvas` / `--sbk-bg-surface`                               | `#f6f9fc` / `#ffffff` / `#ffffff`             | `#1b1c1d` / `#161718` / `#222425`             |
| Subtle & Hover Chrome      | `--sbk-bg-subtle` / `--sbk-bg-hover` / `--sbk-bg-toolbar`                         | `#edf3f8` / `#e3ecf4` / `#ffffff`             | `#292c2e` / `#323639` / `#222425`             |
| Coral-Pink Primary CTA     | `--sbk-primary` / `--sbk-primary-hover` / `--sbk-ink-on-primary`                  | `#c41455` / `#a80f47` / `#ffffff`             | `#ff6b9e` / `#ff85af` / `#16060d`             |
| Coral Soft Wash & Ink      | `--sbk-primary-soft` / `--sbk-primary-ink-soft`                                   | `#fdf0f5` / `#b0104a`                         | `#361625` / `#ff99bc`                         |
| Secondary Cyan-Blue Accent | `--sbk-secondary` / `--sbk-cyan-soft` / `--sbk-cyan-ink`                          | `#026aa7` / `#e8f6fe` / `#026aa7`             | `#4dc4ff` / `#102838` / `#4dc4ff`             |
| Workbench Text Ladder      | `--sbk-ink` / `--sbk-ink-secondary` / `--sbk-ink-muted`                           | `#1e242b` / `#3b4652` / `#52606d`             | `#f3f5f7` / `#cfd6de` / `#a6b0bb`             |
| Hairlines & Cyan Focus     | `--sbk-border` / `--sbk-border-strong` / `--sbk-border-focus`                     | `#d8e2ec` / `#bccad8` / `#026aa7`             | `#33373b` / `#464c52` / `#4dc4ff`             |
| A11y & Component Kind Inks | `--sbk-success-ink` / `--sbk-warning-ink` / `--sbk-danger-ink` / `--sbk-comp-ink` | `#146c43` / `#9a5200` / `#b71c1c` / `#6d28d9` | `#5be598` / `#fbbf24` / `#fca5a5` / `#c4b5fd` |
| Panel Shadows & Radii      | `--sbk-shadow-pane`, `--sbk-shadow-stage`, `--sbk-radius-md` (`6px`)              | Crisp workshop framing                        | Deep obsidian stage elevation                 |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                               | Read first                       | Key primitives & patterns                                                                                                                                                                                                                        |
| :--------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dual-accent buttons, tree nodes & Controls UI  | `primitives.tsx`                 | `<StoryBenchMark>`, `<StoryButton variant="primary \| secondary \| soft-coral \| soft-cyan \| outline \| ghost \| danger" loading>`, `<StoryBadge>`, `<StoryPane>`, `<StoryInput error>`, `<StorySwitch>`, `<StorySegmented>`, `<StoryAddonTab>` |
| Workshop portal & live mini-stage switcher     | `examples/landing.tsx`           | Clickable mini 3-pane Story switcher, live dot-grid & outline toggles, CLI init bar (`pnpm / npm / bun`), and filterable Controls / Actions / A11y / Viewport addon ecosystem cards                                                              |
| 3-pane Explorer, Canvas & Addon Workbench      | `examples/workspace.tsx`         | Signature 3-pane workbench: searchable collapsible Component Explorer (purple Component / cyan Story / Docs), Zoom/Viewport/Grid/Outline Canvas toolbar, live isolated stage, and interactive Controls, Actions & A11y tabs                      |
| Autodocs MDX page, ArgTypes & Visual QA thread | `examples/content-or-chat.tsx`   | Autodocs story canvas with interactive prop pills, collapsible Show Code snippet, sortable ArgTypes table (`overflow-x-auto`), and Visual QA review stream with live comment composer                                                            |
| Visual sync auth & Manager layout settings     | `examples/auth-and-settings.tsx` | Project Token / Email sign-in with inline `role="alert"` validation alongside live `.storybench/manager.ts` layout & addon toggles (`panelPosition`, `showRoots`, `gridOverlay`, `a11yAddon`)                                                    |

---

## Step 3: Dual-Accent Coral/Cyan & 3-Pane Workshop Discipline

1. **Calibrate Coral-Pink & Cyan-Blue for Dual Polarity**: Raw `#FF4785` on white fails AA (`3.26:1`). Use `--sbk-primary` (`#C41455` w/ `#FFFFFF` = `5.87:1`) in Light mode and `--sbk-primary` (`#FF6B9E` w/ `#16060D` = `7.36:1`) in Dark mode. Similarly, keep Secondary Cyan-Blue at `#026AA7` (`5.80:1` Light) and `#4DC4FF` (`8.99:1` Dark w/ `#071A26`).
2. **Respect Semantic Color Roles Across the 3 Panes**:
   - **Coral-Pink (`--sbk-primary`)**: Brand mark, primary CTA, featured workshop badge.
   - **Cyan-Blue (`--sbk-secondary` / `--sbk-cyan-ink`)**: Active Story tree row, active Canvas toolbar toggle, active bottom Addon tab underline, focus halo (`--sbk-border-focus`).
   - **Component Purple (`--sbk-comp-ink`)**: Component folder glyphs in the Explorer tree, distinguishing Components from cyan Story bookmarks and neutral Docs pages.
3. **Frame the Isolated Stage Clearly**: Wrap the component preview inside `--sbk-bg-canvas` (`#FFFFFF` Light / `#161718` Dark) bordered by `1px` `--sbk-border` over the cool-tinted `--sbk-bg` workbench shell (`#F6F9FC` / `#1B1C1D`). Support optional `.sbk-canvas-grid` dot rulers and `.sbk-outline-debug` layout boxes.
4. **Live Controls / Actions / A11y Feedback Loop**: Keep bottom addon tab counters (`Controls`, `Actions`, `A11y`) aligned in `.sbk-tabular` so numbers never jitter when events stream in.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair Coral-Pink primary actions with Cyan-Blue toolbar/tab selection via `--sbk-*` tokens:
  ```tsx
  <StoryPane className="p-4">
    <div className="flex flex-wrap items-center gap-2">
      <StoryButton variant="primary" size="sm">
        Publish Workshop
      </StoryButton>
      <StoryButton variant="soft-cyan" size="sm">
        Toggle Grid
      </StoryButton>
      <StoryBadge tone="success">A11y · 5 Passes</StoryBadge>
    </div>
  </StoryPane>
  ```
- **DON'T** put white text onto raw `#FF4785` or Dark `#FF6B9E` coral fills, which drops below WCAG AA:
  ```tsx
  {
    /* BAD: #FFFFFF on #FF4785 is 3.26:1; #FFFFFF on #FF6B9E is 2.68:1 */
  }
  <button className="rounded bg-[#ff4785] px-3 py-1.5 text-white">Run Story</button>;
  ```
- **DO** collapse the 3-pane workbench cleanly into stacked panes below `1024px` and wrap ArgTypes / Controls tables in `overflow-x-auto` for `390px` mobile safety.
- **DON'T** embed official Storybook "S" logos or trademarks — use clean-room `<StoryBenchMark>` or the host application icon.

---

## Step 5: Host Adoption Checklist

- Retain the host repository's bundler, router, and story runner while mapping workshop chrome onto `--sbk-*` tokens.
- Load `Nunito Sans`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for authentic humanist workbench legibility.
- Verify Light (`#F6F9FC` / `#FFFFFF`) and Dark (`#1B1C1D` / `#161718`), verify Coral-Pink and Cyan-Blue button ink polarity flips (`#FFFFFF` L → `#16060D`/`#071A26` D), and validate `390px` horizontal safety across explorer trees and ArgTypes tables.
