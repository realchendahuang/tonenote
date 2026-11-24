# Twilio Paste Accessible Comms API — AI Coding Skill (`twilio-paste`)

Use this skill to build communications API consoles, WCAG-benchmark accessible forms, programmable messaging/voice telemetry logs, and interactive webhook debuggers normalized from **Twilio Paste** (`twilio-labs/paste`, MIT): warm paper-slate `#f4f4f6` / `#ffffff` surfaces, deep navy ink `#121c2d`, bold high-contrast Cobalt (`#0263e0`) dual focus rings, icon-paired inline errors, and crisp `4px–8px` console geometry.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic tokens instead of hardcoding raw hex values:

| Role                           | CSS Token (`tokens.css`)                                                         | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :----------------------------- | :------------------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Paper-Slate Canvas & Card      | `--pst-bg` / `--pst-surface`                                                     | `#f4f4f6` / `#ffffff`             | `#0e1522` / `#161f30`             |
| Deep Navy Console Chrome Rail  | `--pst-rail` / `--pst-rail-surface` / `--pst-rail-ink`                           | `#121c2d` / `#1d2b44` / `#f4f6fa` | `#0a101b` / `#162135` / `#f4f6fa` |
| Subtle / Payload Code Well     | `--pst-surface-subtle` / `--pst-surface-code`                                    | `#eaecee` / `#f7f8fa`             | `#1f2a3f` / `#111827`             |
| Display & UI Font Stacks       | `--pst-font-display` / `--pst-font-sans` / `--pst-font-mono`                     | `Plus Jakarta Sans` / `Inter`     | same                              |
| Cobalt Interactive Primary     | `--pst-primary` / `--pst-primary-ink` / `--pst-ink-on-primary`                   | `#0263e0` / `#0251b8` / `#ffffff` | `#1c6ee8` / `#8ec2ff` / `#ffffff` |
| Signal Crimson & Destructive   | `--pst-crimson` / `--pst-crimson-ink` / `--pst-ink-on-crimson`                   | `#c21b22` / `#a3141a` / `#ffffff` | `#cc242b` / `#ff969a` / `#ffffff` |
| Delivery Semantic Inks         | `--pst-success-ink` / `--pst-warning-ink` / `--pst-neutral-ink`                  | `#0a612d` / `#7d4400` / `#3f495c` | `#6ee39c` / `#ffce70` / `#cbd3e1` |
| Navy Ink Hierarchy (1 / 2 / 3) | `--pst-ink` / `--pst-ink-secondary` / `--pst-ink-muted`                          | `#121c2d` / `#424d61` / `#576277` | `#f4f6fa` / `#c4cddb` / `#9ca8bd` |
| Dual Focus Ring & Borders      | `--pst-border` / `--pst-border-strong` / `--pst-border-focus`                    | `#cacdd8` / `#8891aa` / `#0263e0` | `#2a3750` / `#465778` / `#8ec2ff` |
| Radii & Motion                 | `--pst-radius-sm` (`4px`), `--pst-radius-md` (`8px`), `--pst-dur-fast` (`100ms`) | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                   | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                              |
| :----------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bold focus rings, accessible form trios, delivery badges, callouts | `primitives.tsx`                 | `<PstButton variant="primary \| secondary \| destructive \| success \| link" loading>`, `<PstField required helpText error>`, `<PstBadge tone="primary \| success \| warning \| crimson \| neutral">`, `<PstCard>`, `<PstCallout>`, `<PstSwitch>`, `<PstSkeleton>` |
| Programmable comms API overview & channel switcher                 | `examples/landing.tsx`           | Warm paper-slate hero, SMS / Voice SIP / Verify OTP / Relay switcher, delivery-rate visualizer, and copyable SDK quickstart                                                                                                                                        |
| Message SID delivery log table & inspector                         | `examples/workspace.tsx`         | Searchable Message SID telemetry table, channel & status filters (`Delivered`, `Queued`, `Undelivered`, `Throttled`), SID payload card, and zero-match recovery                                                                                                    |
| Interactive Webhook debugger & replay playground                   | `examples/content-or-chat.tsx`   | Event template selector, HMAC-SHA256 verification toggle, one-click simulated replay, HTTP headers & JSON inspector, and retry timeline                                                                                                                            |
| API keys, signing secrets & Paste form ergonomics                  | `examples/auth-and-settings.tsx` | Gold-standard accessible form (`required` dot, persistent help text, icon-prefixed `role="alert"` errors), failover switches, and key rotation card                                                                                                                |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Bold Dual Focus Rings (`focus-visible`)**: Every button, filter badge, switch, and input MUST render `.pst-focus-ring` (`--pst-shadow-focus`: `2px` surface separator + `2px` outer cobalt halo).
2. **Loading & Replay Feedback**: Use `<PstButton loading>` (`<PstSpinner>` + `aria-busy`) during webhook replays or secret saves, and `<PstSkeleton>` while logs load.
3. **Icon-Paired Validation Errors**: Invalid fields apply `.pst-input-error`, `aria-invalid="true"`, `aria-describedby`, and render an icon + `role="alert"` message in `--pst-crimson-ink`.
4. **Disabled & Empty States**: Dim disabled controls cleanly (`opacity-45`) and present a recovery `<PstCallout>` with a reset CTA whenever log filters yield zero rows.
5. **Reduced Motion**: Collapse `.pst-btn-motion`, `.pst-input-shell`, `.pst-panel-in`, `.pst-pulse-relay`, `.pst-spinner`, and `.pst-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** enforce visible labels, required indicators, persistent help copy, and icon-paired `role="alert"` errors:
  ```tsx
  <PstField
    label="Webhook Callback URL"
    required
    helpText="Must accept HTTPS POST with X-RelayPulse-Signature verification."
    error={urlError}
    value={url}
    onChange={(e) => setUrl(e.target.value)}
  />
  ```
- **DON'T** strip focus rings or rely on placeholder-only inputs:
  ```tsx
  {
    /* BAD: removes keyboard focus visibility and omits accessible label */
  }
  <input className="outline-none border-b" placeholder="Webhook URL" />;
  ```
- **DO** apply `--pst-font-mono` and `.pst-tabular` to Message SIDs, E.164 phone numbers, HTTP status codes, and delivery percentages.
- **DON'T** use proprietary Twilio trademarks — keep `RelayWaveMark` and `RelayPulse API` 100% clean-room.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, API client, and auth provider.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json`.
- Verify both Light (`:root`, default) and Dark (`.dark`) modes, `390px` horizontal safety (`overflow-x-auto` on SID tables & JSON payloads), keyboard tab order, dual focus rings, and inline error announcements before shipping.
