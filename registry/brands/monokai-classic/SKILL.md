# Monokai Classic — AI Coding Skill (`monokai-classic`)

Use this skill to craft **fast native code editors, syntax grammar workbenches, package registries, and developer tools** grounded in Wimer Hazenberg's iconic Monokai warm olive charcoal (`#272822` / `#1e1f1c` / `#3e3d32`) paired with crisp Monokai Light paper (`#fafafa` / `#f0f0ec`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live 4-hue Monokai accents resolve through `.dark` (Monokai Classic Dark — default) and `:root` (Monokai Light Paper), plus live spectrum classes (`.mnk-accent-lime`, `.mnk-accent-magenta`, `.mnk-accent-cyan`, `.mnk-accent-amber`):

| Token                 | `.dark` (Warm Charcoal) | `:root` (Light Paper)  | Role                                               |
| :-------------------- | :---------------------- | :--------------------- | :------------------------------------------------- |
| `--mnk-bg`            | `#272822`               | `#fafafa`              | Primary editor / drafting canvas (`.mnk-root`)     |
| `--mnk-bg-deep`       | `#1e1f1c`               | `#f0f0ec`              | Gutter chrome, minimap rail & input wells          |
| `--mnk-bg-card`       | `#2d2e27`               | `#ffffff`              | Crisp `6px` `.mnk-card` container                  |
| `--mnk-bg-surface`    | `#36372f`               | `#f3f3ef`              | Elevated `.mnk-tray` panels & tab tracks           |
| `--mnk-bg-active`     | `#3e3d32`               | `#e7e7e0`              | Active code line, selection highlight & hover row  |
| `--mnk-ink`           | `#f8f8f2`               | `#272822`              | Primary headlines & buffer source code             |
| `--mnk-ink-sub`       | `#d8d8cc`               | `#414239`              | Secondary descriptions & setting copy              |
| `--mnk-ink-muted`     | `#b4b2a1`               | `#5a5b50`              | AA-calibrated comments, line numbers (`>= 5.1:1`)  |
| `--mnk-border`        | `#434237`               | `#d8d8cf`              | Card borders & table grid hairlines                |
| `--mnk-border-strong` | `#5c5b4d`               | `#b6b6aa`              | Input frames & outlined button rims                |
| `--mnk-lime-text`     | `#a6e22e`               | `#436606`              | AA Vivid Lime functions, classes & default accent  |
| `--mnk-magenta-text`  | `#ff8ab3`               | `#b0124b`              | AA Hot Magenta keywords, operators & alerts        |
| `--mnk-cyan-text`     | `#66d9ef`               | `#0b677a`              | AA Electric Cyan italic storage types & builtins   |
| `--mnk-amber-text`    | `#ffad47`               | `#8c4500`              | AA Warm Amber parameters & warnings                |
| `--mnk-violet-text`   | `#ccb0ff`               | `#5b32a8`              | AA Sublime Violet booleans & hex constants         |
| `--mnk-straw-text`    | `#e6db74`               | `#6e5504`              | AA Classic Straw string literals                   |
| `--mnk-accent-fill`   | `var(--mnk-lime-fill)`  | `var(--mnk-lime-fill)` | Active CTA & selected tab fill (`--mnk-on-accent`) |
| `--mnk-radius-card`   | `6px`                   | `6px`                  | Native editor panel corner radius                  |
| `--mnk-dur-snap`      | `90ms`                  | `90ms`                 | Instant command response (`--mnk-ease-native`)     |

Typography: `--mnk-font-display` (`IBM Plex Sans` + CJK sans), `--mnk-font-ui` (`Inter` + CJK sans), `--mnk-font-mono` (`IBM Plex Mono` regular & italic, `tabular-nums`). Utilities: `.mnk-root`, `.mnk-card`, `.mnk-tray`, `.mnk-display`, `.mnk-mono`, `.mnk-transition`, `.mnk-caret-blink`, `.mnk-spin`, `.mnk-status-reveal`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<MnkBracketMark>`, `<MnkIcon>`, `<MnkLoader>`, `<MnkButton>`, `<MnkBadge>`, `<MnkInput>`, `<MnkToggle>`, `<MnkTabs>`, `<MnkSpectrumPicker>`, `<MnkEditorWindow>`.

1. **Zero-Bloat Native Geometry**: `6px` cards (`--mnk-radius-card`), `4px` editor controls (`--mnk-radius-ctrl`), sharp `1px` `--mnk-border` framing, and zero glass blur.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]`.
3. **Disabled / Loading / Error**: `<MnkButton>` sets `opacity-45` when disabled and `aria-busy` + `<MnkLoader>` when loading; `<MnkInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--mnk-magenta-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .mnk-root + live spectrum modifier and route syntax/UI copy through AA -text tokens
<div className={`mnk-root mnk-accent-${hue} min-h-full w-full overflow-x-hidden`}>
  <MnkSpectrumPicker value={hue} onChange={setHue} locale="en" />
  <MnkButton variant="accent">Compile Grammar</MnkButton>
</div>

// DON'T: Drop raw #75715e low-contrast comments on #272822 or neon #a6e22e text on #fafafa paper
<div className="bg-[#fafafa]">
  <span className="text-[#a6e22e]">Unreadable light lime on white paper</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.mnk-root` + `.mnk-accent-<hue>` (`lime` | `magenta` | `cyan` | `amber`) at the root wrapper.
- Load `IBM Plex Sans`, `Inter`, `IBM Plex Mono` (with italic weights), and `Noto Sans SC` from `brand.json`.
- Wrap all grammar benchmark tables and `<MnkEditorWindow>` buffers in `overflow-x-auto` with `min-w-0` parent containers for clean `390px` viewports.
