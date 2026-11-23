# Radix Themes 12-Step Precision System — AI Coding Skill (`radix-themes`)

Use this skill to author refined, keyboard-first React developer portals, 12-step color token inspectors, translucent glass-surface workbenches, and micro-typographic consoles grounded in **Radix Themes & Radix Colors (`radix-ui/themes` & `radix-ui/colors`, MIT)**: full 12-step Slate neutrals (`#FCFCFD` Light ↔ `#111113` Dark), signature Iris (`#5B5BD6`) and Indigo (`#3E63DD`) accents calibrated to WCAG 2.1 AA+, translucent `classic | surface | soft` card and control variants, and crisp `1.5px` optical clarity.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--rdx-*` CSS custom properties exclusively:

| Role                        | CSS Token (`tokens.css`)                                                 | Light (`:root`)                                 | Dark (`.dark`)                               |
| :-------------------------- | :----------------------------------------------------------------------- | :---------------------------------------------- | :------------------------------------------- |
| 12-Step Slate Canvas / Card | `--rdx-slate-1` / `--rdx-bg-surface` / `--rdx-bg-glass`                  | `#fcfcfd` / `#ffffff` / `rgba(255,255,255,.86)` | `#111113` / `#18191b` / `rgba(24,25,27,.84)` |
| Subtle & Hover Wells (3–4)  | `--rdx-slate-3` (`--rdx-bg-subtle`) / `--rdx-slate-4` (`--rdx-bg-hover`) | `#f0f0f3` / `#e8e8ec`                           | `#212225` / `#272a2d`                        |
| Signature Iris 9–10 Fill    | `--rdx-primary` / `--rdx-primary-hover` / `--rdx-ink-on-primary`         | `#5b5bd6` / `#5151cd` / `#ffffff`               | `#5b5bd6` / `#6464db` / `#ffffff`            |
| Alpha Soft Wash & Ink       | `--rdx-primary-soft` / `--rdx-primary-ink-soft`                          | `rgba(91,91,214,.10)` / `#4c48b8`               | `rgba(124,124,240,.18)` / `#c4beff`          |
| Secondary Indigo Accent     | `--rdx-indigo-9` / `--rdx-indigo-soft` / `--rdx-indigo-ink`              | `#3e63dd` / `#edf2fe` / `#3451b2`               | `#3e63dd` / `#1b2447` / `#9eb1ff`            |
| Slate Text Ladder (11–12)   | `--rdx-ink` / `--rdx-ink-secondary` / `--rdx-ink-muted`                  | `#1c2024` / `#454952` / `#585c65`               | `#edeef0` / `#d2d6dc` / `#b0b4ba`            |
| Structural Hairlines (6–8)  | `--rdx-border` / `--rdx-border-strong` / `--rdx-border-focus`            | `#d9d9e0` / `#b9bbc6` / `#5b5bd6`               | `#363a3f` / `#43484e` / `#b1a9ff`            |
| Semantic Status Inks        | `--rdx-success-ink` / `--rdx-warning-ink` / `--rdx-danger-ink`           | `#18794e` / `#945200` / `#ca244d`               | `#3dd68c` / `#ffca16` / `#ff949d`            |
| Material Shadows & Radius   | `--rdx-shadow-classic`, `--rdx-shadow-surface`, `--rdx-radius-3` (`6px`) | Inset bevel + luminous glass depth              | Dark bevel + subtle Iris elevation glow      |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                 | Read first                       | Key primitives & patterns                                                                                                                                                                                                                              |
| :----------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Material variants, 12-step rulers & micro-forms  | `primitives.tsx`                 | `<ScaleFrameMark>`, `<RadixButton variant="classic \| solid \| soft \| surface \| outline \| ghost \| danger" loading>`, `<RadixBadge>`, `<RadixCard variant="classic \| surface \| soft">`, `<RadixInput error>`, `<RadixSwitch>`, `<RadixSegmented>` |
| 12-step theme portal & live glass-panel switcher | `examples/landing.tsx`           | Live `classic / surface (translucent) / soft` card switcher, Iris vs Indigo accent strip, 12-step Slate & Iris swatch bar, CLI installer tabs, and filterable module cards                                                                             |
| 12-step scale probe & keyboard command workbench | `examples/workspace.tsx`         | Interactive 12-step Slate/Iris step inspector (click steps 1–12 to inspect role & contrast), searchable component variant table (`overflow-x-auto`), empty-state reset, and translucent `.rdx-glass` right inspector                                   |
| Material variant sandbox & color RFC thread      | `examples/content-or-chat.tsx`   | Real-time `classic / solid / soft / surface / outline` button & card material sandbox with live 12-step variable readout, paired with a color engineering RFC stream and comment composer                                                              |
| Studio auth & `<Theme>` panelBackground settings | `examples/auth-and-settings.tsx` | Dual-mode Token / Email sign-in with inline `role="alert"` validation, `panelBackground` (`translucent` vs `solid`) preview toggle, default card material selector, and keyboard focus switches                                                        |

---

## Step 3: 12-Step Precision & Translucent Glass Discipline

1. **Respect the 12-Step Role Contract**: Steps `1–2` hold page and card backgrounds (`--rdx-slate-1`, `--rdx-slate-2`), `3–5` hold interactive fills (`--rdx-slate-3`..`--rdx-slate-5`), `6–8` draw borders (`--rdx-slate-6`..`--rdx-slate-8`), `9–10` provide solid fills (`--rdx-iris-9` `#5B5BD6`, `--rdx-iris-10`), and `11–12` carry low-contrast and high-contrast text.
2. **Dark Hover Calibration**: Keep `--rdx-primary` (`#5B5BD6`, `5.37:1` w/ `#FFFFFF`) paired with `--rdx-primary-hover` (`#6464DB`, `4.79:1` w/ `#FFFFFF`) in Dark mode rather than over-brightening past the `4.5:1` AA floor.
3. **Translucent Glass & Alpha Soft Readability**: Apply `.rdx-glass` (`--rdx-bg-glass` + `backdrop-filter: blur(12px)`) to `surface` cards over subtle `--rdx-glass-glow` backdrops. Pair translucent `--rdx-primary-soft` washes exclusively with `--rdx-primary-ink-soft` (`6.29:1` Light / `6.57:1+` Dark after alpha compositing).
4. **Micro-Typography & Keyboard Focus**: Use crisp `-0.015em` tracking on headings, `.rdx-tabular` on every scale index and ratio, `<RadixKbd>` keycaps for keyboard shortcuts, and `.rdx-focus` (`--rdx-shadow-focus`) on every interactive element.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair Radix `classic`, `surface`, and `soft` controls using `--rdx-*` tokens:
  ```tsx
  <RadixCard variant="surface" className="p-4">
    <div className="flex flex-wrap items-center gap-2">
      <RadixButton variant="classic" size="sm">
        Apply Scale
      </RadixButton>
      <RadixButton variant="soft" size="sm">
        Copy 12 Steps
      </RadixButton>
      <RadixButton variant="surface" size="sm">
        Inspect Glass
      </RadixButton>
    </div>
  </RadixCard>
  ```
- **DON'T** lighten Dark-mode solid Iris buttons so far that white text drops below WCAG AA:
  ```tsx
  {
    /* BAD: #FFFFFF on #6E6ADE is 4.39:1 (< 4.5:1 AA) */
  }
  <button className="rounded bg-[#6e6ade] px-3 py-1.5 text-white">Save</button>;
  ```
- **DO** keep 12-step indices (`1..12`), contrast ratios, and radius tokens aligned in `.rdx-tabular`.
- **DON'T** embed official Radix trademarks — use clean-room `<ScaleFrameMark>` or the host application mark.

---

## Step 5: Host Adoption Checklist

- Retain the host repository's router, state store, and API clients while mapping theme surfaces and scales onto `--rdx-*` tokens.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for optical CJK/Latin parity at micro-typographic sizes.
- Verify Light (`#FCFCFD`), Dark (`#111113`), translucent `.rdx-glass` `surface` cards, `classic`/`soft` states, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid children), and WCAG 2.1 AA contrast across every solid, hover, and alpha-composited badge pair.
