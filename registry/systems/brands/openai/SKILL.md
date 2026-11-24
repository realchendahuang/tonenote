# OpenAI Conversational Clarity — AI Coding Skill (`openai`)

Use this skill to craft minimalist conversational AI threads, centered prompt entry pages, model switchers, API token playgrounds, and privacy settings grounded in **OpenAI / ChatGPT's radical whitespace grammar**: `#ffffff` / `#f9f9f9` / `#f4f4f4` light surfaces (`#212121` / `#171717` / `#2f2f2f` dark), stark `#0d0d0d` circular send/stop discs (`#ffffff` in dark), `24px` composer capsules, bubble-free assistant prose, and `#10a37f` strictly reserved for subtle API health dots.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume semantic CSS custom properties instead of raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                                  | Light (`:root`)                                   | Dark (`.dark`)                    |
| :------------------------ | :---------------------------------------------------------------------------------------- | :------------------------------------------------ | :-------------------------------- |
| Main Canvas               | `--oai-bg-canvas` / `--oai-bg`                                                            | `#ffffff`                                         | `#212121`                         |
| Sidebar Rail              | `--oai-bg-sidebar`                                                                        | `#f9f9f9`                                         | `#171717`                         |
| Composer / Pill Surface   | `--oai-bg-surface` / `--oai-bg-bubble`                                                    | `#f4f4f4`                                         | `#2f2f2f`                         |
| Elevated Popover / Card   | `--oai-bg-elevated`                                                                       | `#ffffff`                                         | `#2a2a2a`                         |
| Ink Hierarchy (1 / 2 / 3) | `--oai-ink` / `--oai-ink-secondary` / `--oai-ink-muted`                                   | `#0d0d0d` / `#5d5d5d` / `#686868`                 | `#ececec` / `#b4b4b4` / `#a3a3a3` |
| Primary / Circular Action | `--oai-action` / `--oai-action-ink`                                                       | `#0d0d0d` / `#ffffff`                             | `#ffffff` / `#0d0d0d`             |
| API Health Dot            | `--oai-health` / `--oai-health-ink`                                                       | `#10a37f` / `#086e55`                             | `#10a37f` / `#34d399`             |
| Typography                | `--oai-font-display` / `--oai-font-sans` / `--oai-font-mono`                              | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono`  | same                              |
| Radii                     | `--oai-radius-md` / `--oai-radius-bubble` / `--oai-radius-composer` / `--oai-radius-pill` | `12px` / `18px` / `24px` / `9999px`               | same                              |
| Motion                    | `--oai-dur-fast` (`120ms`), `--oai-dur-base` (`180ms`), `--oai-dur-stream` (`260ms`)      | `--oai-ease-calm: cubic-bezier(0.22, 1, 0.36, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                     | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                |
| :------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Circular send/stop buttons, model pills, health dots, 7-state fields | `primitives.tsx`                 | `<OaiButton variant="primary \| subtle \| outline \| ghost \| danger" loading>`, `<OaiSendButton streaming>`, `<OaiTextField error>`, `<OaiHealthDot>`, `<OaiBadge>`, `<OaiSwitch>`, `<OaiSpinner>`, `<OaiSkeleton>` |
| Minimalist AI home & starter composer                                | `examples/landing.tsx`           | Airy centered `24px` composer capsule, clickable starter prompt pills, clean model capability strip, and subtle `#10a37f` API health status                                                                          |
| Developer API playground & preset library                            | `examples/workspace.tsx`         | System/user prompt panes, model & temperature controls, tabular token/cost meter, searchable preset list, and zero-match empty-state recovery                                                                        |
| Full conversational thread & streaming output                        | `examples/content-or-chat.tsx`   | Collapsible history rail (`#f9f9f9` / `#171717`), bubble-free assistant stream, fenced code card with copy button, model switcher, and `24px` floating composer                                                      |
| API key issuance, sign-in & privacy controls                         | `examples/auth-and-settings.tsx` | Validated email/API key form with `aria-invalid` + `role="alert"` errors, data-training opt-out switches, and retention policy toggles                                                                               |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, pill, input, and switch MUST expose a high-contrast focus ring using `--oai-border-focus` and `--oai-shadow-focus` (or `.oai-composer-ring` on composer wrappers).
2. **Streaming & Async Loading**: Switch `<OaiSendButton>` cleanly from an upward arrow to a solid square stop glyph while streaming; use `<OaiButton loading>` and `<OaiSkeleton>` for asynchronous token generation or API key creation.
3. **Inline Validation Errors**: Validate prompt limits, key names, and work emails explicitly before submitting; apply `.oai-input-error`, `aria-invalid="true"`, and a concise `role="alert"` message in `--oai-danger-ink`.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.oai-stream-dot`, `.oai-health-pulse`, `.oai-msg-in`, and `.oai-control`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** keep assistant responses open on `--oai-bg-canvas` without heavy borders and place only user turns inside `--oai-bg-bubble` (`--oai-radius-bubble`):
  ```tsx
  <div
    style={{ backgroundColor: "var(--oai-bg-bubble)", borderRadius: "var(--oai-radius-bubble)" }}
  >
    Summarize the latency regression in 3 bullet points.
  </div>
  ```
- **DON'T** wrap every AI turn in neon gradients or turn `--oai-health` (`#10a37f`) into giant promotional buttons:
  ```tsx
  {
    /* BAD: loud marketing gradient breaks conversational serenity */
  }
  <button className="rounded bg-gradient-to-r from-[#10a37f] to-cyan-500 text-white">
    Ask AI
  </button>;
  ```
- **DO** invert `--oai-action` cleanly from `#0d0d0d` (Light) to `#ffffff` (Dark) for circular send/stop controls.
- **DON'T** hardcode raw hex values inside components or drop `min-w-0` on responsive grid columns at `390px` width.

---

## Step 5: Host Adoption Checklist

- Preserve the host app's existing router, streaming SDK, state layer, and TypeScript interfaces.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json`.
- Keep all identity marks clean-room (`VeritasMark` / host brand emblem — zero OpenAI blossom logos).
- Verify Light (`:root`) and Dark (`.dark`) polarities, `390px` mobile stacking, keyboard navigation, and accessible form errors before shipping.
