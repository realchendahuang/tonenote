# Frosted Acrylic Fluent — AI Coding Skill (`frosted-acrylic-fluent`)

Use this skill to craft **Windows 11 Fluent 2 desktop shells, tabbed File Explorers, Focus Session & Clock suites, and WinUI 3 Settings interfaces** pairing calm long-lived **Mica** window bases (`.acr-mica`) with translucent frosted **Acrylic** flyouts (`.acr-pane`), `1px` Reveal Highlight borders, `3px` vertical Fluent Cobalt navigation pills, and centered floating translucent taskbars (`.acr-taskbar`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, Mica bases, Acrylic flyouts, navigation states, inks, and accents resolve automatically between `:root` (Daylight Bloom Mist — default) and `.dark` (Midnight Sapphire Slate):

| Token                 | `:root` (Daylight Bloom)    | `.dark` (Midnight Slate)     | Desktop Role                                                      |
| :-------------------- | :-------------------------- | :--------------------------- | :---------------------------------------------------------------- |
| `--acr-bg`            | `#ebf0f6`                   | `#10151c`                    | Root desktop wallpaper canvas (`.acr-root`)                       |
| `--acr-bg-deep`       | `#dde5ee`                   | `#0a0e14`                    | Recessed slider tracks & progress wells                           |
| `--acr-bg-card`       | `#f6f9fc`                   | `#19212c`                    | Solid window fallback surface                                     |
| `--acr-bg-surface`    | `#eef3f8`                   | `#212b38`                    | Expanded settings rows, table headers & secondary blocks          |
| `--acr-bg-active`     | `#dfe9f4`                   | `#283546`                    | Selected file rows & highlighted list entries                     |
| `--acr-mica`          | `rgba(243, 247, 252, 0.9)`  | `rgba(22, 29, 39, 0.9)`      | Calm Mica window shell (`.acr-mica`)                              |
| `--acr-mica-alt`      | `rgba(233, 240, 248, 0.92)` | `rgba(17, 23, 32, 0.92)`     | Tabbed window titlebar & chrome strip (`.acr-mica-alt`)           |
| `--acr-taskbar`       | `rgba(246, 250, 255, 0.84)` | `rgba(21, 28, 38, 0.84)`     | Centered floating translucent taskbar dock (`.acr-taskbar`)       |
| `--acr-pane`          | `rgba(250, 252, 255, 0.78)` | `rgba(27, 36, 48, 0.78)`     | Transient `22px` frosted Acrylic flyout & widget board            |
| `--acr-pane-elevated` | `rgba(255, 255, 255, 0.88)` | `rgba(36, 48, 64, 0.84)`     | Widget cards, settings cards & reveal tiles (`.acr-layer`)        |
| `--acr-pane-recessed` | `rgba(221, 229, 238, 0.74)` | `rgba(12, 17, 24, 0.72)`     | Recessed inputs, search bars & breadcrumb wells (`.acr-well`)     |
| `--acr-nav-hover`     | `rgba(15, 24, 36, 0.045)`   | `rgba(255, 255, 255, 0.055)` | Subtle hover plate on navigation items & dock buttons             |
| `--acr-nav-active`    | `rgba(255, 255, 255, 0.76)` | `rgba(255, 255, 255, 0.095)` | Active plate for selected `<AcrNavItem>` & active dock icons      |
| `--acr-border`        | `#c5d2e0`                   | `#2c3a4c`                    | Standard window divider & input border                            |
| `--acr-border-strong` | `#8fa6bf`                   | `#465b75`                    | Emphasized control frame & switch track                           |
| `--acr-rim-top`       | `rgba(255, 255, 255, 0.96)` | `rgba(255, 255, 255, 0.34)`  | Directional `1px` top-left specular bevel                         |
| `--acr-rim-edge`      | `rgba(132, 152, 176, 0.42)` | `rgba(203, 219, 238, 0.16)`  | Ambient outer hairline framing Mica & Acrylic planes              |
| `--acr-rim-reveal`    | `rgba(0, 90, 158, 0.52)`    | `rgba(98, 184, 255, 0.56)`   | Hover & focus `1px` Reveal Highlight border rim                   |
| `--acr-ink`           | `#0f1824`                   | `#f0f5fa`                    | Primary headlines, file names & clock digits                      |
| `--acr-ink-sub`       | `#263547`                   | `#c9d5e3`                    | Descriptions, table cells & secondary labels                      |
| `--acr-ink-muted`     | `#405166`                   | `#aebfd2`                    | Metadata, timestamps & captions                                   |
| `--acr-accent`        | `#005a9e`                   | `#62b8ff`                    | `3px` vertical nav pills, focus rings & active sliders            |
| `--acr-accent-text`   | `#004e8c`                   | `#85c9ff`                    | Readable Fluent Cobalt / Reveal Sky text & active icons           |
| `--acr-accent-fill`   | `#005a9e`                   | `#62b8ff`                    | Primary buttons & active Quick Settings tiles (`--acr-on-accent`) |
| `--acr-teal-text`     | `#085c55`                   | `#72ebd6`                    | Cloud sync confirmations & verified account status                |
| `--acr-amber-text`    | `#753f00`                   | `#f9cc80`                    | Night Light & Energy Saver indicators                             |
| `--acr-crimson-text`  | `#941621`                   | `#ffa3ac`                    | Validation alerts & destructive warnings                          |
| `--acr-radius-pane`   | `12px`                      | `12px`                       | Primary Mica & Acrylic window corner radius                       |
| `--acr-blur-pane`     | `22px`                      | `22px`                       | Primary Acrylic flyout Gaussian blur radius                       |

Typography: `--acr-font-display` (`Plus Jakarta Sans` + CJK sans), `--acr-font-ui` (`IBM Plex Sans` + CJK sans), `--acr-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.acr-root`, `.acr-mica`, `.acr-mica-alt`, `.acr-taskbar`, `.acr-pane`, `.acr-layer`, `.acr-well`, `.acr-reveal`, `.acr-display`, `.acr-mono`, `.acr-transition`, `.acr-pane-reveal`, `.acr-pulse-halo`, `.acr-ring-spin`.

---

## 2. Fluent 2 Primitives (`primitives.tsx`)

Exported primitives: `<AcrPrismMark>`, `<AcrAcrylicPane>`, `<AcrNavItem>`, `<AcrSettingsCard>`, `<AcrRevealTile>`, `<AcrCommandStrip>`, `<AcrButton>`, `<AcrBadge>`, `<AcrInput>`, `<AcrToggle>`, `<AcrTabs>`, `<AcrIcon>`, `<AcrSpinner>`.

1. **Mica vs. Acrylic Layering**: Pass `surface="mica"` on `<AcrAcrylicPane>` for primary desktop app windows (`File Explorer`, `WinUI Settings`, `Focus & Clock`), and use default `surface="acrylic"` for floating Widgets boards, Quick Settings flyouts, Start Menus, and Details panels.
2. **Navigation Pill Signature**: Use `<AcrNavItem>` inside left Navigation Panes so the active route renders the crisp `3px` vertical rounded Fluent Cobalt accent pill on the leading edge.
3. **WinUI 3 Settings Expander Cards**: Use `<AcrSettingsCard>` for horizontal settings rows with icon plates, subtitles, trailing switch controls, and optional expandable sub-settings.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Pair a calm Mica window shell with <AcrNavItem> (3px accent pill) and <AcrSettingsCard>
<div className="acr-root min-h-full w-full overflow-x-hidden">
  <AcrAcrylicPane surface="mica" padded={false}>
    <AcrNavItem icon={Folder} label="Quick Access" active />
    <AcrSettingsCard icon={Layers} title="Transparency & Mica effects" />
  </AcrAcrylicPane>
</div>

// DON'T: Flood acrylic surfaces with neon gradients or dim text with arbitrary low opacity
<div className="bg-gradient-to-tr from-pink-500 to-cyan-400">
  <span className="text-slate-400/50">Breaks Fluent daylight restraint and readability</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.acr-root` on every scene container so `--acr-ambient-backdrop` supplies subtle Bloom daylight or midnight slate depth behind Mica and Acrylic windows.
- Keep `Plus Jakarta Sans`, `IBM Plex Sans`, `JetBrains Mono`, and `Noto Sans SC` declared in `pack.json` (`fontImportUrls`) without `@import url(...)` in `tokens.css`.
- Wrap file explorer tables in `overflow-x-auto` inside `min-w-0` columns so multi-pane layouts stay overflow-free on mobile viewports.
