# Classic Skeuomorphism / Physical Material Craft — AI Coding Skill (`skeuomorphism`)

Build authentic **multi-material tactile interfaces** synthesized strictly in pure CSS + inline SVG across four real-world surfaces: **Stitched Saddle Leather**, **Brushed Anodized Stainless Steel**, **Warm Ruled Ivory Paper**, and **Recessed Smoked Glass**. Read `DESIGN.md` and `tokens.css` first; never flatten surfaces into monochromatic Soft UI clay or import external raster textures.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Semantic Token                                 | Light (`:root`)                                                             | Dark (`.dark`)                     | Surface / Craft Role                                                    |
| :--------------------------------------------- | :-------------------------------------------------------------------------- | :--------------------------------- | :---------------------------------------------------------------------- |
| `--skm-desk-bg`                                | `#dfd7c8`                                                                   | `#171513`                          | Linen / dark walnut workbench canvas (`.skm-desk`)                      |
| `--skm-leather-mid` / `--skm-leather-bot`      | `#6a4326` / `#4a2c17`                                                       | `#3d2413` / `#26150a`              | Stitched saddle hide header & folio cover (`.skm-leather`)              |
| `--skm-leather-ink`                            | `#fbf0dc`                                                                   | `#f6e9d2`                          | Debossed cream foil ink on saddle leather                               |
| `--skm-steel-hi` / `--skm-steel-mid`           | `#eef0f3` / `#cfd4da`                                                       | `#3c424b` / `#2c3138`              | Brushed stainless / gunmetal decks (`.skm-steel`)                       |
| `--skm-steel-ink` / `--skm-steel-ink-muted`    | `#20252c` / `#586372`                                                       | `#edf1f6` / `#95a0af`              | Letterpress stamped steel ink & secondary label                         |
| `--skm-paper-bg` / `--skm-paper-ink`           | `#fdfbf3` / `#241f18`                                                       | `#262420` / `#f2ece1`              | Ruled cotton / aged parchment stationery (`.skm-paper-ruled`)           |
| `--skm-glass-top` / `--skm-glass-bot`          | `#1c2026` / `#0e1014`                                                       | `#15181d` / `#090b0e`              | Recessed smoked glass instrument well (`.skm-glass-well`)               |
| `--skm-glass-gold` / `--skm-glass-well-deep`   | `#f8e1af` / `#12151a`                                                       | `#f8e3b5` / `#0c0e12`              | Warm backlit telemetry readout & deep cavity fill                       |
| `--skm-brass-hi` / `--skm-brass-mid`           | `#f1d38a` / `#c9973e`                                                       | `#e9c674` / `#b98732`              | Antique brass CTA, knurled knobs, binder rings                          |
| `--skm-amber` / `--skm-emerald` / `--skm-ruby` | `#f5a623` / `#26b864` / `#d6403a`                                           | `#ffba42` / `#3cd67e` / `#f05a54`  | Illuminated jewel LEDs, wax seals, focus & alert rings                  |
| `--skm-err-bg` / `--skm-ruby-ink`              | `rgba(214,64,58,0.12)` / `#8d1f1b`                                          | `rgba(240,90,84,0.16)` / `#ff948f` | Validation error banner fill & high-contrast alert text                 |
| `--skm-font-paper-title`                       | `"Georgia", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif` | Same                               | Latin Georgia serif on paper titles; CJK stays crisp sans (zero Songti) |
| `--skm-ease-spring` / `--skm-dur-press`        | `cubic-bezier(0.22, 1.18, 0.36, 1)` / `85ms`                                | Same                               | Weighted mechanical latch spring & `1.5px` push travel                  |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

- **Physical Surfaces & Joinery**: `.skm-desk`, `.skm-leather` + `.skm-leather-stitch`, `.skm-steel` + `.skm-steel-inset`, `.skm-paper-ruled`, `.skm-glass-well`, `<SkmScrewHead>`, `<SkmBinderRings>`, `<SkmGlassWell>`, `<SkmAnalogNeedleGauge>`, `<SkmMaterialSpecimen>`.
- **Interactive Controls**: `<SkmButton variant="gloss|steel|brass|leather" loading? pressed? led?>`, `<SkmChromeToggle>`, `<SkmRotaryKnob>`, `<SkmFaderSlider>`, `<SkmInput>`, `<SkmLoader>`, `<SkmWaxStamp>`, `<SkmJewelLed>`, `<SkmIcon>` (`1.75px` calibrated embossed stroke).
- **7 Required States**:
  1. **Default**: Distinct physical bevels, top catchlights, and directional letterpress shadows.
  2. **Hover**: Subtle metallic `brightness(1.04–1.09)` without flattening bevels.
  3. **Active / Pressed**: `translateY(1.5px)` physical travel (`data-pressed="true"`) with sunken inner shadow.
  4. **Focus-Visible**: Crisp `2px solid var(--skm-amber)` outline with `2px` offset on every button, switch, dial, tumbler, and input well.
  5. **Disabled**: `disabled:opacity-50 disabled:cursor-not-allowed`, blocking click travel.
  6. **Loading**: Pass `loading` on `<SkmButton>` (sets `aria-busy` & renders `<SkmLoader size="xs" />` using `.skm-loader-spin`) or standalone `<SkmLoader>` with `role="status"`.
  7. **Error**: `<SkmInput error={msg}>` sets `aria-invalid`, highlights the recessed glass well with `--skm-ruby`, lights a ruby `<SkmJewelLed>`, and mounts a `role="alert"` message.

---

## 3. Do / Don't Code Contrast

```tsx
// ✅ DO: Commit every surface to a real material class & semantic --skm-* tokens
<section className="skm-steel rounded-[16px] p-5">
  <SkmInput
    label="Craftsman Badge Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    error={emailErr}
  />
  <SkmButton variant="brass" loading={submitting} led="amber">
    Release Deadbolt
  </SkmButton>
</section>

// ❌ DON'T: Drop flat Tailwind cards, raw hex classes without tokens, or fake unvalidated submit
<div className="rounded-xl bg-white p-5 text-[#2a1a05] shadow">
  <input className="border bg-[#12151a] text-[#f8e1af]" />
  <button onClick={() => setUnlocked(true)}>Unlock</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- **Few-Shot Reference Scenes**: Desk Showcase (`examples/landing.tsx`), Studio Organizer & VU Deck (`examples/workspace.tsx`), Ruled Field Journal & Reel Player (`examples/content-or-chat.tsx`), Brass Combination Vault & Rack Settings (`examples/auth-and-settings.tsx`), Material Bench (`primitives.tsx`).
- **Dual-Mode Parity**: Rely exclusively on `--skm-*` CSS variables and `.skm-*` surface classes; never hardcode raw `bg-white` or Tailwind `-[#hex]` utilities that break in `.dark` mode.
- **Zero External Rasters / Zero Meta Copy**: Synthesize all grain, stitching, screws, and glass glare with CSS + inline SVG. Keep UI copy strictly in-world (studio craft, audio hardware, archival folios) — never expose CSS specs, hex codes, or "Light/Dark Mode" jargon inside product pages.
- **Mobile & Motion Guardrails**: Apply `min-w-0` on every grid/flex child and `overflow-x-hidden` on `.skm-desk` so hardware racks never overflow at `390px`. Respect `@media (prefers-reduced-motion: reduce)` for `.skm-jewel-breathe`, `.skm-reel-spin`, and `.skm-loader-spin`.
