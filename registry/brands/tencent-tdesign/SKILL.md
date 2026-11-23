# Tencent TDesign Cross-Platform System — AI Coding Skill (`tencent-tdesign`)

Use this skill to design and build enterprise cloud portals, multi-terminal release consoles, and unified Web + Mobile + Mini-Program interfaces grounded in **TDesign's CSS variable grammar (`Tencent/tdesign` & `Tencent/tdesign-common`)**: disciplined `#0052D9` brand blue (`#699EF5` with `#071429` dark ink in Dark Mode), breathable `#F3F3F3` / `#FFFFFF` (`#181818` / `#242424` Dark) neutral planes, strict `8px` spacing modules (`--tds-space-1`..`--tds-space-5`), and `3px / 6px / 9px` radii.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--tds-*` custom properties consistently:

| Role                         | CSS Token (`tokens.css`)                                      | Light (`:root`)                   | Dark (`.dark`)                    |
| :--------------------------- | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Page / Container / Secondary | `--tds-bg-page` / `--tds-bg-container` / `--tds-bg-secondary` | `#f3f3f3` / `#ffffff` / `#f3f3f3` | `#181818` / `#242424` / `#2c2c2c` |
| Component Well               | `--tds-bg-component`                                          | `#eeeeee`                         | `#383838`                         |
| Brand Blue & On-Brand Ink    | `--tds-brand` / `--tds-ink-on-brand`                          | `#0052d9` / `#ffffff`             | `#699ef5` / `#071429`             |
| Soft Brand Tint & Ink        | `--tds-brand-soft` / `--tds-brand-ink-soft`                   | `#f2f3ff` / `#0047bd`             | `#16243d` / `#85b1f8`             |
| Neutral Ink Ladder           | `--tds-ink` / `--tds-ink-secondary` / `--tds-ink-muted`       | `#181818` / `#4b4b4b` / `#595959` | `#f3f3f3` / `#c4c4c4` / `#a8a8a8` |
| Borders & Hairlines          | `--tds-border` / `--tds-stroke`                               | `#dcdcdc` / `#e7e7e7`             | `#4b4b4b` / `#333333`             |
| Status Inks                  | `--tds-success-ink` / `--tds-warning-ink` / `--tds-error-ink` | `#146b46` / `#8f4700` / `#b52520` | `#5cd69c` / `#ffae63` / `#ff8f8a` |
| 8px Spacing Scale            | `--tds-space-1` .. `--tds-space-5`                            | `4px / 8px / 16px / 24px / 32px`  | same                              |
| Multi-Terminal Radii         | `--tds-radius-sm` / `--tds-radius-md` / `--tds-radius-lg`     | `3px` / `6px` / `9px`             | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                           | Read first                       | Key primitives & patterns                                                                                                                                                                                   |
| :----------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enterprise controls, 8px ruler, 7 states   | `primitives.tsx`                 | `<HarborGridMark>`, `<TdsButton variant="base \| outline \| dashed \| text \| danger" loading>`, `<TdsTag>`, `<TdsCard>`, `<TdsInput error>`, `<TdsSwitch>`, `<TdsBanner>`, `<TdsSpinner>`, `<TdsSkeleton>` |
| Multi-terminal portal & live preview       | `examples/landing.tsx`           | `#F3F3F3` page shell, interactive Web / Mobile H5 / Mini-Program switcher, structured `8px` KPI cards, and multi-terminal service status                                                                    |
| Cross-channel service rollout table        | `examples/workspace.tsx`         | Channel filters (`Web \| Mini-Program \| iOS \| Android`), dense `overflow-x-auto` rollout table with progress bars, batch toggle, and empty-state reset                                                    |
| Desktop + Mini-Program token parity studio | `examples/content-or-chat.tsx`   | Side-by-side live Desktop console card & Mini-Program touch card sharing `--tds-*` tokens, plus interactive engineering sign-off Q&A                                                                        |
| Enterprise OAuth & terminal configuration  | `examples/auth-and-settings.tsx` | Dual Corporate ID / Mini-Program Passkey auth with strict error feedback, `8px` spacing density switches, and audit controls                                                                                |

---

## Step 3: Interactive States & Cross-Terminal Semantics

1. **Unified Brand Polarity**: In Light mode, `#FFFFFF` on `--tds-brand` (`#0052D9`) achieves `6.54:1` (AA+). In `.dark`, `--tds-brand` steps up to `#699EF5` paired with `--tds-ink-on-brand` (`#071429`, `6.84:1` AA+).
2. **8px Modular Rhythm**: Keep card padding (`16px` / `24px`), section gaps (`16px` / `24px`), and inner control spacing (`8px`) snapped to `--tds-space-1`..`--tds-space-5`.
3. **Desktop vs. Mini-Program Radius Parity**: Use `3px` (`--tds-radius-sm`) for compact desktop buttons/tags, `6px` (`--tds-radius-md`) for enterprise cards, and `9px` (`--tds-radius-lg`) for mobile mini-program cards and modals.
4. **Accessible States**: Enforce `.tds-focus`, `.tds-input-error` (`aria-invalid="true"` + `role="alert"`), `<TdsSpinner>` loading states, and zero-result filter resets.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair breathable `#F3F3F3` (`--tds-bg-page`) with `#FFFFFF` (`--tds-bg-container`) cards and `3px`–`6px` enterprise controls:
  ```tsx
  <TdsButton variant="base" size="md">
    Promote to Mini-Program
  </TdsButton>
  ```
- **DON'T** put pure white text on Dark-mode `#699EF5` or clutter breathable TDesign containers with neon glow shadows:
  ```tsx
  {
    /* BAD: failing dark-mode contrast and noisy consumer glow */
  }
  <button className="rounded-full bg-[#699EF5] text-white shadow-[0_0_24px_#0052D9]">
    Deploy
  </button>;
  ```
- **DO** use `.tds-tabular` on rollout ratios, version builds, and latency telemetry.
- **DON'T** embed Tencent or TDesign trademarks — use the clean-room `HarborGridMark` or host brand emblem.

---

## Step 5: Host Adoption Checklist

- Keep host application routes and API state untouched; wire `--tds-*` semantic variables cleanly.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` via `brand.json` font URLs.
- Verify Light (`:root`), Dark (`.dark`), Web & Mini-Program token parity, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid containers), and WCAG AA contrast.
