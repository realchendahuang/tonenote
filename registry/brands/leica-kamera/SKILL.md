# Leica Kamera Wetzlar Optical & Gallery System — AI Coding Skill (`leica-kamera`)

Use this skill to design and build precision camera companion apps, contact-sheet photography workspaces, darkroom loupes, and archival exhibition galleries grounded in **Wetzlar optical instrument craftsmanship and Leica Galleries editorial restraint**: matte black-paint brass (`#101010` / `#1A1A1A` / `#242423` / `#0A0A0A`) as the signature Dark polarity flipping seamlessly to archival museum rag paper (`#F7F5F0` / `#FFFFFF` / `#ECE8DF`) in Light, disciplined Optical Crimson accents (`#C40F2A` Light AA+ / `#F03E52` Dark AA with `#0F0204` ink), engraved shutter/aperture dial scales (`f/1.4 · 1/1000 · ISO 400`), and rangefinder brightline HUDs.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--lca-*` semantic tokens exclusively — keep surfaces quietly monochrome so photography always leads:

| Role                           | CSS Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                |
| :----------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Rag Paper / Black-Paint Brass  | `--lca-bg` / `--lca-surface` / `--lca-elevated`                                   | `#f7f5f0` / `#ffffff` / `#ffffff`             | `#101010` / `#1a1a1a` / `#242423`             |
| Recessed Tray & Hover          | `--lca-recessed` / `--lca-hover`                                                  | `#ece8df` / `#e3dfd4`                         | `#0a0a0a` / `#2e2e2c`                         |
| Optical Viewfinder HUD Chamber | `--lca-hud` / `--lca-hud-grid` / `--lca-hud-ink`                                  | `#101010` / `#2a2a28` / `#f5f3ee`             | `#0a0a0a` / `#242423` / `#f5f3ee`             |
| Optical Crimson Primary Action | `--lca-crimson` / `--lca-primary` / `--lca-on-primary`                            | `#c40f2a` / `#c40f2a` / `#ffffff`             | `#f03e52` / `#f03e52` / `#0f0204`             |
| Inline Crimson & Soft Surface  | `--lca-primary-ink` / `--lca-primary-soft` / `--lca-primary-border`               | `#b30d26` / `#fdf0f2` / `#f0b0ba`             | `#ff7080` / `#2e1015` / `#6e222e`             |
| Carbon & Silver-Gelatin Inks   | `--lca-ink` / `--lca-ink-secondary` / `--lca-ink-muted`                           | `#121211` / `#3f3e3a` / `#595751`             | `#f5f3ee` / `#c9c6be` / `#a19e95`             |
| Optical Hairlines & Seams      | `--lca-hairline` / `--lca-line` / `--lca-line-strong`                             | `#dfd9cd` / `#c7c1b4` / `#9e988a`             | `#292927` / `#3c3c39` / `#575651`             |
| Semantic Metering & Brass Inks | `--lca-info-ink` / `--lca-success-ink` / `--lca-warning-ink` / `--lca-danger-ink` | `#155280` / `#166343` / `#7d4e08` / `#a81124` | `#78c2ff` / `#5ed69f` / `#f0c259` / `#ff7a89` |
| HUD Luminous Accents           | `--lca-hud-muted` / `--lca-hud-crimson` / `--lca-hud-brass`                       | `#a8a59d` / `#ff6678` / `#e6c373`             | same (invariant optical viewfinder HUD)       |
| Radii & Mechanical Shutter     | `--lca-radius-xs` / `--lca-radius-sm` / `--lca-dur-shutter`                       | `2px` / `4px` / `120ms`                       | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                               | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                              |
| :--------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Optical surfaces, dials, reticles & buttons    | `primitives.tsx`                 | `<OptikonMark>`, `<LcaButton variant="primary \| secondary \| outline \| ghost \| danger" loading>`, `<LcaBadge tone="crimson \| info \| success \| brass \| danger \| neutral">`, `<LcaPanel>`, `<LcaDialScale>`, `<LcaViewfinderFrame>`, `<LcaInput>`, `<LcaSwitch>`, `<LcaBanner>`, `<LcaSkeleton>` |
| Rangefinder showcase & brightline HUD          | `examples/landing.tsx`           | Austere gallery header, live focal-length selector (`28mm \| 35mm \| 50mm \| 90mm`), interactive brightline viewfinder reticle (`<LcaViewfinderFrame>`), engraved exposure strip (`f/1.4 · 1/1000s · ISO 400`), and Wetzlar system index                                                               |
| Contact-sheet gallery, loupe & EXIF ledger     | `examples/workspace.tsx`         | 6 clean-room vector architectural light-study frames, profile filters (`ALL \| MONOCHROM \| CHROME \| CLASSIC`), star keeper marks, interactive darkroom loupe with EV adjustment, and `overflow-x-auto` EXIF metadata table                                                                           |
| Exhibition monograph & optical depth-of-field  | `examples/content-or-chat.tsx`   | Museum rag/brass monograph essay (`Plate 04`), interactive `f/1.4–f/11` aperture scale recalculating hyperfocal & near/far focus limits, lens formula telemetry, and appendable curatorial commentary                                                                                                  |
| Body registration, 6-bit coding & DNG settings | `examples/auth-and-settings.tsx` | Validated camera serial registration (`OPT-M11-XXXX`) with `role="alert"` errors, C2PA Content Credentials / Monochrom DNG / Auto-Dim Brightline / Silent Shutter switches, and user profile slots                                                                                                     |

---

## Step 3: Optical Restraint & Dual-Polarity Rules

1. **Monochrome Quietude First**: Keep 92%+ of every screen in pure matte black-paint brass (`--lca-bg`: `#101010`, `--lca-surface`: `#1a1a1a`) or warm archival museum rag paper (`--lca-bg`: `#f7f5f0`, `--lca-surface`: `#ffffff`) so photographic tones, contrast roll-off, and negative space command total attention.
2. **WCAG AA Optical Crimson Calibration**: Never put white text on luminous Dark crimson `--lca-primary` (`#f03e52`, only `3.82:1` with white). In Light mode, `--lca-primary` (`#c40f2a`) pairs with crisp `#ffffff` (`6.09:1` AA+); in Dark mode, `--lca-primary` (`#f03e52`) pairs with deep ink `--lca-on-primary` (`#0f0204`, `5.35:1` AA), while inline text/links use `--lca-primary-ink` (`#ff7080`, `>= 5.83:1` across all dark surfaces).
3. **Engraved Tabular Optical Numerals**: Always format aperture (`f/1.4`), shutter speed (`1/1000s`), ISO (`ISO 400`), focal length (`50 mm`), and focus distance (`0.7 m`) in `--lca-font-mono` with `.lca-tabular` and `.lca-engraved` tracking so scales never shift width as dials turn.
4. **Editorial Serif Discipline**: Reserve `--lca-font-serif` (`Newsreader`) strictly for Latin exhibition plate titles and monograph headers—keep menus, EXIF tables, and all Simplified Chinese labels cleanly anchored in `--lca-font-sans` / `--lca-font-mono`.
5. **Viewfinder Invariance & 390px Safety**: Keep `<LcaViewfinderFrame>` dark (`--lca-hud`) in both modes so brightline brackets glow with real optical clarity, enforce `overflow-x-hidden` on roots, `min-w-0` on grid panes, and `overflow-x-auto` on EXIF tables.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair calibrated `--lca-primary` + `--lca-on-primary` for decisive shutter/register triggers and keep radii razor-crisp (`2px`–`4px`):
  ```tsx
  <LcaButton variant="primary" size="md">
    Commit Exposure
  </LcaButton>
  ```
- **DON'T** put white labels on `#f03e52` or smother photographic frames in neon glows, candy gradients, or heavy rounded bubbles:
  ```tsx
  {
    /* BAD: 3.82:1 contrast fail and noisy decorative blur */
  }
  <button className="rounded-3xl bg-[#f03e52] text-white shadow-[0_0_24px_#f03e52]">Shoot</button>;
  ```
- **DO** use `<LcaDialScale>` and `--lca-font-mono` `.lca-tabular` for optical settings (`f/1.4 · 1/1000s · ISO 400`).
- **DON'T** embed Leica script wordmarks or trademarked red-dot badges — use clean-room `<OptikonMark>` or the host application's identity.

---

## Step 5: Host Adoption Checklist

- Keep host application routing, RAW/DNG image loaders, and authentication hooks untouched; bind `--lca-*` CSS custom properties cleanly at the theme layer.
- Load `Inter`, `Newsreader`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs for balanced bilingual gallery curation and engraved lens telemetry.
- Verify Dark (`.dark`, default), Light (`:root`), `390px` horizontal safety (`overflow-x-auto` on EXIF tables, `min-w-0` on flex/grid containers), and WCAG 2.1 AA contrast across every state.
