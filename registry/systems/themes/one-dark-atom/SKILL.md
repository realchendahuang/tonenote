# One Dark Atom — AI Coding Skill (`one-dark-atom`)

Use this skill to build **Atom-inspired hackable developer editors, Tree-View workspaces, Git diff & commit docks, `apm` package managers, `⌘⇧P` command palettes, and `config.cson` exporters** anchored in cool desaturated slate (`#282c34` / `#21252b` / `#3e4451`, chalk `#abb2bf`) paired with crisp Atom One Light (`#fafafa` / `#eaeaeb`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, chalk inks, and live 4-hue accents resolve through `.dark` (One Dark — default) and `:root` (Atom One Light), plus `.odk-accent-sky`, `.odk-accent-lavender`, `.odk-accent-sage`, `.odk-accent-coral`, and scoped live preview wrappers `.odk-preview-dark` / `.odk-preview-light`:

| Token                 | `.dark` (One Dark)    | `:root` (One Light)   | Role                                                 |
| :-------------------- | :-------------------- | :-------------------- | :--------------------------------------------------- |
| `--odk-bg`            | `#282c34`             | `#fafafa`             | Primary editor canvas (`.odk-root`)                  |
| `--odk-bg-deep`       | `#21252b`             | `#eaeaeb`             | Tree-View sidebar, tab bar, status bar & input wells |
| `--odk-bg-card`       | `#2c313a`             | `#ffffff`             | Crisp `6px` `.odk-card` panels                       |
| `--odk-bg-surface`    | `#333842`             | `#f0f0f1`             | Elevated `.odk-tray` command rows & tab tracks       |
| `--odk-bg-active`     | `#3e4451`             | `#e5e5e6`             | Active editor line, selection & hovered file row     |
| `--odk-ink`           | `#dfe4ed`             | `#383a42`             | Primary headlines & source identifiers               |
| `--odk-ink-sub`       | `#c6ccd7`             | `#4f525e`             | Secondary descriptions & setting copy                |
| `--odk-ink-muted`     | `#abb2bf`             | `#585b68`             | Readable comments, line numbers & status bar copy    |
| `--odk-comment`       | `#5c6370`             | `#a0a1a7`             | Canonical Atom comment swatch reference              |
| `--odk-border`        | `#3b4048`             | `#d4d5d9`             | Pane dividers & grid hairlines                       |
| `--odk-border-strong` | `#4f5666`             | `#b1b3bc`             | Input frames, outlined buttons & IDE window rims     |
| `--odk-sky-text`      | `#91ccfa`             | `#1d52bf`             | AA One Sky functions, active tabs & default accent   |
| `--odk-coral-text`    | `#ffb0b7`             | `#ae271c`             | AA One Coral tags, properties & validation alerts    |
| `--odk-sage-text`     | `#b5da99`             | `#266924`             | AA One Sage string literals & Git additions          |
| `--odk-lavender-text` | `#e7b9f5`             | `#851c84`             | AA One Purple keywords & control flow                |
| `--odk-gold-text`     | `#f0d69e`             | `#7a5100`             | AA One Gold class types & Git modified indicators    |
| `--odk-cyan-text`     | `#8cd9e3`             | `#006478`             | AA One Cyan operators, hunk headers & boot metrics   |
| `--odk-accent-fill`   | `var(--odk-sky-fill)` | `var(--odk-sky-fill)` | Live-switchable CTA & active tab (`--odk-on-accent`) |
| `--odk-radius-card`   | `6px`                 | `6px`                 | Clean Atom UI panel corner radius                    |
| `--odk-radius-ctrl`   | `4px`                 | `4px`                 | Editor buttons, inputs & Tree-View selection radius  |
| `--odk-dur-snap`      | `110ms`               | `110ms`               | Crisp IDE response (`--odk-ease-ide`)                |

Typography: `--odk-font-display` (`Plus Jakarta Sans` + CJK), `--odk-font-ui` (`Inter` + CJK), `--odk-font-mono` (`JetBrains Mono` regular & italic + CJK, `tabular-nums`). Utilities: `.odk-root`, `.odk-card`, `.odk-tray`, `.odk-display`, `.odk-mono`, `.odk-transition`, `.odk-caret-pulse`, `.odk-orbit-spin`, `.odk-palette-drop`.

---

## 2. Core Primitives (`primitives.tsx`)

Exported primitives: `<OdkOrbitMark>`, `<OdkIcon>`, `<OdkLoader>`, `<OdkButton>`, `<OdkBadge>`, `<OdkInput>`, `<OdkToggle>`, `<OdkTabs>`, `<OdkHuePicker>`, `<OdkCommandPalette>`, `<OdkSyntaxSextet>`, `<OdkWorkbenchPane>`.

1. **Atom IDE Chrome Anatomy**: Pair recessed `--odk-bg-deep` (`#21252b` / `#eaeaeb`) Tree-View sidebars, multi-tab strips with a `2px` `--odk-accent` top indicator, `3px` vertical Git gutter diff bars (`--odk-sage`, `--odk-gold`, `--odk-coral`), and a docked bottom status bar.
2. **Command Palette Overlay**: Mount `<OdkCommandPalette>` for fuzzy `⌘⇧P` command search with live shortcut keycaps and `Escape` dismissal.
3. **Interactive Controls**: `<OdkButton>` handles disabled (`opacity-45`) and loading (`aria-busy` + `<OdkLoader>`) states; `<OdkInput error="..." />` marks invalid fields with `--odk-coral` border and `--odk-coral-text` inline alerts.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .odk-root + live accent class and route syntax copy through AA -text tokens
<div className={`odk-root odk-accent-${hue} min-h-full w-full overflow-x-hidden`}>
  <OdkHuePicker value={hue} onChange={setHue} locale="en" />
  <OdkButton variant="accent">Install apm Package</OdkButton>
</div>

// DON'T: Render raw #5c6370 comments as body copy on #282c34 or pale #98c379 text on #fafafa
<div className="bg-[#fafafa]">
  <span className="text-[#98c379]">Unreadable light sage text on light background</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.odk-root` + `.odk-accent-<hue>` (`sky` | `lavender` | `sage` | `coral`) at the scene root.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` (including italic weights), and `Noto Sans SC` via `pack.json`.
- Wrap diff buffers, package lists, and `<OdkWorkbenchPane>` planes in `overflow-x-auto` inside `min-w-0` containers to prevent horizontal overflow on mobile viewports.
