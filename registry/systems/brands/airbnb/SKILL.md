# Airbnb Hospitality System — AI Coding Skill (`airbnb`)

Use this skill when designing warm, trustworthy consumer travel, hospitality, booking, or marketplace interfaces aligned with **Airbnb's Design Language System (DLS)** and **2025 Summer Release** refinements — pure official gallery white (`#ffffff`; `.dark` `#121212` is a ToneNote extrapolation), surgical Rausch Coral (`#ff385c` & `--abb-rausch-gradient`), floating 3-Segment Search Pills, `2px` underline category rails, frameless `16px` listing cards, and transparent booking price breakdowns.

---

## 1. Mandatory Pre-Flight Reading

1. `DESIGN.md` — Photography-first gallery restraint, official Light vs extrapolated Dark mode provenance, 2025 Summer Release `16px`/`20px` geometry, `cubic-bezier(0.2, 0, 0, 1)` motion curve, `1.75px` iconography, edge states, and Anti-Slop redlines.
2. `tokens.css` — All `--abb-*` `:root` (official) and `.dark` (extrapolated) tokens, `.abb-search-pill`, `.abb-cta`, `.abb-cat-tab`, `.abb-floating-card`, `.abb-modal-sheet`, `.abb-heart-pop`, and `.abb-skeleton`.

---

## 2. Verified Token Quick-Reference Table

| Role              | Token / Class                                                | Light Mode (Official)                            | Dark Mode (Extrapolated)          | Rule                                               |
| :---------------- | :----------------------------------------------------------- | :----------------------------------------------- | :-------------------------------- | :------------------------------------------------- |
| Canvas & Surfaces | `--abb-bg` / `--abb-surface` / `--abb-surface-soft`          | `#ffffff` / `#ffffff` / `#f7f7f7`                | `#121212` / `#1e1e1e` / `#262626` | Note: consumer `airbnb.com` web is Light-only      |
| Ink Hierarchy     | `--abb-ink` / `--abb-ink-secondary` / `--abb-ink-muted`      | `#222222` / `#484848` / `#6a6a6a`                | `#f7f7f7` / `#d4d4d4` / `#b0b0b0` | Warm charcoal hierarchy, never pure `#000000`      |
| Borders & Radii   | `--abb-border` / `--abb-radius-card` / `--abb-radius-modal`  | `#dddddd` / `16px` / `20px`                      | `#2e2e2e` / `16px` / `20px`       | 2025 Summer Release soft card & modal corners      |
| Rausch Voltage    | `--abb-rausch` / `--abb-rausch-gradient`                     | `#ff385c` / `#e61e4d→#d70466`                    | `#ff385c` / `#ff385c→#d70466`     | Ration strictly to Search orb, Reserve CTA, hearts |
| Semantic Status   | `--abb-teal` / `--abb-error`                                 | `#008a05` / `#c13515`                            | `#2dd46a` / `#ff8c7a`             | Verified badges & `<AbbInput>` error alerts        |
| Typography        | `--abb-font-display` / `--abb-font-sans` / `--abb-font-mono` | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | Same                              | `tabular-nums` on rates, taxes, star averages      |
| Motion & Loading  | `--abb-ease-standard` / `.abb-heart-pop` / `.abb-skeleton`   | `cubic-bezier(0.2, 0, 0, 1)`                     | Same                              | Reserve spring overshoot strictly for heart save   |

---

## 3. Progressive Few-Shot Lookup

| When building...                                                                                      | Read first                       | Key patterns & primitives                                                                                                                                                                                                                    |
| :---------------------------------------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Search Pill anatomy, Heart-Pop, validated inputs, loading states, architectural artwork, booking card | `primitives.tsx`                 | `<AbbRoofMark>`, `<AbbIcon>` (`1.75px`), `<AbbStayArtwork>`, `<AbbButton>` (`primary` / `dark` / `outline` / `ghost` + `loading`), `<AbbInput>`, `<AbbSkeleton>`, `<AbbHeartButton>`, `<AbbBadge>`, `<AbbToggle>`, `<AbbPriceBreakdownCard>` |
| Stay discovery homepage, Homes/Experiences/Services bar, 3-segment Search Pill, `16px` listing grid   | `examples/landing.tsx`           | Icon-paired Homes/Experiences/Services nav, working Search Pill (`Where · Dates · Who`), `2px` underline category rail, frameless `16px` saveable stays, sticky price card                                                                   |
| Host availability calendar, dynamic nightly pricing & payout forecast                                 | `examples/workspace.tsx`         | Interactive 21-day host calendar, live rate slider, weekend smart-pricing toggle, projected payout gauge                                                                                                                                     |
| Guest-host messaging inbox, check-in guide drawer & sticky booking card                               | `examples/content-or-chat.tsx`   | Clean 2-pane trip thread with quick replies, expandable smart keypad & Wi-Fi guide, `<AbbPriceBreakdownCard>`                                                                                                                                |
| Account hub, transparent total-price/currency, accessibility prefs & click-triggered Sign-In modal    | `examples/auth-and-settings.tsx` | Identity trust verification, currency + total-price preview, step-free accessibility filters, click-triggered centered `.abb-modal-sheet` dialog with validated `<AbbInput>`                                                                 |

---

## 4. Seven-State Interaction & Edge-Case Rules

1. **Default**: Frameless `16px` imagery directly on `--abb-bg`; settings and calendars framed by `1px solid var(--abb-border)` (`.abb-hairline-card`).
2. **Hover**: Listing photography gently scales `1.03` (`.abb-media-zoom`, `380ms`); Search Pill elevates to `--abb-shadow-pill-hover` (`200ms`); category rail inks transition to `--abb-ink`.
3. **Active / Pressed**: `.abb-cta` and `<AbbButton>` scale cleanly to `0.97` (`150ms`) with zero bounce; `<AbbHeartButton>` fires `.abb-heart-pop` (`340ms`).
4. **Focus-Visible**: Every button, switch, category tab, and `<AbbInput>` applies a crisp `2px` `var(--abb-ink)` outline (`outline-offset: 2px`).
5. **Disabled**: `opacity: 0.45–0.55`, `cursor: not-allowed`, no hover brightness or scale transform.
6. **Loading**: `<AbbButton loading>` sets `aria-busy="true"`, disables click, and prepends a `Loader2` spinner; async card placeholders use `<AbbSkeleton>` (`.abb-skeleton`).
7. **Error**: `<AbbInput error="...">` switches border to `var(--abb-error)`, sets `aria-invalid="true"`, and renders a `role="alert"` inline message.

---

## 5. Concrete Do / Don't Code Snippets

### Do — Frameless `16px` Listing + Centered Validated Sign-In Modal

```tsx
<div role="dialog" aria-modal="true" className="abb-modal-sheet max-w-md p-6 space-y-4">
  <AbbInput
    label="Phone number or email"
    value={contact}
    onChange={(e) => setContact(e.target.value)}
    error={contactError}
  />
  <AbbButton variant="primary" size="lg" loading={submitting} type="submit" className="w-full">
    Continue
  </AbbButton>
</div>
```

### Don't — Boxed Shadow Cards or Coral-Flooded Headers

```tsx
// WRONG: Heavy drop shadows on resting listings, coral-flooded nav, and unvalidated auth submit
<header className="bg-[#ff385c] text-white">...</header>
<article className="rounded-md bg-gray-100 shadow-2xl border-2 p-4">...</article>
```

---

## 6. Host Migration Checklist

- [ ] Load `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` from Google Fonts (open-source stand-ins for Airbnb Cereal VF; zero binary fonts).
- [ ] Treat Light Mode (`:root`) as the official consumer experience; label `.dark` clearly as an extrapolated extension if exposed.
- [ ] Keep discovery listing cards frameless (`--abb-radius-card: 16px`, zero resting box shadows) and use `.abb-modal-sheet` (`20px`) for overlays.
- [ ] Keep `2px` bottom underlines (`.abb-cat-tab`) on horizontal category rails instead of filled pills.
- [ ] Validate all authentication and booking forms with `<AbbInput error=...>` (`aria-invalid` + `role="alert"`) and `<AbbButton loading>`.
