# SynthWave '84 Outrun — AI Coding Skill (`synthwave-outrun`)

Use this skill to craft **1984 Outrun synth workstations, audio-code studios, WebGL/GLSL shader consoles, and SynthWave '84 developer workspaces** grounded in deep twilight indigo (`#262335` / `#1b1728` / `#34294f`) and crisp retro sunset-paper light mode (`#fcf5ee` / `#f6ece2`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live 4-channel neon accents resolve through `.dark` (Twilight Indigo — default) and `:root` (Retro Sunset-Paper Light), plus live channel classes (`.syn-accent-magenta`, `.syn-accent-cyan`, `.syn-accent-gold`, `.syn-accent-mint`):

| Token                 | `.dark` (Twilight Indigo) | `:root` (Sunset Paper)    | Role                                               |
| :-------------------- | :------------------------ | :------------------------ | :------------------------------------------------- |
| `--syn-bg`            | `#262335`                 | `#fcf5ee`                 | Primary viewport canvas (`.syn-root`)              |
| `--syn-bg-deep`       | `#1b1728`                 | `#f3e6da`                 | Recessed rack chrome, monitor wells & inputs       |
| `--syn-bg-card`       | `#241b2f`                 | `#ffffff`                 | Crisp `6px` `.syn-card` studio container           |
| `--syn-bg-surface`    | `#34294f`                 | `#f6ece2`                 | Elevated `.syn-deck` panel & tab track             |
| `--syn-bg-active`     | `#3e315d`                 | `#ede0d4`                 | Active code line, hovered table row & rail         |
| `--syn-ink`           | `#f7f2ff`                 | `#241938`                 | Primary display titles & code tokens               |
| `--syn-ink-sub`       | `#d7ccef`                 | `#3e2f59`                 | Body descriptions & patch parameters               |
| `--syn-ink-muted`     | `#b7a9d6`                 | `#584875`                 | Line numbers, timestamps, helper copy (`>=5.3:1`)  |
| `--syn-border`        | `#40345f`                 | `#decbbf`                 | Card borders & studio grid dividers                |
| `--syn-border-strong` | `#5c4c85`                 | `#bca2b5`                 | Input perimeters & outlined button frames          |
| `--syn-magenta-text`  | `#ff99e5`                 | `#a81977`                 | AA Sunset Magenta keywords & default channel       |
| `--syn-cyan-text`     | `#36f9f6`                 | `#095f73`                 | AA Horizon Laser Cyan identifiers & telemetry      |
| `--syn-gold-text`     | `#fede5d`                 | `#854a06`                 | AA Chrome Gold strings, numbers & warnings         |
| `--syn-mint-text`     | `#72f1b8`                 | `#0e694a`                 | AA Signal Mint audio bus & healthy states          |
| `--syn-coral-text`    | `#ff8a92`                 | `#b01c2a`                 | AA Laser Coral clipping & validation alerts        |
| `--syn-violet-text`   | `#d4a8f2`                 | `#622bc4`                 | AA Twilight Violet shader uniforms & tags          |
| `--syn-accent-fill`   | `var(--syn-magenta-fill)` | `var(--syn-magenta-fill)` | Active CTA & selected tab fill (`--syn-on-accent`) |
| `--syn-radius-card`   | `6px`                     | `6px`                     | Studio rack corner geometry                        |
| `--syn-dur-channel`   | `200ms`                   | `200ms`                   | Neon channel cross-fade (`--syn-ease-synth`)       |

Typography: `--syn-font-display` (`Oxanium` + CJK sans), `--syn-font-ui` (`Plus Jakarta Sans` + CJK sans), `--syn-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.syn-root`, `.syn-card`, `.syn-deck`, `.syn-display`, `.syn-mono`, `.syn-transition`, `.syn-horizon-plane`, `.syn-horizon-cruise`, `.syn-led-pulse`, `.syn-orbit-spin`, `.syn-rack-slide`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<SynSunMark>`, `<SynHorizonGrid>`, `<SynIcon>`, `<SynLoader>`, `<SynButton>`, `<SynBadge>`, `<SynInput>`, `<SynToggle>`, `<SynTabs>`, `<SynChannelPicker>`, `<SynRackMonitor>`.

1. **1984 Hardware Rack Geometry**: `6px` panels (`--syn-radius-card`), `4px` backlit triggers (`--syn-radius-ctrl`), sharp `1px` `--syn-border` framing.
2. **Focus-Visible**: Every interactive control applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]`.
3. **Disabled / Loading / Error**: `<SynButton>` dims to `opacity-45` when disabled and swaps in `<SynLoader>` + `aria-busy` while loading; `<SynInput error="..." />` marks `aria-invalid` and announces `role="alert"` in `--syn-coral-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .syn-root + live neon channel and route all readable copy through AA -text tokens
<div className={`syn-root syn-accent-${channel} min-h-full w-full overflow-x-hidden`}>
  <SynChannelPicker value={channel} onChange={setChannel} locale="en" />
  <SynButton variant="accent">Load Patch Bank</SynButton>
</div>

// DON'T: Render glowing raw #36f9f6 cyan or #fede5d gold directly on sunset-paper light #fcf5ee
<div className="bg-[#fcf5ee]">
  <span className="text-[#36f9f6]">Unreadable neon cyan on light paper</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.syn-root` and `.syn-accent-<channel>` (`magenta` | `cyan` | `gold` | `mint`) on the scene root.
- Load `Oxanium`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json`.
- Keep all DSP tables and `<SynRackMonitor>` buffers wrapped in `overflow-x-auto` inside `min-w-0` containers for clean `390px` viewports.
