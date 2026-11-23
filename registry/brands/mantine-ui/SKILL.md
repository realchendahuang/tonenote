# Mantine UI Developer System — AI Coding Skill (`mantine-ui`)

Use this skill to craft modern React developer portals, interactive Spotlight command workspaces, props playgrounds, and rich form-driven consoles grounded in **Mantine UI's CSS variable and Open Color architecture**: the 10-step Open Color blue scale (`--mnt-blue-0` through `--mnt-blue-9`, anchored by `#228BE6` brand accent), crisp `#F8F9FA` light / `#1A1B1E` & `#242424` charcoal dark surfaces, Mantine's signature `filled | light | outline | subtle` button grammar, and responsive `cubic-bezier(0.22, 1, 0.36, 1)` motion.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--mnt-*` CSS custom properties exclusively:

| Role                          | CSS Token (`tokens.css`)                                                | Light (`:root`)                   | Dark (`.dark`)                    |
| :---------------------------- | :---------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated   | `--mnt-bg-canvas` / `--mnt-bg-surface` / `--mnt-bg-elevated`            | `#f8f9fa` / `#ffffff` / `#ffffff` | `#1a1b1e` / `#242424` / `#2e2e2e` |
| Subtle & Hover Wells          | `--mnt-bg-subtle` / `--mnt-bg-hover`                                    | `#f1f3f5` / `#e9ecef`             | `#2c2e33` / `#373a40`             |
| Brand Accent (`blue[6]`)      | `--mnt-brand-accent` / `--mnt-blue-6`                                   | `#228be6` / `#228be6`             | `#339af0` / `#228be6`             |
| AA Primary Fill & Ink         | `--mnt-primary` / `--mnt-ink-on-primary`                                | `#1971c2` / `#ffffff`             | `#4dabf7` / `#09131d`             |
| Light Variant Soft Tint & Ink | `--mnt-primary-soft` / `--mnt-primary-ink-soft`                         | `#e7f5ff` / `#1864ab`             | `#192c42` / `#a5d8ff`             |
| Outline / Subtle Ink          | `--mnt-primary-ink` / `--mnt-primary-border`                            | `#1971c2` / `#74c0fc`             | `#74c0fc` / `#2a527a`             |
| Neutral Ink Ladder            | `--mnt-ink` / `--mnt-ink-secondary` / `--mnt-ink-muted`                 | `#212529` / `#495057` / `#5c646d` | `#f1f3f5` / `#c9c9c9` / `#a6aab2` |
| Semantic Status Inks          | `--mnt-success-ink` / `--mnt-warning-ink` / `--mnt-danger-ink`          | `#087f5b` / `#9c4700` / `#c92a2a` | `#63e6be` / `#ffc078` / `#ffa8a8` |
| Progressive Radius Ladder     | `--mnt-radius-xs` .. `--mnt-radius-lg`                                  | `2px` / `4px` / `8px` / `16px`    | same                              |
| Motion & Focus Ring           | `--mnt-dur-fast` (`100ms`), `--mnt-ease-standard`, `--mnt-shadow-focus` | Dual-offset crisp focus ring      | Charcoal-offset sky focus ring    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                               | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                    |
| :--------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4-variant buttons, Open Color ruler, form lab  | `primitives.tsx`                 | `<OpenForgeMark>`, `<MantineButton variant="filled \| light \| outline \| subtle \| default \| danger" loading>`, `<MantineBadge>`, `<MantinePaper>`, `<MantineInput error>`, `<MantineSwitch>`, `<MantineSegmented>`, `<MantineAlert>`, `<MantineSkeleton>` |
| React SDK portal & live radius switcher        | `examples/landing.tsx`           | Live `xs / sm / md / lg` radius selector, `pnpm / npm / bun` CLI install tabs, Open Color 10-step palette swatch preview, KPI strip, and filterable hook package cards                                                                                       |
| Spotlight ⌘K command palette & hook workbench  | `examples/workspace.tsx`         | Signature fuzzy Spotlight command search (`⌘K`), keyboard shortcut badges, pinned action triggers, `overflow-x-auto` hooks/components inventory table, empty-state reset, and right-side API prop inspector                                                  |
| Component props playground & RFC review stream | `examples/content-or-chat.tsx`   | Real-time `filled / light / outline / subtle` variant, radius, and loading toggle playground with live CSS variable readout, paired with an engineering RFC review thread and live comment composer                                                          |
| Developer auth & ThemeProvider configuration   | `examples/auth-and-settings.tsx` | Dual-tab CLI Token / Email sign-in with inline `role="alert"` validation, default button variant selector, focus-ring mode toggle, Open Color hue preview, and scoped telemetry switches                                                                     |

---

## Step 3: Interactive States & Polarity Discipline

1. **Open Color Contrast Calibration**: Raw `blue[6]` (`--mnt-blue-6`, `#228BE6`) provides `3.56:1` with white text — ideal for non-text accents, focus rings, brand marks, and charts, while text-bearing `filled` buttons MUST use `--mnt-primary` (`#1971C2`, `5.02:1` AA in Light) and `--mnt-primary` (`#4DABF7` with `--mnt-ink-on-primary` `#09131D`, `7.56:1` AAA in Dark).
2. **4-Variant Button Hierarchy**: Use `filled` for the single primary action per section, `light` (`--mnt-primary-soft` + `--mnt-primary-ink-soft`) for secondary tinted triggers, `outline` for bordered alternatives, and `subtle` for quiet toolbar actions.
3. **Tactile `1px` Press & Crisp Focus Ring**: Apply `.mnt-ctrl` (subtle `translateY(1px)` active depression matching Mantine buttons) and `.mnt-focus` (`--mnt-shadow-focus` dual-offset focus ring) to every interactive control; apply `.mnt-input-error` + `aria-invalid="true"` + `role="alert"` on invalid inputs.
4. **Charcoal Dark Integrity**: In `.dark`, step surfaces through `#1A1B1E` (`--mnt-bg-canvas`), `#242424` (`--mnt-bg-surface`), and `#2E2E2E` (`--mnt-bg-elevated`) — never flatten dark mode to pure `#000000`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** leverage Mantine's semantic `filled` and `light` pairing with `--mnt-*` tokens:
  ```tsx
  <div className="flex flex-wrap items-center gap-2">
    <MantineButton variant="filled" size="sm">
      Deploy Package
    </MantineButton>
    <MantineButton variant="light" size="sm">
      Open Spotlight ⌘K
    </MantineButton>
  </div>
  ```
- **DON'T** put pure white text directly on `#228BE6` or Dark-mode `#4DABF7` buttons:
  ```tsx
  {
    /* BAD: #FFFFFF on #4DABF7 is only 2.48:1 and fails WCAG AA */
  }
  <button className="bg-[#4dabf7] text-white px-4 py-2 rounded">Run Action</button>;
  ```
- **DO** preserve `tabular-nums` (`.mnt-tabular`) on bundle kilobytes, latency telemetry, and version counters.
- **DON'T** embed official Mantine logos — use clean-room `<OpenForgeMark>` or the host application's own mark.

---

## Step 5: Host Adoption Checklist

- Preserve the host repository's router, state store, and API client while mapping theme styles onto `--mnt-*` custom properties.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs so bilingual CJK/Latin labels and code tokens align cleanly.
- Verify Light (`:root`), Charcoal Dark (`.dark`), all four button variants (`filled`, `light`, `outline`, `subtle`), Spotlight filtering, `390px` mobile horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid containers), and WCAG 2.1 AA contrast across every state before release.
