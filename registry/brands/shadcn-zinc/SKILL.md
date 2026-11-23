# shadcn/ui Zinc (New-York Style) — AI Coding Skill (`shadcn-zinc`)

Use this skill to author razor-clean, monochromatic SaaS dashboards, copy-paste component portals, faceted DataTables, Command (`⌘K`) palettes, and slide-over Sheet workflows grounded in **shadcn/ui Zinc (`shadcn-ui/ui`, MIT)**: cool Tailwind Zinc neutral surfaces (`#FFFFFF` / `#FAFAFA` / `#F4F4F5` Light ↔ `#09090B` / `#18181B` / `#27272A` Dark), inverted pure-ink primary CTAs (`#18181B` on Light / `#FAFAFA` on Dark), crisp `1px` hairlines, and disciplined `6px`/`8px` New-York border radii.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--shd-*` CSS custom properties exclusively:

| Role                       | CSS Token (`tokens.css`)                                                      | Light (`:root`)                               | Dark (`.dark`)                                |
| :------------------------- | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas & Subtle Backdrop   | `--shd-bg` / `--shd-bg-subtle` / `--shd-bg-muted`                             | `#ffffff` / `#fafafa` / `#f4f4f5`             | `#09090b` / `#111114` / `#27272a`             |
| Card & Popover / Sheet     | `--shd-bg-card` / `--shd-bg-popover` / `--shd-bg-hover`                       | `#ffffff` / `#ffffff` / `#f4f4f5`             | `#18181b` / `#18181b` / `#27272a`             |
| Inverted Pure-Ink Primary  | `--shd-primary` / `--shd-primary-hover` / `--shd-ink-on-primary`              | `#18181b` / `#27272a` / `#fafafa`             | `#fafafa` / `#e4e4e7` / `#09090b`             |
| Secondary Action Fill      | `--shd-secondary` / `--shd-secondary-hover` / `--shd-ink-on-secondary`        | `#f4f4f5` / `#e4e4e7` / `#18181b`             | `#27272a` / `#3f3f46` / `#fafafa`             |
| Zinc Content Ink Ladder    | `--shd-ink` / `--shd-ink-secondary` / `--shd-ink-muted`                       | `#09090b` / `#3f3f46` / `#52525b`             | `#fafafa` / `#d4d4d8` / `#a1a1aa`             |
| 1px Hairlines & Focus Ring | `--shd-border` / `--shd-input` / `--shd-ring`                                 | `#e4e4e7` / `#d4d4d8` / `#18181b`             | `#27272a` / `#3f3f46` / `#d4d4d8`             |
| Destructive & Semantic Ink | `--shd-danger` / `--shd-success-ink` / `--shd-warning-ink` / `--shd-info-ink` | `#dc2626` / `#047857` / `#92400e` / `#0369a1` | `#b91c1c` / `#6ee7b7` / `#fcd34d` / `#7dd3fc` |
| New-York Radii & Shadows   | `--shd-radius-md` (`6px`) / `--shd-radius-lg` (`8px`) / `--shd-shadow-xs`     | `1px` crisp lift (`rgba(9,9,11,.05)`)         | Deep obsidian ring + `1px` border             |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                      |
| :---------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zinc scale, buttons, inputs, ⌘K & Sheet drawer  | `primitives.tsx`                 | `<RegistryKitMark>`, `<ShadcnButton variant="default \| secondary \| outline \| ghost \| destructive \| link" loading>`, `<ShadcnBadge>`, `<ShadcnCard>`, `<ShadcnInput error>`, `<ShadcnSwitch>`, `<ShadcnCheckbox>`, `<ShadcnKbd>`, `<ShadcnCommandDialog>`, `<ShadcnSheet>` |
| Copy-paste block portal & live radius tuner     | `examples/landing.tsx`           | Inline live `⌘K` Command search box, interactive New-York radius preview (`4px / 6px / 8px`), CLI copy bar (`pnpm / npm / yarn / bun`), and filterable component block cards                                                                                                   |
| Faceted DataTable, `⌘K` Command & Sheet drawer  | `examples/workspace.tsx`         | Signature application workbench: searchable + status-faceted + sortable DataTable (`overflow-x-auto`), multi-row selection toolbar, `⌘K` Command modal launcher, and slide-over Sheet detail drawer                                                                            |
| Component Preview/Code docs & RFC thread        | `examples/content-or-chat.tsx`   | Preview/Code segmented tabs with live interactive props generating copyable TSX source code, paired with an engineering RFC review stream and comment composer                                                                                                                 |
| Minimal Zinc sign-in & `components.json` studio | `examples/auth-and-settings.tsx` | Email/Passkey sign-in card with `role="alert"` validation alongside live `components.json` registry toggles (New-York style, Zinc baseColor, radius, CSS variables, RSC)                                                                                                       |

---

## Step 3: Monochromatic Zinc & New-York Discipline

1. **Preserve Inverted Pure-Ink Polarity**: Primary CTAs MUST use `--shd-primary` (`#18181B` Light / `#FAFAFA` Dark) paired strictly with `--shd-ink-on-primary` (`#FAFAFA` Light / `#09090B` Dark). Never substitute neon blues or purple gradients for default application primary buttons.
2. **Use Zinc-600 (`--shd-ink-muted` `#52525B`) in Light Mode**: Raw Zinc-500 (`#71717A`) falls below `4.5:1` when rendered over `--shd-bg-muted` (`#F4F4F5`). Keeping `--shd-ink-muted` at `#52525B` (`7.03:1` on `#F4F4F5`) and Dark at `#A1A1AA` (`5.81:1` on `#27272A`) guarantees effortless WCAG 2.1 AA+ legibility across table headers, helper copy, and badges.
3. **Separate Application Ergonomics from Marketing Grids**: Express identity through crisp `1px` Zinc borders (`--shd-border`), tight `6px` control radii (`--shd-radius-md`), `8px`/`12px` cards (`--shd-radius-lg`/`--shd-radius-xl`), `⌘K` Command dialogs, faceted DataTables, and right-aligned Sheet drawers—never crosshair `+` marketing ornaments.
4. **Restrained Semantic Accents**: Keep chrome 95% monochromatic Zinc; apply `--shd-success-soft`, `--shd-warning-soft`, `--shd-info-soft`, and `--shd-danger` solely to task status badges, validation alerts, and destructive confirmations.

---

## Step 4: Do / Don't Anti-Examples

- **DO** compose pure-ink Zinc actions, 1px hairline cards, and `<ShadcnKbd>` affordances via `--shd-*` tokens:
  ```tsx
  <ShadcnCard className="p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <ShadcnButton variant="default" size="sm">
        Deploy Block
      </ShadcnButton>
      <ShadcnButton variant="outline" size="sm">
        <span>Command</span>
        <ShadcnKbd>⌘K</ShadcnKbd>
      </ShadcnButton>
    </div>
  </ShadcnCard>
  ```
- **DON'T** hardcode white text onto primary buttons or drop below AA contrast with light-gray muted labels:
  ```tsx
  {/* BAD: Hardcoded text-white breaks Dark mode (#FAFAFA CTA), and #71717A on #F4F4F5 is 4.40:1 */}
  <button className="rounded bg-[#18181b] px-3 py-1.5 text-white">Save</button>
  <span className="bg-[#f4f4f5] text-[#71717a]">Muted label</span>
  ```
- **DO** wrap every DataTable in `overflow-x-auto` and apply `min-w-0` on flex/grid children so `390px` viewports stay horizontally clean.
- **DON'T** embed official shadcn/ui logos or trademarks—use clean-room `<RegistryKitMark>` or the host application icon.

---

## Step 5: Host Adoption Checklist

- Keep your host application's router, data fetching, and state layer untouched while binding visual tokens to `--shd-*`.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for balanced Latin + CJK grotesque clarity.
- Audit Light (`#FFFFFF`/`#FAFAFA`/`#F4F4F5`) and Dark (`#09090B`/`#18181B`/`#27272A`) polarity flips, verify inverted primary CTA ink flips cleanly, check `⌘K` Command and Sheet focus traps, and confirm `390px` horizontal safety.
