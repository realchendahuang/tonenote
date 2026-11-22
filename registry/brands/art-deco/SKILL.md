# Art Deco Luxury / 1920s Geometric Grandeur — AI Coding Skill (`art-deco`)

Use this skill when building luxury hospitality ateliers, haute horlogerie showcases, private concierge workspaces, heritage monographs, or members-only salon experiences grounded in **1920s Art Deco architectural craft (`TN-BRAND-029`)**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Dark Default Chrysler Emerald (`#09221d`) + Midnight Onyx (`#0d0f12`) + Brushed Champagne Gold (`#d4af37`), Light Mode Ballroom Cream (`#f6f1e4`) + WCAG-calibrated Burnished Antique Gold (`#9a731c` / text `#7a580e`), stepped/chamfered geometry, and Anti-Slop redlines.
2. `tokens.css` — All `--dco-*` color/foil/typography tokens, `.dco-chamfer`, `.dco-gold-foil`, `.dco-fan-lattice`, `.dco-meta` (`0.22em`), and `@keyframes dco-curtain-reveal`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Stepped & chamfered frames, sunburst backdrops, gold foil vs matte tokens, 1.25px icons & curtain motion | `primitives.tsx` | `<DcoFrame variant="stepped" \| "chamfered" \| "arch">`, `<DcoSunburst>`, `<DcoDivider>`, `<DcoButton>`, `<DcoSwitch>`, `<DcoIcon>` (`1.25px`), 6 `<DcoEmblem>` architectural crests, Frame Library Inspector & Stately Curtain Motion Lab |
| Grand Hotel / Fine Watchmaking Atelier hero & salon showcase | `examples/landing.tsx` | Symmetrical centered `Cinzel` marquee headline over radial `<DcoSunburst>`, Gold Chamfered CTA buttons, interactive 3-wing Atelier Showcase with stately curtain-reveal transitions, triple stepped heritage pillars |
| Private Concierge & Gala Reservation Ledger workspace | `examples/workspace.tsx` | Gilded Suite Selector (Penthouse Chrysler / Emerald Conservatory / Observatory Suite), VIP Guest Tier selector (`Patron / Sovereign / Founder`), live confirmation itinerary ledger & bespoke request dispatch |
| Heritage Monograph & Vintage Cocktail / Tasting Menu | `examples/content-or-chat.tsx` | Symmetrical 1925 horological craft essay framed in double-line stepped moldings, interactive course-switched Tasting & Vintage Cocktail Menu (`Apéritif / Hors d'Œuvre / Digestif`) with table pairing dossier |
| Members-Only Salon Keycard Auth & Concierge Preferences | `examples/auth-and-settings.tsx` | Live interactive Brushed Gold / Chrysler Emerald Salon Keycard preview reacting to member name & suite input, private passcode sign-in, and diamond-detent concierge preference switches |

---

## Step 3: Non-Negotiable Art Deco Execution Rules

1. **Respect Both Light & Dark Gold Contrast**:
   - In Dark Mode (`defaultMode: "dark"`), pair `#d4af37` / `#e8c968` gold with `#0d0f12` Onyx, `#09221d` Emerald, and `#141b1a` Velvet Slate.
   - In Light Mode (`#f6f1e4` Ballroom Cream), NEVER use pale yellow gold for small text — ALWAYS use `--dco-gold-ink` (`#7a580e`, `5.8:1 AA+`) for small gold metadata/links, and lock `--dco-on-gold` (`#121413`) on brushed gold foil buttons.
2. **Use Authentic Architectural Geometry**: Frame major blocks with `<DcoFrame variant="stepped" | "chamfered" | "arch">`, separate sections with `<DcoDivider />` (`◆`), and keep primary CTAs `45°` chamfered (`.dco-chamfer-sm`) instead of generic soft pills.
3. **Symmetrical Poise & Wide Tracking**: Center major headings with `Cinzel` + `Plus Jakarta Sans` + `Noto Sans SC` (**zero Songti!**) and style uppercase captions at `letter-spacing: 0.22em`.
4. **Stately Curtain Motion**: Use `480ms cubic-bezier(0.25, 0.8, 0.25, 1)` for reveals — zero rubbery spring bounce.
5. **Overflow-Safe Precision**: Keep `<DcoSunburst />` clipped inside `overflow-hidden` containers and apply `min-w-0` on every grid child for strict `0px` horizontal overflow at `390px`.
