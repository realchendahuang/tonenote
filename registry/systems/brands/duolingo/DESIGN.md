# DESIGN.md — Duolingo Gamified Design System (`duolingo`)

> Clean-room design system specification inspired by **Duolingo's "Playful Minimalism"** and live inspection of `duolingo.com` and `blog.duolingo.com/hub/design/` — pairing crisp, calm whitespace with unmistakable **4px Bottom-Lip 3D Push Buttons**, vibrant animal-named gamification color tokens, glossy-sheen XP progress bars, and immediate joyful feedback loops.

---

## 1. Core Philosophy: Playful Minimalism & Physical Toy Tactility

Duolingo's interface succeeds because it balances **extreme canvas simplicity** with **unapologetically tactile arcade controls**:

1. **The 4px Bottom-Lip 3D Push Button (Non-Negotiable Signature)**:
   - Every primary CTA, quiz check button, and interactive word tile behaves like a physical molded game key.
   - Resting state carries a solid `4px` bottom lip (`border-bottom: 4px solid <darker-shade>`) — never a blurry drop shadow! Live inspection of `duolingo.com` and `design.duolingo.com` confirms crisp `12px–16px` corners, `700–800` weight uppercase labels (`letter-spacing: 0.05em`), and solid bottom extrusion (Tree Frog `#58a700` under Feather Green `#58cc02`, Whale `#1899d6` under Macaw `#1cb0f6`, Swan `#e5e5e5` under `#ffffff` outline buttons).
   - Active/pressed state collapses `border-bottom-width: 0px` and shifts `transform: translateY(4px)` (paired with `margin-bottom: 4px` to prevent layout shift below). The click feels genuinely mechanical in `85ms`.
2. **Flat Crisp Borders Instead of Fuzzy Shadows**:
   - Cards, word tiles, and leaderboard containers sit on pure `#ffffff` (light) or `#202f36` (Slate-Teal dark) framed by crisp `2px solid` borders (`#e5e5e5` light / `#37464f` dark), optionally carrying a `4px` bottom lip for clickable tiles. No muddy gray Gaussian drop shadows anywhere!
3. **Authentic Slate-Teal Dark Mode (`#131f24` / `#202f36`)**:
   - Unlike generic pure-black dark modes, Duolingo's real Dark Mode uses deep oceanic **Slate-Teal (`#131f24`)** as canvas, **Deep Petrol (`#202f36`)** for cards and sidebars, and **Harbor Gray (`#37464f`)** for `2px` strokes — keeping Feather Green, Macaw Blue, Fox Orange, and Bee Yellow luminous and warm without eye fatigue.
4. **Immediate Emotional Feedback Banners**:
   - Learning momentum relies on unmistakable binary clarity: answering correctly slides up a **Feather Green Soft (`#d7ffb8` light / `#1b3617` dark)** celebratory banner with a solid green `CONTINUE` 3D button; missing a question slides up a **gentle Cardinal Red Soft (`#ffdfe0` light / `#401c22` dark)** correction banner showing the right phrasing and a clear `GOT IT` red 3D button.

---

## 2. Animal-Named Color Token Architecture

| Semantic Role                  | Light Mode (`:root`)    | Dark Mode (`.dark`)   | 4px Lip Shade         | Usage                                               |
| :----------------------------- | :---------------------- | :-------------------- | :-------------------- | :-------------------------------------------------- |
| **Canvas (Snow / Slate-Teal)** | `#ffffff` (`--duo-bg`)  | `#131f24`             | —                     | Clean edge-to-edge learning canvas                  |
| **Surface / Card**             | `#ffffff` / `#f7f7f7`   | `#202f36` / `#19272e` | `#e5e5e5` / `#37464f` | Quest cards, league rows, sidebar widgets           |
| **Primary Ink (Eel)**          | `#4b4b4b` (`--duo-ink`) | `#f1f7fb` / `#c8dae3` | —                     | Headings, quiz prompts, primary labels              |
| **Muted Ink (Wolf)**           | `#777777`               | `#8ea5b2`             | —                     | Subtitles, XP hints, inactive nav states            |
| **Feather Green / Tree Frog**  | `#58cc02`               | `#58cc02`             | `#58a700`             | Primary CTAs, correct banners, active unit path     |
| **Macaw Blue / Whale**         | `#1cb0f6`               | `#1cb0f6`             | `#1899d6` / `#148bc4` | Secondary actions, selected tiles, gems, active tab |
| **Fox Orange**                 | `#ff9600`               | `#ff9600`             | `#cc7800` / `#c27000` | Streak flames, bonus multipliers, energy boosts     |
| **Bee Yellow**                 | `#ffc800`               | `#ffc800`             | `#d9a300` / `#c79600` | Crowns, league chests, mastery gold nodes           |
| **Beetle Purple**              | `#ce82ff`               | `#ce82ff`             | `#a560d4` / `#9d55cc` | Unit 2 mastery track, legendary challenges          |
| **Cardinal Red**               | `#ff4b4b`               | `#ff4b4b`             | `#d93636` / `#cc3131` | Heart lives, gentle quiz correction banners         |

- **Honest Contrast & Official Parity Note**: Official Duolingo renders bold `800`-weight uppercase `#ffffff` text on Feather Green `#58cc02` (`2.16:1` measured) and Macaw Blue `#1cb0f6` (`2.53:1` measured) for unmistakable arcade vibrancy; ToneNote preserves this official look on large bold uppercase `DuoButton` faces while pairing bright **Bee Yellow `#ffc800`** buttons with deep warm espresso `#4a3100` (`7.7:1` AAA). Whenever body/label text sits on light/dark backgrounds and requires strict WCAG AA (`>= 4.5:1`), always use calibrated ink tokens (`--duo-green-ink`, `--duo-blue-ink`, `--duo-red-ink`) instead of raw pastel fills.

---

## 3. Rounded Geometric Typography & Chunky `2.25px` Iconography

- **Display Font (`--duo-font-display`)**: `"Fredoka", "Nunito", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — captures the exuberant rounded character of Feather Bold on headings, unit titles, and level-up celebrations without binary fonts or Songti on CJK.
- **UI & Quiz Sans (`--duo-font-sans`)**: `"Nunito", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — renders live-measured `700–800` weight uppercase button labels (`0.05em` letter-spacing) and crisp `15px–18px` quiz word tiles.
- **Tabular Game Metrics (`--duo-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for XP bars, streaks, hearts, gems, and league standings.
- **Chunky Rounded Iconography (`DuoIcon`, `2.25px` stroke)**: Thin `1.25px` hairline icons collapse visually beside `2px` card borders and `4px` button lips. Wrapping `lucide-react` at `2.25px–2.4px` stroke width plus six clean-room geometric gamified emblems (`flame`, `heart`, `gem`, `crown`, `chest`, `spark-bird`) builds instant toy-like recognition with zero copyrighted mascots.

---

## 4. Glossy Progress Sheen & Bouncy Motion Choreography

- **Glossy Sheen XP Bar (`.duo-progress-fill::after`)**: Every lesson progress bar and daily quest meter uses a `16px` rounded pill track (`--duo-border`) with a rounded fill bar topped by a crisp translucent inner white highlight stripe (`top: 3px; height: 4px; background: rgba(255,255,255,0.32)`).
- **Motion Physics**:
  - `85ms cubic-bezier(0.2, 0, 0, 1)` — Mechanical 4px button depression (`border-bottom-width: 0px; transform: translateY(4px)`).
  - `180ms cubic-bezier(0.34, 1.56, 0.64, 1)` — Word tile selection hop between bank and answer tray.
  - `320ms ease-in-out` (`duo-shake`) — Brief horizontal wobble on missed answer without harsh flashing.
  - `420ms cubic-bezier(0.34, 1.56, 0.64, 1)` (`duo-pop` / `duo-drawer-up`) — Celebratory checkmark bounce, XP progress gain, and bottom feedback drawer reveal.
- **Restraint & Accessibility**: Honor `prefers-reduced-motion: reduce`; keep quiz prompts, settings controls, and leaderboard rows completely stationary.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** replace the signature `4px` solid bottom lip with blurry gray CSS `box-shadow` drop shadows — flat 3D extrusion is Duolingo's entire physical identity.
- **DO NOT** use pure `#000000` black in Dark Mode — always use authentic Duolingo Slate-Teal (`#131f24` canvas / `#202f36` surface / `#37464f` border).
- **DO NOT** put low-contrast white text onto bright Bee Yellow (`#ffc800`) buttons — pair gold buttons with deep warm espresso ink (`#4a3100`).
- **DO NOT** include copyrighted Duolingo owl illustrations or trademarked mascot characters — use the clean-room geometric Songbird/Sparkle crest (`DuoSparkMark`) instead.

---

## 6. Component Anatomy & Gamified Scene Blueprints

- **3D Tactile Button Contract**:
  - Rest: `border-radius: 12px`, `border-bottom: 4px solid <lip>`, `font-weight: 800`, `text-transform: uppercase`, `letter-spacing: 0.05em`.
  - Hover: Subtle luminance lift without introducing blurred drop shadows.
  - Active: `border-bottom-width: 0px`, `transform: translateY(4px)`, `margin-bottom: 4px` so adjacent content never jumps.
  - Disabled: Flat neutral `#e5e5e5` (light) / `#37464f` (dark) with zero lip extrusion.
- **Gamified Progression Components**:
  - **Top HUD Counters**: Flame Streak (`#ff9600`), Gems (`#1cb0f6`), and Hearts (`#ff4b4b`) rendered in `tabular-nums`.
  - **S-Curve Lesson Path**: Circular extruded lesson nodes alternating horizontal offset across unit color banners (Feather Green Unit 1, Beetle Purple Unit 2, Bee Yellow mastery chests).
  - **Interactive Word-Tile Bank**: Tactile `2px` bordered tiles with `4px` bottom lips that hop smoothly between bank and answer tray, checked by a bottom celebratory green or corrective red drawer.
- **Four Reference Scenes**:
  - `examples/landing.tsx`: Playful Minimalism hero with 30-second interactive warm-up quest and language course switcher.
  - `examples/workspace.tsx`: Winding S-curve lesson path, Daily Quests sidebar, and Sapphire League leaderboard.
  - `examples/content-or-chat.tsx`: Playable word-tile quiz with glossy XP progress bar, heart lives, and instant feedback banner.
  - `examples/auth-and-settings.tsx`: Multi-step onboarding funnel (language -> daily goal -> placement -> profile) and sound/streak toggles.
