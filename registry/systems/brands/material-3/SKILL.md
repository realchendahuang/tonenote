# Google Material 3 & M3 Expressive — Executable UI Skill (`material-3`)

Build warm, adaptable interfaces grounded in **Google Material Design 3** and **M3 Expressive**: 5-tier HCT tonal elevation, official `Google Sans Flex` variable typography, Standard/Medium/High Contrast Levels, organic shape morphing, and `350ms` damped-harmonic spring physics. Both Light and Dark modes are official (`modeProvenance: official / official`).

---

## 1. Verified Token Quick-Reference (`tokens.css`)

| Role                                                       | Light (`:root`)                                                    | Dark (`.dark`)        | Usage                                           |
| :--------------------------------------------------------- | :----------------------------------------------------------------- | :-------------------- | :---------------------------------------------- |
| `--m3-surface`                                             | `#fef7ff`                                                          | `#141218`             | Base page canvas                                |
| `--m3-surface-container-lowest`                            | `#ffffff`                                                          | `#0f0d13`             | Recessed canvas, crisp cards, auth surface      |
| `--m3-surface-container-low`                               | `#f7f2fa`                                                          | `#1d1b20`             | Elevated content cards, Navigation Rail         |
| `--m3-surface-container`                                   | `#f3edf7`                                                          | `#211f26`             | Default grouped containers, media cards         |
| `--m3-surface-container-high`                              | `#ece6f0`                                                          | `#2b2930`             | Search pills, floating toolbars, active panels  |
| `--m3-surface-container-highest`                           | `#e6e0e9`                                                          | `#36343b`             | Skeletons, switch tracks (off), filled inputs   |
| `--m3-primary` / `--m3-on-primary`                         | `#6750a4` / `#ffffff`                                              | `#d0bcff` / `#381e72` | Filled CTA buttons, FAB, focus rings            |
| `--m3-primary-container` / `--m3-on-primary-container`     | `#eaddff` / `#21005d`                                              | `#4f378b` / `#eaddff` | Vibrant Floating Toolbars, user bubbles         |
| `--m3-on-primary-container-vibrant`                        | `#4f378b` (Tone 30)                                                | `#eaddff` (Tone 90)   | Vibrant chromatic ink on `primary-container`    |
| `--m3-secondary-container` / `--m3-on-secondary-container` | `#e8def8` / `#1d192b`                                              | `#4a4458` / `#e8def8` | Active `56×32px` rail pill, tonal buttons       |
| `--m3-tertiary-container` / `--m3-on-tertiary-container`   | `#ffd8e4` / `#31111d`                                              | `#633b48` / `#ffd8e4` | Accent badges, organic shape medallions         |
| `--m3-error` / `--m3-error-container`                      | `#b3261e` / `#f9dedc`                                              | `#f2b8b5` / `#8c1d18` | Inline error border/text & alert banners        |
| `--m3-outline` / `--m3-outline-variant`                    | `#79747e` / `#cac4d0`                                              | `#938f99` / `#49454f` | Interactive input borders & `1px` seams         |
| `--m3-font-display` / `--m3-font-body`                     | `"Google Sans Flex", "Roboto Flex", "PingFang SC", "Noto Sans SC"` | same                  | Official open-source Google variable sans       |
| `--m3-dur-expressive-fast` / `--m3-dur-standard-fast`      | `350ms` / `350ms`                                                  | same                  | Official `m3.material.io` Fast Spatial web spec |

Scoped attributes: `data-m3-seed="indigo|sage|terracotta|rose"` and `data-m3-contrast="standard|medium|high"` cascade cleanly in both `:root` and `.dark`.

---

## 2. Exported Primitives & 7-State Coverage (`primitives.tsx`)

- **Core Components**: `M3Button` (`filled | tonal | elevated | outlined | text`, supports `loading`), `M3SplitButton`, `M3SegmentedButtons`, `M3Switch` (`52×32px` growing thumb), `M3FloatingToolbar`, `M3ExpressiveShape` (`pill | squircle | clover-4 | cookie-8 | flower-12 | circle`), `M3TextField`, `M3Spinner`, `M3Skeleton`, `M3SeedSwitcher`, `M3Icon`, `M3PrismMark`.
- **7-State Matrix**:
  1. **Default**: Tonal container fills (`--m3-surface-container-*`) + `rounded-full` buttons.
  2. **Hover**: Subtle state layer wash (`--m3-state-hover`) over `150ms` `--m3-spring-effects-fast`.
  3. **Active / Press**: `.m3-expressive-press` softly squares pill corners to `12px` at `scale(0.965)` via `350ms` `--m3-spring-expressive-fast`.
  4. **Focus Visible**: `.m3-focus` renders `2px solid var(--m3-primary)` with `2px` offset.
  5. **Disabled**: `opacity-45`, `cursor-not-allowed`, no active morph.
  6. **Loading**: `M3Button loading` swaps icon for `<M3Spinner />` with `aria-busy="true"`; use `<M3Skeleton />` for tonal placeholders.
  7. **Error**: `<M3TextField error="..." />` sets `aria-invalid="true"`, switches border to `var(--m3-error)`, and renders an accessible `role="alert"` hint.

---

## 3. Do / Don't Patterns

```tsx
// DO: Step elevation with HCT container tokens, use M3TextField validation, and separate Spatial vs Effects springs
<section style={{ backgroundColor: "var(--m3-surface-container-low)" }} className="rounded-[28px] p-6">
  <M3TextField label="Email" value={email} onChange={...} error={emailError} />
  <M3Button variant="filled" loading={submitting}>Continue</M3Button>
</section>

// DON'T: Use raw flat white/black, heavy drop shadows, or bouncy springs on color fades
<div className="bg-white shadow-2xl rounded-md transition-colors duration-[380ms]">...</div>
```

---

## 4. Few-Shot Reference Map & Host Adoption Checklist

- `DESIGN.md` — Full HCT surface ladder, Contrast Levels, typography, and spring physics specification.
- `examples/landing.tsx` — Creative suite showcase hero, tonal Bento grid, and Floating Toolbar.
- `examples/workspace.tsx` — `80px` Navigation Rail (`56×32px` active pill), blooming FAB menu, and two-pane notes workspace.
- `examples/content-or-chat.tsx` — Shape-morphing assistant chat and scalloped podcast media card.
- `examples/auth-and-settings.tsx` — Accent color + High Contrast settings and validated rounded sign-in form.

**Host Adoption Checklist**:

1. Import `tokens.css` and load `Google Sans Flex`, `Roboto Flex`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json`'s `fontImportUrls`.
2. Wrap themed roots with optional `data-m3-seed` and `data-m3-contrast`; toggle `.dark` on an ancestor for Dark Mode.
3. Never use bouncy `--m3-spring-expressive-*` curves on color or opacity transitions — keep them on `--m3-spring-effects-fast`.
4. Verify keyboard focus rings (`.m3-focus`), `prefers-reduced-motion` degradation, and clean end-user copy (zero token/CSS jargon in UI labels).
