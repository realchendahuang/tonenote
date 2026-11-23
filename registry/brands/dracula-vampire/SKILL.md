# Dracula Gothic Synth — AI Coding Skill (`dracula-vampire`)

Use this skill to build **high-contrast gothic-synth IDEs, developer port registries, syntax playgrounds, terminal hubs, and theme sync consoles** grounded in Dracula Dark (`#282a36` / `#44475a`) and Alucard High-Contrast Light (`#fffbeb` / `#f5f2e8`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live vampire accents resolve through `.dark` (Dracula — default) and `:root` (Alucard Light), plus live accent classes (`.drc-accent-purple`, `.drc-accent-pink`, `.drc-accent-cyan`, `.drc-accent-green`):

| Token               | `.dark` (Dracula)        | `:root` (Alucard Light)  | Role                                            |
| :------------------ | :----------------------- | :----------------------- | :---------------------------------------------- |
| `--drc-bg`          | `#282a36`                | `#fffbeb`                | Primary twilight / warm ivory canvas            |
| `--drc-bg-deep`     | `#21222c`                | `#ede8d9`                | Deep window chrome & input well                 |
| `--drc-bg-card`     | `#2e303e`                | `#ffffff`                | Crisp `8px` `.drc-card` container               |
| `--drc-bg-surface`  | `#323544`                | `#f5f2e8`                | Secondary `.drc-surface` tray & tabs            |
| `--drc-bg-sel`      | `#44475a`                | `#e7e2d3`                | Current line & active selection fill            |
| `--drc-ink`         | `#f8f8f2`                | `#1f1f29`                | Primary headings & source ink                   |
| `--drc-ink-sub`     | `#d6d7e2`                | `#3b3c4f`                | Secondary copy & descriptions                   |
| `--drc-ink-muted`   | `#b6bfdf`                | `#57596f`                | Comments, line numbers, timestamps (`>= 5.0:1`) |
| `--drc-border`      | `#44475a`                | `#d9d3c3`                | Card frames & table rules                       |
| `--drc-purple-text` | `#ceaefc`                | `#6132c2`                | AA Vampire Purple text & default accent         |
| `--drc-pink-text`   | `#ff94d3`                | `#a81866`                | AA Synth Pink keywords & badges                 |
| `--drc-cyan-text`   | `#8be9fd`                | `#0c6a80`                | AA Spectral Cyan types & specs                  |
| `--drc-green-text`  | `#50fa7b`                | `#147239`                | AA Neon Green functions & healthy ports         |
| `--drc-red-text`    | `#ff9e9e`                | `#bf1d2d`                | AA Alert Rose validation errors                 |
| `--drc-accent-fill` | `var(--drc-purple-fill)` | `var(--drc-purple-fill)` | Active CTA fill (`--drc-on-accent`)             |
| `--drc-radius-card` | `8px`                    | `8px`                    | Signature IDE panel corner radius               |
| `--drc-dur-synth`   | `200ms`                  | `200ms`                  | Accent cross-fade (`--drc-ease-synth`)          |

Typography: `--drc-font-display` (`Outfit`), `--drc-font-ui` (`Inter` + CJK sans), `--drc-font-mono` (`Fira Code`, `tabular-nums`). Utilities: `.drc-root`, `.drc-card`, `.drc-surface`, `.drc-display`, `.drc-mono`, `.drc-transition`, `.drc-fang-pulse`, `.drc-moon-spin`, `.drc-veil-in`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<DrcCrescentMark>`, `<DrcIcon>`, `<DrcLoader>`, `<DrcButton>`, `<DrcBadge>`, `<DrcInput>`, `<DrcToggle>`, `<DrcTabs>`, `<DrcAccentPicker>`, `<DrcSyntaxWindow>`.

1. **Crisp Nocturne Geometry**: `8px` cards (`--drc-radius-card`), `6px` controls (`--drc-radius-ctrl`), subtle `--drc-glow-accent` rim emphasis on active highlight containers.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]`.
3. **Disabled / Loading / Error**: `<DrcButton>` enforces `opacity-45` when disabled and `aria-busy` + `<DrcLoader>` when loading; `<DrcInput error="..." />` sets `aria-invalid` and renders `role="alert"` in `--drc-red-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .drc-root + live vampire accent class and route text through AA -text tokens
<div className={`drc-root drc-accent-${accent} min-h-full w-full overflow-x-hidden`}>
  <DrcAccentPicker value={accent} onChange={setAccent} locale="en" />
  <DrcButton variant="accent">Install Port</DrcButton>
</div>

// DON'T: Drop raw #6272a4 low-contrast comments or neon #50fa7b copy onto Alucard #fffbeb
<div className="bg-[#fffbeb]">
  <span className="text-[#50fa7b]">Unreadable neon green on warm ivory</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.drc-root` + `.drc-accent-<accent>` (`purple` | `pink` | `cyan` | `green`) on the view root.
- Load `Outfit`, `Inter`, `Fira Code`, and `Noto Sans SC` from `brand.json`.
- Wrap all port tables and `<DrcSyntaxWindow>` code panes in `overflow-x-auto` with `min-w-0` grid/flex parents for clean `390px` viewports.
