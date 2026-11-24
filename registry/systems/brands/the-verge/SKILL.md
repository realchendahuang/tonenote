# The Verge 2022+ Tech Media — Executable AI Skill (`the-verge`)

Use this skill when building high-voltage editorial tech media, live Story Stream feeds, hardware review scorecards, buying guide comparison tables, and reader newsletter/subscription centers aligned with **The Verge 2022+** (`#131313` / `#ffffff` polarity, `#5200ff` / `#3cffd0` / `#ffea00` / `#e5127d` solid color blocks).

> **Mode Provenance**: Dark Mode (`official`, default — `#131313` newsroom) & Light Mode (`official` — crisp `#ffffff` editorial paper). **Source Surface**: `editorial`.

---

## Step 1: Mandatory Read-First Protocol

Before generating or modifying any The Verge-style UI, read these two files in order:

1. `DESIGN.md` — 2022+ solid color-block language (`#5200ff` Ultraviolet, `#3cffd0` Acid Mint, `#ffea00` Verge Yellow, `#e5127d` Hot Magenta), WCAG AA dual-polarity text calibration, four-tier typography ladder, and anti-slop redlines (zero barber-pole diagonal stripes).
2. `tokens.css` — All `--vrg-*` tokens for `:root` and `.dark`, `.vrg-accent-rule`, `.vrg-display`, `.vrg-editorial`, `.vrg-mono`, `.vrg-spinner`, `.vrg-skeleton`, and broadcast-cut keyframes.

---

## Step 2: Progressive Few-Shot Lookup

| Target UI                                                                           | Reference File                   | Reusable Primitives & Patterns                                                                                                                                                                                                                  |
| :---------------------------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scorecard Lab, Story Stream rail, 4-color swatches, loading states & cut-motion lab | `primitives.tsx`                 | `<VrgShell>`, `<VrgSlashBar>`, `<VrgSectionHeader>`, `<VrgSlashBadge tone="mint\|uv\|yellow\|magenta\|neutral\|live">`, `<VrgButton loading>`, `<VrgSpinner />`, `<VrgSkeleton />`, `<VrgScorecard>`, `<VrgStoryStream>`, `<VrgEditorialPlate>` |
| Tech media frontpage with breaking ticker & live Story Stream                       | `examples/landing.tsx`           | Asymmetric condensed cover + vertical Story Stream rail with beat filters, Verge Yellow highlight callout, and Reviews Scorecard strip                                                                                                          |
| Hardware Review Scorecard & Buying Guide Comparison Index                           | `examples/workspace.tsx`         | Category/Editors' Choice filters, sortable 10-point hardware scorecard catalog, Verge Yellow Buying Guide spotlight, and head-to-head 2-device spec & verdict comparison table                                                                  |
| Long-form hardware review article & reader discussion                               | `examples/content-or-chat.tsx`   | Monumental condensed header, Newsreader feature prose, high-voltage pull-quote rail, embedded `8.5 / 10` Scorecard, and staff-joined comment stream                                                                                             |
| Reader Subscription Pass, Newsletters & Reading Preferences                         | `examples/auth-and-settings.tsx` | Full-width Annual/Monthly All-Access pass checkout with validated email (`aria-invalid` + `role="alert"` + `loading`), curated beat newsletter subscription grid, and reading typography/density controls                                       |

---

## Step 3: Non-Negotiable Execution Guardrails

1. **Use Solid Color Blocks & Crisp Rules — Never Barber-Pole Diagonal Stripes**:
   - Build emphasis with solid fills of `var(--vrg-uv)` (`#5200ff`), `var(--vrg-mint)` (`#3cffd0`), `var(--vrg-yellow)` (`#ffea00`), and `var(--vrg-magenta-solid)` (`#d10d70`) plus `1px`–`4px` horizontal/vertical rules.
   - Use sharp `0px`–`2px` borders on dense newsroom grids and scorecards, and `--vrg-radius-md` / `--vrg-radius-lg` (`8px`–`16px`) on featured solid color-block promo banners.
2. **Protect Dual-Polarity Neon Accessibility**:
   - On solid fills: `#0a1a16` (`--vrg-mint-ink`) on Acid Mint, `#131313` (`--vrg-yellow-ink`) on Verge Yellow, `#ffffff` on Ultraviolet & Hot Magenta.
   - For colored text: ALWAYS use `var(--vrg-mint-text)`, `var(--vrg-yellow-text)`, `var(--vrg-uv-text)`, and `var(--vrg-magenta-text)` — never raw `#3cffd0`/`#ffea00` on white or raw `#5200ff` on `#131313`.
3. **Preserve 4-Tier Editorial Typography & CJK Purity**:
   - `.vrg-display` for condensed headlines & scores, `var(--vrg-font-sans)` for decks/UI, `.vrg-editorial` for feature prose (Chinese cleanly falls back to `Noto Sans SC` with zero Songti), `.vrg-mono` for timestamps and specs.
4. **Ship Complete Boundary States & Authentic Reader Scenarios**:
   - Include `loading` (`<VrgSpinner />` / `<VrgSkeleton />`), form `error` (`aria-invalid` + `role="alert"`), and `focus-visible` outlines on every interactive element.
   - Build reader-facing newsroom experiences (Frontpage, Review Scorecard & Buying Guide, Deep Review, Subscriptions & Newsletters) with zero fourth-wall CSS/font/token copy.

---

## Step 4: Self-Verification Checklist Before Output

- [ ] Zero `repeating-linear-gradient` diagonal barber-pole stripes anywhere in CSS or JSX?
- [ ] Is Verge Yellow (`#ffea00` / `--vrg-yellow`) integrated with `#131313` ink (`16.4:1`) alongside `#5200ff`, `#3cffd0`, and `#e5127d`?
- [ ] Are Light Mode text accents calibrated via `--vrg-mint-text` (`#006b52`) and `--vrg-yellow-text` (`#7a6b00`)?
- [ ] Are `loading`, `error` (`aria-invalid` + `role="alert"`), and `focus-visible` states complete?
- [ ] Zero fourth-wall font/hex/token copy in reader-facing example scenes?
