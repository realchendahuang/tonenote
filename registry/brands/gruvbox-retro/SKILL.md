# Gruvbox Retro — AI Coding Skill (`gruvbox-retro`)

Use this skill to craft **warm 1970s analog developer workbenches, Neovim/Vim configuration hubs, retro terminal consoles, and tactile hardware-inspired tools** grounded in Gruvbox Charcoal Dark (`#282828`) and Warm Newsprint Light (`#fbf1c7`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live groove accents resolve through `.dark` (Charcoal Earth — default) and `:root` (Warm Newsprint Light), plus live accent classes (`.gvx-accent-orange`, `.gvx-accent-yellow`, `.gvx-accent-olive`, `.gvx-accent-aqua`):

| Token               | `.dark` (Charcoal Earth) | `:root` (Warm Newsprint) | Role                                           |
| :------------------ | :----------------------- | :----------------------- | :--------------------------------------------- |
| `--gvx-bg`          | `#282828`                | `#fbf1c7`                | Primary BG0 retro canvas                       |
| `--gvx-bg-hard`     | `#1d2021`                | `#f9f5d7`                | Hard contrast titlebar & Vim chrome            |
| `--gvx-bg-card`     | `#32302f`                | `#fff8dc`                | Tactile `4px` `.gvx-card` hardware panel       |
| `--gvx-bg-surface`  | `#3c3836`                | `#f2e5bc`                | Secondary `.gvx-deck` tray & chip fill         |
| `--gvx-bg-recess`   | `#1d2021`                | `#ebdbb2`                | Recessed input well & line gutter              |
| `--gvx-ink`         | `#ebdbb2`                | `#282828`                | Primary headings & buffer text                 |
| `--gvx-ink-sub`     | `#d5c4a1`                | `#3c3836`                | Secondary paragraphs & descriptions            |
| `--gvx-ink-muted`   | `#bdae93`                | `#5c534a`                | Comments, line numbers, timestamps             |
| `--gvx-border`      | `#504945`                | `#d5c4a1`                | Hardware frame & table divider                 |
| `--gvx-orange-text` | `#fe8b2c`                | `#a33603`                | AA Burnt Orange text & default accent          |
| `--gvx-yellow-text` | `#fabd2f`                | `#805200`                | AA Retro Mustard types & warnings              |
| `--gvx-olive-text`  | `#b8bb26`                | `#545b07`                | AA Groove Olive strings & healthy status       |
| `--gvx-aqua-text`   | `#8ec07c`                | `#2c6648`                | AA Forest Aqua functions & macros              |
| `--gvx-red-text`    | `#fc7c6b`                | `#9d0006`                | AA Terracotta alerts & form validation         |
| `--gvx-accent-fill` | `var(--gvx-orange-fill)` | `var(--gvx-orange-fill)` | Active CTA & Vim mode fill (`--gvx-on-accent`) |
| `--gvx-radius-card` | `4px`                    | `4px`                    | Beveled cassette hardware corner               |
| `--gvx-dur-click`   | `100ms`                  | `100ms`                  | Tactile detent (`--gvx-ease-tactile`)          |

Typography: `--gvx-font-display` (`Space Grotesk`), `--gvx-font-ui` (`DM Sans` + CJK sans), `--gvx-font-mono` (`Fira Code`, `tabular-nums`). Utilities: `.gvx-root`, `.gvx-card`, `.gvx-deck`, `.gvx-display`, `.gvx-mono`, `.gvx-transition`, `.gvx-reel-spin`, `.gvx-cursor-block`, `.gvx-deck-pop`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<GvxReelMark>`, `<GvxStripeRule>`, `<GvxIcon>`, `<GvxLoader>`, `<GvxButton>`, `<GvxBadge>`, `<GvxInput>`, `<GvxToggle>`, `<GvxTabs>`, `<GvxGroovePicker>`, `<GvxTapeBuffer>`.

1. **Tactile Press**: `<GvxButton>` carries `3px` corners (`--gvx-radius-ctrl`), `--gvx-shadow-key`, and `active:translate-y-[1px]` feedback.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]`.
3. **Disabled / Loading / Error**: Supports `disabled` (`opacity-45`), `loading` (`aria-busy` + `<GvxLoader>`), and `<GvxInput error="..." />` (`aria-invalid` + `role="alert"` in `--gvx-red-text`).

---

## 3. Do / Don't Guardrails

```tsx
// DO: Apply .gvx-root + live groove modifier and use AA -text tokens
<div className={`gvx-root gvx-accent-${groove} min-h-full w-full overflow-x-hidden`}>
  <GvxGroovePicker value={groove} onChange={setGroove} locale="en" />
  <GvxButton variant="accent">Load Tape Preset</GvxButton>
</div>

// DON'T: Mix cold blue-slate grays or bright #fabd2f text onto #fbf1c7 light paper
<div className="bg-slate-900 text-white">
  <span className="text-[#fabd2f]">Unreadable mustard on light cream</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.gvx-root` + `.gvx-accent-<groove>` (`orange` | `yellow` | `olive` | `aqua`) at the root container.
- Load `Space Grotesk`, `DM Sans`, `Fira Code`, and `Noto Sans SC` from `brand.json`.
- Wrap all plugin tables and `<GvxTapeBuffer>` code lines in `overflow-x-auto` with `min-w-0` parent containers for clean `390px` mobile rendering.
