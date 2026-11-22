# PostHog Playful Dev Analytics — AI Coding Skill (`posthog`)

Use this skill when building developer analytics, product funnels, feature flag consoles, session replay inspectors, or candid engineering documentation grounded in **PostHog's live design language**: Warm Technical Paper (`#f3f4ef` / `#e5e7e0`) in Light Mode, calibrated `#151515` / `#1d1f27` Dark Mode, signature **Tactile `2px` Bottom-Shadow Bordered Buttons**, playful OS-window tab bars, and Signal Orange (`#f54e00` / `#c93f00`) + Blueprint Yellow (`#f9bd2b`).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Warm Technical Paper polarity, WCAG AA contrast rules for Blueprint Yellow (`#151515` ink = `10.7:1`) and Signal Orange (`#c93f00` button + `#ffffff` ink = `5.01:1`), tactile `2px` button physics, OS-window tab rules, and anti-slop redlines.
2. `tokens.css` — All `--phg-*` tokens, `.phg-tactile-btn` press collapse, `.phg-paper-grid`, `.phg-tabular`, and reduced-motion rules.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Tactile `2px` buttons, OS window frames, data swatches, motion tracks | `primitives.tsx` | `<PostHogButton variant="paper \| yellow \| orange \| dark \| ghost">`, `<PostHogWindow tabs={...}>`, `<PostHogBadge>`, `<PostHogSwitch>`, interactive 2px press depth lab |
| Developer platform landing & transparent pricing | `examples/landing.tsx` | Playful tabbed **Product OS Desktop Window** switching live views (`Funnels / Replay / Flags / SQL`), honest engineering headline, and interactive monthly event cost estimator |
| Product analytics workspace | `examples/workspace.tsx` | Live **Product Funnel Chart** with cohort/date filters, interactive **Feature Flag Rollout** switches + percentage sliders, and playable **Session Replay Event Timeline** |
| Candid engineering docs & SQL console | `examples/content-or-chat.tsx` | OS-window 2-pane technical handbook with honest tradeoff callouts, multi-SDK snippet tabs, and runnable **Live HogQL Query Console** with tabular ClickHouse results |
| Telemetry privacy config & developer auth | `examples/auth-and-settings.tsx` | Interactive session masking & EU residency toggles dynamically updating live JSON SDK config, project API key rotation, and OS-window GitHub/Passkey sign-in |

---

## Step 3: Non-Negotiable PostHog Execution Rules

1. **Keep Light Mode Warm Paper (`#f3f4ef` / `#e5e7e0`), Never Sterile White**: Frame workspaces inside crisp `1px solid #bfbfb8` OS windows (`#fdfdf8` light / `#1d1f27` dark).
2. **Enforce Tactile `2px` Bottom-Shadow Buttons**: Use `.phg-tactile-btn` (`box-shadow: 0 2px 0 <lip>`, depressing `translateY(2px)` on click) instead of blurry drop shadows.
3. **Protect Yellow & Orange Contrast**: Always render `#151515` ink on Blueprint Yellow (`#f9bd2b`), `#ffffff` ink on `#c93f00` solid orange buttons (`5.01:1`), and `#b53800` for orange text on warm paper (`5.3:1`).
4. **Stay Clean-Room & Responsive**: Use `HogStackMark` (zero PostHog hedgehog mascots), enforce `min-w-0` on every grid child, `inline-flex items-center gap-1.5` on every icon+text badge/button, and `.phg-tabular` on all analytics numbers.
