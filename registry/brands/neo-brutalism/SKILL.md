# Neo-Brutalism / Raw High-Contrast — AI Coding Skill (`neo-brutalism`)

Use this skill when building loud indie creator platforms, launch Kanbans, zine editorial communities, or bold high-contrast web apps grounded in **Neo-Brutalism**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Thick `2px–3px` ink borders, zero-blur offset shadow hierarchy, newsprint `#fffdf5` / comic charcoal `#141413` substrates, `#111111` ink-on-pop contrast rule, and Anti-Slop redlines.
2. `tokens.css` — All `--brt-*` color/shadow/font tokens, `.brt-pressable*` mechanical press-into-shadow classes, `.brt-dot-grid`, `.brt-stripes`, and prefixed `@keyframes brt-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Hard-shadow buttons, cards, sticker badges, chunky switches, motion & shadow labs | `primitives.tsx` | `<BrtButton>`, `<BrtCard>`, `<BrtStickerTag>`, `<BrtInput>`, `<BrtSwitch>`, `<BrtProgressBar>`, `<BrtIcon>` (`2.25px`), 6 `<BrtSticker>` stamps, Shadow-Offset Tester (`2px/4px/8px`), Step/Snap Motion Lab |
| Creator manifesto hero, marquee ticker, bold pricing tiers | `examples/landing.tsx` | Thick-bordered navbar, `overflow-hidden` linear marquee ticker, oversized `Syne` + `Noto Sans SC` manifesto hero, interactive creator earnings widget, Acid Yellow featured pricing card |
| Launch Kanban workspace, priority tags, progress bar | `examples/workspace.tsx` | Bold striped sprint progress bar, clickable color filter chips, 3-column Kanban cards with clickable priority cycling (`P0/P1/P2`) and real column-to-column card movement, quick-add form |
| Zine editorial feature, upvote stamps, community reactions & replies | `examples/content-or-chat.tsx` | Issue-stamped zine feature article, Acid Yellow pull quote, clickable upvote stamps & sticker reaction bar, live comment composer with tag picker |
| High-contrast sign-in, bold plan selector, invoice ledger | `examples/auth-and-settings.tsx` | Thick-bordered auth panel with yellow focus highlight, interactive plan cards, PAID Mint Lime stamped invoice list, mechanical rocker switches |

---

## Step 3: Non-Negotiable Neo-Brutalist Execution Rules

1. **Zero blur on every shadow**: Strictly `Xpx Ypx 0 var(--brt-border-ink)` — never soft diffused drop shadows.
2. **Genuine mechanical press physics**: Interactive buttons and clickable cards MUST translate directly into their offset shadow (`translate(2px,2px)` hover, `translate(4px,4px)` + `0 0 0` shadow on active).
3. **Protect readability on pop colors**: Always render `--brt-on-pop` (`#111111`) ink on Acid Yellow, Electric Cyan, Mint Lime, Hot Coral, and Royal Violet in BOTH Light and Dark modes.
4. **Anchor 65%+ in newsprint/charcoal**: Let cream `#fffdf5` (Light) and charcoal `#141413` (Dark) breathe so vivid blocks punch cleanly without visual clutter.
5. **Zero horizontal bleed & zero Songti**: Keep marquees and tilted stickers safely clipped inside containers (`0px` overflow at `390px`), and use `Syne` + `Space Grotesk` + `Noto Sans SC` + `JetBrains Mono`.
