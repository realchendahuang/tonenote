# Y2K Chrome & Acid — AI Coding Skill (`y2k-chrome`)

Use this skill when building **Y2K Liquid Chrome & Acid Graphics** interfaces combining multi-stop metallic silver gradients (`#ffffff → #b4c0d0 → #2e3746 → #e2e8f0`), iridescent holographic foil, high-voltage Acid Lime (`#ccff00`) and Hyper Pink (`#ff2e97` / `#c8156e`), sharp SVG starburst/orbital/barcode badges, and `180ms` metallic shimmer motion across Obsidian Dark (`#0a0b0f`) and Brushed-Silver Light (`#eceef3`).

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — Liquid Silver Chrome vs Iridescent Holographic Foil anatomy, mandatory `#0b0c10` black-on-acid contrast rules, AA-verified Dark Obsidian & Light Brushed-Silver palettes, wide geometric typography (`Syne` + `Space Grotesk` + `Noto Sans SC`), and Anti-Slop redlines.
2. `tokens.css` — All `--y2k-*` color, gradient, and motion tokens, `.y2k-frame-chrome`, `.y2k-frame-holo`, `.y2k-btn-acid`, `.y2k-btn-chrome`, `.y2k-btn-holo`, `.y2k-btn-pink`, and `180ms` `y2k-shimmer-sweep` keyframes (`:root` + `.dark` with `color-scheme: dark`).

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Metallic frames, Chrome/Holo swatches, Starburst/Orbital/Barcode SVGs, contrast lab, 180ms shimmer lab | `primitives.tsx` | `<Y2kShell>`, `<Y2kChromeFrame>`, `<Y2kButton>`, `<Y2kChromeDisc>`, `<Y2kStarburstSvg>`, `<Y2kOrbitalSvg>`, `<Y2kBarcodeStrip>`, `<Y2kAcidTicker>`, `<Y2kMaterialToolbar>` |
| Millennium sound/fashion drop hero with spinning holographic disc & acid ticker | `examples/landing.tsx` | Live `Chrome / Holo / Acid` toolbar, acid-lime overflow-safe ticker, wide `Syne` display hero, interactive spinning holographic disc, edition selector pills |
| Digital capsule & drop inventory studio with Chrome vs Holo material toggle | `examples/workspace.tsx` | Filterable capsule SKU grid, live Chrome vs Holo finish toggle, interactive SKU detail & stock allocation inspector |
| Electronic label tracklist & millennium liner notes zine | `examples/content-or-chat.tsx` | Selectable 6-track compilation player with BPM/synth metadata, acid-lime active highlight, metallic waveform bar, tabbed liner notes zine & listener shoutbox |
| VIP Cyber-Pass barcode auth & foil calibration settings | `examples/auth-and-settings.tsx` | Live handle-to-barcode VIP pass generator & verification flow paired with foil specular angle, reflection contrast, and reduced-motion shimmer controls |

---

## Step 3: Non-Negotiable Execution Rules

1. **Always Black Ink on Acid Lime**: On `#ccff00` fills, ALWAYS use `#0b0c10` (`--y2k-ink-on-acid`, 17.4:1 AAA). On filled Hyper Pink buttons, use `#c8156e` (`--y2k-pink-deep`) with `#ffffff` white ink (5.54:1 AA).
2. **Real Multi-Stop Chrome & Holo Foil**: Use `--y2k-chrome-grad` (`#ffffff → #b4c0d0 → #2e3746 → #e2e8f0`) on frames/hardware emblems and `--y2k-holo-grad` with `#0b0c10` ink for iridescent foil surfaces.
3. **Sharp Geometry & Alignment**: Pair `2px` `lucide-react` icons with bespoke SVG starburst/orbital/barcode badges; enforce `inline-flex items-center gap-1.5` on every icon+text button or badge.
4. **Clean-Room, Bilingual & `390px` Safe**: Zero proprietary logos, zero binary fonts, zero `@/`/`@tonenote/`/`@registry/` imports, zero Songti on CJK, `min-w-0` on every grid child, and `0` CJK characters when `locale === "en"`.
