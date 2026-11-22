# Claymorphism / Soft-3D Tactile UI — AI Coding Skill (`claymorphism`)

Use this skill when designing playful, warm, touchable **Claymorphism & Soft-3D Skeuomorphic** interfaces — featuring inflated `20px–32px` pillow corners, triple-layer volumetric shadows (top-left specular highlight + bottom-right tinted inner depth + colored ambient float), editorial pastel-clay hues, chunky `2.25px` rounded icons, and squishy elastic spring interactions.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Triple-layer volumetric shadow architecture, Light Cloud-Cream (`#f6f3ff` / `#faf7f2`) vs Dark Velvet-Indigo (`#1a1829` / `#25223a`) polarity, contrast pairings for Lavender/Peach/Mint/Butter/Rose clay blocks, chunky `2.25px` iconography, and Anti-Slop redlines.
2. `tokens.css` — All `--cly-*` tokens across `:root` and `.dark`, `.cly-card`, `.cly-tray`, `.cly-pill`, `.cly-squish` press compression, and prefixed keyframes (`cly-float`, `cly-pop`, `cly-wiggle`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Clay surfaces, squishy buttons, toggles, progress rings, Depth & Cushion Lab, elastic motion lab | `primitives.tsx` | `<ClayCard>`, `<ClayButton>`, `<ClayBadge>`, `<ClayToggle>`, `<ClayProgressRing>`, `<ClayIcon>` (`2.25px`), 6 `<ClaySpotToken>` 3D emblems, live **Clay Depth & Cushion Lab** |
| Playful habit/learning hero, floating 3D clay badges, squishy CTA | `examples/landing.tsx` | Floating clay streak/focus/level badges (`cly-float`), interactive mini daily check-in widget, pillow nav capsule, 3 pastel-clay feature cards |
| Habit & quest dashboard, clickable streak tiles, reward shelf | `examples/workspace.tsx` | 6 clickable color-coded clay streak tiles wired to a live bubbly `<ClayProgressRing>`, XP pill, 7-day rhythm tray, and unlockable 3D trophy shelf |
| Micro-lesson, flashcard coach, interactive quiz pills | `examples/content-or-chat.tsx` | 4-card interactive flashcard deck with squishy answer pills, instant Mint celebratory pop / Peach gentle retry feedback, hint toggle, and bookmarking |
| Friendly onboarding, 3D clay avatar customizer, sensory settings | `examples/auth-and-settings.tsx` | Soft clay welcome form in recessed `.cly-tray` inputs, live 3D Clay Buddy glaze & expression customizer, plump `<ClayToggle>` switches, and pace cushion picker |

---

## Step 3: Non-Negotiable Execution Rules

1. **Always Build Triple-Layer Volumetric Shadows**: Pair every inflated clay block with (a) colored ambient shadow underneath, (b) top-left bright inner highlight (`inset 4px 4px 10px`), and (c) bottom-right tinted inner depth (`inset -6px -6px 14px`). Never drop muddy gray shadows onto pastel clay.
2. **Keep Corners Pillowy (`20px–32px`) & Icons Chunky (`2.25px`)**: Use `<ClayCard>` (`22px–32px`) and `<ClayIcon>` (`2.25px` rounded stroke) so geometry and iconography feel cohesive.
3. **Respect Contrast on Pastel Clay**: Pair solid Butter Yellow (`#ffd166`) and Sky Mint (`#4cc9b0`) blocks with deep plum ink (`#26213d`); pair rich Lavender, Peach, and Rose buttons with bold `#ffffff` text.
4. **Use Squishy Elastic Rebound Selectively**: Apply `.cly-squish` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) to buttons, habit tiles, and quiz options while keeping body prose and form containers calmly grounded.
5. **Clean-Room & CJK-Safe**: Use `Nunito` / `Plus Jakarta Sans` + `Noto Sans SC` (zero Songti on CJK) and zero proprietary mascots or brand logos.
