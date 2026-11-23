# Tokyo Night — AI Coding Skill (`tokyo-night`)

Use this skill to craft **refined midnight-indigo Neovim workspaces, LSP diagnostics consoles, developer cloud portals, and split-pane code editors** grounded in Tokyo Night (`#1a1b26` / `#24283b`) and Tokyo Night Day (`#e1e2e7` / `#f0f1f5`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live skyline accents resolve through `.dark` (Tokyo Night — default) and `:root` (Tokyo Night Day), plus live accent classes (`.tkn-accent-blue`, `.tkn-accent-violet`, `.tkn-accent-teal`, `.tkn-accent-amber`):

| Token               | `.dark` (Tokyo Night)  | `:root` (Tokyo Night Day) | Role                                            |
| :------------------ | :--------------------- | :------------------------ | :---------------------------------------------- |
| `--tkn-bg`          | `#1a1b26`              | `#e1e2e7`                 | Primary Night / Day canvas                      |
| `--tkn-bg-deep`     | `#16161e`              | `#d5d6db`                 | Harbor deep chrome & input well                 |
| `--tkn-bg-card`     | `#1f2335`              | `#ffffff`                 | Architectural `8px` `.tkn-card` container       |
| `--tkn-bg-surface`  | `#24283b`              | `#f0f1f5`                 | Storm elevated tray & tabs                      |
| `--tkn-bg-storm`    | `#292e42`              | `#e9eaef`                 | Active line highlight & hover state             |
| `--tkn-ink`         | `#c0caf5`              | `#2a324b`                 | Primary headlines & buffer code                 |
| `--tkn-ink-sub`     | `#a9b1d6`              | `#3f4968`                 | Secondary copy & plugin notes                   |
| `--tkn-ink-muted`   | `#98a3cb`              | `#4f5a78`                 | Comments, line numbers, timestamps (`>= 5.2:1`) |
| `--tkn-border`      | `#292e42`              | `#c4c8da`                 | Card borders & table grid hairlines             |
| `--tkn-blue-text`   | `#86abfa`              | `#2450ad`                 | AA Electric Blue functions & default accent     |
| `--tkn-violet-text` | `#bb9af7`              | `#63389c`                 | AA Skyline Violet keywords & modules            |
| `--tkn-teal-text`   | `#73daca`              | `#0e665f`                 | AA Harbor Teal properties & healthy status      |
| `--tkn-amber-text`  | `#e0af68`              | `#7d4f06`                 | AA Shinjuku Amber numbers & warnings            |
| `--tkn-rose-text`   | `#f88298`              | `#ad1d3b`                 | AA Neon Rose LSP & form validation errors       |
| `--tkn-accent-fill` | `var(--tkn-blue-fill)` | `var(--tkn-blue-fill)`    | Active CTA fill (`--tkn-on-accent`)             |
| `--tkn-radius-card` | `8px`                  | `8px`                     | Architectural pane corner radius                |
| `--tkn-dur-skyline` | `210ms`                | `210ms`                   | Skyline accent transition (`--tkn-ease-rail`)   |

Typography: `--tkn-font-display` (`Space Grotesk`), `--tkn-font-ui` (`Inter` + CJK sans), `--tkn-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.tkn-root`, `.tkn-card`, `.tkn-storm`, `.tkn-display`, `.tkn-mono`, `.tkn-transition`, `.tkn-signal-blink`, `.tkn-orbit-spin`, `.tkn-rail-slide`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<TknSkylineMark>`, `<TknIcon>`, `<TknLoader>`, `<TknButton>`, `<TknBadge>`, `<TknInput>`, `<TknToggle>`, `<TknTabs>`, `<TknSkylinePicker>`, `<TknLspWindow>`.

1. **Architectural Indigo Geometry**: `8px` cards (`--tkn-radius-card`), `6px` controls (`--tkn-radius-ctrl`), crisp `1px` `--tkn-border` framing.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]`.
3. **Disabled / Loading / Error**: `<TknButton>` applies `opacity-45` when disabled and `aria-busy` + `<TknLoader>` when loading; `<TknInput error="..." />` sets `aria-invalid` and renders `role="alert"` in `--tkn-rose-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .tkn-root + live skyline modifier and resolve copy via AA -text tokens
<div className={`tkn-root tkn-accent-${skyline} min-h-full w-full overflow-x-hidden`}>
  <TknSkylinePicker value={skyline} onChange={setSkyline} locale="en" />
  <TknButton variant="accent">Sync Neovim Profile</TknButton>
</div>

// DON'T: Drop raw #565f89 low-contrast comments or neon #73daca copy onto Day #e1e2e7
<div className="bg-[#e1e2e7]">
  <span className="text-[#73daca]">Unreadable light teal on overcast daylight</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.tkn-root` + `.tkn-accent-<skyline>` (`blue` | `violet` | `teal` | `amber`) at the root container.
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json`.
- Wrap all diagnostics tables and `<TknLspWindow>` buffers in `overflow-x-auto` with `min-w-0` parent containers for clean `390px` viewports.
