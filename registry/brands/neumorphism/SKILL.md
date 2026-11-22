# Modern Accessible Neumorphism / Soft UI — AI Coding Skill (`neumorphism`)

Use this skill when designing tactile hardware control decks, smart-home dashboards, Hi-Fi audio interfaces, or sculpted product showcases grounded in **Modern Accessible Neumorphism (Soft UI)**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Luminance headroom law (`#e6ebf2` light / `#232730` dark), 4-surface relief physics (`Flat`, `Inset/Debossed`, `Convex`, `Concave`), `>= 7:1` contrast discipline, `1px` edge whispers, and Anti-Slop redlines.
2. `tokens.css` — All `--neu-*` substrate, dual-shadow, convex/concave gradient, high-contrast ink, vivid Cobalt/Emerald LED tokens, and `.neu-*` utility classes.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Relief primitives, tactile buttons/toggles/sliders, live shadow physics | `primitives.tsx` | `<NeuSurface relief="flat|inset|convex|concave">`, `<NeuButton>`, `<NeuToggle>`, `<NeuSlider>`, `<NeuInput>`, `<NeuIcon>`, Live Light-Angle & Elevation Sculptor, Tactile Press-Depth Motion Lab |
| Hardware / audio product showcase landing page | `examples/landing.tsx` | Sculpted top bar, interactive acoustic hardware deck in hero, 4-surface material anatomy, tactile edition switcher |
| Smart home dashboard, climate dial, device controls | `examples/workspace.tsx` | Room selector pills with LED pips, SVG circular temperature dial (`convex` center + `concave` well), extruded device toggles, recessed warmth/dimmer sliders, room scenes |
| Audio player, podcast deck, EQ studio | `examples/content-or-chat.tsx` | Concave platter medallion, convex play/pause dome, recessed scrub trough, 5-band interactive EQ faders with presets, chapter/queue switcher |
| Sign-in forms, biometric passkeys, haptic & accessibility settings | `examples/auth-and-settings.tsx` | Debossed recessed inputs with cobalt focus rings, live contrast/edge-whisper & haptic preferences |

---

## Step 3: Non-Negotiable Soft UI Execution Rules

1. **Protect luminance headroom**: Always anchor backgrounds on `#e6ebf2` (Light) and `#232730` (Dark) — never `#ffffff` or `#000000`.
2. **Use all 4 relief states intentionally**: `Flat` for cards/resting triggers, `Inset` for inputs/slider tracks/pressed states, `Convex` for focal hardware knobs/play domes, `Concave` for recessed wells/platters.
3. **Never sacrifice accessibility for softness**: Maintain `>= 7:1` body ink (`--neu-ink`), keep `1px` edge whispers (`--neu-edge-whisper`), and pair active states with vivid Cobalt (`--neu-accent`) or Emerald (`--neu-teal`) LED pips and visible focus rings.
4. **Damped Z-axis motion only**: Collapse outer shadow to inset shadow on press (`120–180ms`) with zero rubber-band bounce.
5. **Clean-room assets & zero Songti**: Use `Plus Jakarta Sans` + `Inter` + `Noto Sans SC` + `JetBrains Mono` and clean-room geometric SVG marks only.
