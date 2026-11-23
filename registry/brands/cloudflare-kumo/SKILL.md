# Cloudflare Kumo Edge Developer System — AI Coding Skill (`cloudflare-kumo`)

Use this skill to design and build global edge-compute consoles, Workers route dashboards, DNS/WAF telemetry panels, and Zero-Trust developer settings grounded in **Cloudflare Kumo's semantic design-token grammar (`cloudflare/kumo`, MIT)**: strict three-tier semantic surfaces (warm-stone `#FAF9F7` / `#FFFFFF` / `#F2EFE9` in Light ↔ obsidian `#0C0B0A` / `#151412` / `#1E1C19` in Dark), WCAG 2.1 AA calibrated signal-orange accents (`#C2410C` Light / `#F38020` with `#140902` ink Dark), crisp `1px` edge hairlines, and tabular monospace telemetry.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--kmo-*` semantic tokens exclusively — never reach for raw utility palette colors:

| Role                        | CSS Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                |
| :-------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Base / Surface / Elevated   | `--kmo-bg` / `--kmo-surface` / `--kmo-elevated`                                   | `#faf9f7` / `#ffffff` / `#ffffff`             | `#0c0b0a` / `#151412` / `#1e1c19`             |
| Recessed Well & Code        | `--kmo-recessed` / `--kmo-code`                                                   | `#f2efe9` / `#f5f2ec`                         | `#11100e` / `#100f0d`                         |
| Signal & Primary Action     | `--kmo-signal` / `--kmo-primary` / `--kmo-on-primary`                             | `#f38020` / `#c2410c` / `#ffffff`             | `#f38020` / `#f38020` / `#140902`             |
| Inline Brand & Soft Surface | `--kmo-primary-ink` / `--kmo-primary-soft` / `--kmo-primary-border`               | `#b53c0a` / `#fff3eb` / `#fdba74`             | `#ff9b47` / `#2d1a0a` / `#6e3a10`             |
| Warm Neutral Ink Ladder     | `--kmo-ink` / `--kmo-ink-secondary` / `--kmo-ink-muted`                           | `#161412` / `#45403a` / `#5e5850`             | `#f5f3ef` / `#c9c3b8` / `#a39c91`             |
| 1px Hairline & Control Line | `--kmo-hairline` / `--kmo-line`                                                   | `#e5e0d8` / `#d4cdc3`                         | `#282521` / `#3a352f`                         |
| Telemetry Semantic Inks     | `--kmo-info-ink` / `--kmo-success-ink` / `--kmo-warning-ink` / `--kmo-danger-ink` | `#0e5a8a` / `#0f6640` / `#8a3e05` / `#b02026` | `#6ec4ff` / `#5ee0a0` / `#fbbf4a` / `#ff8c91` |
| Radii & Edge Motion         | `--kmo-radius-sm` / `--kmo-radius-md` / `--kmo-dur-fast`                          | `6px` / `8px` / `100ms`                       | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                 | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                           |
| :----------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Semantic surfaces, buttons, badges & CIDR inputs | `primitives.tsx`                 | `<EdgeLoomMark>`, `<KmoButton variant="primary \| secondary \| outline \| ghost \| danger" loading>`, `<KmoBadge tone="brand \| info \| success \| warning \| danger \| neutral">`, `<KmoPanel>`, `<KmoInput error>`, `<KmoSwitch>`, `<KmoBanner>`, `<KmoSkeleton>` |
| Global edge platform overview & PoP KPIs         | `examples/landing.tsx`           | `1px` edge grid header, live Anycast region switcher (`Global \| NRT \| FRA \| IAD`), `.kmo-tabular` cold-start & cache-hit cards, and isolate routing summary                                                                                                      |
| Workers routes, DNS zones & WAF rule console     | `examples/workspace.tsx`         | Multi-tab edge console (`Workers \| DNS \| WAF`), orange-cloud edge proxy switch, searchable `overflow-x-auto` monospace table, rule inspector, and empty reset                                                                                                     |
| Live Edge Tail request trace & rule simulator    | `examples/content-or-chat.tsx`   | Split-pane Workers tail stream (`NRT`/`FRA`/`SJC` colos, HTTP verdicts, isolate CPU ms), expandable JSON header payload viewer, and route dry-run tester                                                                                                            |
| Scoped API tokens & Zero-Trust origin policy     | `examples/auth-and-settings.tsx` | Validated CIDR IP allowlist & scoped API token form with `role="alert"` errors, DNSSEC / mTLS / Bot Fight toggles, and security posture audit                                                                                                                       |

---

## Step 3: Semantic Token Discipline & Dual Polarity

1. **Zero Raw Palette Drift**: Always author surfaces through `--kmo-bg` (canvas), `--kmo-surface` (cards/tables), `--kmo-elevated` (drawers/popovers), and `--kmo-recessed` (table headers, filter trays, inset wells) so `.dark` switches seamlessly from warm-stone to obsidian without conditional dark classes.
2. **WCAG AA Signal Orange Rules**: Never put white text on raw `#F38020` (`2.67:1` failure). In Light mode, route solid CTAs to `--kmo-primary` (`#C2410C` + `#FFFFFF` = `5.18:1`) and links to `--kmo-primary-ink` (`#B53C0A` = `5.81:1`). In Dark mode, pair high-energy `--kmo-primary` (`#F38020`) with obsidian `--kmo-on-primary` (`#140902` = `7.40:1` AA+).
3. **1px Technical Hairline Grid**: Define structure with `1px solid` `--kmo-hairline` (dividers and panels) and `--kmo-line` (interactive controls) rather than soft consumer drop shadows.
4. **Accessible Base-UI Ergonomics**: Enforce `.kmo-focus` dual-ring outlines, `.kmo-input-error` (`aria-invalid="true"` + `role="alert"`), `.kmo-tabular` on latency/status telemetry, and `overflow-x-auto` on all route/DNS tables.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use semantic surface layers and calibrated `--kmo-primary` + `--kmo-on-primary` fills:
  ```tsx
  <KmoButton variant="primary" size="md">
    Deploy Worker Isolate
  </KmoButton>
  ```
- **DON'T** put white labels on raw `#F38020` or scatter glowing neon gradients across a technical edge console:
  ```tsx
  {
    /* BAD: 2.67:1 WCAG failure and noisy consumer glow */
  }
  <button className="rounded-full bg-[#F38020] text-white shadow-[0_0_24px_#F38020]">
    Deploy
  </button>;
  ```
- **DO** render IATA PoP codes (`NRT`, `FRA`, `SJC`), CIDR ranges, and isolate latency in `--kmo-font-mono` with `.kmo-tabular`.
- **DON'T** embed Cloudflare cloud logos or trademarks — use clean-room `<EdgeLoomMark>` or the host application's identity.

---

## Step 5: Host Adoption Checklist

- Keep host application routing, Workers API clients, and auth hooks untouched; bind `--kmo-*` CSS custom properties cleanly at the theme layer.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs so bilingual developer copy and monospace DNS/WAF telemetry render cleanly together.
- Verify Light (`:root`), Dark (`.dark`), `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid children), and WCAG 2.1 AA contrast across all states.
