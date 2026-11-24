# PostHog Lemon UI & Technical Paper — Executable AI Skill (`posthog`)

Use this skill when building developer analytics, product funnels, feature flag consoles, session replay inspectors, or candid engineering docs aligned with **PostHog Lemon UI** (warm `#eeefe9` canvas, `#1d4aff` / `#f54e00` / `#f9bd2b` primary triad, `2px` bottom-shadow tactile buttons, OS-window tabs).

> **Mode Provenance**: Light Mode (`official` — Lemon UI `#eeefe9` warm canvas) & Dark Mode (`official` — PostHog 3000 `#151515` / `#1d1f27`). **Source Surface**: `product-app`.

---

## Step 1: Mandatory Read-First Protocol

Before generating or modifying any PostHog-style UI, read these two files in order:

1. `DESIGN.md` — Lemon UI warm canvas (`#eeefe9`), official primary triad (`#1d4aff` Blue / `#f54e00` Orange / `#f9bd2b` Yellow), the **strict Orange ≠ Error redline**, `2px` bottom-shadow physics, and `Fredoka` + `IBM Plex Sans` + `JetBrains Mono` typography.
2. `tokens.css` — All `--phg-*` variables for `:root` and `.dark`, `.phg-tactile-btn`, `.phg-paper-grid`, `.phg-spinner`, `.phg-skeleton`, `.phg-tabular`, and reduced-motion guards.

---

## Step 2: Progressive Few-Shot Lookup

| Target UI                                                                       | Reference File                   | Reusable Primitives & Patterns                                                                                                                                                                                               |
| :------------------------------------------------------------------------------ | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tactile `2px` buttons, OS window frames, loading/skeleton states, motion tracks | `primitives.tsx`                 | `<HogStackMark />`, `<PostHogButton variant="paper \| yellow \| orange \| danger \| dark \| ghost" loading>`, `<PostHogWindow tabs={...}>`, `<PostHogBadge>`, `<PostHogSwitch>`, `<PostHogSpinner />`, `<PostHogSkeleton />` |
| Developer platform landing & transparent pricing                                | `examples/landing.tsx`           | Tabbed **Product OS Desktop Window** (`Funnels / Replay / Flags / SQL`), candid engineering headline, interactive monthly event cost estimator                                                                               |
| Product analytics workspace                                                     | `examples/workspace.tsx`         | Live **Product Funnel Chart** (`#1d4aff` lead bar), interactive **Feature Flag Rollout** switches + percentage sliders, playable **Session Replay Event Timeline**                                                           |
| Candid engineering docs & SQL console                                           | `examples/content-or-chat.tsx`   | OS-window 2-pane technical handbook with honest tradeoff callouts, multi-SDK snippet tabs, runnable **Live HogQL Query Console**                                                                                             |
| Telemetry privacy config & validated auth                                       | `examples/auth-and-settings.tsx` | Interactive session masking & EU residency toggles dynamically updating live JSON SDK config, project key rotation, validated developer sign-in (`aria-invalid` + `role="alert"` in `--phg-red` + `loading`)                 |

---

## Step 3: Non-Negotiable Execution Guardrails

1. **Enforce Official Lemon UI Canvas & Primary Triad**:
   - Light Mode canvas MUST be `var(--phg-bg)` (`#eeefe9`), OS window bar `var(--phg-bg-chrome)` (`#e5e7e0`), active window card `var(--phg-bg-card)` (`#fdfdf8`).
   - Primary triad is **PostHog Blue `var(--phg-blue)` (`#1d4aff`)**, **PostHog Orange `var(--phg-orange)` (`#f54e00` / `#c93f00` AA button)**, and **PostHog Yellow `var(--phg-yellow)` (`#f9bd2b` + `#151515` ink)**.
2. **NEVER Use `#f54e00` Orange as Error / Alert / Exception**:
   - Official PostHog brand redline: `#f54e00` is strictly brand accent, links, and brand CTAs.
   - Validation errors, `$exception` badges, and destructive actions MUST use `var(--phg-red)` / `tone="red"` / `variant="danger"`.
3. **Preserve `2px` Tactile Mechanical Press & Rounded Display Parity**:
   - Every tactile button uses `.phg-tactile-btn` (`box-shadow: 0 2px 0 <lip>`, depressing `translateY(2px)` on click).
   - Headings use `var(--phg-font-display)` (`Fredoka` / `Nunito` rounded warmth); body UI uses `var(--phg-font-sans)` (`IBM Plex Sans`); queries/keys use `var(--phg-font-mono)` (`JetBrains Mono`) + `.phg-tabular`.
4. **Ship Complete Boundary States & Zero Fourth-Wall Copy**:
   - Provide `loading` (`<PostHogSpinner />` / `<PostHogSkeleton />`), form `error` (`aria-invalid` + `role="alert"` in `--phg-red`), and `focus-visible` outlines on every interactive control.
   - Keep all end-user copy authentic developer analytics language; never mention hex codes, CSS variables, or WCAG ratios in product examples.

---

## Step 4: Self-Verification Checklist Before Output

- [ ] Does Light Mode use `#eeefe9` Lemon UI canvas + `#fdfdf8` OS window cards, and Dark Mode `#151515` / `#1d1f27` with zero unintended `bg-white` leaks?
- [ ] Is PostHog Blue `#1d4aff` used instead of `#1490e8`?
- [ ] Are all errors, `$exception` badges, and destructive buttons using `--phg-red` (zero `#f54e00` orange-as-error violations)?
- [ ] Are `loading`, `error` (`aria-invalid` + `role="alert"`), and `focus-visible` states wired cleanly?
- [ ] Zero proprietary PostHog hedgehog mascot SVGs or binary fonts?
