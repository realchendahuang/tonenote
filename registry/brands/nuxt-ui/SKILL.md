# Nuxt UI Dark-First SaaS & Docs System — AI Coding Skill (`nuxt-ui`)

Use this skill to author crisp, dark-first Vue/Nuxt SaaS dashboards, technical documentation portals, live theme configurators, and accessible `⌘K` command palettes rooted in **Nuxt UI's Tailwind CSS v4 + Reka UI semantic architecture**: deep Midnight Slate surfaces (`#020420` canvas / `#0F172A` surface / `#1E293B` elevated), electric Nuxt Emerald (`--nux-primary` `#00DC82` with `#020420` ink at `11.11:1` AAA in Dark; `#007A4B` with `#FFFFFF` at `5.40:1` AA in Light), razor-crisp `1px` hairlines, and subtle radial emerald top-glows.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume `--nux-*` custom properties exclusively:

| Role                          | CSS Token (`tokens.css`)                                                 | Light (`:root`)                   | Dark (`.dark` Default)            |
| :---------------------------- | :----------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated   | `--nux-bg-canvas` / `--nux-bg-surface` / `--nux-bg-elevated`             | `#f8fafc` / `#ffffff` / `#ffffff` | `#020420` / `#0f172a` / `#1e293b` |
| Subtle, Hover & Code Wells    | `--nux-bg-subtle` / `--nux-bg-hover` / `--nux-bg-code`                   | `#f1f5f9` / `#e2e8f0` / `#f1f5f9` | `#131c31` / `#233046` / `#0b1124` |
| Radial Aurora Atmospheres     | `--nux-glow-hero` / `--nux-glow-card`                                    | Soft emerald top wash             | Luminous midnight emerald aura    |
| Electric Emerald & AA Primary | `--nux-brand-accent` / `--nux-primary` / `--nux-ink-on-primary`          | `#00c16a` / `#007a4b` / `#ffffff` | `#00dc82` / `#00dc82` / `#020420` |
| Soft / Subtle Variant Fill    | `--nux-primary-soft` / `--nux-primary-ink-soft` / `--nux-primary-border` | `#ecfdf5` / `#00633d` / `#6ee7b7` | `#052e23` / `#4ade9a` / `#0f5940` |
| Slate Neutral Ink Ladder      | `--nux-ink` / `--nux-ink-secondary` / `--nux-ink-muted`                  | `#0f172a` / `#334155` / `#475569` | `#f8fafc` / `#cbd5e1` / `#94a3b8` |
| Razor Hairlines & Focus Edge  | `--nux-border` / `--nux-border-strong` / `--nux-border-focus`            | `#e2e8f0` / `#cbd5e1` / `#00a155` | `#1e293b` / `#334155` / `#00dc82` |
| Semantic Status Inks          | `--nux-success-ink` / `--nux-warning-ink` / `--nux-danger-ink`           | `#15803d` / `#92400e` / `#b91c1c` | `#4ade80` / `#fbbf24` / `#fca5a5` |
| Control & Card Radii          | `--nux-radius-xs` .. `--nux-radius-lg`                                   | `4px` / `6px` / `8px` / `12px`    | same                              |
| Palette Reveal & Focus Shadow | `--nux-shadow-palette`, `--nux-shadow-focus`, `--nux-ease-standard`      | Crisp light emerald dual ring     | Midnight-offset `#00DC82` ring    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                                                   |
| :---------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Composable variants, `⌘K` palette & alerts lab  | `primitives.tsx`                 | `<VervePrismMark>`, `<NuxtButton variant="solid \| soft \| subtle \| outline \| ghost \| danger" loading>`, `<NuxtBadge>`, `<NuxtCard spotlight>`, `<NuxtInput error>`, `<NuxtSwitch>`, `<NuxtTabs>`, `<NuxtAlert>`, `<NuxtCommandPalette>` |
| Luminous SaaS hero & Emerald ramp portal        | `examples/landing.tsx`           | `.nux-aurora-hero` radial top-glow banner, interactive button variant switcher, `pnpm / nuxi / bun` install snippet tabs, razor-hairline `spotlight` cards, and Emerald 50–950 scale                                                        |
| Midnight-slate dashboard & `⌘K` command palette | `examples/workspace.tsx`         | Signature `UDashboardPanel`-style edge console, live fuzzy `<NuxtCommandPalette>` (`⌘K`), filterable deployment table (`overflow-x-auto`), empty-state recovery, and slide-in node inspector                                                |
| Technical docs & live `app.config` theme studio | `examples/content-or-chat.tsx`   | Split documentation page with interactive variant/radius/callout theme configurator, generated Tailwind v4 `@theme` config preview, and tabbed code examples                                                                                |
| Workspace auth & API key governance             | `examples/auth-and-settings.tsx` | Deploy Token / Email dual-mode login with `aria-invalid` + `role="alert"` validation, aurora glow & polarity preferences, Reka focus policy switches, and revocable API key table                                                           |

---

## Step 3: Midnight Slate & Electric Emerald Discipline

1. **Dual-Polarity Emerald Calibration**: In Dark mode (the canonical primary experience), `#00DC82` (`--nux-primary`) pairs exclusively with `#020420` (`--nux-ink-on-primary`) for **`11.11:1` AAA** contrast, and renders as link/outline ink (`--nux-primary-ink`) at `11.11:1` over `#020420` and `9.83:1` over `#0F172A`. In Light mode, text-bearing emerald steps to `#007A4B` (`--nux-primary`) with `#FFFFFF` (**`5.40:1` AA**), keeping bright `#00DC82` strictly for decorative dots, swatch strips, and subtle radial auras.
2. **Midnight Slate Depth Ladder (Never Neutral Black)**: Step Dark containers cleanly across `--nux-bg-canvas` (`#020420`), `--nux-bg-surface` (`#0F172A`), and `--nux-bg-elevated` (`#1E293B`) bounded by `1px` `--nux-border` (`#1E293B`) and `--nux-border-strong` (`#334155`). This cool blue-slate cadence distinguishes Nuxt UI immediately from pure-black or neutral-charcoal consoles.
3. **Six-Variant Semantic Rhythm**: Use `solid` for the single high-emphasis CTA, `subtle` (`--nux-primary-soft` + `1px` `--nux-primary-border`) for command triggers and highlighted documentation pills, `soft` for quiet badge/action fills, `outline` for framed secondary triggers, `ghost` for toolbar icons, and `danger` exclusively for irreversible revocations.
4. **Restrained Radial Top-Glow**: Apply `.nux-aurora-hero` (`--nux-glow-hero`) at the top edge of hero banners and `.nux-spotlight-card` (`--nux-glow-card`) on featured cards. Never stack saturated neon box-shadows onto body paragraphs or form fields.

---

## Step 4: Do / Don't Anti-Examples

- **DO** compose `solid`, `subtle`, and `outline` controls with `--nux-*` tokens and `.nux-focus`:
  ```tsx
  <div className="flex flex-wrap items-center gap-2">
    <NuxtButton variant="solid" size="sm">
      Deploy Edge
    </NuxtButton>
    <NuxtButton variant="subtle" size="sm">
      Command Palette
    </NuxtButton>
    <NuxtButton variant="outline" size="sm">
      Copy @theme
    </NuxtButton>
  </div>
  ```
- **DON'T** put `#FFFFFF` text on `#00DC82` or replace `#020420` midnight slate with flat `#000000`:
  ```tsx
  {
    /* BAD: #FFFFFF on #00DC82 is only 1.80:1 and fails WCAG 2.1 AA */
  }
  <button className="rounded-md bg-[#00dc82] px-4 py-2 text-white">Deploy</button>;
  ```
- **DO** format edge latency (`14 ms`), contrast metrics (`11.11:1`), and bundle sizes with `.nux-tabular` (`--nux-font-mono`).
- **DON'T** embed official Nuxt mountain logos — use clean-room `<VervePrismMark>` or the host product emblem.

---

## Step 5: Host Adoption Checklist

- Keep host application routing, Vue/React state, and API clients intact while mapping surfaces, hairlines, and buttons to `--nux-*` CSS custom properties.
- Load `Public Sans`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs so bilingual Chinese/English documentation and CLI snippets share balanced metrics.
- Verify Dark (`.dark`, default), Light (`:root`), all six button variants (`solid`, `soft`, `subtle`, `outline`, `ghost`, `danger`), `⌘K` command palette keyboard/Escape ergonomics, `390px` viewport safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid panels), and WCAG 2.1 AA contrast across every rendered pair.
