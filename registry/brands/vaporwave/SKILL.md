# Vaporwave & 80s Synthwave — AI Coding Skill (`vaporwave`)

Use this skill when designing **1980s Synthwave / Outrun and Mallsoft Vaporwave** interfaces: deep Midnight Plum (`#0d0221`) Dark Mode paired with Pastel Mallsoft Lavender-Cream (`#faf2fb`) Light Mode, pure CSS 3D perspective laser horizons, segmented horizontal-stripe Outrun sunsets, VHS OSD stamps, neon chrome panels, and verified WCAG AA contrast.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Dual-polarity Midnight Plum & Mallsoft palette, WCAG AA neon contrast rules (`#0d0221` ink on cyan/gold, `#ffffff` ink on deep magenta `#c81766`), pure CSS 3D laser grid construction, and VHS OSD typographic scale.
2. `tokens.css` — Scoped `--vap-*` tokens (`:root` + `.dark` with `color-scheme`), `.vap-sun-disc`, `.vap-grid-stage` / `.vap-grid-plane`, `.vap-chrome-panel`, `.vap-scanlines`, and `@keyframes vap-grid-scroll` / `vap-reel-spin`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 3D Laser Horizon lab, AA+ neon contrast buttons/badges, VHS OSD, synth motion | `primitives.tsx` | `<VaporHorizonBackdrop>`, `<VaporVhsOsd>`, `<VaporButton>`, `<VaporBadge>`, `<VaporChromeCard>`, `<VaporSegmented>`, `<VaporSwitch>`, `<VaporIcon>` |
| Retro-futurist landing page, festival poster, synthwave showcase | `examples/landing.tsx` | Animated 3D laser grid & segmented Outrun sunset hero, VHS timestamp (`PLAY ▶ 1987-11-22`), interactive FM station switcher, filterable format release list |
| Arcade dashboard, drum machine, telemetry workspace | `examples/workspace.tsx` | 4 neon KPI telemetry cards, interactive 8-step synth pattern sequencer (`KICK / SNARE / ARP / BASS`) with live BPM & presets, filterable arcade leaderboard |
| Synthwave cassette deck, FM radio player, listener shoutbox | `examples/content-or-chat.tsx` | Animated twin-reel cassette deck with Side A/B flip, 12-band spectrum EQ, 5-track mixtape queue, and interactive timestamped radio listener feed |
| Holographic member pass auth, CRT/VHS configuration console | `examples/auth-and-settings.tsx` | Neon Club Pass login with live chrome member card & barcode preview, VHS tracking slider, scanline density & horizon speed settings |

---

## Step 3: Non-Negotiable Vaporwave Execution Rules

1. **Enforce WCAG AA (`>= 4.5:1`) on Every Neon Pair**: Always pair `--vap-cyan-fill` (`#00f0ff`) and `--vap-gold-fill` (`#ffbe0b`) with `#0d0221` dark ink, and pair `--vap-magenta-fill` (`#c81766` dark / `#b8115c` light) with `#ffffff` ink. Use `--vap-*-text` tokens for inline text so Mallsoft Light Mode stays razor-sharp.
2. **Keep 3D Horizon Contained (`overflow-hidden`)**: Wrap `.vap-grid-plane` inside a strictly bounded `.vap-grid-stage` so perspective transforms never trigger horizontal overflow at `390px`.
3. **Never Degrade Text Over the Sunset**: Keep hero copy on contrasted surfaces or dedicated dark/light chrome frames separate from bright sunset stripes, and cap `.vap-scanlines` opacity at `<= 0.065`.
4. **Honest Motion & Accessibility**: Respect `prefers-reduced-motion: reduce` on grid scrolling and cassette reels, apply `min-w-0` on every grid child, and use `inline-flex items-center gap-1.5` on every icon+text control.
