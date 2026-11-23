# Vintage Passport Stamp — AI Coding Skill (`vintage-passport-stamp`)

Use this skill to build **travel journals, international transit trackers, event passbooks, editorial dossiers, and archival certificate interfaces** rooted in mid-century diplomatic travel booklets — uniting subtle guilloché security line patterns, perforated stamp frames, visa ink-pad teal (`#0D6666` Light / `#5EEAD4` Dark) and diplomatic burgundy (`#8E2036` Light / `#FF859C` Dark) stamps, and optical MRZ monospace bands (`P<UTOTONENOTE<<...`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All security-paper elevations, ink-pad pigments, and MRZ scanner strips resolve cleanly across `:root` (Security Visa Paper — default Light) and `.dark` (Diplomatic Leather & UV Inspection Desk):

| Token                                  | `:root` (Visa Paper Light) | `.dark` (UV Inspection Dark) | Role                                                                 |
| :------------------------------------- | :------------------------- | :--------------------------- | :------------------------------------------------------------------- |
| `--psp-bg`                             | `#f4f1e6`                  | `#12181c`                    | Cotton security visa paper / midnight diplomatic leather desk        |
| `--psp-bg-surface`                     | `#eae5d5`                  | `#192227`                    | Guilloché endsheet band, filter bars, and dossier table headers      |
| `--psp-bg-elevated`                    | `#fbf9f2`                  | `#212c33`                    | Elevated visa booklet cards (`.psp-booklet`) and UV inspection trays |
| `--psp-bg-mrz`                         | `#e5e0cf`                  | `#0d1316`                    | Optical Machine-Readable Zone strip (`.psp-mrz-strip`)               |
| `--psp-bg-recess`                      | `#dfd9c6`                  | `#0b1013`                    | Recessed stamp wells, empty states, and switch tracks                |
| `--psp-ink`                            | `#1b2124`                  | `#f1efe7`                    | Primary consular engraving ink (`14.40:1` Light / `15.55:1` Dark)    |
| `--psp-ink-secondary`                  | `#333e43`                  | `#ccd3d6`                    | Diplomatic notes, visa endorsements, and form copy                   |
| `--psp-ink-muted`                      | `#4b585d`                  | `#9eb0b7`                    | Page folios, passport serials, and metadata (`>= 5.21:1` / `6.35:1`) |
| `--psp-on-ink`                         | `#fbf9f2`                  | `#12181c`                    | Inverse fibre ivory/leather ink inside `--psp-ink` buttons           |
| `--psp-border` / `--psp-border-strong` | `#c5beab` / `#6a6353`      | `#2e3d46` / `#586d7a`        | Security micro-rule & perforated stamp border                        |
| `--psp-teal` / `--psp-on-teal`         | `#0d6666` / `#fbf9f2`      | `#5eead4` / `#0b1013`        | Visa ink-pad teal primary CTA (`6.41:1` Light / `12.93:1` Dark)      |
| `--psp-teal-text`                      | `#0a5252`                  | `#76eedc`                    | AA-verified visa teal links, active tabs, and soft teal stamps       |
| `--psp-burgundy` / `--psp-on-burgundy` | `#8e2036` / `#fbf9f2`      | `#ff859c` / `#12181c`        | Diplomatic burgundy stamp & error outline (`8.27:1` / `7.75:1`)      |
| `--psp-burgundy-text`                  | `#7a1a2d`                  | `#ffa0b2`                    | AA-verified alert copy (`role="alert"`) and burgundy stamp badges    |
| `--psp-cobalt` / `--psp-on-cobalt`     | `#23477a` / `#fbf9f2`      | `#8cb8f5` / `#0b1013`        | Customs port cobalt action & maritime badge (`8.84:1` / `9.37:1`)    |
| `--psp-ochre` / `--psp-on-ochre`       | `#7a5314` / `#fbf9f2`      | `#e6bf6a` / `#12181c`        | Embossed foil seal gold badge fill (`6.48:1` / `10.25:1`)            |
| `--psp-radius-booklet`                 | `4px`                      | `4px`                        | Rounded passport corner geometry                                     |
| `--psp-dur-stamp`                      | `260ms`                    | `260ms`                      | Crisp rubber-stamp settle curve (`--psp-ease-stamp`)                 |

Typography: `--psp-font-serif` (`Libre Baskerville` + `Noto Serif SC` + CJK), `--psp-font-sans` (`DM Sans` + CJK), `--psp-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.psp-root`, `.psp-serif`, `.psp-mono`, `.psp-guilloche-bg`, `.psp-booklet`, `.psp-perforated`, `.psp-mrz-strip`, `.psp-recess`, `.psp-transition`, `.psp-stamp-press`, `.psp-mrz-scan`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<PspConsularSeal>`, `<PspIcon>`, `<PspGuillocheBand>`, `<PspVisaStamp>`, `<PspMrzBand>`, `<PspBookletFrame>`, `<PspButton>`, `<PspInput>`, `<PspBadge>`, `<PspLoader>`, `<PspTabs>`, `<PspSwitch>`.

1. **Perforated & Guilloché Framing**: Wrap visa sheets in `<PspBookletFrame>` with pure-SVG `<PspGuillocheBand>` headers, optional `.psp-perforated` inner frames, and `<PspMrzBand>` footers — never glassy blur modals or neon sci-fi tickets.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psp-teal)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<PspButton loading>` marks `aria-busy="true"` with an inline spinner; standalone scans use `<PspLoader />` (`.psp-mrz-scan` bar inside `.psp-recess`).
5. **Error**: `<PspInput error="..." />` sets `aria-invalid={true}`, outlines in `var(--psp-burgundy)`, and displays `role="alert"` copy in `var(--psp-burgundy-text)`.
6. **Empty**: Render a recessed `.psp-recess` passport compartment with a clear icon and a one-click reset button to restore filtered endorsements.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Security booklet frame, perforated stamp container, teal/burgundy ink pads & MRZ monospace strip
<PspBookletFrame pageNo="PAGE 14 · VISAS" code="UTO-1962" title="Diplomatic Transit">
  <PspVisaStamp shape="oval-entry" tone="teal" port="AUREA INTL" date="18 APR 1962" />
  <PspMrzBand surname="TONENOTE" givenName="DESIGN SYSTEM" />
</PspBookletFrame>

// DON'T: Plastic glass cards, rainbow gradients, or hardcoded polarity hexes
<div className="rounded-3xl bg-gradient-to-tr from-[#06b6d4] to-[#f43f5e] backdrop-blur-xl">
  <span>Violates mid-century diplomatic security printing discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="psp-root min-h-full w-full overflow-x-hidden">`.
- Route all security-paper tints, guilloché strokes, ink-pad stamps, and MRZ strips through `--psp-*` variables so Visa Paper (`:root`) and UV Inspection Desk (`.dark`) invert cleanly.
- Place `min-w-0` on every flex/grid container and wrap transit ledgers & MRZ strips with `overflow-x-auto` so `390px` viewports stay completely free of page-level horizontal scroll.
