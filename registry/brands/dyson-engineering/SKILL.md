# Dyson Engineering — AI Coding Skill (`dyson-engineering`)

Use this skill to craft precision industrial hardware showrooms, aerodynamic cutaway telemetry consoles, particulate filtration dashboards, and specification matrices inspired by **Dyson's British clean-room engineering aesthetic (`dyson.com`)**: matte carbon and brushed nickel surface stratification (`#F2F3F5` / `#FFFFFF` / `#E5E7EB` Light ↔ `#18191B` / `#202226` / `#2A2D33` Dark), signature **Engineered Fuchsia-Magenta** (`#B0135B` Light AA / `#FF6EB0` Dark) and **Brushed Copper** (`#92491B` Light / `#E3945E` Dark) CMF accents, razor-clean `1px` machined hairlines, and tabular engineering readouts (`125,000 RPM`, `0.1 µm`, `dBA`).

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before implementing UI. Consume `--dys-*` CSS custom properties exclusively:

| Role                       | CSS Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                |
| :------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Lab Bench & Carbon Chassis | `--dys-bg` / `--dys-bg-subtle` / `--dys-bg-muted`                                 | `#f2f3f5` / `#e8eaee` / `#e5e7eb`             | `#18191b` / `#121315` / `#2a2d33`             |
| Spec Sheet & Popover Deck  | `--dys-bg-card` / `--dys-bg-popover` / `--dys-bg-hover`                           | `#ffffff` / `#ffffff` / `#dfe2e7`             | `#202226` / `#24272c` / `#33373f`             |
| Engineered Fuchsia Primary | `--dys-primary` / `--dys-primary-hover` / `--dys-ink-on-primary`                  | `#b0135b` / `#910e4a` / `#ffffff`             | `#ff6eb0` / `#ff8ac0` / `#180610`             |
| Brushed Copper CMF Accent  | `--dys-copper` / `--dys-copper-hover` / `--dys-ink-on-copper`                     | `#92491b` / `#783b14` / `#ffffff`             | `#e3945e` / `#eca87a` / `#1a0e06`             |
| Matte Carbon Hardware CTA  | `--dys-carbon` / `--dys-carbon-hover` / `--dys-ink-on-carbon`                     | `#18191b` / `#2a2d33` / `#f7f8fa`             | `#f2f3f5` / `#dcdfe5` / `#141517`             |
| Content Ink Ladder         | `--dys-ink` / `--dys-ink-secondary` / `--dys-ink-muted`                           | `#141517` / `#373a40` / `#50545d`             | `#f2f3f5` / `#cfd3da` / `#a4aab6`             |
| Machined Hairlines & Ring  | `--dys-border` / `--dys-border-strong` / `--dys-ring`                             | `#d5d9e0` / `#b6bcc7` / `#b0135b`             | `#32363e` / `#464b56` / `#ff6eb0`             |
| HEPA Laser & Status Ink    | `--dys-hepa-ink` / `--dys-success-ink` / `--dys-warning-ink` / `--dys-danger-ink` | `#095d68` / `#085d40` / `#7f4306` / `#a51927` | `#7ae6f3` / `#7aeac0` / `#f9cf7e` / `#ff8c97` |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                     | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                               |
| :--------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CMF buttons, cutaway schematic, spec matrix & inputs | `primitives.tsx`                 | `<AeroVortexMark>`, `<DysonButton variant="primary \| copper \| carbon \| outline \| ghost \| danger" loading>`, `<DysonBadge>`, `<DysonCard>`, `<DysonAirflowDiagram>`, `<DysonSpecMatrix>`, `<DysonSegmented>`, `<DysonInput error>`, `<DysonSwitch>`, `<DysonAlert>` |
| Hardware showroom & live aerodynamic cutaway         | `examples/landing.tsx`           | Signature clean-room showcase featuring interactive 4-stage cyclone & HEPA H13 cutaway diagram, Eco/Auto/Boost performance mode switcher (`125,000 RPM`, `280 AW`, `61 dBA`), CMF edition switcher, and specification table                                             |
| Optical particle & acoustic chamber console          | `examples/workspace.tsx`         | Filterable PM0.1 / PM2.5 / VOC / NO₂ telemetry console, sortable lab run matrix (`overflow-x-auto`), live airflow stage inspector panel, and empty-state reset                                                                                                          |
| Fluid dynamics dossier & lab engineer thread         | `examples/content-or-chat.tsx`   | Tabbed technical cutaway dossier (Impeller Stator / Radial Cyclone / Acoustic Baffle) paired with an acoustic engineer review log and measurement submission form                                                                                                       |
| Serial registration & HEPA calibration               | `examples/auth-and-settings.tsx` | Validated hardware serial number & engineer sign-in (`aria-invalid`, `role="alert"`) alongside acoustic night ceiling, auto-boost threshold, HEPA H13 calibration switches, and warranty matrix                                                                         |

---

## Step 3: Clean-Room Engineering Discipline

1. **Function-First Neutral Planes**: Keep 85–90% of every viewport strictly matte carbon (`--dys-bg` `#18191B` Dark / `--dys-carbon` `#18191B` Light) and brushed nickel (`--dys-bg` `#F2F3F5` / `--dys-bg-card` `#FFFFFF` Light). Treat `--dys-primary` (Fuchsia-Magenta) and `--dys-copper` (Brushed Copper) as physical mechanical actuators—never flood full backgrounds with saturated pink or brown washes.
2. **Oversized Tabular Engineering Metrics**: Render RPM (`125,000`), micron ratings (`0.1 µm`), capture efficiency (`99.97%`), and acoustic pressure (`61 dBA`) using `--dys-font-display` or `--dys-font-mono` paired with `.dys-tabular` (`font-variant-numeric: tabular-nums`) so numbers never jitter when switching Eco / Auto / Boost modes.
3. **Cutaway Schematics Over Decorative Illustrations**: Communicate product mechanics through crisp, interactive SVG cutaway diagrams (`<DysonAirflowDiagram>`) driven by `--dys-border`, `--dys-primary`, `--dys-copper`, and `--dys-hepa` tokens rather than stock photography or glossy 3D blobs.
4. **Dual-Polarity Fuchsia & Copper Polarity Inversion**: Always pair `--dys-primary` with `--dys-ink-on-primary` (`#FFFFFF` Light / `#180610` Dark) and `--dys-copper` with `--dys-ink-on-copper` (`#FFFFFF` Light / `#1A0E06` Dark). Luminous Dark Magenta (`#FF6EB0`) requires dark ink (`7.56:1` AAA), never white text.

---

## Step 4: Do / Don't Anti-Examples

- **DO** bind hardware actuators, CMF accents, and engineering tables to `--dys-*` tokens with `.dys-tabular`:
  ```tsx
  <DysonCard indexCode="SPEC-01" className="p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span
        className="dys-tabular font-mono text-2xl font-bold"
        style={{ color: "var(--dys-ink)" }}
      >
        125,000 RPM
      </span>
      <DysonButton variant="primary" size="sm">
        Engage Boost
      </DysonButton>
    </div>
  </DysonCard>
  ```
- **DON'T** hardcode light white text onto Dark Fuchsia buttons or strip `overflow-x-auto` from specification matrices:
  ```tsx
  {
    /* BAD: White text on #FF6EB0 Dark Magenta drops to 2.75:1 FAIL */
  }
  <button className="rounded bg-[#ff6eb0] px-3 py-1.5 text-white">Boost</button>;
  ```
- **DO** wrap every specification table and test matrix in `overflow-x-auto` and apply `min-w-0` to flex/grid children so `390px` viewports stay completely free of horizontal bleed.
- **DON'T** embed Dyson logos, trademarks, or copyrighted product photographs—use clean-room `<AeroVortexMark>` and token-driven SVG airflow diagrams.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, state, and telemetry APIs while mapping visual styling strictly to `--dys-*` custom properties.
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs for crisp geometric Latin + CJK technical clarity.
- Verify both Light (`#F2F3F5`/`#FFFFFF`) and Dark (`#18191B`/`#202226`) polarities, confirm `--dys-primary` and `--dys-copper` flip their foreground inks automatically, test `prefers-reduced-motion` pauses `.dys-airflow-stream`, and audit `390px` responsive wrapping.
