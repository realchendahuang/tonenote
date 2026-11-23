# Catppuccin Pastel — AI Coding Skill (`catppuccin-pastel`)

Use this skill to build **cozy developer workspaces, dotfile managers, code playgrounds, terminal dashboards, and theme sync portals** grounded in the soothing Catppuccin Mocha dark canvas, Catppuccin Latte light canvas, and velvety live-switchable pastel accents.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, syntax highlights, and active flavor accents resolve through `.dark` (Mocha — default) and `:root` (Latte), plus live accent classes (`.ctp-accent-mauve`, `.ctp-accent-peach`, `.ctp-accent-sapphire`, `.ctp-accent-green`):

| Token               | `.dark` (Mocha)         | `:root` (Latte)         | Role                                       |
| :------------------ | :---------------------- | :---------------------- | :----------------------------------------- |
| `--ctp-bg`          | `#1e1e2e`               | `#eff1f5`               | Primary Base canvas                        |
| `--ctp-bg-mantle`   | `#181825`               | `#e6e9ef`               | Mantle sidebar & editor gutter             |
| `--ctp-bg-crust`    | `#11111b`               | `#dce0e8`               | Crust titlebar & deep recess               |
| `--ctp-bg-surface`  | `#262638`               | `#ffffff`               | Soft `10px` rounded dev card               |
| `--ctp-bg-surface1` | `#313244`               | `#e6e9ef`               | Interactive chip / Surface 0 panel         |
| `--ctp-ink`         | `#cdd6f4`               | `#4c4f69`               | Primary headings & buffer text             |
| `--ctp-ink-sub`     | `#bac2de`               | `#5c5f77`               | Secondary copy & descriptions              |
| `--ctp-ink-muted`   | `#a6adc8`               | `#61657e`               | Comments, line numbers & meta              |
| `--ctp-mauve`       | `#cba6f7`               | `#8839ef`               | Mauve flavor & keyword highlight           |
| `--ctp-peach`       | `#fab387`               | `#fe640b`               | Peach flavor & constant highlight          |
| `--ctp-sapphire`    | `#74c7ec`               | `#209fb5`               | Sapphire flavor & function highlight       |
| `--ctp-green`       | `#a6e3a1`               | `#40a02b`               | Green flavor & string/success state        |
| `--ctp-red`         | `#f38ba8`               | `#d20f39`               | Error border & validation alert            |
| `--ctp-accent-fill` | `var(--ctp-mauve-fill)` | `var(--ctp-mauve-fill)` | Active accent CTA fill (`--ctp-on-accent`) |
| `--ctp-accent-text` | `var(--ctp-mauve-text)` | `var(--ctp-mauve-text)` | AA-calibrated active flavor text           |
| `--ctp-radius-card` | `10px`                  | `10px`                  | Signature soft rounded dev card            |
| `--ctp-dur-glide`   | `220ms`                 | `220ms`                 | Accent cross-fade (`--ctp-ease-velvet`)    |

Typography: `--ctp-font-display` (`Plus Jakarta Sans`), `--ctp-font-ui` (`Plus Jakarta Sans` + CJK sans), `--ctp-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.ctp-root`, `.ctp-card`, `.ctp-display`, `.ctp-mono`, `.ctp-transition`, `.ctp-cursor-blink`, `.ctp-toast-settle`, `.ctp-brew-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<CtpLatteMark>`, `<CtpIcon>`, `<CtpLoader>`, `<CtpButton>`, `<CtpBadge>`, `<CtpInput>`, `<CtpToggle>`, `<CtpTabs>`, `<CtpAccentPicker>`, `<CtpCodeWindow>`.

1. **Default / Hover / Active**: Soft `10px` card geometry (`--ctp-radius-card`), `8px` control corners (`--ctp-radius-ctrl`), and `220ms` velvet glides via `.ctp-transition`.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<CtpButton>` and `<CtpInput>`.
4. **Loading**: Pass `loading` to `<CtpButton>` (sets `aria-busy` + `<CtpLoader size="xs" />`), or display `<CtpLoader label="..." />` during dotfile sync. Honors `prefers-reduced-motion`.
5. **Error**: `<CtpInput error="..." />` highlights border with `--ctp-red`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` message in `--ctp-red-text`.
6. **Empty**: Display a calm `--ctp-bg-surface` card with a one-click reset action whenever port filters or search queries return zero matches (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Apply live accent modifier on .ctp-root so all buttons, tabs, and focus rings re-tint together
<div className={`ctp-root ctp-accent-${accent} min-h-full w-full overflow-x-hidden`}>
  <CtpAccentPicker value={accent} onChange={setAccent} locale="en" />
  <CtpButton variant="accent">Apply Dotfiles</CtpButton>
</div>

// DON'T: Use harsh pure #000000 / #ffffff contrast or uncalibrated bright #fe640b text on Latte #eff1f5
<div className="bg-black text-white"> {/* destroys Catppuccin soothing Mocha warmth */}
  <span className="text-[#fe640b]">Low-contrast peach text on light base</span>
</div>
```

- **Do** use `--ctp-peach-text`, `--ctp-sapphire-text`, `--ctp-green-text`, and `--ctp-mauve-text` for all readable copy across both Mocha and Latte modes.
- **Don't** mix harsh neon cyberpunk glow shadows or pure `#000000` backgrounds into Mocha surfaces.

---

## 4. Host Integration & Anti-Breakage Checklist

- Apply `.ctp-root` plus `.ctp-accent-<flavor>` (`mauve` | `peach` | `sapphire` | `green`) on the view root container so live accent selection cascades cleanly across all child primitives.
- Load `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json`.
- Add `min-w-0` to every grid/flex child and `overflow-x-auto` only inside `<CtpCodeWindow>` code rows so `390px` viewports never suffer outer page overflow.
- Validate all sync credentials before transitioning authenticated state (see `examples/auth-and-settings.tsx`).
