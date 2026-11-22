# Organic Biophilic / Botanical Earth — AI Coding Skill (`biophilic`)

Use this skill when building serene, sustainable wellness, botanical apothecary, plant-care, or mindful journaling interfaces in the **Organic Biophilic** movement — defined by Warm Linen (`#f6f2ea`) & Forest Dusk (`#121a14`) canvases, Sage Leaf (`#3f6249`) & Terracotta Earth (`#b85a3a`) accents, asymmetric pebble/leaf container radii (`28px 18px 28px 18px`), delicate SVG contour rings, and calm 4-7-8 breathing cadence.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Asymmetric pebble/leaf geometry, Light Warm Linen vs Dark Forest Dusk palette, verified WCAG AA+ ink pairings (`--bio-on-sage`, `--bio-on-terracotta`), `1.65px` botanical iconography, and Anti-Slop redlines.
2. `tokens.css` — All `--bio-*` CSS variables across `:root` and `.dark` (`color-scheme: dark`), `.bio-canvas`, `.bio-pebble`, `.bio-leaf`, `.bio-stone`, `.bio-interactive`, and prefixed keyframes (`bio-breathe`, `bio-sway`, `bio-ripple`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Pebble/leaf cards, buttons, toggles, 4-7-8 Breathing Orb, Radius Lab, Breathing Motion Lab | `primitives.tsx` | `<BioCard>`, `<BioButton>`, `<BioBadge>`, `<BioToggle>`, `<BioBreathingOrb>`, `<BioContourRings>`, `<BioIcon>` (`1.65px`), 6 `<BioLeafSprig>` emblems, live **Organic Radius & Breathing Motion Lab** |
| Serene sustainable wellness hero, live breathing anchor | `examples/landing.tsx` | Warm linen sanctuary header, Fraunces organic display headline, live embedded **4-7-8 Guided Breathing Pace Orb** framed by contour rings, 3 asymmetric pebble pillars |
| Botanical ritual & plant-care dashboard | `examples/workspace.tsx` | Daily mist/soil/sunlight telemetry, interactive plant-care cards with live hydration logging, ritual checklist linked to Canopy Harmony bar, weekly sunlight bars |
| Seasonal apothecary essay & origin journal | `examples/content-or-chat.tsx` | Multi-chapter botanical essay with interactive herbarium footnote callouts, scent intensity profile, harvest coordinates, and live personal field-note journal |
| Mindful sanctuary sign-in & circadian settings | `examples/auth-and-settings.tsx` | Warm linen sanctuary membership card, interactive Circadian Phase switcher (`Dawn Mist` / `High Sun` / `Forest Dusk`), quiet-hour selector, and calm `<BioToggle>` switches |

---

## Step 3: Non-Negotiable Execution Rules

1. **Use Signature Organic Geometry**: Frame cards with asymmetric pebble (`28px 18px 28px 18px`) or leaf (`32px 12px 32px 12px`) corners instead of rigid rectangular boxes.
2. **Enforce Earth-Pigment Contrast in Both Modes**: Pair `#ffffff` with Sage Leaf (`#3f6249`) and Terracotta Earth (`#b85a3a`) in Light Mode, and automatically flip to `#121a14` on Soft Sage (`#88b895`) and Warm Clay (`#df886a`) in Dark Mode via `--bio-on-sage` / `--bio-on-terracotta`.
3. **Keep Motion Unhurried & Physiological**: Use `--bio-ease-breathe` (`cubic-bezier(0.37, 0, 0.23, 1)`) and soft `340ms` settles; never add aggressive elastic bounce or flashing urgency indicators.
4. **Responsive & Clean-Room Discipline**: Apply `min-w-0` to every grid child for `0px` horizontal overflow at `390px`, use `inline-flex items-center gap-1.5` on every icon+text badge/button, avoid Songti on CJK, and keep all SVG art clean-room.
