# Classic Skeuomorphism / Physical Material Craft — AI Coding Skill (`skeuomorphism`)

Use this skill when building **authentic tactile skeuomorphic interfaces** grounded in four real-world physical materials synthesized in pure CSS + inline SVG: **Stitched Saddle Leather**, **Brushed Anodized Stainless Steel**, **Warm Ruled Linen / Ivory Paper**, and **Recessed Glossy Smoked Glass & Mechanical Hardware**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Material craft separation from Neumorphism and Tactile Industrial, exact 4-material Light/Dark construction rules, letterpress contrast discipline, Georgia-Latin + PingFang/Noto-CJK typography rules, and Anti-Slop redlines.
2. `tokens.css` — All `--skm-*` tokens across `:root` and `.dark`, `.skm-leather` + `.skm-leather-stitch`, `.skm-steel` + `.skm-letterpress`, `.skm-paper-ruled`, `.skm-glass-well`, `.skm-btn-{gloss,steel,brass,leather}`, `.skm-chrome-thumb`, `.skm-knob-{brass,steel}`, and weighted mechanical spring curves.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| 4-material swatch lab, letterpress & gloss inspector, chrome switches, brass/steel knobs, faders, spring lab | `primitives.tsx` | `<SkmButton>` (`gloss`/`steel`/`brass`/`leather`), `<SkmChromeToggle>`, `<SkmRotaryKnob>`, `<SkmFaderSlider>`, `<SkmGlassWell>`, `<SkmJewelLed>`, `<SkmBinderRings>`, `<SkmScrewHead>`, `<SkmWaxStamp>`, 6 `<SkmMaterialSpecimen>` SVGs |
| Product craftsmanship desk hero, leather folio + steel audio deck showcase | `examples/landing.tsx` | Stitched leather top bar, interactive brass-clasp leather journal cover revealing ruled pages, live brushed-steel audio deck with chrome flips & knurled knobs, 4-material anatomy bar |
| Studio organizer, analog deck toolbar, ruled task ledger with completion seals | `examples/workspace.tsx` | Stitched leather bar, screw-bolted brushed-steel toolbar with recessed glass VU progress meter, brass-clipped ruled paper task ledger with live wax/ink stamping and add-line entry |
| Leather-bound field journal reader, stacked pages, silk bookmark tabs, reel player | `examples/content-or-chat.tsx` | Open ruled cotton journal with multi-layer page shadows, twin brass rings, clickable silk ribbon bookmarks, and an animated twin-reel brushed-steel voice memo player |
| Brushed-steel vault auth, brass combination lock, physical rack preferences | `examples/auth-and-settings.tsx` | Interactive 3-tumbler knurled brass combination safe lock with recessed glass jewel status, paired with a stitched-leather-framed steel rack of chrome flip switches & calibrated faders |

---

## Step 3: Non-Negotiable Execution Rules

1. **Commit every surface to one of the 4 physical materials**: Never mix generic flat cards onto the workbench. Frame headers/covers in `.skm-leather` with inset `.skm-leather-stitch`, house instrument panels in `.skm-steel` with `.skm-letterpress` ink, present reading/tasks on `.skm-paper-ruled` with multi-layer page stacks, and recess live telemetry inside `.skm-glass-well`.
2. **Pure CSS + Lightweight Inline SVG Only**: Zero external raster texture URLs, zero binary fonts, zero proprietary brand logos.
3. **Use Tactile Hardware Controls**: Prefer `<SkmChromeToggle>`, `<SkmRotaryKnob>`, `<SkmFaderSlider>`, `<SkmButton variant="gloss|brass|steel|leather">`, and `<SkmJewelLed>` with realistic specular highlights and physical actuation travel.
4. **Enforce Typography & CJK Discipline**: Reserve `--skm-font-paper-title` (`Georgia` + `PingFang SC` / `Noto Sans SC`) strictly for stationery headings so Latin gets classic serif while CJK stays crisp sans-serif — never Songti.
5. **Preserve Dual-Mode Contrast & Mobile Layout**: Maintain `>= 4.5:1` contrast across both Light Daylight Desk and Dark Mastering Desk modes, and apply `min-w-0` on every grid child to guarantee `0px` horizontal overflow at `390px`.
