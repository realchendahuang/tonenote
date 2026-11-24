# Cloudflare Kumo Edge Developer System — AI Coding Skill (`cloudflare-kumo`)

Use this skill to design and build global edge-compute platforms, Workers dashboards, R2/DNS/WAF control planes, and Zero-Trust developer settings grounded in **Cloudflare Kumo's semantic design-token grammar (`cloudflare/kumo`, MIT)**: strict three-tier semantic surfaces (warm-stone `#FAF9F7` / `#FFFFFF` / `#F2EFE9` in Light ↔ obsidian `#0C0B0A` / `#151412` / `#1E1C19` in Dark), WCAG 2.1 AA calibrated Cloudflare signal orange (`#C2410C` Light / `#F6821F` with `#140902` ink Dark), crisp `1px` architectural grid hairlines, `Space Grotesk` display headings, `Inter` UI sans, and `JetBrains Mono` tabular telemetry.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--kmo-*` semantic tokens exclusively:

| Role                        | CSS Token (`tokens.css`)                                                                           | Light (`:root`)                                           | Dark (`.dark`)                                            |
| :-------------------------- | :------------------------------------------------------------------------------------------------- | :-------------------------------------------------------- | :-------------------------------------------------------- |
| Base / Surface / Elevated   | `--kmo-bg` / `--kmo-surface` / `--kmo-elevated`                                                    | `#faf9f7` / `#ffffff` / `#ffffff`                         | `#0c0b0a` / `#151412` / `#1e1c19`                         |
| Recessed Well & Code        | `--kmo-recessed` / `--kmo-code`                                                                    | `#f2efe9` / `#f5f2ec`                                     | `#11100e` / `#100f0d`                                     |
| Signal & Primary Action     | `--kmo-signal` / `--kmo-primary` / `--kmo-on-primary`                                              | `#f6821f` / `#c2410c` / `#ffffff`                         | `#f6821f` / `#f6821f` / `#140902`                         |
| Inline Brand & Soft Surface | `--kmo-primary-ink` / `--kmo-primary-soft` / `--kmo-primary-border`                                | `#b53c0a` / `#fff3eb` / `#fdba74`                         | `#ff9b47` / `#2d1a0a` / `#6e3a10`                         |
| Warm Neutral Ink Ladder     | `--kmo-ink` / `--kmo-ink-secondary` / `--kmo-ink-muted`                                            | `#161412` / `#45403a` / `#5e5850`                         | `#f5f3ef` / `#c9c3b8` / `#a39c91`                         |
| 1px Hairline & Control Line | `--kmo-hairline` / `--kmo-line`                                                                    | `#e5e0d8` / `#d4cdc3`                                     | `#282521` / `#3a352f`                                     |
| Product & Telemetry Inks    | `--kmo-info-ink` / `--kmo-success-ink` / `--kmo-warning-ink` / `--kmo-danger-ink` / `--kmo-ai-ink` | `#0e5a8a` / `#0f6640` / `#8a3e05` / `#b02026` / `#6d28d9` | `#6ec4ff` / `#5ee0a0` / `#fbbf4a` / `#ff8c91` / `#c4b5fd` |
| Typography Stacks           | `--kmo-font-display` / `--kmo-font-sans` / `--kmo-font-mono`                                       | `Space Grotesk` / `Inter` / `JetBrains Mono`              | same                                                      |
| Radii & Edge Motion         | `--kmo-radius-sm` / `--kmo-radius-md` / `--kmo-dur-fast`                                           | `6px` / `8px` / `100ms`                                   | same                                                      |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                            |
| :---------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons, badges, tabs, code blocks & meters     | `primitives.tsx`                 | `<EdgeLoomMark>`, `<KmoButton>`, `<KmoBadge>`, `<KmoPanel>`, `<KmoInput>`, `<KmoSwitch>`, `<KmoBanner>`, `<KmoSegmented>`, `<KmoTabs>`, `<KmoCodeBlock>`, `<KmoMeter>`, `<KmoToast>` |
| Developer platform landing & live edge sandbox  | `examples/landing.tsx`           | Full-width `<nav>` header, `.kmo-grid-backdrop` architectural hero, interactive Workers/R2/WAF/AI code runner, SVG Anycast mesh, 4-pillar hairline grid, developer footer            |
| Left-rail Cloudflare Dashboard console          | `examples/workspace.tsx`         | Zone switcher breadcrumb, left sidebar rail with quotas, Workers/DNS/R2/WAF table with orange-cloud proxy toggles, inline rule creator, and elevated resource inspector              |
| Real-time `wrangler tail` & execution waterfall | `examples/content-or-chat.tsx`   | Environment switcher, interactive method/PoP/path edge simulator, filterable trace stream, sub-millisecond phase waterfall, headers table, and JSON payload viewer                   |
| Scoped API tokens & Zero-Trust origin hardening | `examples/auth-and-settings.tsx` | Validated CIDR allowlist token issuer with copyable secret reveal, active token roll/revoke inventory, DNSSEC/mTLS/Bot/TLS 1.3 hardening meter, and recent audit events              |

---

## Step 3: Semantic Token Discipline & Dual Polarity

1. **Zero Raw Palette Drift**: Author all surfaces through `--kmo-bg`, `--kmo-surface`, `--kmo-elevated`, and `--kmo-recessed` so `.dark` transitions seamlessly from warm-stone to obsidian without conditional dark utility sprawl.
2. **WCAG AA Signal Orange Rules**: Never put white text on raw `#F6821F` (`2.74:1` failure). In Light mode, route solid CTAs to `--kmo-primary` (`#C2410C` + `#FFFFFF` = `5.18:1`) and inline accents to `--kmo-primary-ink` (`#B53C0A` = `5.81:1`). In Dark mode, pair high-energy `--kmo-primary` (`#F6821F`) with obsidian `--kmo-on-primary` (`#140902` = `7.60:1` AAA).
3. **1px Architectural Hairline Grid**: Define structure with `1px solid` `--kmo-hairline` seams, `--kmo-line` interactive control borders, and `.kmo-grid-backdrop` technical framing rather than soft consumer drop shadows.
4. **Accessible Base UI Ergonomics**: Enforce `.kmo-focus` dual-ring outlines, `.kmo-input-error` (`aria-invalid="true"` + `role="alert"`), `.kmo-tabular` on telemetry numbers, and `overflow-x-auto` on all route/DNS tables.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use calibrated semantic tokens and hairline-framed panels:
  ```tsx
  <KmoButton variant="primary" size="md">
    Deploy Worker Isolate
  </KmoButton>
  ```
- **DON'T** put white labels on raw `#F6821F` or add glowing consumer shadows:
  ```tsx
  {
    /* BAD: 2.74:1 contrast failure and noisy outer glow */
  }
  <button className="rounded-full bg-[#F6821F] text-white shadow-[0_0_24px_#F6821F]">
    Deploy
  </button>;
  ```
- **DO** render IATA PoP codes (`NRT`, `FRA`, `SJC`, `IAD`), CIDR ranges, and isolate latency in `--kmo-font-mono` with `.kmo-tabular`.
- **DON'T** embed Cloudflare cloud logos or trademarks — use clean-room `<EdgeLoomMark>` or the host application's identity.

---

## Step 5: Host Adoption Checklist

- Keep host routing, Workers API clients, and auth hooks untouched; bind `--kmo-*` CSS custom properties cleanly at the theme layer.
- Load `Space Grotesk`, `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json` font URLs so architectural headings, bilingual UI copy, and monospace DNS/WAF telemetry render cleanly together.
- Verify Light (`:root`), Dark (`.dark`), `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid children), and WCAG 2.1 AA contrast across all interactive states.
