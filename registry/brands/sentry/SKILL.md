# Sentry Application Monitoring — AI Coding Skill (`sentry`)

Use this skill to craft error monitoring consoles, stacktrace inspectors, breadcrumb timelines, crash-free release dashboards, and alert rule managers grounded in **Sentry's open-source UI language**: persistent Deep Plum-Violet (`#362d59` / `#2c2447`) navigation rail paired with a clean `#faf9fb` / `#ffffff` Light workspace (`#161221` / `#1f1a2e` Dark), vivid Iris Purple (`#6c5fc7` / `#9c8df2`) primary actions, and Flame Coral (`#e03e2f` / `#ff6b5e`) error diagnostics.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing views. Consume semantic `--snt-*` tokens instead of hardcoded colors:

| Role                       | CSS Token (`tokens.css`)                                                      | Light (`:root`)                               | Dark (`.dark`)                         |
| :------------------------- | :---------------------------------------------------------------------------- | :-------------------------------------------- | :------------------------------------- |
| Deep Plum Navigation Rail  | `--snt-rail-bg` / `--snt-rail-bg-deep`                                        | `#362d59` / `#2c2447`                         | `#231c3a` / `#1a152c`                  |
| Workspace Canvas / Card    | `--snt-bg-canvas` / `--snt-bg-card`                                           | `#faf9fb` / `#ffffff`                         | `#161221` / `#1f1a2e`                  |
| Subtle Surface / Code Well | `--snt-bg-subtle` / `--snt-bg-code`                                           | `#f2eff8` / `#f7f5fc`                         | `#2a243e` / `#181426`                  |
| Offending Source Highlight | `--snt-bg-code-highlight`                                                     | `#fef0ee`                                     | `rgba(255, 107, 94, 0.18)`             |
| Iris Purple Primary / Ink  | `--snt-iris` / `--snt-ink-on-iris`                                            | `#6c5fc7` / `#ffffff`                         | `#9c8df2` / `#161221`                  |
| Flame Coral Error          | `--snt-error` / `--snt-error-soft`                                            | `#e03e2f` / `#fdeceb`                         | `#ff6b5e` / `rgba(255, 107, 94, 0.18)` |
| Content Ink (1 / 2 / 3)    | `--snt-ink` / `--snt-ink-secondary` / `--snt-ink-muted`                       | `#2b2238` / `#544b66` / `#756c87`             | `#f3f1f8` / `#cbc5dc` / `#9a92b0`      |
| Radii                      | `--snt-radius-xs` / `--snt-radius-sm` / `--snt-radius-md` / `--snt-radius-lg` | `4px` / `6px` / `8px` / `12px`                | same                                   |
| Motion                     | `--snt-dur-snap` (`120ms`), `--snt-dur-frame` (`200ms`)                       | `--snt-ease-snap: cubic-bezier(0.2, 0, 0, 1)` | same                                   |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                    | Read first                       | Key primitives & interaction patterns                                                                                                                                                |
| :-------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iris buttons, 7-state inputs, sparklines, plum rail | `primitives.tsx`                 | `<SentryButton variant="iris \| plum \| outline \| ghost \| danger" loading>`, `<SentryTextField error>`, `<SentryBadge>`, `<SentrySparkline>`, `<SentrySwitch>`, `<SentryPlumRail>` |
| APM product overview & interactive hero debugger    | `examples/landing.tsx`           | Deep Plum header bar, clickable hero stacktrace card with source preview, crash-free session sparklines, and SDK selector                                                            |
| Issues triage stream & search query bar             | `examples/workspace.tsx`         | Persistent Deep Plum rail (collapses cleanly on mobile), search bar (`is:unresolved level:error`), severity pills, mini event sparklines, bulk resolve, and empty-state reset        |
| Stacktrace inspector & breadcrumb timeline          | `examples/content-or-chat.tsx`   | Expandable `In-App` / `Full` stacktrace frames with highlighted offending source lines, filterable breadcrumbs (`http`, `ui.click`, `query`, `error`), and 14-day crash-free chart   |
| Alert rules, DSN management & validation            | `examples/auth-and-settings.tsx` | Copyable/rotatable DSN panel, spike threshold switches, and strictly validated project slug & on-call notification form                                                              |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, stacktrace frame header, search bar, and switch MUST expose a clear focus ring driven by `--snt-border-focus` and `--snt-shadow-focus`.
2. **Loading & Async Ingestion**: Use `<SentryButton loading>` (embedded `<SentrySpinner>`) while submitting triage updates or rotating DSN keys, and `<SentrySkeleton>` while fetching stack frames.
3. **Flame Coral Validation Errors**: Apply `.snt-input-error` (`--snt-error` border + `--snt-shadow-danger` halo), `aria-invalid="true"`, and a `role="alert"` fix hint in `--snt-error-ink`.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.snt-btn-motion`, `.snt-frame-in`, `.snt-pulse`, and `.snt-spinner`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** separate the Deep Plum-Violet rail (`--snt-rail-bg`) from the crisp diagnostic canvas (`--snt-bg-canvas` / `--snt-bg-card`) and highlight offending source rows with `--snt-bg-code-highlight`:
  ```tsx
  <SentryButton variant="iris">Resolve Issue</SentryButton>
  ```
- **DON'T** tint the entire workspace dark purple in Light Mode or use soft pastel pink for fatal exceptions:
  ```tsx
  {
    /* BAD: washes out code readability and breaks Sentry polarity */
  }
  <div className="bg-purple-900 text-pink-200">Stacktrace</div>;
  ```
- **DO** apply `.snt-tabular` (`tabular-nums`) to line numbers, event counts, affected user counts, and crash-free session rates.
- **DON'T** omit the `In-App` vs `Full` frame distinction or collapse error context into plain unformatted paragraphs.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router, telemetry SDKs, and TypeScript models.
- Load `Rubik`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all brand marks clean-room (`FaultWatchMark` or host product icon — zero Sentry trademarks).
- Verify both Light (`:root`) and Dark (`.dark`) themes, `390px` mobile rail collapse (`min-w-0 overflow-x-hidden`), empty-state recovery, and keyboard navigation before shipping.
