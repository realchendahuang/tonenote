# 35mm Analog Film & Darkroom — AI Coding Skill (`analog-film`)

Use this skill to build **analog photography portfolios, 35mm contact sheet lightboxes, darkroom processing timers, film stock archives, and film lab member portals** grounded in darkroom matte black, archival white lightboxes, and toggleable OC-1A safelight benches.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, and dark-strip plate elements resolve through `:root` (Archival Lightbox), `.dark` (Darkroom Matte Black — default), and `.flm-safelight` (OC-1A Crimson-Amber Lamp):

| Token                 | `:root` (Lightbox) | `.dark` (Darkroom) | `.flm-safelight` | Role                                        |
| :-------------------- | :----------------- | :----------------- | :--------------- | :------------------------------------------ |
| `--flm-bg`            | `#f5f3ee`          | `#10100f`          | `#170707`        | Primary canvas / enlarger baseboard         |
| `--flm-bg-surface`    | `#eae6dc`          | `#1a1917`          | `#240b0a`        | Bench cards, toolbars, archive tiles        |
| `--flm-bg-elevated`   | `#ffffff`          | `#23221f`          | `#30100e`        | Focused loupe panels & form cards           |
| `--flm-bg-strip`      | `#151413`          | `#0a0a09`          | `#110404`        | Physical 35mm celluloid strip frame         |
| `--flm-ink`           | `#141413`          | `#f0ede6`          | `#ffd4c2`        | Primary headings & timer readouts           |
| `--flm-ink-secondary` | `#373530`          | `#cdc8be`          | `#f3a68e`        | Body descriptions & lab notes               |
| `--flm-ink-muted`     | `#59564e`          | `#a19b90`          | `#d97c66`        | EXIF labels & secondary metadata            |
| `--flm-amber`         | `#ff6b2b`          | `#ff6b2b`          | `#ff6b2b`        | Quartz date-stamp & LED indicator           |
| `--flm-amber-text`    | `#a33505`          | `#ff844b`          | `#ff9468`        | AA-calibrated amber text on surface         |
| `--flm-amber-fill`    | `#c4440d`          | `#ff6b2b`          | `#ff7a45`        | Primary shutter CTA fill (`--flm-on-amber`) |
| `--flm-grease`        | `#c82323`          | `#ef4444`          | `#ff5547`        | Grease-pencil select rings & error borders  |
| `--flm-grease-text`   | `#a81818`          | `#ff7b72`          | `#ff8f80`        | Validation alert & select ring copy         |
| `--flm-plate-ink`     | `#f0ede6`          | `#f0ede6`          | `#ffd4c2`        | Legible ink inside dark filmstrip plates    |
| `--flm-dur-shutter`   | `110ms`            | `110ms`            | `110ms`          | Detent snap (`--flm-ease-shutter`)          |

Typography: `--flm-font-display` (`Space Grotesk` + CJK sans), `--flm-font-ui` (`Inter`), `--flm-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.flm-root`, `.flm-safelight`, `.flm-sprocket-rail`, `.flm-datestamp`, `.flm-grain-overlay`, `.flm-spool-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<FilmApertureMark>`, `<FilmIcon>`, `<FilmDateStamp>`, `<FilmLoader>`, `<FilmInput>`, `<FilmSprocketStrip>`, `<FilmButton>`, `<FilmBadge>`, `<FilmSafelightSwitch>`, `<FilmToggle>`, `<FilmDialTabs>`, `<FilmExposureFrame>`.

1. **Default / Hover / Active**: Crisp `2px` mechanical radius (`--flm-radius-sharp`) and `110ms` shutter transitions via `.flm-transition`. Never apply bouncy elastic springs.
2. **Focus-Visible**: Every interactive button, switch, tab, input, and clickable exposure frame uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<FilmButton>` and `<FilmInput>`.
4. **Loading**: Pass `loading` to `<FilmButton>` (sets `aria-busy` + `<FilmLoader size="xs" />`), or render `<FilmLoader label="..." />` for bath circulation / scan progress. Honors `prefers-reduced-motion`.
5. **Error**: `<FilmInput error="..." />` switches border to `var(--flm-grease)`, sets `aria-invalid={true}`, and prints an accessible `role="alert"` message in `var(--flm-grease-text)`.
6. **Empty**: Provide clear darkroom recovery actions inside a bordered `--flm-bg-surface` panel (see `examples/workspace.tsx` empty filter state).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use semantic plate tokens inside dark filmstrips so Safelight mode adapts cleanly
<FilmSprocketStrip stockLabel="SILVER-400 · ISO 400" rebateCodes={["24A", "25A"]}>
  <p className="flm-mono text-xs text-[var(--flm-plate-ink-secondary)]">35mm · f/2.0 · 1/250s</p>
  <FilmDateStamp date="'26 11 22" onDarkPlate />
</FilmSprocketStrip>

// DON'T: Hardcode raw hex colors or put bright #ff6b2b copy on a white lightbox surface
<div className="bg-[#0c0c0b] text-[#f0ede6]"> {/* breaks .flm-safelight tinting */}
  <span className="text-[#ff6b2b]">Low-contrast label on #f5f3ee</span>
</div>
```

- **Do** keep `examples/` copy 100% in-world (chemical baths, ISO/EXIF, enlarger bays, pickup rolls).
- **Don't** embed proprietary camera/film brand logos, legacy CJK serif fonts, or meta design-system jargon.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="flm-root min-h-full w-full overflow-x-hidden">` and toggle `.flm-safelight` on that same container so all `--flm-*` and `--flm-plate-*` variables cascade together.
- Load `Space Grotesk`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `pack.json`.
- Put `min-w-0` on every grid/flex child and `overflow-hidden` on `<FilmSprocketStrip>` so 35mm rails never cause horizontal overflow at `390px`.
- Always validate forms before transitioning auth state (see `examples/auth-and-settings.tsx` email, `SLV-*` member ID, and password length checks).
