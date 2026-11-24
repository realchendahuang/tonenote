# Y2K Chrome & Acid — AI Coding Skill (`y2k-chrome`)

Build **1998–2003 Millennium Metallic Avant-Garde & Acid Graphics** interfaces pairing multi-stop **Liquid Silver Chrome**, **Iridescent Holographic Foil**, high-voltage **Acid Lime**, and **Hyper Pink** across **Obsidian Dark (`.dark`)** and **Brushed-Silver Light (`:root`)**. Read `DESIGN.md` and `tokens.css` before composing UI.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Semantic Token                             | Light (`:root` Brushed Silver)          | Dark (`.dark` Obsidian)              | Surface / Pairing Role                            |
| :----------------------------------------- | :-------------------------------------- | :----------------------------------- | :------------------------------------------------ |
| `--y2k-bg`                                 | `#eceef3`                               | `#0a0b0f`                            | Root metallic grid canvas (`.y2k-root`)           |
| `--y2k-surface` / `--y2k-surface-elevated` | `#f7f8fb` / `#ffffff`                   | `#12151e` / `#1a1f2d`                | Metallic panel interior & elevated controls       |
| `--y2k-surface-recessed`                   | `#e2e6ef`                               | `#08090d`                            | Recessed disc bay & spec readout container        |
| `--y2k-ink` / `--y2k-ink-muted`            | `#0b0c10` / `#475266`                   | `#f4f7fb` / `#98a6bc`                | Primary copy & muted technical labels             |
| `--y2k-acid` / `--y2k-ink-on-acid`         | `#ccff00` / `#0b0c10`                   | `#ccff00` / `#0b0c10`                | Solid acid CTA/ticker fill & mandatory black ink  |
| `--y2k-acid-ink`                           | `#3c5900`                               | `#ccff00`                            | Inline acid text safe on each canvas polarity     |
| `--y2k-pink-deep` / `--y2k-ink-on-pink`    | `#c8156e` / `#ffffff`                   | `#c8156e` / `#ffffff`                | Solid AA hyper-pink CTA fill & white ink          |
| `--y2k-pink-ink`                           | `#b01060`                               | `#ff77be`                            | Inline hyper-pink callouts & highlights           |
| `--y2k-obsidian` / `--y2k-barcode-bg`      | `#0b0c10` / `#ffffff`                   | `#0b0c10` / `#eef2f7`                | Contrast bezel border & dark-safe barcode label   |
| `--y2k-plate-card-bg`                      | `rgba(255, 255, 255, 0.92)`             | `rgba(238, 242, 247, 0.94)`          | High-contrast label plaque over chrome/holo foil  |
| `--y2k-err` / `--y2k-err-bg`               | `#be123c` / `rgba(190,18,60,0.1)`       | `#fb7185` / `rgba(251,113,133,0.15)` | Form validation error border, copy & alert banner |
| `--y2k-font-display` / `--y2k-font-mono`   | `"Syne", ...` / `"JetBrains Mono", ...` | Same                                 | Wide display titles & tabular barcode/BPM serials |
| `--y2k-dur-snap` / `--y2k-dur-shimmer`     | `140ms` / `180ms`                       | Same                                 | Industrial button snap & specular metallic sweep  |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

- **Metallic Shells & Vector Emblems**: `<Y2kShell>`, `<Y2kChromeFrame material="chrome|holo|acid">`, `<Y2kChromeDisc>`, `<Y2kStarburstSvg>`, `<Y2kOrbitalSvg>`, `<Y2kBarcodeStrip>`, `<Y2kAcidTicker>`, `<Y2kMaterialToolbar>` (for lab demos only — keep product headers free of theme toolbars).
- **Interactive Controls**: `<Y2kButton variant="acid|chrome|holo|pink|ghost" loading?>`, `<Y2kInput>`, `<Y2kLoader>`, `<Y2kPillBadge>`.
- **7 Required States**:
  1. **Default**: Multi-stop chrome or holo beveled rims with `1px` specular top inner highlight.
  2. **Hover**: Crisp `-1px` industrial lift (`--y2k-dur-snap: 140ms`) and subtle sheen boost.
  3. **Active**: `translateY(1px)` mechanical press detent with zero mushy bounce.
  4. **Focus-Visible**: Mandatory `2px solid var(--y2k-acid)` outline (`outline-offset: 2px`) on every button, input, and selectable row.
  5. **Disabled**: `disabled:opacity-50 disabled:cursor-not-allowed`.
  6. **Loading**: `<Y2kButton loading>` sets `aria-busy` and mounts `<Y2kLoader size="xs" />` (`.y2k-loader-spin`); standalone `<Y2kLoader>` announces via `role="status"`.
  7. **Error**: `<Y2kInput error={msg}>` sets `aria-invalid`, highlights the border with `var(--y2k-err)`, and renders a `role="alert"` error strip.

---

## 3. Do / Don't Code Contrast

```tsx
// ✅ DO: Use semantic --y2k-* tokens, dark-safe barcode/plate vars, and validated <Y2kInput>
<Y2kChromeFrame code="ACCT // MEM" title="Member Sign-In" material="chrome">
  <Y2kInput label="Member Email" value={email} onChange={onEmail} error={emailErr} />
  <Y2kButton variant="acid" loading={submitting}>Activate Pass</Y2kButton>
</Y2kChromeFrame>

// ❌ DON'T: Put white ink on #ccff00, hardcode bg-white/-[#hex] utilities, or fake unvalidated auth
<div className="bg-white text-[#0b0c10]">
  <button className="bg-[#ccff00] text-white" onClick={() => setVerified(true)}>Verify</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- **Few-Shot Reference Scenes**: Chrome Drop Hero (`examples/landing.tsx`), Capsule Inventory Studio (`examples/workspace.tsx`), Electronic Label Tracklist Zine (`examples/content-or-chat.tsx`), Label Member Account & Drop Preferences (`examples/auth-and-settings.tsx`), Primitives Lab (`primitives.tsx`).
- **Dual-Mode Parity**: Never use raw `bg-white` or Tailwind `-[#hex]` classes without semantic CSS variables; use `--y2k-barcode-bg`, `--y2k-plate-card-bg`, `--y2k-acid-ink`, and `--y2k-obsidian` so `.dark` Obsidian and `:root` Brushed Silver stay cohesive.
- **Typography & Surface Discipline**: Load `Syne`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json`; keep `inline-flex items-center gap-1.5` on every icon+text control and never approximate liquid chrome with flat gray.
- **No Theme-Switcher Chrome in Product Pages**: Keep `<Y2kMaterialToolbar>` inside showcase/lab views (`primitives.tsx`); production pages use authentic domain headers and in-world copy with zero hex codes or accessibility spec jargon.
- **Real Account Validation**: Gate member sign-in flows with `<Y2kInput>` email/password checks, `aria-invalid`, `role="alert"` banners, and `<Y2kButton loading>` feedback before activating membership cards.
- **Mobile & Reduced Motion**: Keep `<Y2kAcidTicker>` inside `overflow-hidden`, apply `min-w-0` on every grid child, and honor `@media (prefers-reduced-motion: reduce)` across `.y2k-shimmer-sweep`, `.y2k-disc-spin`, `.y2k-loader-spin`, and `.y2k-ticker-track`.
