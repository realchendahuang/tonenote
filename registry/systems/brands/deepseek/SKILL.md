# DeepSeek Cool-Blue Reasoning — AI Coding Skill (`deepseek`)

Use this skill to build reasoning-first AI chat interfaces, misty cool-blue product landing pages, collapsible chain-of-thought (DeepThink) experiences, OpenAI/Anthropic-compatible API docs, and full-pill verification flows grounded in **DeepSeek's live design language**: cool bluish-neutral surfaces (`#ffffff` / `#f9fafb` / `#f5f6f7` Light; `#151517` / `#1b1b1c` / `#232324` Dark), signature DeepSeek Blue (`#3964fe` / `#5686fe`), ice-blue active **DeepThink** & **Search** pill toggles, and calm two-layer reasoning typography.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before authoring UI. Always consume semantic `--ds-*` tokens rather than raw hex literals:

| Role                          | CSS Token (`tokens.css`)                                              | Light (`:root`)                  | Dark (`.dark`)                   |
| :---------------------------- | :-------------------------------------------------------------------- | :------------------------------- | :------------------------------- |
| Main Canvas / Sidebar         | `--ds-bg-canvas` / `--ds-bg-sidebar`                                  | `#ffffff` / `#f9fafb`            | `#151517` / `#1b1b1c`            |
| Composer & Input Surface      | `--ds-bg-surface` / `--ds-bg-subtle`                                  | `#f5f6f7` / `#f1f3f5`            | `#232324` / `#2c2c2e`            |
| User Bubble & Active Pill Bg  | `--ds-bg-bubble` / `--ds-primary-soft`                                | `#edf3fe` / `#edf3fe`            | `#283142` / `#283142`            |
| Ink Ladder (Primary/Display/Muted) | `--ds-ink` / `--ds-ink-display` / `--ds-ink-muted`               | `#0f1115` / `#152443` / `#61666b` | `#f9fafb` / `#f9fafb` / `#adb2b8` |
| DeepSeek Blue Primary / Text  | `--ds-primary` / `--ds-primary-text` / `--ds-primary-border`          | `#3964fe` / `#3964fe` / `#b7c8fe` | `#5686fe` / `#679efe` / `#4868b2` |
| Hairline Borders              | `--ds-border` / `--ds-border-strong` / `--ds-cot-rail`                | `#e1e5ee` / `#cfd3d6` / `#d3e2ff` | `#353638` / `#43454a` / `#34415b` |
| Typography                    | `--ds-font-display` / `--ds-font-sans` / `--ds-font-mono`             | `DM Sans` / `Inter` / `JetBrains Mono` | same                       |
| Geometry                      | `--ds-radius-sm` / `--ds-radius-md` / `--ds-radius-composer` / `--ds-radius-pill` | `8px` / `12px` / `24px` / `9999px` | same                    |
| Motion                        | `--ds-dur-fast` (`120ms`), `--ds-dur-base` (`180ms`), `--ds-dur-think` (`260ms`) | `--ds-ease-calm: cubic-bezier(0.22, 1, 0.36, 1)` | same       |

---

## Step 2: Progressive Scene Lookup

| When building...                                             | Inspect first                    | Signature patterns                                                                                                                                             |
| :----------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blue primary actions, DeepThink/Search pills, CoT trace, inputs | `primitives.tsx`              | `<DsButton>`, `<DsTogglePill active>`, `<DsSendButton streaming>`, `<DsThinkingTrace>`, `<DsTextField pill error>`, `<DsBadge>`, `<DsSwitch>`, `<DsSkeleton>` |
| Misty atmospheric AI home & floating prompt composer         | `examples/landing.tsx`           | `.ds-hero-mist` cool-blue horizon grid, `400`-weight wide-tracked `#152443` slogan, `24px` DeepThink/Search composer capsule, and quiet entry pills            |
| Full reasoning chat thread & collapsible chain of thought    | `examples/content-or-chat.tsx`   | Collapsible `--ds-bg-sidebar` rail, ice-blue user prompt pill, collapsible `DsThinkingTrace` block, web citation chips, fenced code card, and live reply flow   |
| Developer API docs & context-cache cost workbench            | `examples/workspace.tsx`         | `#3964fe` announcement banner, two-row docs header with `⌘K` search, OpenAI/Anthropic SDK switcher, `Copy Markdown` action, and cache-hit savings calculator    |
| Full-pill phone/email verification, QR scan & API keys       | `examples/auth-and-settings.tsx` | Full-pill (`9999px`) `+86` verification form with inline `role="alert"` validation, `16px` hairline QR quick-scan card, and switchable API key preferences      |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Active Mode Toggles**: Always pair `aria-pressed` on `<DsTogglePill>` with a clear state contrast jump (`--ds-primary-soft` fill + `--ds-primary-border` stroke + `--ds-primary-text` label/icon).
2. **Collapsible Reasoning**: Use `<button aria-expanded>` for `<DsThinkingTrace>` headers so keyboard and screen-reader users can toggle long chain-of-thought traces cleanly.
3. **Focus & Error States**: Apply `.ds-composer-ring` (`--ds-border-focus` + `--ds-shadow-focus`) on inputs/composers and `.ds-input-error` + `aria-invalid="true"` + `role="alert"` for invalid phone numbers, emails, verification codes, or empty key labels.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.ds-think-pulse`, `.ds-msg-in`, `.ds-spinner`, `.ds-skeleton`, and `.ds-control`.

---

## Step 4: Do / Don't Examples

- **DO** separate reasoning traces from final Markdown responses using `--ds-cot-rail` and `--ds-ink-secondary`:
  ```tsx
  <div
    className="border-l-2 pl-3.5 text-[13.5px] leading-[1.65]"
    style={{ borderColor: "var(--ds-cot-rail)", color: "var(--ds-ink-secondary)" }}
  >
    Evaluating cache prefix stability before selecting batch window…
  </div>
  ```
- **DON'T** slap loud purple-to-cyan gradients across buttons or trap answers in heavy glowing boxes:
  ```tsx
  {/* BAD: violates DeepSeek's calm bluish-neutral restraint */}
  <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 text-white shadow-xl">
    DeepThink
  </button>
  ```
- **DO** use `--ds-primary-soft` (`#edf3fe` / `#283142`) and `--ds-primary-text` (`#3964fe` / `#679efe`) so active pills adapt automatically between Light and Dark modes.
- **DON'T** render essential captions or timestamps in `--ds-ink-placeholder` (`#81858c`) — always use `--ds-ink-muted` or `--ds-ink-secondary`.

---

## Step 5: Host Adoption Checklist

- Keep the host project's router, model SDK, streaming transport, and state management intact.
- Load `DM Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`.
- Replace `DeepCompassMark` with the host brand emblem (never copy proprietary DeepSeek whale artwork).
- Verify Light (`:root`) and Dark (`.dark`) polarity, mobile horizontal-overflow safety (`min-w-0`, `overflow-x-auto`), and accessible form validation before shipping.
