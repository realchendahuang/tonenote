# Aurora Glassmorphism — AI Coding Skill (`aurora-glass`)

Use this skill when building serene, atmospheric spatial interfaces grounded in **Aurora Glassmorphism**: deeply diffused `blur(64px)` ambient aurora ribbons floating strictly behind multi-plane `22px` frosted glass panels with `1px` top/side luminous rims, seamless Midnight Dark (`#070a18`) and Airy Light Frost (`#f2f5ff`) polarity, and verified WCAG AA+ legibility.

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Always reference existing `--aur-*` semantic variables rather than hardcoding hex colors or arbitrary Tailwind opacity blacks/whites:

| Role                 | CSS Variable                                                   | Dark (`.dark` · Default)               | Light (`:root`)                        |
| :------------------- | :------------------------------------------------------------- | :------------------------------------- | :------------------------------------- |
| Canvas               | `--aur-bg` / `--aur-bg-alt`                                    | `#070a18` / `#0c1229`                  | `#f2f5ff` / `#f8faff`                  |
| Glass Surface Tiers  | `--aur-glass-subtle` / `--aur-glass-bg` / `--aur-glass-strong` | `rgba(14,21,44,0.48)` → `0.78`         | `rgba(255,255,255,0.62)` → `0.88`      |
| Well & Specular Rims | `--aur-glass-well` / `--aur-rim-top` / `--aur-rim-side`        | `rgba(9,14,32,0.72)` / `white 28%`     | `rgba(242,245,255,0.82)` / `white 96%` |
| Borders              | `--aur-border` / `--aur-border-strong`                         | `rgba(255,255,255,0.13)` / `0.22`      | `rgba(79,70,229,0.14)` / `0.24`        |
| Text Hierarchy       | `--aur-ink` / `--aur-ink-secondary` / `--aur-ink-muted`        | `#f8fafc` / `#cbd5e1` / `#94a3b8`      | `#111827` / `#334155` / `#475569`      |
| Spectral Accents     | `--aur-accent-ink` / `--aur-teal-ink` / `--aur-rose-ink`       | `#a5b4fc` / `#67e8f9` / `#f9a8d4`      | `#4338ca` / `#0e7490` / `#be185d`      |
| Semantic Status      | `--aur-ok` / `--aur-warn` / `--aur-err`                        | `#6ee7b7` / `#fde047` / `#fda4af`      | `#047857` / `#b45309` / `#be123c`      |
| Motion & Radius      | `--aur-ease-drift` / `--aur-ease-glass` / `--aur-radius-panel` | `cubic-bezier(0.22,1,0.36,1)` / `22px` | `cubic-bezier(0.16,1,0.3,1)` / `22px`  |

Ambient mood classes `.aur-mood-boreal`, `.aur-mood-cosmic`, `.aur-mood-dawn` modulate `--aur-orb-1..4` and `--aur-cta-grad` automatically for both dark and light modes.

---

## Step 2: Progressive Few-Shot Lookup & Core Primitives

Inspect only the reference files relevant to the current page:

| Task                                                         | Read First                       | Real Exported Primitives & Patterns                                                                                                                                                                                                                                                       |
| :----------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frosted containers, inputs, switches, loading & error states | `primitives.tsx`                 | `<AurShell>`, `<AurAuroraField>`, `<AurGlassPanel>`, `<AurButton>` (`loading`, `variant`), `<AurField>` (`error`, `aria-invalid`), `<AurSwitch>`, `<AurSegmented>`, `<AurLuminousBadge>`, `<AurMetricMeter>`, `<AurIcon>`, `<AurSpinner>`, `<AurSkeleton>`, `<AurMoodToolbar>` (lab only) |
| Atmospheric product landing with layered depth cards         | `examples/landing.tsx`           | Floating frosted header, live station forecast hero with dynamic Kp geomagnetic ring, layered clarity cards                                                                                                                                                                               |
| Telemetry dashboard, charts & async refresh states           | `examples/workspace.tsx`         | Multi-plane KPI glass grid, interactive 12-hour wave bars, live `<AurSkeleton>` refresh, sensor array toggles                                                                                                                                                                             |
| Research briefings & calm AI advisor stream                  | `examples/content-or-chat.tsx`   | Frosted briefing sidebar, conversational glass bubbles with citation pills, validated prompt composer                                                                                                                                                                                     |
| Floating sign-in with validation & preference switches       | `examples/auth-and-settings.tsx` | Floating auth card with `<AurField>` error validation & loading submit, threshold controls & `<AurSwitch>` list                                                                                                                                                                           |

### Boundary-State Rules (Mandatory Across All Controls)

1. **Focus-Visible**: Every focusable button, tab, switch, and input MUST keep `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]`.
2. **Hover & Active**: Primary `.aur-btn-aurora` lifts `-1.5px` on hover (`200ms var(--aur-ease-glass)`) and settles to `scale(0.985)` on `:active`.
3. **Disabled & Loading**: Disabled buttons drop to `opacity-50 cursor-not-allowed`; async submissions pass `loading` to `<AurButton>` (`aria-busy="true"` + `<AurSpinner />`) and use `<AurSkeleton />` inside frosted cards.
4. **Form Error & Empty States**: Never allow silent fake form success. Invalid inputs set `aria-invalid="true"`, border `--aur-err-border`, tinted `--aur-err-soft`, and render a `role="alert"` message. Filtered lists must show a calm frosted empty state when zero items match.

---

## Step 3: Aurora Glass Do / Don't Code Anti-Patterns

### Anti-Pattern 1 — Stacking Uncontained Blobs & Low-Contrast Glass

```tsx
// DON'T: Raw white/10 glass with hardcoded gray text and uncontained blur (breaks light mode & mobile width)
<div className="bg-white/10 backdrop-blur-sm text-gray-400">
  <div className="absolute -right-40 blur-3xl bg-purple-500" />
</div>

// DO: Contain aurora ribbons in <AurShell> and use calibrated 3-tier frosted classes + semantic inks
<AurShell mood="boreal">
  <AurGlassPanel tier="base" prism className="p-5 text-[var(--aur-ink)]">
    <p className="text-[var(--aur-ink-secondary)]">Clear content over 22px frosted glass.</p>
  </AurGlassPanel>
</AurShell>
```

### Anti-Pattern 2 — Wet Gel Reflections or Spec Jargon Inside Product Copy

```tsx
// DON'T: 50% white glossy cap + leaking CSS specs into user copy
<button className="bg-gradient-to-b from-white/70 to-cyan-400">Enable 22px Blur & WCAG AA</button>

// DO: Matte luminous gradient CTA + authentic domain-facing copy
<AurButton variant="aurora" size="md">Subscribe to Storm Alerts</AurButton>
```

---

## Step 4: Host-App Integration & Anti-Breakage Checklist

1. **Preserve Host Stack**: Import `tokens.css` variables into the host theme layer and map existing buttons/cards/inputs to `.aur-glass-base`, `.aur-btn-aurora`, and `--aur-*` tokens rather than duplicating standalone demo files wholesale.
2. **Verify Dual Polarity**: Confirm every surface switches smoothly between `:root` (Light Frost `#f2f5ff`) and `.dark` (Midnight Zenith `#070a18`) with zero hardcoded `bg-white` or `text-black` leaks.
3. **Zero Horizontal Overflow**: Keep `<AurAuroraField />` inside `overflow-hidden` and put `min-w-0` on every flex/grid child so mobile (`390px`) stays flush.
4. **Reduced Motion & High-Frost Comfort**: Honor `@media (prefers-reduced-motion: reduce)` and expose `highFrost` / `paused` props when building settings screens.
5. **Typography Discipline**: Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC`; apply `font-variant-numeric: tabular-nums` to all metrics and timestamps; avoid Songti serif on Chinese UI labels.
