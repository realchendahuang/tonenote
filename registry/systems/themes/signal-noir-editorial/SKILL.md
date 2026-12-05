# Signal Noir Editorial — AI Coding Skill (`signal-noir-editorial`)

Use this skill to craft **high-contrast dark-first Neo-Swiss editorial sites, creator-network hubs, telemetry dashboards, chapter-indexed journals, and structured fellowship portals**. Built on warm carbon matte surfaces (`.dark` default: `#0a0a0a` / `#141413` / `#1c1c1e`) and architectural daylight editorial paper (`:root`: `#f6f5f2` / `#ffffff` / `#eae7e0`), separated by crisp `1px` hairlines and punctuated sparingly by Signal Orange (`#ff6a00`) and muted copper numerals (`#d59155`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, hairlines, and focal accents resolve via `.dark` / `[data-tn-mode="dark"]` (Warm Carbon Noir — default) and `:root` (Architectural Daylight Paper):

| Token | `.dark` (Warm Carbon Default) | `:root` (Daylight Paper) | Role |
| :--- | :--- | :--- | :--- |
| `--sn-bg` | `#0a0a0a` | `#f6f5f2` | Primary editorial canvas (`.sn-root`) |
| `--sn-bg-soft` | `#111111` | `#efede7` | Recessed chapter bands & ticker strips |
| `--sn-bg-card` | `#141413` | `#ffffff` | Primary card wells, ledgers & stage frames |
| `--sn-bg-elevated` | `#1c1c1e` | `#eae7e0` | Interactive controls, inputs & active wells |
| `--sn-bg-hover` | `#232326` | `#e2ded5` | Subtle hover highlight on hairline rows |
| `--sn-ink` | `#f7f7f5` | `#111110` | Monumental display headlines & primary ink |
| `--sn-ink-body` | `#b6b6b2` | `#383632` | Long-form editorial prose & card summaries |
| `--sn-ink-muted` | `#9a9a9f` | `#57534e` | Metadata, dates & coordinates (`>= 6.0:1`) |
| `--sn-border` | `#2a2a2e` | `#d8d3c9` | Signature crisp `1px` hairline structural rules |
| `--sn-border-strong` | `#424248` | `#9b958a` | Focused input borders & secondary CTA frames |
| `--sn-signal` | `#ff6a00` | `#ff6a00` | Square display period, active dots, CTA tile, chart stroke |
| `--sn-signal-deep` | `#ff3d00` | `#e05a00` | Hover state for full-bleed Signal Orange CTA tiles |
| `--sn-signal-warm` | `#ffb347` | `#e87a1e` | Secondary warm highlight for charts & telemetry |
| `--sn-signal-text` | `#ff8229` | `#a63d00` | WCAG AA accessible orange links & inline accents |
| `--sn-signal-badge-ink` | `#ff984d` | `#993700` | WCAG AA ink for tinted pills, warm glows & recessed wells |
| `--sn-on-signal` | `#0a0a0a` | `#0a0a0a` | Carbon ink paired over `#ff6a00` CTA tiles (`6.90:1`) |
| `--sn-copper` | `#d59155` | `#7f4514` | Section numerals (`01`, `02`) & editorial kickers |
| `--sn-action-bg` | `#ffffff` | `#111110` | Standard primary action pill background |
| `--sn-action-ink` | `#0a0a0a` | `#ffffff` | Standard primary action pill ink (`>= 18.8:1`) |

Typography: `--sn-font-display` & `--sn-font-sans` (`Helvetica Neue` / `Inter` + CJK fallbacks), `--sn-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.sn-root`, `.sn-display`, `.sn-kicker`, `.sn-mono`, `.sn-card`, `.sn-card-warm`, `.sn-surface-soft`, `.sn-well`, `.sn-transition`, `.sn-focus`, `.sn-marquee-track`, `.sn-rule-draw`, `.sn-stage-enter`.

---

## 2. Core Editorial Primitives (`primitives.tsx`)

Exported self-contained components:
- `<SnBrandMark>` — Minimal geometric collective mark paired with uppercase monospace subtitle.
- `<SnDisplayHeading>` — Tight-tracked grotesque display headline (`-0.03em`) with an optional square Signal Orange period (`--sn-signal`).
- `<SnSwissSection>` — Canonical Neo-Swiss two-column editorial band: a fixed `170px` left rail (`--sn-rail-width`) carrying a copper index numeral (`01`) and uppercase kicker, paired with a fluid content column.
- `<SnDirectoryRow>` — Numbered horizontal index row separated by `1px` hairlines (`--sn-border`) with crisp arrow affordance.
- `<SnChapterStage>` — Interactive `01–08` numbered stage switcher pairing an index selector strip with an animated editorial feature showcase.
- `<SnSignalCtaTile>` — Full-bleed high-conviction Signal Orange (`--sn-signal`) action tile with pure carbon typography (`--sn-on-signal`).
- `<SnFilterBar>` — Countable horizontal filter tabs displaying tabular counts and a Signal Orange active marker.
- `<SnImpactKpiCard>` — Large `tabular-nums` metric card with optional `warm` dark-orange radial wash (`.sn-card-warm`).
- `<SnMilestoneBar>` — Multi-segment proportional distribution bar with aligned monospace breakdown legend.
- `<SnTrendChart>` — Pure-SVG orange-glow spark-area chart with interactive datum selection.
- `<SnMarqueeStrip>` — Seamless horizontal editorial ticker that pauses on hover and respects `prefers-reduced-motion`.
- `<SnActionButton>`, `<SnBadge>`, `<SnInput>`, `<SnTextarea>`, `<SnToggle>` — High-contrast controls with zero `transition-all`.

---

## 3. Anti-Slop Guardrails

1. **Reserve Signal Orange for Punctuation**: Keep `--sn-signal` (`#ff6a00`) under 8% of the viewport—use it strictly for square display periods, active status dots, a single full-bleed CTA tile per page, or primary chart strokes. Use `--sn-action-bg` (`#ffffff` in dark, `#111110` in light) for everyday primary buttons.
2. **Never Put White Text on `#ff6a00`**: White on `#ff6a00` fails WCAG 2.1 AA (`2.93:1`). Always pair `--sn-signal` fills with `--sn-on-signal` (`#0a0a0a`, `6.90:1`), and use `--sn-signal-text` (`#a63d00` light / `#ff8229` dark) or `--sn-signal-badge-ink` (`#993700` light / `#ff984d` dark) for readable inline and recessed orange text.
3. **Never Use `transition-all` or Bouncy Hover Lifts**: Declare explicit property transitions via `.sn-transition` (`color`, `background-color`, `border-color`, `opacity`, `transform`) over `90ms–240ms` with `--sn-ease-swiss`.
4. **Preserve Scale Drama & Hairline Rhythm**: Contrast `10–11px` uppercase `0.08em` kickers (`.sn-kicker`) directly against `48–88px` `-0.03em` grotesque headlines (`.sn-display`). Separate regions with crisp `1px` `--sn-border` hairlines rather than muddy drop shadows or heavy blur glass.
5. **Responsive Discipline**: Collapse the `170px` Swiss rail cleanly into a stacked header below `lg` (`1024px`) and keep multi-column ledgers inside `min-w-0 overflow-x-auto` containers so `390px` viewports never overflow horizontally.

---

## 4. Quick Integration Example

```tsx
<div className="sn-root min-h-full w-full overflow-x-hidden">
  <SnSwissSection index="01" kicker="DIRECTORY" title="Active Chapters">
    <SnDisplayHeading as="h1" size="hero" period>
      Build In Public
    </SnDisplayHeading>
    <SnActionButton variant="primary">Join Network</SnActionButton>
  </SnSwissSection>
</div>
```
