# Monocle Print & Radio Dispatch Grammar — AI Coding Skill (`monocle-magazine`)

Use this skill to craft refined global-affairs print magazine front pages, multi-bureau correspondent copy desks, 24/7 radio briefing studios, and print-and-audio subscriber portals grounded in **Monocle Print & Radio Dispatch** (`monocle.com`, `monocle.com/radio/`, `monocle.com/magazine/`) visual grammar: warm archival cream magazine paper (`#f8f4eb` / `#efe9dc`) layered with crisp white print plates (`#ffffff`), midnight editorial charcoal dark mode (`#141311` / `#1e1c19` / `#282520`), signature **Mustard Ochre** (`#966600` Light AA / `#ebb842` Dark AAA), **Dispatch Crimson** on-air flags (`#b5261e` Light / `#ff7e75` Dark), Bureau Forest and Navy taxonomy accents, `Playfair Display` editorial serifs paired with `DM Sans` bureau kickers and `IBM Plex Mono` timecodes, and the interactive `<MncRadioPlayer>` 24/7 broadcast console.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing any screen. Bind every paper canvas, print plate, ink hierarchy level, bureau dateline rule, Mustard Ochre primary action, Dispatch Crimson on-air badge, and broadcast scrubber to `--mnc-*` custom properties so both Archival Cream Light (`:root`, official default) and Midnight Charcoal Dark (`.dark`, extrapolated) maintain strict WCAG 2.1 AA (`>= 4.5:1`) readability:

| Role                          | CSS Token (`tokens.css`)                                                     | Light (`:root`, Archival Cream)               | Dark (`.dark`, Midnight Charcoal)             |
| :---------------------------- | :--------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Archival Cream / Bureau Band  | `--mnc-bg` / `--mnc-surface`                                                 | `#f8f4eb` / `#efe9dc`                         | `#141311` / `#1e1c19`                         |
| Crisp Print Plate / Elevated  | `--mnc-surface-card` / `--mnc-surface-elevated`                              | `#ffffff` / `#e8e1d2`                         | `#1e1c19` / `#282520`                         |
| Hover Wash / Recessed Inset   | `--mnc-surface-hover` / `--mnc-surface-inset`                                | `#e5ded0` / `#faf7f0`                         | `#2e2a24` / `#0f0e0c`                         |
| Archival Ink Hierarchy        | `--mnc-ink` / `--mnc-ink-secondary` / `--mnc-ink-muted`                      | `#141311` / `#33302a` / `#524d44`             | `#f5f1e8` / `#d6cfc1` / `#b0a797`             |
| Signature Mustard Ochre CTA   | `--mnc-primary` / `--mnc-ink-on-primary` / `--mnc-primary-ink`               | `#966600` / `#ffffff` / `#6b4700`             | `#ebb842` / `#1a1302` / `#f4ca64`             |
| High-Authority Ink Button     | `--mnc-ink-btn-bg` / `--mnc-ink-btn-hover` / `--mnc-ink-btn-fg`              | `#141311` / `#2b2824` / `#ffffff`             | `#f5f1e8` / `#e0d9cb` / `#141311`             |
| Dispatch Crimson On-Air Flag  | `--mnc-crimson` / `--mnc-ink-on-crimson` / `--mnc-crimson-ink`               | `#b5261e` / `#ffffff` / `#8f1c16`             | `#ff7e75` / `#1f0807` / `#ffa6a0`             |
| Bureau Forest & Navy Taxonomy | `--mnc-forest` / `--mnc-forest-ink` / `--mnc-navy` / `--mnc-navy-ink`        | `#1d5c45` / `#154735` / `#1d4269` / `#163454` | `#5dd4a4` / `#86e4bd` / `#8ab7e8` / `#aed0f5` |
| Print-Plate Rules & Hairlines | `--mnc-rule-heavy` / `--mnc-rule-column` / `--mnc-border`                    | `#141311` / `#d1c8b6` / `#d8d0c0`             | `#ebe5d8` / `#38332c` / `#322e28`             |
| Sharp Print-Dispatch Geometry | `--mnc-radius-plate` (`0px`), `--mnc-radius-xs` (`2px`), `--mnc-radius-pill` | `0px` plates, `2px` controls                  | same                                          |
| Magazine & Studio Typography  | `--mnc-font-serif` / `--mnc-font-sans` / `--mnc-font-mono`                   | `Playfair Display` + `DM Sans` + CJK          | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                               |
| :--------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Issue colophons, bureau stamps, Mustard Ochre controls     | `primitives.tsx`                 | `<MeridianMasthead>`, `<MncFolioRule>`, `<MncBureauStamp>`, `<MncSectionHeader>`, `<MncButton variant="default \| primary \| ink \| crimson \| danger \| ghost" loading>`, `<MncBadge tone="ochre \| crimson \| forest \| navy \| neutral">`, `<MncRadioPlayer>`, `<MncInput error>`, `<MncSwitch>` |
| Archival cream front page, bureau filter & print plates    | `examples/landing.tsx`           | `ISSUE 188` print colophon masthead, international bureau filter tabs (`ZURICH`, `TOKYO`, `LISBON`, `SINGAPORE`), crisp white `0px` print-dispatch cards on `#f8f4eb` cream paper, mini 24/7 radio bar toggle, and saved print reading folio                                                        |
| Multi-bureau correspondent copy desk & press-lock schedule | `examples/workspace.tsx`         | Filterable global bureau dispatch ledger (`overflow-x-auto`) across Zurich / Tokyo / Lisbon / Singapore, status filters (`On Air`, `Filing`, `Proofing`, `Press Ready`), keyword search, press-lock toggles, correspondent dossier inspector, and one-click filter reset                            |
| Signature 24/7 radio briefing studio & chaptered console   | `examples/content-or-chat.tsx`   | Flagship `<MncRadioPlayer>` with multi-show broadcast switcher, play/pause equalizer animation, interactive timeline scrubber, jumpable timestamped chapters, studio transcript notes, broadcast schedule matrix (`overflow-x-auto`), and companion `Playfair Display` essay                        |
| Print-edition pass validation & global bureau preferences  | `examples/auth-and-settings.tsx` | Validated subscriber email & print-voucher form (`aria-invalid` + `role="alert"`), daily broadcast & bureau newsletter switches (The Global Brief, Urbanism Weekly, Design Directory, Weekend Print), bureau timezone selector, and print + radio tier comparison table                             |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, bureau tab, radio show switcher, timeline scrubber, chapter cue row, switch, and input MUST apply `.mnc-focus` (`--mnc-shadow-focus`: `2px` canvas cutout + `4px` Mustard Ochre ring) so keyboard listeners navigate dense print grids and broadcast controls cleanly without layout shift.
2. **Loading & Studio Sync**: Use `<MncButton loading>` (with `<MncSpinner>`) when pulling fresh bureau wires, toggling press locks, or validating subscriber voucher numbers, and `<MncSkeleton>` when loading archived issue dossiers.
3. **Inline Validation Errors**: Invalid subscriber emails or malformed print voucher codes MUST activate `.mnc-input-error`, `aria-invalid="true"`, and a `role="alert"` error readout inked in `--mnc-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`; when bureau filters or search queries return zero dispatches, present a calm archival empty plate with an immediate Reset Bureau Filters button.
5. **Reduced Motion**: Collapse `.mnc-ctrl`, `.mnc-input-shell`, `.mnc-panel-in`, `.mnc-onair-dot`, `.mnc-eq-bar`, `.mnc-spinner`, and `.mnc-skeleton` to `0.01ms` and single-iteration under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** lay sharp `0px` crisp print plates (`--mnc-surface-card`) onto warm archival cream stock (`--mnc-bg`), stamp international bureaus with `<MncBureauStamp>`, and pair Mustard Ochre controls with `--mnc-ink-on-primary`:
  ```tsx
  <article
    style={{
      backgroundColor: "var(--mnc-surface-card)",
      borderColor: "var(--mnc-border)",
      borderRadius: "var(--mnc-radius-plate)",
    }}
    className="min-w-0 border p-5"
  >
    <MncBureauStamp bureau="ZURICH" tone="navy" timestamp="07:45 CET" />
    <h2 className="mnc-headline mt-2 text-[24px] font-semibold">...</h2>
    <MncButton variant="primary" size="sm">
      Subscribe to Print
    </MncButton>
  </article>
  ```
- **DON'T** put white text on Dark-mode Mustard Gold (`#ebb842`, `1.77:1` — fails WCAG AA!) or turn print-dispatch plates into glossy rounded SaaS widgets on sterile cold white:
  ```tsx
  {
    /* BAD: fails Dark contrast and abandons archival cream print geometry */
  }
  <div className="rounded-2xl bg-slate-50 shadow-xl">
    <button className="bg-[#ebb842] text-white">Listen Live</button>
  </div>;
  ```
  Always pair `--mnc-primary` with `--mnc-ink-on-primary` (`5.00:1` Light / `10.08:1` Dark) and `--mnc-crimson` with `--mnc-ink-on-crimson` (`6.44:1` Light / `7.75:1` Dark).
- **DO** render broadcast timecodes (`14:22 / 28:40`), issue colophons (`ISSUE 188`), studio frequencies, and filing times in `--mnc-font-mono` with `.mnc-tabular`, and wrap every dispatch ledger or schedule table in `overflow-x-auto`.
- **DON'T** introduce Monocle / Winkontent trademarks, salmon-pink FT canvases, NYT pure-white double-rule broadsheets, Economist red corner flags, or Guardian navy/yellow pillar strips — author strictly inside clean-room **Meridian Dispatch** (`《子午线画报》` / `Meridian Radio 24`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's live HLS/AAC broadcast streams, editorial CMS APIs, and print-fulfillment subscriber auth services.
- Load `Playfair Display`, `DM Sans`, `IBM Plex Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json` without duplicating `@import url(...)` inside CSS stylesheets.
- Verify both Archival Cream Light (`:root`, default) and Midnight Charcoal Dark (`.dark`) modes, `390px` mobile column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), `<MncRadioPlayer>` keyboard/scrubber controls, and `role="alert"` inline validation before shipping.
