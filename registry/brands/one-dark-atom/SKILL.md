# One Dark Atom — AI Coding Skill (`one-dark-atom`)

Use this skill to craft **hackable developer editors, Tree-View workspaces, Git diff viewers, package registries, and ⌘⇧P command palettes** built on the beloved Atom / VS Code One Dark Pro cool-slate palette (`#282c34` / `#21252b` / `#3e4451`, chalk `#abb2bf`) paired with crisp Atom One Light (`#fafafa` / `#eaeaeb`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, chalk inks, and live 4-hue One Dark Pro accents resolve through `.dark` (One Dark Cool Slate — default) and `:root` (Atom One Light), plus `.odk-accent-sky`, `.odk-accent-lavender`, `.odk-accent-sage`, `.odk-accent-coral`:

| Token                 | `.dark` (One Dark Slate) | `:root` (One Light)   | Role                                                       |
| :-------------------- | :----------------------- | :-------------------- | :--------------------------------------------------------- |
| `--odk-bg`            | `#282c34`                | `#fafafa`             | Primary editor canvas (`.odk-root`)                        |
| `--odk-bg-deep`       | `#21252b`                | `#eaeaeb`             | Atom Tree-View sidebar, tab bar & status bar               |
| `--odk-bg-card`       | `#2c313a`                | `#ffffff`             | Crisp `6px` `.odk-card` panels                             |
| `--odk-bg-surface`    | `#333842`                | `#f0f0f1`             | Elevated `.odk-tray` command palettes & tab tracks         |
| `--odk-bg-active`     | `#3e4451`                | `#e5e5e6`             | Active editor line, selection & hovered table row          |
| `--odk-ink`           | `#dfe4ed`                | `#383a42`             | Primary headlines & source identifiers                     |
| `--odk-ink-sub`       | `#c6ccd7`                | `#4f525e`             | Secondary descriptions & setting copy                      |
| `--odk-ink-muted`     | `#abb2bf`                | `#585b68`             | Canonical Atom chalk comments & line numbers (`>= 4.58:1`) |
| `--odk-border`        | `#3b4048`                | `#d4d5d9`             | Pane dividers & table grid hairlines                       |
| `--odk-border-strong` | `#4f5666`                | `#b1b3bc`             | Input frames, outlined buttons & IDE window rims           |
| `--odk-sky-text`      | `#91ccfa`                | `#1d52bf`             | AA One Sky functions, active tabs & default accent         |
| `--odk-coral-text`    | `#ffb0b7`                | `#ae271c`             | AA One Coral tags, properties & validation alerts          |
| `--odk-sage-text`     | `#b5da99`                | `#266924`             | AA One Sage string literals & Git additions                |
| `--odk-lavender-text` | `#e7b9f5`                | `#851c84`             | AA One Lavender keywords & control flow                    |
| `--odk-gold-text`     | `#f0d69e`                | `#7a5100`             | AA One Gold class types & Git modified indicators          |
| `--odk-cyan-text`     | `#8cd9e3`                | `#006478`             | AA One Cyan operators, regex & built-ins                   |
| `--odk-accent-fill`   | `var(--odk-sky-fill)`    | `var(--odk-sky-fill)` | Live-switchable CTA & active tab (`--odk-on-accent`)       |
| `--odk-radius-card`   | `6px`                    | `6px`                 | Clean Atom UI panel corner radius                          |
| `--odk-dur-snap`      | `110ms`                  | `110ms`               | Crisp IDE response (`--odk-ease-ide`)                      |

Typography: `--odk-font-display` (`Plus Jakarta Sans` + CJK), `--odk-font-ui` (`Inter` + CJK), `--odk-font-mono` (`JetBrains Mono` regular & italic + CJK, `tabular-nums`). Utilities: `.odk-root`, `.odk-card`, `.odk-tray`, `.odk-display`, `.odk-mono`, `.odk-transition`, `.odk-caret-pulse`, `.odk-orbit-spin`, `.odk-palette-drop`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<OdkOrbitMark>`, `<OdkIcon>`, `<OdkLoader>`, `<OdkButton>`, `<OdkBadge>`, `<OdkInput>`, `<OdkToggle>`, `<OdkTabs>`, `<OdkHuePicker>`, `<OdkWorkbenchPane>`.

1. **Atom IDE Chrome Anatomy**: `<OdkWorkbenchPane>` pairs a recessed `--odk-bg-deep` (`#21252b` / `#eaeaeb`) Tree-View sidebar and `2px` `--odk-accent` active-tab top indicator with `3px` Git gutter diff bars (`added` sage, `modified` gold, `deleted` coral) and a docked status bar.
2. **Focus-Visible**: Every interactive control renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)]`.
3. **Disabled / Loading / Error**: `<OdkButton>` renders `opacity-45` when disabled and `aria-busy` + `<OdkLoader>` when publishing; `<OdkInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--odk-coral-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .odk-root + live One Dark accent class and route syntax copy through AA -text tokens
<div className={`odk-root odk-accent-${hue} min-h-full w-full overflow-x-hidden`}>
  <OdkHuePicker value={hue} onChange={setHue} locale="en" />
  <OdkButton variant="accent">Publish APM Package</OdkButton>
</div>

// DON'T: Render raw #5c6370 dark comments on #282c34 (2.7:1 fail) or pale #98c379 text on #fafafa
<div className="bg-[#fafafa]">
  <span className="text-[#98c379]">Unreadable light sage text on light background</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.odk-root` + `.odk-accent-<hue>` (`sky` | `lavender` | `sage` | `coral`) at the scene root.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` (including italic weights), and `Noto Sans SC` via `brand.json`.
- Wrap APM benchmark tables and `<OdkWorkbenchPane>` code planes in `overflow-x-auto` inside `min-w-0` containers so `390px` viewports stay completely overflow-free.
