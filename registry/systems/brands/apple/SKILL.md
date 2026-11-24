# Apple Tri-Register & Liquid Glass — Agent Execution Protocol (`apple`)

> **Use when**: Building iOS/macOS HIG interfaces, Apple-grade product showcases, App Store-style media catalogs, or **Liquid Glass** overlays with real Snell's Law refraction and cross-browser CSS fallbacks.
> **Mode provenance**: Both Light and Dark modes are official across Apple HIG, `apple.com`, and `apps.apple.com`.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Register / Role                        | CSS Variable                                     | Light (`:root`)                                     | Dark (`.dark`)                    |
| :------------------------------------- | :----------------------------------------------- | :-------------------------------------------------- | :-------------------------------- |
| **HIG System Blue**                    | `--apple-sys-blue` / `--apple-blue`              | `#007aff`                                           | `#0a84ff`                         |
| **HIG System Red / Orange**            | `--apple-red` / `--apple-orange`                 | `#ff3b30` / `#ff9500`                               | `#ff453a` / `#ff9f0a`             |
| **HIG Grouped BG / Card**              | `--apple-grouped-bg` / `--apple-grouped-card`    | `#f2f2f7` / `#ffffff`                               | `#000000` / `#1c1c1e`             |
| **`apple.com` Marketing Blue**         | `--apple-web-blue` / `--apple-web-blue-hover`    | `#0071e3` / `#0077ed`                               | `#0071e3` / `#0077ed`             |
| **App Store Canvas / Sidebar / Shelf** | `--apple-store-bg` / `-sidebar` / `-shelf`       | `#ffffff` / `#f5f5f7` / `#ffffff`                   | `#151515` / `#282828` / `#2b2b2b` |
| **Primary / Secondary Ink**            | `--apple-ink` / `--apple-ink-secondary`          | `#1d1d1f` / `#6e6e73`                               | `#f5f5f7` / `#98989d`             |
| **Focus Ring**                         | `--apple-focus-ring`                             | `rgba(0,122,255,0.55)`                              | `rgba(10,132,255,0.65)`           |
| **Concentric Radii**                   | `--apple-radius-sm` / `-md` / `-lg` / `-xl`      | `10px` / `14px` / `20px` / `26px`                   | Same                              |
| **Motion Primitives**                  | `--apple-ease-standard` / `--apple-spring-fluid` | `cubic-bezier(0.28,0.11,0.32,1)` / 18-pt `linear()` | Same                              |

---

## 2. Reusable Primitives & Reference Scenes

- **Core primitives (`primitives.tsx`)**: `<LiquidGlassSurface>` (`regular | clear`, `refraction="css" | "snell"`, `dimScrim`, `chromaticAberration`), `<ApplePillButton>` (`blue | web-blue | outline-blue | glass | monochrome`, supports `loading`), `<AppleGetButton>` (`tinted | translucent | blue`), `<AppleTextField>` (with `error` & `aria-invalid`), `<AppleSpinner>`, `<AppleSkeleton>`, `<LiquidGlassToggle>`, `<LiquidGlassSlider>`, `<LiquidGlassSegmentedControl>`, `<AppleIcon>`, `<AppleSquircleGlyph>`, `<AppleApertureMark>`.
- **Reference compositions**:
  - Product Showcase (`apple.com`): `examples/landing.tsx` (`44px` frosted global bar, `--apple-web-blue` CTAs, draggable Snell lens, opaque Bento cards).
  - App Store Web (`apps.apple.com`): `examples/workspace.tsx` (`260px` sidebar `#282828` dark, `#2b2b2b` shelves, `.apple-protection-layer`, `.apple-get-tinted`).
  - Media & Control Center: `examples/content-or-chat.tsx` (`clear` Liquid Glass + `dimScrim`, playback & Control Center tiles).
  - HIG Settings & Sign-In Sheet: `examples/auth-and-settings.tsx` (`#f2f2f7` / `#1c1c1e` grouped rows, accessibility optics toggles, validated glass sign-in sheet).

---

## 3. Interaction & Boundary State Rules

1. **Choose the Exact Color Register**: Use `--apple-web-blue` (`#0071e3`) for `apple.com` marketing hero pills; use `--apple-blue` / `--apple-sys-blue` (`#007aff` light / `#0a84ff` dark) for OS toggles, sidebar icons, active tabs, and sheet buttons.
2. **Liquid Glass Restraint**: Reserve `<LiquidGlassSurface>` strictly for floating navigation chrome, lenses, segmented controls, media HUDs, and transient modal sheets—keep primary reading lists and grouped Settings cards opaque. Always enable `dimScrim` when placing `variant="clear"` over bright daylight imagery.
3. **Loading, Error & Focus States**: Use `<ApplePillButton loading>` (embedded `<AppleSpinner>`) and `<AppleSkeleton>` for async states; render `<AppleTextField error="..." />` (`--apple-red` border + inline hint + `aria-invalid`) on invalid submission; keep `.apple-focus` rings visible on keyboard traversal.
4. **Reduced Motion**: All `.apple-pill-motion`, `.apple-segmented-thumb`, `.apple-sheet-enter`, `.apple-spinner`, and `.apple-skeleton` animations honor `@media (prefers-reduced-motion: reduce)`.

---

## 4. Do / Don't Anti-Examples

### 1) HIG System Colors vs. Marketing Accents

```tsx
// DON'T: use apple.com marketing #0071e3 or #f5f5f7 for iOS grouped Settings
<div className="bg-[#f5f5f7]"><button className="bg-[#0071e3]">Save</button></div>

// DO: use HIG grouped surfaces (--apple-grouped-bg #f2f2f7) & HIG systemBlue (--apple-blue #007aff/#0a84ff)
<div style={{ backgroundColor: "var(--apple-grouped-bg)" }}>
  <ApplePillButton variant="blue">Save</ApplePillButton>
</div>
```

### 2) Liquid Glass Placement

```tsx
// DON'T: wrap standard scrollable content rows in blurred Liquid Glass or stack glass on glass
<LiquidGlassSurface variant="clear">
  <ul className="divide-y">{/* scrolling settings rows */}</ul>
</LiquidGlassSurface>

// DO: keep content layers solid (--apple-grouped-card) and float glass only on chrome/sheets
<div style={{ backgroundColor: "var(--apple-grouped-card)" }} className="rounded-[18px] border">
  <ul className="divide-y">{/* scrolling settings rows */}</ul>
</div>
```

### 3) App Store Ranked Shelf Actions

```tsx
// DON'T: spam heavy solid blue buttons on every list item
{
  apps.map((app) => <ApplePillButton variant="blue">Get</ApplePillButton>);
}

// DO: use quiet tinted pills inside solid shelves and translucent pills over artwork
{
  apps.map((app) => <AppleGetButton variant="tinted">Get</AppleGetButton>);
}
```

---

## 5. Host Project Adoption Checklist

- [ ] Load `Inter`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` (system `-apple-system` / `SF Pro` activates automatically on Apple OS).
- [ ] Import `tokens.css` once globally (do not add duplicate `@import` rules inside CSS files).
- [ ] Verify Dark Mode surfaces align cleanly: HIG Settings `#000000`/`#1c1c1e`, App Store `#151515`/`#282828`/`#2b2b2b`, zero hardcoded `bg-white` leaks.
- [ ] Verify `refraction="snell"` falls back gracefully to CSS `backdrop-filter` in Safari/Firefox and respects `Reduce Transparency` / `Reduce Motion`.
- [ ] Verify empty or malformed sign-in input blocks submission and displays an inline `--apple-red` error message.
