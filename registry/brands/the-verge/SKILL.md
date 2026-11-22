# The Verge Avant-Garde Tech Media — AI Coding Skill (`the-verge`)

Use this skill when building **high-voltage editorial tech media, live newsroom feeds, hardware review scorecards, and bold dark-first publishing platforms**: `#131313` dark canvas + `#ffffff` crisp Light Mode, Electric **Acid Mint (`#3cffd0`)**, **Ultraviolet (`#5200ff`)**, and **Hot Magenta (`#e5127d`)** diagonal slash accents, ultra-condensed display type (`Oswald` / `Barlow Condensed`), vertical **Live Story Stream** rails, and interactive `X.X / 10` **Hardware Review Scorecards**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Editorial zine-meets-console philosophy, WCAG AA calibrated dual-polarity color rules (`#0a1a16` on mint fills, `#006b52` mint ink in Light Mode, `#b088ff` UV ink in Dark Mode), four-tier typography ladder, and broadcast-cut motion discipline.
2. `tokens.css` — Scoped `--vrg-*` tokens (`:root` crisp Light Mode + `.dark` `#131313` Dark Newsroom), diagonal neon slash utilities (`.vrg-slash-stripe`, `.vrg-slash-ribbon`), editorial font helpers (`.vrg-display`, `.vrg-editorial`, `.vrg-mono`), and `@keyframes vrg-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Scorecard Lab, Story Stream rail, slash dividers, buttons & cut-motion lab | `primitives.tsx` | `<VrgShell>`, `<VrgSectionHeader>`, `<VrgSlashBadge>`, `<VrgButton>`, `<VrgScorecard>`, `<VrgStoryStream>`, `<VrgEditorialPlate>`, Cut Motion Lab |
| Tech media frontpage with breaking ticker & live feed | `examples/landing.tsx` | Asymmetric condensed cover + vertical Story Stream rail with beat filters, interactive Quick Post bookmarking, and Reviews Scorecard strip |
| Editorial CMS / hardware review scoring workbench | `examples/workspace.tsx` | Multi-device Scorecard Builder with live sub-score sliders computing Verge half-point `X.X / 10` scores + live Quick Post stream publisher |
| Long-form hardware review article & reader discussion | `examples/content-or-chat.tsx` | Monumental condensed header, Newsreader feature prose, neon pull-quote rail, embedded `8.5 / 10` Scorecard, and interactive Coral-style comment stream |
| Subscriber membership pass & newsroom feed settings | `examples/auth-and-settings.tsx` | All-Access tier sign-in card, beat alert toggles, digest cadence selector, and live personalized stream header preview |

---

## Step 3: Non-Negotiable Execution Rules

1. **Respect Calibrated Neon Contrast Tokens**: Never place `#3cffd0` text on white or `#5200ff` text on `#131313`. Always use `var(--vrg-mint-text)`, `var(--vrg-uv-text)`, and `var(--vrg-magenta-text)` for colored copy, and `var(--vrg-mint-ink)` (`#0a1a16`) on Acid Mint fills.
2. **Use the Diagonal Slash Syntax**: Pair condensed uppercase section headers with `/` decks (`REVIEWS / TESTED IN OUR LAB`) and crown key modules with `.vrg-slash-ribbon`.
3. **Protect 390px Mobile Zero Overflow**: Apply `min-w-0` to every grid child and `inline-flex items-center gap-1.5` to every icon+text badge or button.
4. **Zero Legacy Songti on CJK**: Keep `--vrg-font-editorial` falling back to `"PingFang SC", "Noto Sans SC", sans-serif` for Chinese characters.
5. **Restrained Broadcast Motion**: Stick to `--vrg-ease-cut` (`110ms`–`220ms`) and avoid bouncy springs or soft SaaS drop shadows.
