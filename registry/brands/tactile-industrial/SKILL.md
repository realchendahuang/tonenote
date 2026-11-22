# Tactile Industrial / Braun Hardware-as-UI — AI Coding Skill (`tactile-industrial`)

Use this skill when building interfaces rooted in **Dieter Rams functionalism, Braun studio audio equipment, and modular hardware-as-UI craft** — combining bead-blasted warm aluminum (light) / anodized matte gunmetal (dark) enclosures, recessed dark LCD display wells, 3D beveled keycaps, knurled rotary dials, and strict functional color coding.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Hardware Honesty philosophy, Light Aluminum (`#e9e7e2`) vs Dark Gunmetal (`#18191b`) polarity, Dieter Rams functional color rules (`#ff4f00` Signal Orange / `#2e8b57` Armed Olive / `#d99b00` Warning Ochre), silk-screen typography, and Anti-Slop redlines.
2. `tokens.css` — All `--ind-*` tokens across `:root` and `.dark`, `.ind-panel`, `.ind-well`, `.ind-lcd`, `.ind-grille`, `.ind-silk`, 3D `.ind-keycap-*` states with `2px` actuation travel, and critically damped detent curves (`cubic-bezier(0.2, 0.9, 0.3, 1)`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Keycaps, rotary encoders, rocker switches, LED pips, LCD wells, drafting icons, detent motion lab | `primitives.tsx` | `<IndKeycap>`, `<IndRotaryDial>`, `<IndRockerSwitch>`, `<IndLedPip>`, `<IndLcdScreen>`, `<IndSpeakerGrille>`, `<IndVuMeter>`, `<IndIcon>`, 6 `<IndHardwareSpecimen>` graphics |
| Hardware instrument landing page, live LCD hero, physical transport deck | `examples/landing.tsx` | Machined faceplate top bar, speaker perforation grille, live interactive LCD waveform + 3 rotary encoders + 5-key transport deck (`REC`/`PLAY`/`STOP`/`LOOP`/`SYNC`) |
| Synth rack, AI parameter console, multi-channel mixer, step sequencer | `examples/workspace.tsx` | Master BPM clock, stereo LED VU meter, 4 interactive rotary encoders, channel faders with mute/solo LEDs, and interactive step-sequencer pad matrix |
| Field recorder, technical operating manual, annotated schematic docs | `examples/content-or-chat.tsx` | Multi-take recessed LCD field recorder deck, clickable `[A]`–`[D]` hardware schematic callout pins, numbered manual sections, and Warning Ochre caution blocks |
| Calibration settings, firmware diagnostics, physical PIN keypad auth | `examples/auth-and-settings.tsx` | Tactile 0–9 bone PIN keypad with recessed 4-digit LCD, rocker switch calibration bay, encoder curve selector, and interactive firmware self-test runner |

---

## Step 3: Non-Negotiable Execution Rules

1. **Enforce Rams Functional Color Coding**: Keep enclosures, wells, and standard keys neutral aluminum/bone/charcoal. Use `#ff4f00` Signal Orange strictly for primary power/record/confirm, `#2e8b57` Olive for armed active LEDs, and `#d99b00` Ochre for caution/clipping.
2. **Physical Actuation Feedback**: Every primary button uses `<IndKeycap>` with visible `3px` relief and `2px` downward travel on press. Never apply rubbery spring overshoot (`cubic-bezier(0.34, 1.56, ...)` is banned here).
3. **Recessed Dark LCD Wells**: Live numeric metrics, waveforms, and timecodes belong inside `.ind-lcd` recessed glass wells (`#1c201e` light / `#0f1311` dark) using `tabular-nums` monospace.
4. **Crisp Silk-Screen Legends & CJK Safety**: Use `.ind-silk` (`10px` uppercase monospace) for hardware labels and `Space Grotesk` + `Inter` + `Noto Sans SC` for headings/body (zero Songti on CJK).
5. **Clean-Room Assets Only**: Never include trademarked Braun or Teenage Engineering logos; build geometric hardware marks and perforation patterns in pure SVG/CSS.
