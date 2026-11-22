# 35mm Analog Film & Darkroom — AI Coding Skill (`analog-film`)

Use this skill when building **analog photography portfolios, 35mm contact sheet lightboxes, darkroom processing timers, film stock archives, and community lab member tools**.

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — Darkroom Matte Black (`#10100f` / `#1a1917`), Archival Lightbox White (`#f5f3ee` / `#eae6dc`), Toggleable Darkroom Safelight Mode (`.flm-safelight`), Pure-CSS 35mm Sprocket Perforation Strips, Quartz LCD Amber Date-Stamp (`#ff6b2b`), Red Grease-Pencil select rings, `Space Grotesk` + `IBM Plex Mono` + modern CJK sans, and mechanical shutter motion.
2. `tokens.css` — All `--flm-*` tokens across `:root`, `.dark` (`color-scheme: dark`), and `.flm-safelight` / `.dark .flm-safelight`, plus `.flm-sprocket-rail`, `.flm-datestamp`, `.flm-grain-overlay`, and `@keyframes flm-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Pure-CSS 35mm sprocket strips, Safelight switch, Quartz LCD date-stamp, grease-pencil exposure frames, shutter motion lab | `primitives.tsx` | `<FilmSprocketStrip>`, `<FilmSafelightSwitch>`, `<FilmDateStamp>`, `<FilmExposureFrame>`, `<FilmButton>`, `<FilmBadge>`, `<FilmDialTabs>`, `<FilmIcon>` (`1.6px`) |
| Analog lab landing page, hero 35mm filmstrip, film stock archive | `examples/landing.tsx` | Live Safelight toggle bar, interactive 35mm sprocket hero filmstrip (`24A · 25A · 26A · ISO 400`), quartz date-stamp preview, 4-stock archive (`SILVER-400`, `AMBER-200`, `TUNGSTEN-800`, `CHROME-100`) |
| Contact sheet lightbox, proofing table, EXIF loupe inspector | `examples/workspace.tsx` | Clickable 8-frame contact sheet inside sprocket strips, Red Grease-Pencil select circles, EXIF metadata (`35mm · f/2.0 · 1/250s`), filterable selects & enlarger print queue |
| Darkroom chemical bath timer, push/pull calculator, processing log | `examples/content-or-chat.tsx` | Live interactive countdown timer (Developer / Stop / Fixer / Wash) with agitation cues, push-process stop calculator (`Box / +1 / +2`), Safelight toggle, and editable roll lab log |
| Darkroom member keycard sign-in, bench preferences, DX canister pass | `examples/auth-and-settings.tsx` | Member keycard login, live Safelight & Quartz date-stamp format toggles, and live 35mm DX-coded film canister pass preview |

---

## Step 3: Non-Negotiable Execution Rules

1. **Frame Strips with Pure-CSS 35mm Sprocket Rails**: Use `.flm-sprocket-rail` (`<FilmSprocketStrip>`) with tabular edge rebates (`24A · 25A · 26A · ISO 400`) and `overflow-hidden` so strips stay crisp across all viewport widths.
2. **Keep Darkroom Safelight Mode Accessible**: Apply `.flm-safelight` onto `.flm-root` via `<FilmSafelightSwitch>` — every token inside `.flm-safelight` maintains >= 5.0:1 WCAG AA contrast.
3. **Separate Visual Amber from Lightbox Ink**: Use `--flm-amber` (`#ff6b2b`) on dark film strips and LED accents, and `--flm-amber-text` (`#a33505` light / `#ff844b` dark) for readable copy.
4. **Enforce Clean-Room & Responsive Discipline**: Zero proprietary camera/film brand marks, zero legacy CJK serif on Chinese UI, `min-w-0` on every grid child, and `inline-flex items-center gap-1.5` on every icon+text badge or button.
