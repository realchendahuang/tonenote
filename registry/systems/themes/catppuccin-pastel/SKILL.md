# Catppuccin Pastel — AI Coding Skill (`catppuccin-pastel`)

Use this skill to craft **Catppuccin 4-flavour pastel cafés, 14-accent palette studios, Whiskers port maintenance boards, cozy Markdown dev journals, and Neovim / Starship / CSS theme exporters** grounded in Latte (`#eff1f5`), Frappé (`#303446`), Macchiato (`#24273a`), and Mocha (`#1e1e2e`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces and all 14 accents resolve automatically across `.dark` (Mocha default), `:root` (Latte light), live flavour scopes (`.ctp-flavour-latte`, `.ctp-flavour-frappe`, `.ctp-flavour-macchiato`, `.ctp-flavour-mocha`), and live accent classes (`.ctp-accent-mauve`, `.ctp-accent-pink`, `.ctp-accent-blue`, `.ctp-accent-peach`, `.ctp-accent-sapphire`, `.ctp-accent-green`, `.ctp-accent-teal`, `.ctp-accent-lavender`):

| Token                          | `.dark` (Mocha)         | `:root` (Latte)         | Role                                      |
| :----------------------------- | :---------------------- | :---------------------- | :---------------------------------------- |
| `--ctp-bg`                     | `#1e1e2e`               | `#eff1f5`               | Primary Base canvas (`.ctp-root`)         |
| `--ctp-bg-mantle`              | `#181825`               | `#e6e9ef`               | Mantle nav bar, gutter & recessed trays   |
| `--ctp-bg-crust`               | `#11111b`               | `#dce0e8`               | Crust terminal chrome & code titlebars    |
| `--ctp-bg-surface`             | `#262638`               | `#ffffff`               | Soft `10px` rounded `.ctp-card` surface   |
| `--ctp-bg-surface1`            | `#313244`               | `#e6e9ef`               | Interactive chips & Surface0 controls     |
| `--ctp-ink`                    | `#cdd6f4`               | `#4c4f69`               | Primary headings & buffer text            |
| `--ctp-ink-sub`                | `#bac2de`               | `#5c5f77`               | Secondary prose & descriptions            |
| `--ctp-ink-muted`              | `#a6adc8`               | `#61657e`               | Comments, line numbers & metadata         |
| `--ctp-flavour-latte-base`     | `#eff1f5`               | `#eff1f5`               | Latte reference swatch                    |
| `--ctp-flavour-frappe-base`    | `#303446`               | `#303446`               | Frappé reference swatch                   |
| `--ctp-flavour-macchiato-base` | `#24273a`               | `#24273a`               | Macchiato reference swatch                |
| `--ctp-flavour-mocha-base`     | `#1e1e2e`               | `#1e1e2e`               | Mocha reference swatch                    |
| `--ctp-pink`                   | `#f5c2e7`               | `#ea76cb`               | Pink accent (`--ctp-pink-text`)           |
| `--ctp-mauve`                  | `#cba6f7`               | `#8839ef`               | Default Mauve accent (`--ctp-mauve-text`) |
| `--ctp-blue`                   | `#89b4fa`               | `#1e66f5`               | Blue accent (`--ctp-blue-text`)           |
| `--ctp-peach`                  | `#fab387`               | `#fe640b`               | Peach accent (`--ctp-peach-text`)         |
| `--ctp-sapphire`               | `#74c7ec`               | `#209fb5`               | Sapphire accent (`--ctp-sapphire-text`)   |
| `--ctp-green`                  | `#a6e3a1`               | `#40a02b`               | Green accent (`--ctp-green-text`)         |
| `--ctp-teal`                   | `#94e2d5`               | `#179299`               | Teal accent (`--ctp-teal-text`)           |
| `--ctp-lavender`               | `#b4befe`               | `#7287fd`               | Lavender accent (`--ctp-lavender-text`)   |
| `--ctp-red`                    | `#f38ba8`               | `#d20f39`               | Error border & alerts (`--ctp-red-text`)  |
| `--ctp-accent-fill`            | `var(--ctp-mauve-fill)` | `var(--ctp-mauve-fill)` | Active CTA fill (`--ctp-on-accent`)       |
| `--ctp-radius-card`            | `10px`                  | `10px`                  | Signature soft rounded card geometry      |
| `--ctp-dur-glide`              | `220ms`                 | `220ms`                 | Flavour cross-fade (`--ctp-ease-velvet`)  |

Also declared in `tokens.css`: `--ctp-rosewater`, `--ctp-flamingo`, `--ctp-maroon`, `--ctp-yellow`, `--ctp-sky`, `--ctp-font-display`, `--ctp-font-ui`, `--ctp-font-mono`, `--ctp-radius-ctrl`, `--ctp-radius-pill`.

---

## 2. Core Primitives (`primitives.tsx`)

Exported components & hooks: `useCtpFlavourState`, `<CtpLatteMark>`, `<CtpIcon>`, `<CtpLoader>`, `<CtpButton>`, `<CtpBadge>`, `<CtpInput>`, `<CtpToggle>`, `<CtpTabs>`, `<CtpFlavourSwitcher>`, `<CtpAccentPicker>`, `<CtpSwatchMatrix14>`, `<CtpCodeWindow>`.

1. **Live 4-Flavour Switching**: Call `useCtpFlavourState()` and pass `flavourClass` alongside `ctpAccentClass(accent)` on `.ctp-root`. Host Light/Dark toggles automatically switch between Latte and Mocha, while clicking `<CtpFlavourSwitcher>` switches live into Latte, Frappé, Macchiato, or Mocha.
2. **14-Accent Copy Matrix**: Mount `<CtpSwatchMatrix14 flavour={flavour} activeAccent={accent} onSelectAccent={setAccent} />` so every pastel updates its hex live per flavour and supports one-click copy.
3. **Interactive Controls**: `<CtpButton loading />` displays `<CtpLoader />` with `aria-busy`; `<CtpInput error="..." />` highlights with `--ctp-red` and renders `--ctp-red-text` validation alerts.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Combine useCtpFlavourState() + ctpAccentClass() on .ctp-root and use -text tokens for copy
const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
<div ref={rootRef} className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
  <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale="en" />
  <CtpButton variant="accent">Export Config</CtpButton>
</div>

// DON'T: Use pure #000000 black or raw bright #ea76cb / #fe640b small text on Latte #eff1f5
<div className="bg-black text-white">
  <span className="text-[#ea76cb]">Low-contrast pink text on light base</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.ctp-root`, optional `.ctp-flavour-<flavour>`, and `.ctp-accent-<accent>` at the view root so CSS custom properties cascade uniformly.
- Load `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json`.
- Apply `min-w-0` on grid/flex children and `overflow-x-auto` inside `<CtpCodeWindow>` code blocks so narrow mobile screens never experience outer horizontal overflow.
