# Duolingo Gamified System — AI Coding Skill (`duolingo`)

Use this skill when building energetic, habit-forming learning or productivity interfaces grounded in **Duolingo's "Playful Minimalism"** — pairing crisp high-whitespace canvases (`#ffffff` light / `#131f24` Slate-Teal dark) with **4px Bottom-Lip 3D Push Buttons**, vibrant animal-named color tokens, glossy-sheen XP progress bars, winding lesson paths, and instant celebratory/corrective feedback drawers.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — 4px bottom-lip 3D push mechanics, animal-named gamification palette (`#58cc02`, `#1cb0f6`, `#ff9600`, `#ffc800`, `#ce82ff`, `#ff4b4b`), authentic Slate-Teal Dark Mode (`#131f24` / `#202f36`), rounded typography, and Anti-Slop redlines.
2. `tokens.css` — All `--duo-*` light & dark tokens, `.duo-btn` 4px physical depression (zero layout shift), `.duo-tile`, `.duo-node` 6px dome lip, `.duo-progress-fill` glossy sheen stripe, and prefixed keyframes (`duo-pop`, `duo-drawer-up`, `duo-shake`, `duo-bob`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 4px 3D buttons, glossy XP bars, gamified badges, 2.25px icons, motion lab | `primitives.tsx` | `<DuoButton>` (`green`/`blue`/`orange`/`yellow`/`purple`/`red`/`outline`), `<DuoProgressBar>` (glossy sheen), `<DuoStatPill>`, `<DuoIcon>` (`2.25px`), `<DuoSparkMark>`, `<DuoEmblem>`, interactive **4px Lip Button & Motion Lab** |
| Gamified learning hero, 3D button showcase, language switcher, quick warm-up | `examples/landing.tsx` | Crisp white/slate-teal nav, clean-room `<DuoSparkMark>` crest, interactive live 3D push-button demo strip, course flag pills, 3 gamification pillar cards |
| Winding lesson path, daily quests, league leaderboard workspace | `examples/workspace.tsx` | Left nav rail, top streak/gem/heart status bar, Unit Banner (`#58cc02` / `#ce82ff`), interactive S-curve winding `<DuoPathNode>` nodes (`6px` lip), Daily Quests sheen bars, Sapphire League standings |
| Playable quiz, word-tile sentence builder, green/red feedback drawer | `examples/content-or-chat.tsx` | Top glossy progress bar + live heart lives, clickable 3D word-tile bank (`duo-tile`) that snaps into the answer tray, instant Check button revealing green celebratory or red gentle correction drawer |
| Daily goal picker, sound & reminder switches, friendly onboarding | `examples/auth-and-settings.tsx` | 4 selectable daily goal intensity cards (Casual to Intense), tactile reminder & sound-effect switches, Streak Freeze status, and low-friction onboarding profile card |

---

## Step 3: Non-Negotiable Duolingo Execution Rules

1. **Always Use Physical 4px Bottom-Lip Buttons (Never Blurry Shadows)**: Construct primary & secondary interactive buttons with `border-bottom: 4px solid <darker-lip>` and depress them on `:active` via `border-bottom-width: 0px; transform: translateY(4px); margin-bottom: 4px;`.
2. **Use Authentic Slate-Teal Dark Mode (`#131f24` / `#202f36`)**: Never drop to stark `#000000` black in `.dark` — use `--duo-bg` (`#131f24`), `--duo-surface` (`#202f36`), and `2px` `--duo-border` (`#37464f`).
3. **Preserve Glossy Sheen on Progress Bars**: Keep lesson and quest bars chunky (`14px–16px` tall) with the signature translucent upper highlight bar (`.duo-progress-fill::after`).
4. **Calibrate Contrast on Gold/Yellow Buttons**: Pair `#ffc800` Bee Yellow buttons with deep espresso ink (`#4a3100`), never pale white text.
5. **Strict Clean-Room Craft**: Use `Fredoka` / `Nunito` + `Noto Sans SC` (zero Songti on CJK) and original geometric `<DuoSparkMark>` / `<DuoEmblem>` art — zero copyrighted Duolingo owl logos.
