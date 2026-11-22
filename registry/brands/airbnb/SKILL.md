# Airbnb Hospitality System — AI Coding Skill (`airbnb`)

Use this skill when designing warm, trustworthy consumer travel, hospitality, booking, or marketplace interfaces grounded in **Airbnb's Design Language System (DLS)** — pure gallery canvases (`#ffffff` light / `#121212` obsidian dark), surgical Rausch Coral (`#ff385c` & `#e61e4d → #d70466` CTA gradient), floating 3-Segment Search Pills, `2px` underline category rails, frameless `12px` listing cards, and transparent booking price breakdowns.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Photography-first gallery restraint, frameless `12px` cards vs floating elevation hierarchy, live-measured `airbnb.com` palette & `cubic-bezier(0.2, 0, 0, 1)` motion curve, `1.75px` iconography, and Anti-Slop redlines.
2. `tokens.css` — All `--abb-*` `:root` and `.dark` tokens, `.abb-search-pill`, `.abb-cta` Rausch gradient button, `.abb-cat-tab` `2px` underline indicator, `.abb-floating-card`, and `.abb-heart-pop` micro-interaction.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Search Pill anatomy, Heart-Pop button, architectural artwork, booking card, elevation & motion lab | `primitives.tsx` | `<AbbRoofMark>`, `<AbbIcon>` (`1.75px`), `<AbbStayArtwork>` (6 editorial architectural SVG scenes), `<AbbButton>`, `<AbbHeartButton>`, `<AbbBadge>`, `<AbbPriceBreakdownCard>`, interactive **Search Pill, Heart-Pop & Elevation Lab** |
| Stay discovery homepage, working 3-segment Search Pill, category filter rail, saveable listing grid | `examples/landing.tsx` | Live 3-segment Search Pill (`Where · Dates · Guests` with `+`/`-` guest stepper + circular `#ff385c` Search orb), scrollable `2px` underline Category Filter Rail, total-price toggle, frameless `12px` listing grid with Superhost pills & heart saves |
| Host calendar, dynamic nightly rate pricing, occupancy earnings workspace | `examples/workspace.tsx` | Interactive monthly availability calendar where clicking nights updates nightly rates, weekend smart-pricing slider, occupancy gauge, and monthly projected payout breakdown |
| Guest-host messaging, check-in guide drawer, sticky reservation summary | `examples/content-or-chat.tsx` | Clean 2-pane guest-host chat thread with instant quick replies, interactive Self Check-In keypad code & Wi-Fi guide toggle, and sticky `<AbbPriceBreakdownCard>` |
| Clean modal auth, identity verification checklist, transparent fee preferences | `examples/auth-and-settings.tsx` | Stacked `1px` hairline Airbnb-style login/signup sheet with Rausch gradient Continue CTA, government ID & phone verification tracker, and "Display total before taxes" transparent pricing switches |

---

## Step 3: Non-Negotiable Airbnb Execution Rules

1. **Keep Listing Cards Frameless (`12px` Media, Zero Box Shadows)**: Let `rounded-[12px]` architectural media sit cleanly on `#ffffff` / `#121212` without card borders or resting shadows; reserve `0 6px 16px rgba(0,0,0,0.12)` for floating Search Pills, Booking Breakdown cards, and modals.
2. **Ration Rausch Coral (`#ff385c`) Strictly**: Use `#ff385c` and `--abb-rausch-gradient` only for primary conversion CTAs, the Search orb, active saved hearts, and subtle brand marks — keep navigation, tabs, and filters calm charcoal (`#222222` / `#f7f7f7`).
3. **Use `2px` Active Bottom Bars on Category Rails**: Never turn category rails into colorful pill buttons; follow `airbnb.com` with muted `1.75px` icons stepping to full ink + crisp `2px` bottom indicator.
4. **Use Live-Measured `cubic-bezier(0.2, 0, 0, 1)` Motion**: Apply warm ease-out deceleration everywhere, reserving spring overshoot (`abb-heart-pop`) solely for the wishlist heart toggle.
5. **Clean-Room & CJK-Safe**: Pair `Plus Jakarta Sans` / `Inter` + `Noto Sans SC` (zero Songti on CJK) and use `<AbbRoofMark>` + `<AbbStayArtwork>` (zero copyrighted Airbnb Bélo logos).
