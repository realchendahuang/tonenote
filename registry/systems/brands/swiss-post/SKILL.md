# Swiss Post Modernist Logistics — AI Coding Skill (`swiss-post`)

Use this skill to craft postal wayfinding portals, national sorting corridor maps, real-time parcel consignment trackers, customs tariff calculators, and 24/7 post-office locker selectors grounded in the **Swiss Post Design System** (`design-system.post.ch` & `post.ch`): unmistakable Swiss Signal Yellow (`#ffcc00`) strictly paired with pure jet black (`#050505`, `13.4:1` AAA contrast), clean postal neutral tiers (`#ffffff` / `#f0efed` / `#e4e3df` Light; `#141412` / `#1f1f1c` Dark), sharp `2px` parcel cards, and crisp `DM Sans` + `JetBrains Mono` Swiss grid typography.

---

## Step 1: Read Foundation Docs & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Always reference CSS custom properties instead of raw hex literals:

| Role                    | CSS Token (`tokens.css`)                                     | Light (`:root`)                               | Dark (`.dark`)                    |
| :---------------------- | :----------------------------------------------------------- | :-------------------------------------------- | :-------------------------------- |
| Canvas / Card           | `--swp-bg-canvas` / `--swp-bg-card`                          | `#ffffff` / `#ffffff`                         | `#141412` / `#1f1f1c`             |
| Subtle / Muted Neutral  | `--swp-bg-subtle` / `--swp-bg-muted`                         | `#f0efed` / `#e4e3df`                         | `#1f1f1c` / `#2b2b27`             |
| Signal Yellow & Ink     | `--swp-yellow` / `--swp-ink-on-yellow`                       | `#ffcc00` / `#050505`                         | `#ffcc00` / `#050505`             |
| Contrast Black CTA      | `--swp-black` / `--swp-ink-on-black`                         | `#050505` / `#ffffff`                         | `#f7f6f2` / `#050505`             |
| Content Ink (1 / 2 / 3) | `--swp-ink` / `--swp-ink-secondary` / `--swp-ink-muted`      | `#050505` / `#474642` / `#666560`             | `#f7f6f2` / `#d4d3cd` / `#a3a199` |
| Semantic Logistics      | `--swp-success` / `--swp-warning` / `--swp-danger`           | `#146b3a` / `#b35c00` / `#c4122e`             | `#4ade80` / `#fbbf24` / `#ff6b81` |
| Typography Stacks       | `--swp-font-display` / `--swp-font-sans` / `--swp-font-mono` | `DM Sans`, `Noto Sans SC`, `JetBrains Mono`   | same                              |
| Sharp Radii             | `--swp-radius-sm` / `--swp-radius-md`                        | `2px` / `4px`                                 | same                              |
| Mechanical Motion       | `--swp-dur-snap` (`120ms`), `--swp-dur-scan` (`220ms`)       | `--swp-ease-grid: cubic-bezier(0.2, 0, 0, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & patterns                                                                                                                                                                 |
| :----------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sharp 2px CTAs, contrast proof, validation fields, skeletons | `primitives.tsx`                 | `<SwpButton variant="yellow \| black \| outline \| ghost \| danger" loading>`, `<SwpTextField error>`, `<SwpBadge>`, `<SwpCard accentTop>`, `<SwpSwitch>`, `<SwpNotice>`, `<SwpSkeleton>` |
| Full `post.ch` header, sorting map, tariff engine & footer   | `examples/landing.tsx`           | `.swp-signage-band` header with `<nav>` + `DE/FR/IT/EN` switcher, Swiss National Sorting Corridor SVG map, live 8.1% VAT customs calculator, multi-column postal footer                   |
| Dispatch ledger, corridor visualizer & 24/7 locker picker    | `examples/workspace.tsx`         | Consignment-linked Swiss corridor route SVG, filterable dispatch table, interactive MyBox 24/7 locker compartment selector, empty-state recovery                                          |
| Real-time parcel tracking & delivery redirection             | `examples/content-or-chat.tsx`   | Multi-parcel selector, 5-stage Swiss hub scan simulator, parcel manifest, instant locker redirection                                                                                      |
| Account sign-in, postal validation & delivery preferences    | `examples/auth-and-settings.tsx` | Validated account + Swiss `CH-8001` postal code form, preferred locker binding, notification switches                                                                                     |

---

## Step 3: Interactive States & Accessibility Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, nav link, locale pill, hub pin, locker tile, switch, and field applies `.swp-snap` to expose `--swp-shadow-focus` (`#050505` in Light Mode, `#ffcc00` in Dark Mode).
2. **Loading & Scan Refreshes**: Show `<SwpButton loading>` (`aria-busy="true"`) with `<SwpSpinner>` during live scan/customs lookups, and `<SwpSkeleton>` while parcel rows load.
3. **Validation Errors**: Apply `.swp-input-error`, `aria-invalid="true"`, and a concrete `role="alert"` fix message in `--swp-danger-ink`.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.swp-snap`, `.swp-scan-slide`, `.swp-beacon`, and `.swp-spinner`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `--swp-yellow` (`#ffcc00`) strictly with `--swp-ink-on-yellow` (`#050505`, `13.4:1` AAA) and crisp `2px` corners:
  ```tsx
  <SwpButton variant="yellow">Track consignment</SwpButton>
  ```
- **DON'T** put white text on Signal Yellow or use soft pill-rounded buttons:
  ```tsx
  {
    /* BAD: 1.56:1 contrast failure and off-brand rounded pill */
  }
  <button className="rounded-full bg-[#ffcc00] text-white">Track</button>;
  ```
- **DO** format consignment codes (`HP-99.40.8214.03`), postal codes (`CH-8001`), weights, and CHF totals with `--swp-font-mono` and `.swp-tabular`.
- **DON'T** hardcode raw light colors onto dark components, fall back to Inter-only typography, or embed Swiss Post cross trademarks.

---

## Step 5: Host Adoption Checklist

- Preserve the host project's routing, API services, and state architecture.
- Import `DM Sans`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json` `fontImportUrls`.
- Keep brand marks clean-room (`HelvetiaParcelMark` or host brand emblem).
- Verify Light (`:root`) and Dark (`.dark`) polarity, narrow mobile stacking (`min-w-0`), keyboard focus rings, and empty/error states.
