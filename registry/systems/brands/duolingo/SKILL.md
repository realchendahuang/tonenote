# Duolingo Gamified System — AI Coding Skill (`duolingo`)

Use this skill when building habit-forming learning apps, gamified onboarding funnels, or playful interactive interfaces grounded in **Duolingo's "Playful Minimalism"** (`design.duolingo.com` and `duolingo.com`).

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Read `DESIGN.md` and `tokens.css` first. Always reference verified `--duo-*` variables:

| Role                          | CSS Token                                                      | Light Value                                   | Dark Value (Slate-Teal)              |
| :---------------------------- | :------------------------------------------------------------- | :-------------------------------------------- | :----------------------------------- |
| Canvas / Surface              | `--duo-bg` / `--duo-surface`                                   | `#ffffff` / `#ffffff`                         | `#131f24` / `#202f36`                |
| Borders (`2px` flat)          | `--duo-border` / `--duo-border-strong`                         | `#e5e5e5` / `#cecece`                         | `#37464f` / `#4a5d68`                |
| Primary & Muted Ink           | `--duo-ink` (Eel) / `--duo-ink-muted` (Wolf)                   | `#4b4b4b` / `#777777`                         | `#f1f7fb` / `#8ea5b2`                |
| Feather Green + Tree Frog Lip | `--duo-green` / `--duo-green-lip`                              | `#58cc02` / `#58a700`                         | `#58cc02` / `#58a700`                |
| Macaw Blue + Whale Lip        | `--duo-blue` / `--duo-blue-lip`                                | `#1cb0f6` / `#1899d6`                         | `#1cb0f6` / `#148bc4`                |
| Fox / Bee / Beetle / Cardinal | `--duo-orange` / `--duo-yellow` / `--duo-purple` / `--duo-red` | `#ff9600` / `#ffc800` / `#ce82ff` / `#ff4b4b` | Same vivid faces + dark soft banners |
| Accessible Ink Tokens         | `--duo-green-ink` / `--duo-blue-ink` / `--duo-red-ink`         | `#3b8200` / `#0f76ab` / `#c42323`             | `#93eb4a` / `#6bd0ff` / `#ff8a8a`    |
| Typography                    | `--duo-font-display` / `--duo-font-sans` / `--duo-font-mono`   | `Fredoka` / `Nunito` / `JetBrains Mono`       | Same (modern CJK sans fallback)      |

---

## Step 2: Progressive Few-Shot Lookup

| When the user asks you to build...                                                      | Reference file                   | Key patterns to adopt                                                                                                                                                                                                                                                          |
| :-------------------------------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reusable 3D push buttons, validated inputs, skeletons, cards, XP bars, toggles, emblems | `primitives.tsx`                 | `DuoButton` (`green`/`blue`/`orange`/`yellow`/`purple`/`red`/`outline` + `loading`), `DuoInput` (`error` + `aria-invalid`), `DuoSkeleton`, `DuoCard` (`2px` flat / `lifted` 4px lip), `DuoProgressBar` (glossy sheen), `DuoStatPill`, `DuoToggle`, `DuoIcon` (`2.25px` stroke) |
| Playful marketing hero, warm-up quest, course switcher                                  | `examples/landing.tsx`           | High-whitespace hero, interactive warm-up XP card, course picker strip, 3-pillar gamified benefits                                                                                                                                                                             |
| Winding S-curve lesson path, Daily Quests, League leaderboard                           | `examples/workspace.tsx`         | Unit banner, winding interactive circular `.duo-node` 3D skill path, top streak/gem/heart bar, Daily Quests & Sapphire League sidebar                                                                                                                                          |
| Interactive quiz, word-tile sentence builder, check feedback drawer                     | `examples/content-or-chat.tsx`   | Top glossy XP progress bar + heart counter, tappable 3D `.duo-tile` word bank, celebratory green / gentle corrective red bottom drawers                                                                                                                                        |
| Step-by-step gamified onboarding funnel & learner preferences                           | `examples/auth-and-settings.tsx` | Full-focus step-by-step funnel (Language → Daily Goal → Level / Mini Placement → Validated Profile with real `aria-invalid` error shake & `loading`) + Sound / Streak / League privacy settings                                                                                |

---

## Step 3: Component 7-State & Contrast Rules

1. **Default / Hover / Active**: Every primary control uses `.duo-btn` (`border-bottom-width: 4px`, `16px` radius, `800`-weight uppercase `0.05em` tracking). Pressing collapses `border-bottom-width: 0px` + `translateY(4px)` + `margin-bottom: 4px` in `85ms` with zero layout jump.
2. **Focus-Visible**: Crisp `2px` `--duo-blue` outline (`2px` offset) across buttons, inputs, tiles, and toggles.
3. **Disabled / Loading**: Disabled `.duo-btn` flattens cleanly onto `--duo-surface-muted`; pass `loading` to `DuoButton` (`aria-busy="true"` + inline spinner) and use `DuoSkeleton` for async quests or leaderboards.
4. **Error**: Set `aria-invalid="true"` on `DuoInput` (`2px solid var(--duo-red)` border + `role="alert"` message in `--duo-red-ink`) and trigger `.duo-shake` on invalid quiz or profile submit.
5. **Honest Contrast Policy**: Large bold uppercase `#ffffff` text on `#58cc02` (`2.16:1`) / `#1cb0f6` (`2.53:1`) matches official Duolingo's arcade identity; always pair bright Bee Yellow `#ffc800` with `#4a3100` (`7.7:1`) and use `--duo-*-ink` for normal-size text on surfaces (`>= 4.5:1`).

---

## Step 4: Concrete Do / Don't Patterns

```tsx
// DO: 4px solid bottom-lip 3D button, Slate-Teal dark mode, Tree Frog lip (#58a700), real form validation
<DuoCard lifted className="p-5">
  <DuoInput label="Email" error={emailError} value={email} onChange={...} />
  <DuoButton tone="green" loading={saving} className="w-full">
    Create Profile
  </DuoButton>
</DuoCard>

// DON'T: Blurry drop-shadow SaaS buttons, pure #000 dark mode, or white text on Bee Yellow
<div className="bg-black p-5 shadow-2xl">
  <button className="rounded-md bg-[#ffc800] text-white shadow-lg">Submit</button>
</div>
```

---

## Step 5: Host Migration Checklist

1. Import `tokens.css` once at root; verify `.dark` renders Duolingo Slate-Teal (`#131f24` / `#202f36` / `#37464f`), never pure `#000000`.
2. Replace generic cards and shadows with `2px solid var(--duo-border)` (`DuoCard`) and 4px solid bottom-lip `.duo-btn` / `.duo-tile` controls.
3. Keep `lucide-react` icons chunky (`strokeWidth={2.25}` via `DuoIcon`) and never copy copyrighted Duolingo owl artwork—use `DuoSparkMark` and `DuoEmblem`.
4. Respect `prefers-reduced-motion` and keep quiz reading prompts and settings rows stationary.
