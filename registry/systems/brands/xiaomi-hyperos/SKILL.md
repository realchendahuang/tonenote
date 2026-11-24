# Xiaomi HyperOS Alive Design — AI Coding Skill (`xiaomi-hyperos`)

Use this skill to craft Xiaomi HyperOS interfaces featuring **Magazine Lockscreen (`杂志锁屏`)** depth typography, **HyperConnect (`澎湃智联`)** Human × Car × Home device cards (Phone, Car SU7, Home AC, Smart Speaker), **Alive Control Center** frosted tiles, floating **XiaoAi (`小爱同学`)** conversational cards, and **Xiaomi Account** pill authentication — anchored in calibrated **Xiaomi Orange (`#e05a00` primary / `#ff6900` brand highlight)**, **HyperOS System Blue (`#2b73ff` / `#3482ff`)**, `22px` alive frosted cards, and `#0a0a0c` / `#1c1c1e` / `#2e2e2e` dark surfaces.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before implementing UI. Always consume semantic `--mi-*` CSS variables:

| Role                           | CSS Token (`tokens.css`)                                              | Light (`:root`)                     | Dark (`.dark`)                      |
| :----------------------------- | :-------------------------------------------------------------------- | :---------------------------------- | :---------------------------------- |
| Canvas & Alive Surfaces        | `--mi-bg-canvas` / `--mi-bg-surface` / `--mi-bg-elevated`             | `#f5f6f8` / `#ffffff` / `#ffffff`   | `#0a0a0c` / `#1c1c1e` / `#2e2e2e`   |
| Frosted Glass & Lockscreen     | `--mi-bg-glass` / `--mi-bg-subtle` / `--mi-bg-stage`                  | frosted / `#eceef2` / `#111216`     | frosted / `#262629` / `#14151a`     |
| Content Ink Scale              | `--mi-ink` / `--mi-ink-secondary` / `--mi-ink-muted`                  | `#1d1d1f` / `#4c5056` / `#5c6066`   | `#f5f5f7` / `#c6c8ce` / `#a3a7ad`   |
| Xiaomi Orange Scale            | `--mi-primary` / `--mi-primary-text` / `--mi-brand-orange`            | `#e05a00` / `#b84700` / `#ff6900`   | `#e05a00` / `#ff8a3d` / `#ff6900`   |
| HyperOS System Blue            | `--mi-blue` / `--mi-blue-soft` / `--mi-blue-text`                     | `#2b73ff` / `#e8f0ff` / `#1f5fd6`   | `#3482ff` / `#142645` / `#6ba4ff`   |
| Typography                     | `--mi-font-display` / `--mi-font-sans` / `--mi-font-mono`             | `DM Sans` + `Noto Sans SC`          | same                                |
| Geometry & Motion              | `--mi-radius-card` (`22px`), `--mi-radius-pill` (`9999px`), `--mi-dur-alive` (`360ms`) | `--mi-ease-alive` | same                             |

---

## Step 2: Progressive Scene Lookup

| When building...                                           | Inspect first                    | Signature patterns                                                                                                                               |
| :--------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| Xiaomi Orange pills, `22px` cards, Alive tiles, device cards | `primitives.tsx`               | `<HyperSquircleMark>`, `<MiCard>`, `<MiControlTile>`, `<MiDeviceCard>`, `<MiButton>`, `<MiSwitch>`, `<MiTextField pill>`                        |
| Magazine Lockscreen depth hero & Human × Car × Home story  | `examples/landing.tsx`           | Layered depth `09:41` lockscreen clock switcher, warm/cool depth themes, "处处焕新，一见如新" hero, and ecosystem pillar strip                    |
| HyperConnect device dashboard & Alive Control Center       | `examples/workspace.tsx`         | Live interactive cards for Phone, Car SU7 (climate/range/trunk), Home AC (temp stepper), Speaker, plus frosted Control Center grid               |
| Floating XiaoAi assistant & executable scene cards         | `examples/content-or-chat.tsx`   | Floating frosted XiaoAi assistant conversation triggering multi-device SU7 + Mijia AC + lighting automations in one tap                          |
| Xiaomi Account pill sign-in & HyperOS system preferences   | `examples/auth-and-settings.tsx` | Full-pill Xiaomi Account SMS/password verification form with inline `role="alert"` errors alongside HyperConnect & visual switches               |

---

## Step 3: Accessibility & Interaction Rules

1. **Orange Contrast Separation**: Use `--mi-primary` (`#e05a00`) for white-text interactive buttons and `--mi-primary-text` (`#b84700` Light / `#ff8a3d` Dark) for readable links; keep `--mi-brand-orange` (`#ff6900`) strictly for non-text marks, squircle contours, and highlight accents.
2. **Alive Frosted Tiles**: Always expose `aria-pressed` on `<MiControlTile>` and switch cleanly between `.mi-glass` neutral resting fill and `--mi-blue` / `--mi-primary` active fill.
3. **Focus & Validation**: Use `.mi-focus-ring` (`--mi-border-focus` + `--mi-shadow-focus`) on inputs and `.mi-input-error` + `aria-invalid="true"` + `role="alert"` on invalid Xiaomi Account fields.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` for `.mi-alive-breathe`, `.mi-sheet-in`, `.mi-control`, and `.mi-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** build `22px` HyperConnect device cards with clear domain badges and semantic tokens:
  ```tsx
  <div
    className="p-5"
    style={{
      backgroundColor: "var(--mi-bg-surface)",
      borderRadius: "var(--mi-radius-card)",
      border: "1px solid var(--mi-border)",
    }}
  >
    <span style={{ color: "var(--mi-blue-text)" }}>HyperConnect · SU7 Max</span>
  </div>
  ```
- **DON'T** put white text on `#ff6900` buttons or ignore the measured dark surface ladder:
  ```tsx
  {/* BAD: white text on #ff6900 fails UI contrast threshold */}
  <button style={{ backgroundColor: "#ff6900", color: "#ffffff" }}>Sign In</button>
  ```

---

## Step 5: Host Adoption Checklist

- Load `DM Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Replace `HyperSquircleMark` with your host application mark; never use Xiaomi's proprietary "mi" logo SVG.
- Verify Light (`:root`) and Dark (`.dark`) polarity, mobile layout safety (`min-w-0`), and `prefers-reduced-motion` behavior.
