# DESIGN.md — Frutiger Aero (`frutiger-aero`)

> Clean-room aesthetic movement system channeling **2004–2013 Humanist Eco-Tech Optimism** — luminous cerulean skies, crystal aqua water, fresh meadow greens, signature **50% curved specular gel sheen**, diagonal Aero glass reflection streaks, buoyant soap bubbles, and a calibrated **bioluminescent ocean-aurora Dark Mode** with strict WCAG readability.

---

## 1. Optimistic Aqua Gloss Philosophy

Frutiger Aero imagined the digital future as clean, buoyant, ecological, and full of sunlight. Instead of sterile flat monochrome cards, interfaces feel like **curved water droplets, crystal glass lenses, and living aquatic ecosystems**:

1. **Curved 50% Specular Gel Sheen (`.frt-gel-aqua`, `.frt-gel-meadow`, `.frt-orb-sheen`)**:
   - Every glossy button, orb, and interactive pill is sculpted from three optical layers:
     1. A **two-zone equatorial gradient** splitting cleanly around `50%` vertical height for tactile depth.
     2. A **curved top specular reflection arc** (`::before`, `rgba(255, 255, 255, 0.80) → 0.14`) hugging the upper hemisphere.
     3. An **inner bottom caustic bounce glow** (`inset 0 -5px 12px var(--frt-caustic-aqua)` / `var(--frt-caustic-meadow)`) simulating sunlight refracting through liquid gel.
2. **Translucent Aero Glass Window Frames (`.frt-aero-window`)**:
   - Combine `backdrop-filter: blur(18px) saturate(165%)`, crisp white inner rim lighting (`inset 0 1px 0 rgba(255,255,255,0.72)`), **diagonal glass-glare reflection streaks** (`122deg` multi-band translucent highlights), and soft **emerald-blue drop shadows**.
3. **Buoyant Pure-CSS Bubbles (`.frt-bubble`)**:
   - Multi-layered radial gradients render iridescent soap and water bubbles that drift gently behind glass chrome (`pointer-events: none` inside `overflow-hidden` shells).
4. **Live Gloss Intensity Control**:
   - `--frt-gloss-opacity` toggles smoothly across **Full Gloss (`1.0`)**, **Soft Mist (`0.55`)**, and **Flat (`0.0`)** so teams can dial authenticity or inspect glass vs flat ergonomics side by side.

---

## 2. Luminous Light Mode vs Bioluminescent Ocean-Aurora Dark Mode

Glossy aesthetics often fail accessibility checks when white text is placed carelessly over pale cyan. `frutiger-aero` enforces **strict high-contrast pairings** in both modes:

| Semantic Token | Light Mode (Sky & Meadow) | Dark Mode (Ocean Aurora `.dark`) | Contrast Role |
| :--- | :--- | :--- | :--- |
| `--frt-bg` | `#eef9ff` | `#061a29` | Airy cloud / deep ocean canvas |
| `--frt-accent` | `#00a8ff` | `#22d3ee` | Cerulean & crystal aqua highlight |
| `--frt-accent-deep` | `#0277bd` | `#0284c7` | High-contrast aqua accent core |
| `--frt-meadow` | `#34d399` | `#34d399` | Eco-botanical vitality highlight |
| `--frt-meadow-deep` | `#047857` | `#059669` | High-contrast emerald accent core |
| `--frt-ink` | `#082f49` | `#eef9ff` | Primary prose & headings (`>12:1`) |
| `--frt-ink-secondary` | `#0f4c6b` | `#c8ecff` | Subheadings & metadata (`>8:1`) |
| `--frt-ink-muted` | `#1f5c7a` | `#8cd4f5` | Captions & labels (`>6:1` AA+) |
| `--frt-glass-bg` | `rgba(244, 252, 255, 0.72)` | `rgba(12, 49, 72, 0.72)` | Translucent Aero window body |
| `--frt-gel-text-shadow` | `0 1px 2px rgba(0, 40, 80, 0.5)` | `0 1px 3px rgba(2, 24, 42, 0.72)` | Crisp white text legibility on gel buttons |

> **Critical Contrast Rule**: Always render text over light sky or translucent light Aero glass using `--frt-ink` / `--frt-ink-secondary`. Reserve `--frt-ink-on-gel` strictly for saturated `.frt-gel-aqua` / `.frt-gel-meadow` pills paired with `--frt-gel-text-shadow`.

---

## 3. Humanist Typography & Glossy Orb Iconography

- **Display (`--frt-font-display`)**: `"Plus Jakarta Sans", "Inter", "Noto Sans SC", sans-serif` — clean, open humanist proportions echoing 2000s humanist OS UIs across Latin and CJK (**zero Songti fallback**).
- **UI & Telemetry (`--frt-font-ui`)**: `"Inter", "Noto Sans SC", sans-serif` with `tabular-nums` for air/water purity gauges, energy kilowatts, and media scrub timers.
- **Glossy Orb Icons (`FrtGlossyOrb`)**: Clean-room luminous 3D glass orbs (Aqua, Meadow, Sky, Amber, Coral, Violet, Pearl, Aurora) with a curved 50% specular cap and crisp `2px` rounded `lucide-react` inner glyphs. Strictly zero trademarked Windows/MSN/Vista logos.

---

## 4. Buoyant Water-Suspension Motion Discipline

| Token | Curve & Duration | Role |
| :--- | :--- | :--- |
| `--frt-dur-press` | `180ms cubic-bezier(0.34, 1.45, 0.64, 1)` | Tactile gel pill hover lift (`scale(1.015)`) & press squash (`scale(0.975)`) |
| `--frt-dur-glass` | `320ms cubic-bezier(0.22, 1, 0.36, 1)` | Smooth glass panel elevation, tab focus, and gauge liquid level transition |
| `--frt-dur-shimmer` | `680ms cubic-bezier(0.22, 1, 0.36, 1)` | Triggered diagonal glass glare sweep across showcase hero badges |
| `--frt-dur-bubble` | `7200ms ease-in-out infinite` | Slow, gentle floating soap-bubble suspension (`prefers-reduced-motion` safe) |

---

## 5. Anti-Slop Redlines & Mobile `390px` Discipline

- **DO NOT** place `--frt-ink-on-gel` white text over pale cyan (`--frt-aqua`) or cloud-white (`--frt-bg`) glass without using `.frt-gel-aqua` / `.frt-gel-meadow` and `--frt-gel-text-shadow`.
- **DO NOT** flatten gel buttons into generic single-color Tailwind gradients — genuine Frutiger Aero requires the **50% curved top specular arc** plus **inner bottom caustic light**.
- **DO NOT** let floating bubbles escape viewport bounds — always contain `<FrtBubbleField />` inside `overflow-hidden` shells and put `min-w-0` on every grid child for `0px` mobile overflow at `390px`.
- **DO NOT** embed copyrighted stock wallpapers or trademarked 2000s OS orbs/logos.
