# Apple Tri-Register & Liquid Glass — AI Coding Skill (`apple`)

Use this skill when building interfaces grounded in **Apple's three real design registers**: `apple.com` product showcase, `apps.apple.com` official web app craft, and **Apple HIG Liquid Glass** (with real Snell's Law SVG refraction + graceful CSS fallback).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Tri-register separation (`apple.com` vs `apps.apple.com` vs HIG Liquid Glass), Snell's Law convex lens displacement vs CSS fallback, measured `apps.apple.com` dark surfaces (`#151515 / #1f1f21 / #242426`), SF Symbols semantics, and Anti-Slop redlines.
2. `tokens.css` — All `--apple-*` showcase, grouped settings, and `--apple-store-*` App Store Web tokens, `.apple-lg-regular`, `.apple-lg-clear`, `.apple-protection-layer`, `.apple-get-translucent`, `.apple-get-tinted`, and live-measured Apple motion curves.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Snell's Law Liquid Glass engine, sliding glass pills, App Store pills, SF icons, motion lab | `primitives.tsx` | `<LiquidGlassSurface refraction="snell" chromaticAberration>` (real Canvas RG Snell displacement map + Safari/Firefox fallback), `<AppleGetButton>`, `<AppleIcon filled>`, 6 `<AppleSquircleGlyph>` tiles, 4-track Motion Lab |
| Product showcase hero, OS pill bar, draggable physical lens, solid Bento cards | `examples/landing.tsx` | `44px` frosted nav, dynamic OS 27 pill nav, flat `#0071e3` pills (zero shadow), draggable Snell's Law refraction lens, solid Bento cards |
| Official Apple Web App (`apps.apple.com` Today layout, sidebar, editorial cards, ranked lists) | `examples/workspace.tsx` | `260px` flat sidebar + `0.5px` keyline + solid blue SF icons + subtle neutral active pill, Today 2-card hero with `.apple-protection-layer` + translucent `Get` pills, dual-column ranked shelves with `.apple-get-tinted` |
| Media player, photo overlay, Control Center, spatial HUD | `examples/content-or-chat.tsx` | `clear` Liquid Glass over coastal/midnight artwork + `35%` bright-backdrop scrim, multi-track player, Focus & Control Center tiles |
| Settings screens, live accessibility optics, floating sign-in sheet | `examples/auth-and-settings.tsx` | Grouped inset rows (`#ffffff`/`#1c1c1e` on `#f5f5f7`/`#000`), live functional `Reduce Transparency` / `Reduce Motion` preview, `.apple-sheet-enter` sign-in sheet |

---

## Step 3: Non-Negotiable Apple Execution Rules

1. **Pick the right register — never mix them sloppily**:
   - *Web Apps (like `apps.apple.com`)*: Calm `260px` flat sidebar (`0.5px` keyline, solid blue symbols, neutral selected pill), `#151515` dark canvas / `#242426` opaque shelves, `.apple-protection-layer` over editorial card bottoms, and quiet `.apple-get-tinted` / `.apple-get-translucent` pills. No fake macOS traffic lights.
   - *Showcase (`apple.com`)*: `44px` nav, bold tight display type, flat `#0071e3` pills (zero shadow), solid Bento cards.
   - *Liquid Glass Chrome (HIG)*: Strictly floating toolbars, lenses, media HUDs, segmented capsules, and transient active thumbs — never on plain prose or stacked glass-on-glass.
2. **Real Snell's Law Refraction with Graceful Fallback**:
   - Pass `refraction="snell"` on hero lenses or floating glass chrome to generate a physical convex squircle SVG `feDisplacementMap` in Chromium while falling back cleanly to Apple's production CSS `backdrop-filter` in Safari and Firefox.
3. **Never spam solid `#0071e3` buttons on every list row**: use `.apple-get-tinted` inside solid shelves and `.apple-get-translucent` over photography.
4. **Calibrate SF Symbols (`AppleIcon`, `1.75px`)** and avoid Thin/Ultralight (`100`–`300`) font weights.
5. **Keep all assets clean-room**: zero proprietary Apple logos or trademarked app icons.
