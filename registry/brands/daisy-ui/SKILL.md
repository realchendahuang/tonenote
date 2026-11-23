# daisyUI Semantic Tailwind Architecture — AI Coding Skill (`daisy-ui`)

Use this skill to design semantic-role Tailwind CSS component libraries, live theme-role switchers, tactile toggle & badge kits, browser/terminal mockup galleries, and chat-bubble UI documentation grounded in **daisyUI**: expressive four-pillar semantic color roles (`primary` electric violet-indigo `#4f39f6`/`#8a7dff`, `secondary` magenta-coral `#c81e6b`/`#ff66ad`, `accent` aqua-mint `#007a6c`/`#2dd4bf`, `neutral` deep charcoal `#1e232e`/`#2e3744`), clean three-tier `base-100/200/300` surfaces, modular `box/field/selector` corner radii, and `Plus Jakarta Sans` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Bind every surface, ink, semantic role, feedback badge, and corner radius to `--dsy-*` tokens rather than raw palette classes:

| Role                       | CSS Token (`tokens.css`)                                                      | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------- | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Tiered Base Surfaces       | `--dsy-base-100` / `--dsy-base-200` / `--dsy-base-300`                        | `#ffffff` / `#f3f4f8` / `#e6e8f0`             | `#1d232a` / `#191e24` / `#15191e`             |
| Page Canvas & Surface Elev | `--dsy-bg` / `--dsy-surface` / `--dsy-surface-elevated`                       | `#f3f4f8` / `#ffffff` / `#f3f4f8`             | `#15191e` / `#1d232a` / `#262e38`             |
| Base Ink Hierarchy         | `--dsy-ink` / `--dsy-ink-secondary` / `--dsy-ink-muted`                       | `#181d27` / `#3b4254` / `#535b6e`             | `#ecf0f6` / `#c2cbd6` / `#9aa6b5`             |
| Primary Violet-Indigo      | `--dsy-primary` / `--dsy-primary-hover` / `--dsy-ink-on-primary`              | `#4f39f6` / `#4028db` / `#ffffff`             | `#8a7dff` / `#9f94ff` / `#0f0d24`             |
| Secondary Magenta-Coral    | `--dsy-secondary` / `--dsy-secondary-hover` / `--dsy-ink-on-secondary`        | `#c81e6b` / `#a81759` / `#ffffff`             | `#ff66ad` / `#ff85be` / `#240715`             |
| Accent Aqua-Mint           | `--dsy-accent` / `--dsy-accent-hover` / `--dsy-ink-on-accent`                 | `#007a6c` / `#006358` / `#ffffff`             | `#2dd4bf` / `#52e2cf` / `#04231f`             |
| Neutral Charcoal           | `--dsy-neutral` / `--dsy-neutral-hover` / `--dsy-ink-on-neutral`              | `#1e232e` / `#2e3545` / `#f8fafc`             | `#2e3744` / `#3b4656` / `#f4f7fb`             |
| Feedback Roles             | `--dsy-info` / `--dsy-success` / `--dsy-warning` / `--dsy-error`              | `#0369a1` / `#157a44` / `#9a5b00` / `#c81e38` | `#56b8ff` / `#3ed98a` / `#f5b841` / `#ff7285` |
| Modular Corner Scale       | `--dsy-radius-field` / `--dsy-radius-box` / `--dsy-radius-selector`           | `8px` / `12px` / `16px` (`9999px` pill)       | same                                          |
| Snappy Tactile Motion      | `--dsy-dur-fast` (`140ms`), `--dsy-dur-toggle` (`200ms`), `--dsy-ease-spring` | `cubic-bezier(0.34, 1.38, 0.64, 1)`           | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                              | Read first                       | Key primitives & interaction patterns                                                                                                                                                                         |
| :------------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Semantic buttons, chunky toggles, badges, code/window mockups | `primitives.tsx`                 | `<DsyButton role="primary \| secondary \| accent \| neutral \| error" variant="solid \| soft \| outline \| ghost">`, `<DsyToggle>`, `<DsyBadge>`, `<DsyMockupWindow>`, `<DsyMockupCode>`, `<DsyRoleSwitcher>` |
| Developer landing hero with live semantic role preview        | `examples/landing.tsx`           | Live 4-role semantic theme switcher re-skinning hero CTA & live component preview card, browser/terminal mockup contrasting semantic class ergonomics vs utility bloat, and stat tiles                        |
| Interactive semantic theme & component workbench              | `examples/workspace.tsx`         | Live role emphasis selector (`primary`/`secondary`/`accent`/`neutral`), corner-scale preset toggle (`16px`/`12px`/`4px`), component filter with empty-state reset, and `overflow-x-auto` token table          |
| Component docs, chat bubble playground & changelog            | `examples/content-or-chat.tsx`   | Signature `DsyChatBubble` start/end playground posting live semantic-colored replies, tabbed Tailwind v4 theme code mockups, and searchable `overflow-x-auto` version ledger                                  |
| Theme publisher auth & accessibility preferences              | `examples/auth-and-settings.tsx` | Real-time validated package/email form (`aria-invalid`, `role="alert"`, loading spinner) paired with 4 semantic-colored `<DsyToggle>` switches for corner strategy, reduced motion, and strict AA lock        |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, role-switcher pill, toggle track, mockup tab, and input MUST apply `.dsy-focus`, painting a crisp double-offset ring (`--dsy-shadow-focus` + `--dsy-border-focus`).
2. **Loading & Async States**: Submit and publish buttons support `loading` (`<DsySpinner>` + `aria-busy="true"`); hydrating token benches render `<DsySkeleton>` blocks in `--dsy-base-300`.
3. **Inline Validation Errors**: Invalid registry slugs, package scopes, or email addresses trigger `.dsy-input-error`, `aria-invalid="true"`, and a `role="alert"` diagnostic message in `--dsy-error-ink`.
4. **Disabled & Empty States**: Disabled buttons/toggles render at `opacity-45 cursor-not-allowed` with zero press compression; filtered component lists with zero matches render a calm reset callout with a one-click clear CTA.
5. **Reduced Motion**: Collapse `.dsy-ctrl`, `.dsy-press:active`, `.dsy-pop-in`, `.dsy-spinner`, and `.dsy-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** bind every component to semantic `--dsy-*` role pairs (`--dsy-primary` + `--dsy-ink-on-primary`, `--dsy-accent` + `--dsy-ink-on-accent`) and three-tier `--dsy-base-100/200/300` surfaces so light/dark mode and role swaps stay WCAG AA automatically:
  ```tsx
  <DsyCard tier="base-100" title="Semantic Theme Controls">
    <DsyBadge role="accent" variant="soft">
      WCAG AA · 5.25:1
    </DsyBadge>
    <DsyButton role="primary" variant="solid">
      Apply Role
    </DsyButton>
  </DsyCard>
  ```
- **DON'T** hardcode raw Tailwind palette colors (`bg-indigo-600`, `bg-teal-300 text-white`) or mix light-mode white text onto bright dark-mode accents (`#2dd4bf` aqua-mint with `#ffffff` is only `1.88:1`!):
  ```tsx
  {
    /* BAD: hardcoded palette + broken contrast on dark aqua-mint */
  }
  <button className="bg-[#00c4ad] text-white rounded-md px-4 py-2">Accent</button>;
  ```
  Always pair `--dsy-accent` (`#007a6c` Light / `#2dd4bf` Dark) with `--dsy-ink-on-accent` (`#ffffff` Light = `5.25:1` / `#04231f` Dark = `8.92:1`). Decorative `--dsy-accent-brand` (`#00c4ad`) is restricted solely to non-text status dots and swatch accents.
- **DO** wrap every token matrix, contrast audit table, and changelog table in `overflow-x-auto` with `.dsy-tabular` on contrast ratios and bundle sizes.
- **DON'T** embed official daisyUI logos or flower mascots — use the clean-room four-petal `PetalMark` and fictional **PetalKit Studio** (`花瓣组件工坊`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, Tailwind CSS v4 pipeline, and state layer.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the font URLs in `brand.json`.
- Verify both Light (`:root`, default) and Dark (`.dark`, `#1d232a` base-100) polarities, `390px` mobile reflow (`overflow-x-hidden` + `min-w-0` + `overflow-x-auto` tables), live semantic role switching, and inline validation alerts before shipping.
