# HarmonyOS Design — AI Coding Skill (`huawei-harmonyos`)

Use this skill to build HarmonyOS-inspired multi-device OS interfaces, Super Device (`超级终端`) connection hubs, Live View (`实况窗`) dynamic capsules, Control Center vertical sliders, `2x2` / `2x4` Service Widgets (`万能卡片`), and grouped system settings using **Cosmic Blue (`#0a59f7` / `#317af7`)**, snowy-gray `#f1f3f5` light grounds with pure `#ffffff` `24px` continuous superellipse cards, and OLED `#000000` / `#191a1c` / `#26282b` dark layers.

---

## Step 1: Read the Token Architecture

Inspect `DESIGN.md` and `tokens.css` before writing UI. Always bind semantic `--hm-*` variables rather than hardcoded hex values:

| Role                           | CSS Token (`tokens.css`)                                              | Light (`:root`)                     | Dark (`.dark`)                      |
| :----------------------------- | :-------------------------------------------------------------------- | :---------------------------------- | :---------------------------------- |
| Canvas & Card Surfaces         | `--hm-bg-canvas` / `--hm-bg-surface` / `--hm-bg-elevated`             | `#f1f3f5` / `#ffffff` / `#ffffff`   | `#000000` / `#191a1c` / `#26282b`   |
| Subtle Wells & Glass Layer     | `--hm-bg-subtle` / `--hm-bg-glass` / `--hm-bg-capsule`                | `#e6e9ed` / frosted / `#181a1c`     | `#26282b` / frosted / `#191a1c`     |
| Content Ink Scale              | `--hm-ink` / `--hm-ink-secondary` / `--hm-ink-muted`                  | `#181a1c` / `#4a4e56` / `#5a5e66`   | `#f2f4f7` / `#c2c6ce` / `#a6abb2`   |
| Cosmic Blue Accent Ladder      | `--hm-primary` / `--hm-primary-text` / `--hm-primary-soft`            | `#0a59f7` / `#0a59f7` / `#e6effe`   | `#317af7` / `#5291ff` / `#14233f`   |
| Super Device Orbit & Borders   | `--hm-orbit-glow` / `--hm-orbit-ring` / `--hm-border`                 | Cosmic Blue glow + `8%` hairline    | Deep Cosmic glow + `9%` hairline    |
| Typography                     | `--hm-font-display` / `--hm-font-sans` / `--hm-font-mono`             | `Plus Jakarta Sans` + `Noto Sans SC`| same                                |
| Geometry & Motion              | `--hm-radius-card` (`24px`), `--hm-radius-lg` (`20px`), `--hm-dur-base` (`240ms`) | `--hm-ease-spring`     | same                                |

---

## Step 2: Progressive Scene Lookup

| When building...                                           | Inspect first                    | Signature patterns                                                                                                                               |
| :--------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| Cosmic Blue pills, `24px` cards, Live View, vertical sliders | `primitives.tsx`               | `<HarmonyRingMark>`, `<HmCard>`, `<HmLiveCapsule>`, `<HmVerticalSlider>`, `<HmServiceWidget>`, `<HmButton>`, `<HmSwitch>`, `<HmTextField>`      |
| OS showcase hero, Live View strip & Service Widget grid    | `examples/landing.tsx`           | `.hm-horizon` atmospheric top glow, interactive Live View capsule switcher, and `2x2` / `2x4` Service Widgets                                    |
| Super Device orbital hub & Control Center                  | `examples/workspace.tsx`         | Interactive circular Super Device device ring with magnetic docking beams, media/screen handoff, vertical brightness/volume sliders & quick tiles|
| Cross-device assistant & smart continuity cards            | `examples/content-or-chat.tsx`   | Conversational assistant thread with live cross-device handoff widgets (MatePad, Car Cockpit, flight status) and interactive composer            |
| Grouped system settings & HarmonyOS account sign-in        | `examples/auth-and-settings.tsx` | Snowy-gray `#f1f3f5` / OLED `#000000` grouped `24px` settings lists, trusted device manager, and validated verification sign-in                  |

---

## Step 3: Accessibility & Interaction Rules

1. **Continuous Superellipse Cards**: Use `--hm-radius-card` (`24px`) on `--hm-bg-surface` cards over `--hm-bg-canvas` so card boundaries remain legible even without thick outlines.
2. **Keyboard-Accessible Sliders & Capsules**: `<HmVerticalSlider>` exposes `role="slider"` with ArrowUp/ArrowDown support; `<HmLiveCapsule>` uses `aria-expanded` to reveal expanded live activity details cleanly.
3. **Focus & Validation**: Apply `.hm-focus-ring` (`--hm-border-focus` + `--hm-shadow-focus`) on inputs and `.hm-input-error` + `aria-invalid="true"` + `role="alert"` on invalid fields.
4. **Reduced Motion**: Keep `.hm-orbit-pulse`, `.hm-capsule-expand`, `.hm-control`, and `.hm-skeleton` respecting `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Examples

- **DO** float `24px` white/charcoal cards over `--hm-bg-canvas` with restrained Cosmic Blue signals:
  ```tsx
  <div
    className="p-5"
    style={{
      backgroundColor: "var(--hm-bg-surface)",
      borderRadius: "var(--hm-radius-card)",
      boxShadow: "var(--hm-shadow-card)",
    }}
  >
    <span style={{ color: "var(--hm-primary-text)" }}>Super Device Connected</span>
  </div>
  ```
- **DON'T** use sharp corners or loud multi-color neon gradients on HarmonyOS Control Center surfaces:
  ```tsx
  {/* BAD: violates HarmonyOS snowy-gray/OLED optical calm */}
  <div className="rounded-sm bg-gradient-to-r from-fuchsia-500 to-cyan-400 p-4 shadow-2xl" />
  ```

---

## Step 5: Host Adoption Checklist

- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json` `fontImportUrls`.
- Replace `HarmonyRingMark` with your host application emblem; never copy Huawei's proprietary petal trademark.
- Verify both Light (`:root`) and Dark (`.dark`) polarity, mobile horizontal-overflow safety (`min-w-0`), and `prefers-reduced-motion` compliance.
