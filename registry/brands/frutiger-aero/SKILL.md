# Frutiger Aero — AI Coding Skill (`frutiger-aero`)

Use this skill when building **2004–2013 Frutiger Aero / Optimistic Aqua Gloss** interfaces featuring cerulean skies, fresh meadow greens, **50% curved specular gel sheen**, diagonal Aero glass reflection streaks, floating CSS bubbles, and bioluminescent ocean-aurora Dark Mode.

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — Three-layer specular gel sheen anatomy, Light Sky (`#eef9ff` + `#082f49` navy ink) vs Dark Bioluminescent Ocean (`#061a29` / `#0c3148`), strict contrast rules over glossy surfaces, humanist typography, and Anti-Slop redlines.
2. `tokens.css` — All `--frt-*` color/glass/caustic tokens, `.frt-aero-window` (with diagonal glare streaks), `.frt-gel-aqua`, `.frt-gel-meadow`, `.frt-gel-pearl`, `.frt-bubble`, `--frt-gloss-opacity` modifiers, and buoyant `frt-*` keyframes.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Aero glass windows, 50% curved gel pills, glossy orbs, purity gauges, motion lab | `primitives.tsx` | `<FrtShell>`, `<FrtAeroWindow>`, `<FrtGelButton>`, `<FrtGlossyOrb>`, `<FrtPurityGauge>`, `<FrtBubbleField>`, Live Gel Sheen Curvature Lab & Glass vs Flat Comparator |
| Sky & Water Glass OS landing hero, live Gloss Intensity toggle, bubble orbs | `examples/landing.tsx` | Luminous cerulean-meadow backdrop, translucent Aero top bar, live `Full / Soft / Flat` Gloss switcher, interactive floating ecosystem bubble orbs, diagonal-glare Bento cards |
| Eco-Smart Home & Weather Aquarium dashboard with floating Aero dock | `examples/workspace.tsx` | Live Air & Water Purity glossy liquid gauges, clickable eco scene modes, toggleable gel smart-home tiles, floating translucent Aero bottom dock |
| Glossy Media Orb Player & Aqua Photo Gallery with cover reflection | `examples/content-or-chat.tsx` | Central media player with authentic 2000s mirror cover reflection (`scaleY(-1)`), glossy play orb, droplet equalizer, filterable procedural Aqua Photo Gallery + Lightbox |
| Aero Glass Setup Wizard & Translucent User Profile Login | `examples/auth-and-settings.tsx` | 3-step Aero Setup Wizard with live glass transparency & bubble motion preview paired with glossy circular user orb login panel |

---

## Step 3: Non-Negotiable Execution Rules

1. **Three-Layer Specular Gel Sheen**: Every primary button, badge, and orb must combine an equatorial two-zone gradient, a curved 50% white top reflection arc (`::before`), and an inner bottom caustic bounce glow.
2. **Ultra-Crisp Contrast Over Glass & Gloss**: Use `#082f49` deep navy ink on light sky/glass surfaces, `#eef9ff` on dark ocean glass, and crisp `#ffffff` + `0 1px 2px rgba(0,40,80,0.5)` strictly on saturated aqua/emerald gel cores (`#0284c7`/`#047857`).
3. **Translucent Aero Glass Discipline**: Use `.frt-aero-window` with diagonal glass-glare reflection streaks and soft emerald-blue shadows; keep floating bubbles inside `overflow-hidden` shells (`pointer-events: none`).
4. **Clean-Room & Mobile Safe (`390px`)**: Zero proprietary 2000s OS/messenger logos; zero Songti on CJK (`Plus Jakarta Sans` + `Inter` + `Noto Sans SC`); apply `min-w-0` on every grid child.
