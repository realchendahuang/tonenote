# Linear Dark-First Engineering Craft — AI Coding Skill (`linear`)

Use this skill when building ultra-crisp, keyboard-first developer tools, issue trackers, changelogs, and dark-first SaaS surfaces aligned with **Linear's 2024+ UI Redesign** (LCH 3-parameter theme system, monochrome obsidian `#08090a`–`#191a1b` stepped panels, `1px` top-edge specular hairlines, `Inter Display` + `Inter Variable (cv01, ss03)`, and `0ms`/`140ms` micro-motion).

---

## 1. Mandatory Pre-Flight Reading

1. `DESIGN.md` — 2024 LCH `Base / Accent / Contrast` model, four-step obsidian surface ladder, `Inter Display` optical register, `1.5px` surgical iconography, `0ms/140ms` motion specs, edge states, and Anti-Slop redlines.
2. `tokens.css` — All `--lin-*` Light + Dark + `.lin-high-contrast` tokens, `.lin-root-type`, `.lin-display`, `.lin-edge-card`, `.lin-kbd`, `.lin-cmd-panel`, `.lin-row-hover`, `.lin-micro`, and `.lin-skeleton`.

---

## 2. Verified Token Quick-Reference Table

| Role               | Token / Class                                                                 | Dark Mode (Default)                                           | Light Mode                                     | Rule                                                             |
| :----------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------ | :--------------------------------------------- | :--------------------------------------------------------------- |
| LCH Theme Seeds    | `--lin-lch-base` / `--lin-lch-accent` / `--lin-lch-contrast`                  | `lch(3.8% 1.2 260)` / `lch(54% 58 282)` / `1`                 | `lch(98.5% 0.5 260)` / `lch(48% 52 282)` / `1` | Boost contrast via `.lin-high-contrast` (`1.35`)                 |
| Stepped Canvas     | `--lin-bg` → `--lin-bg-base` → `--lin-bg-panel` → `--lin-bg-elevated`         | `#08090a` → `#0f1011` → `#141516` → `#191a1b`                 | `#ffffff` → `#f7f8f8` → `#f2f3f5` → `#ffffff`  | Depth via surface step + `1px` border, zero resting drop shadows |
| Borders & Specular | `--lin-border` / `--lin-specular-top`                                         | `rgba(255,255,255,0.08)` / `rgba(255,255,255,0.12)`           | `rgba(8,9,10,0.09)` / `rgba(255,255,255,0.9)`  | Apply `.lin-edge-card` on elevated panels                        |
| Ink Hierarchy      | `--lin-ink` / `--lin-ink-secondary` / `--lin-ink-muted`                       | `#f7f8f8` / `#d0d6e0` / `#8a8f98`                             | `#0f1011` / `#3c4048` / `#666b75`              | Primary headings, prose, metadata/IDs                            |
| Restrained Accents | `--lin-indigo` / `--lin-cta-chalk-bg` / `--lin-red`                           | `#5e6ad2` / `#e5e5e6` / `#eb5757`                             | `#5e6ad2` / `#141516` / `#d94343`              | Ration indigo to focus/active/done; Chalk for hero CTA           |
| Typography         | `--lin-font-display` (`.lin-display`) / `--lin-font-sans` / `--lin-font-mono` | `Inter` (`opsz 32`) / `Inter (cv01, ss03)` / `JetBrains Mono` | Same                                           | Always `tabular-nums` on IDs, dates, counts                      |
| Motion & Loading   | `--lin-dur-instant` (`0ms`) / `--lin-dur-micro` (`140ms`) / `.lin-skeleton`   | `0ms` hover-in, `140ms` quad out                              | Same                                           | Zero spring bounce; honors `prefers-reduced-motion`              |

---

## 3. Progressive Few-Shot Lookup

| When building...                                                                                    | Read first                       | Key patterns & primitives                                                                                                                                                                                                              |
| :-------------------------------------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surface ladder, LCH high-contrast, buttons, validated inputs, skeletons, `1.5px` icons, `140ms` lab | `primitives.tsx`                 | `<LinearButton>` (`chalk` / `indigo` / `surface` / `ghost` + `loading`), `<LinearInput>`, `<LinearSkeleton>`, `<LinearStatusIcon>`, `<LinearPriorityIcon>`, `<LinearKbd>`, `<LinearTag>`, `<LinearSwitch>`, `<LinearSegmentedControl>` |
| Monochrome obsidian landing hero, Chalk CTAs & specular Bento grid                                  | `examples/landing.tsx`           | Sticky `blur(20px)` header, `.lin-display` headline (zero purple glow spotlight), interactive issue mini-stage, `.lin-edge-card` Bento grid                                                                                            |
| Keyboard-first issue tracker with live `⌘K` Command Palette                                         | `examples/workspace.tsx`         | Compact sidebar, inline status/priority filters, interactive `⌘K` `.lin-cmd-panel`, clickable `<LinearStatusIcon>`, `.lin-row-hover` rows                                                                                              |
| Release changelog & engineering RFC spec feed                                                       | `examples/content-or-chat.tsx`   | Chronological release timeline (`tabular-nums`), metric diff pills, milestone progress bar, status composer                                                                                                                            |
| Workspace settings, LCH high-contrast toggle, shortcut tester & validated sign-in                   | `examples/auth-and-settings.tsx` | Live `.lin-high-contrast` toggle, interactive keymap tester, validated `<LinearInput>` magic-link sign-in with `loading` state                                                                                                         |

---

## 4. Seven-State Interaction & Edge-Case Rules

1. **Default**: Stepped obsidian plane (`--lin-bg-panel`) + `.lin-edge-card` (`1px` border + `inset 0 1px 0` specular top edge).
2. **Hover**: `.lin-row-hover` transitions in at `0ms` (`--lin-bg-hover`) and fades out in `140ms` (`--lin-ease-quad`).
3. **Active / Pressed**: `.lin-micro:active:not(:disabled)` applies crisp `scale(0.98)` with zero bounce overshoot.
4. **Focus-Visible**: Every button, switch, tab, and `<LinearInput>` shows a `2px` `var(--lin-indigo)` ring (`outline-offset: 2px`) on keyboard navigation.
5. **Disabled**: `opacity: 0.45`, `cursor: not-allowed`, no hover brightness or scale transform.
6. **Loading**: `<LinearButton loading>` sets `aria-busy="true"`, disables click, and renders an inline `Loader2` spinner; async content uses `<LinearSkeleton>` (`.lin-skeleton`).
7. **Error**: `<LinearInput error="...">` sets `aria-invalid="true"`, highlights the border with `var(--lin-red)`, and renders an accessible `role="alert"` message.

---

## 5. Concrete Do / Don't Code Snippets

### Do — Monochrome Obsidian Card + Validated Input + Chalk/Indigo Actions

```tsx
<section
  style={{ backgroundColor: "var(--lin-bg-panel)" }}
  className="lin-edge-card space-y-4 rounded-[12px] p-5"
>
  <h2 className="lin-display text-xl font-medium tracking-[-0.02em] text-[var(--lin-ink)]">
    Deploy Sync Engine
  </h2>
  <LinearInput
    label="Work email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    error={emailError}
  />
  <LinearButton variant="indigo" loading={submitting} type="submit">
    Continue
  </LinearButton>
</section>
```

### Don't — Neon Purple Hero Glow, Heavy Drop Shadows, or Hardcoded White

```tsx
// WRONG: Outdated neon purple hero spotlight + heavy blur shadow + hardcoded bg-white
<div className="bg-[radial-gradient(ellipse_at_top,#7170ff55,transparent)] shadow-2xl">
  <button className="bg-white text-black transition-all duration-500 hover:scale-105">
    Submit
  </button>
</div>
```

---

## 6. Host Migration Checklist

- [ ] Load `Inter` Variable (`opsz=14..32`, weights `400..700`) and `JetBrains Mono` from Google Fonts (zero binary font files).
- [ ] Apply `.lin-root-type` on the app root and `.lin-display` on `24px+` headings.
- [ ] Ensure `.dark` is supported as the flagship register and `:root` Light Mode maintains AA/AAA legibility.
- [ ] Wire `.lin-high-contrast` on a theme root container when users enable Linear-style high-contrast mode.
- [ ] Replace any `bg-white` or hardcoded hex fills with `var(--lin-white)` and `--lin-*` semantic variables.
- [ ] Verify every form uses `<LinearInput>` error states (`aria-invalid` + `role="alert"`) and `<LinearButton loading>` during submission.
