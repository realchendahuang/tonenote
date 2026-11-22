# Aurora Glassmorphism — AI Coding Skill (`aurora-glass`)

Use this skill when building **Aurora Glassmorphism** interfaces defined by slow-drifting `blur(64px)` soft ambient aurora ribbons (Violet `#7c3aed`, Teal `#06b6d4`, Rose `#ec4899`, Indigo `#4f46e5`), ultra-airy `22px` frosted glass panels with luminous `1px` top-edge rims, live **Boreal Teal / Cosmic Violet / Dawn Rose** mood switching, and accessible Light Frost (`#f2f5ff`) & Midnight Dark (`#070a18`) parity.

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — Atmospheric matte-frosted glass hierarchy (distinct from physical lens refraction and wet gel gloss), Midnight Dark vs Light Frost AA+ contrast table, `1.5px` ethereal iconography, and accessibility redlines.
2. `tokens.css` — All `--aur-*` glass, rim, mood, and drift tokens, `.aur-mood-boreal`, `.aur-mood-cosmic`, `.aur-mood-dawn`, `.aur-glass-subtle`, `.aur-glass-base`, `.aur-glass-elevated`, `.aur-ribbon`, and slow `aur-drift-*` keyframes (`:root` + `.dark` with `color-scheme: dark`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Blur `8–32px` + Glass Opacity + Mood lab, luminous border ladder, 1.5px icons, drift lab | `primitives.tsx` | `<AurShell>`, `<AurAuroraField>`, `<AurGlassPanel>`, `<AurButton>`, `<AurMoodToolbar>`, `<AurLuminousBadge>`, `<AurMetricMeter>` |
| Luminous AI / Spatial Cloud hero with live Aurora Mood & Blur-Depth controls | `examples/landing.tsx` | Live `Boreal / Cosmic / Dawn` switcher, interactive `8px / 18px / 28px` blur depth buttons, floating spatial glass telemetry stack |
| Multi-card Aurora analytics & ambient workspace | `examples/workspace.tsx` | Frosted KPI grid, timeframe selector (`24H / 7D / 30D`), luminous aurora wave chart, toggleable ambient focus pipelines |
| Serene AI assistant & knowledge stream on frosted glass | `examples/content-or-chat.tsx` | Frosted topic stream cards, calm multi-turn glass conversation bubbles, citation pills, working prompt chips & live reply composer |
| Floating frosted sign-in & ambient accessibility / blur settings | `examples/auth-and-settings.tsx` | Floating translucent passkey/email sign-in card paired with live blur slider, Reduce Transparency (High-Frost), Pause Drift, and top-rim toggles |

---

## Step 3: Non-Negotiable Execution Rules

1. **Matte-Frosted, Never Wet Gel**: Pair `backdrop-filter: blur(22px) saturate(145%)` with a crisp `1px` top-edge luminous rim (`inset 0 1px 0 var(--aur-rim-top)`) over deeply blurred `64px` background aurora ribbons.
2. **Verified Contrast in Light Frost & Midnight Dark**: Use `#111827` ink over `#f2f5ff` / frosted white in Light Mode, `#f8fafc` over `#070a18` dark glass in Dark Mode, and deep calibrated gradient CTAs (`>= 5.3:1` with `#ffffff`).
3. **1.5px Ethereal Icons & Clean Alignment**: Render `lucide-react` at `strokeWidth={1.5}` and place `inline-flex items-center gap-1.5` on every icon+text pill or button.
4. **Clean-Room, Bilingual & `390px` Safe**: Zero proprietary logos, zero binary fonts, zero `@/`/`@tonenote/`/`@registry/` imports, zero Songti on CJK, `min-w-0` on every grid child, and `0` CJK characters when `locale === "en"`.
