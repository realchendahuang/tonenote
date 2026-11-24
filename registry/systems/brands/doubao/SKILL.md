# Doubao Companion AI — AI Coding Skill (`doubao`)

Use this skill to craft friendly, approachable consumer-AI companion interfaces grounded in **Doubao's live design language** (`doubao.com/chat`): bright `#ffffff` canvas with `#f5f6f8` soft sidebar and `#f2f4f7` surface cards (Dark `#141518` / `#1c1e22` / `#24272d`), signature Doubao Blue (`#0057ff` Light / `#3b7bff` Dark, `#6ea0ff` dark text), `#edf3ff` / `#1d2b4a` active skill pills, stark `#000000` `12px`-radius login CTA, voice-ready `20px` multimodal composer, and dual-mode Writing & Image studio layouts.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before authoring UI. Always reference `--db-*` custom properties rather than raw hex values:

| Role                                | CSS Token (`tokens.css`)                                         | Light (`:root`)                     | Dark (`.dark`)                      |
| :---------------------------------- | :--------------------------------------------------------------- | :---------------------------------- | :---------------------------------- |
| Main Canvas / Soft Sidebar          | `--db-bg-canvas` / `--db-bg-sidebar`                             | `#ffffff` / `#f5f6f8`               | `#141518` / `#1c1e22`               |
| Surface Cards / Hover Wash          | `--db-bg-surface` / `--db-bg-hover`                              | `#f2f4f7` / `#e8ecf2`               | `#24272d` / `#2f333c`               |
| User Bubble & Active Skill Tint     | `--db-bg-bubble` / `--db-primary-soft`                           | `#edf3ff` / `#edf3ff`               | `#1d2b4a` / `#1d2b4a`               |
| Ink Ladder (Primary / Body / Muted) | `--db-ink` / `--db-ink-body` / `--db-ink-muted`                  | `#14161a` / `#22262e` / `#5c6370`   | `#f3f5f8` / `#e2e6ed` / `#a3aab6`   |
| Doubao Blue Primary / Text / Border | `--db-primary` / `--db-primary-text` / `--db-primary-border`     | `#0057ff` / `#0057ff` / `#bfd4ff`   | `#3b7bff` / `#6ea0ff` / `#33508a`   |
| Stark Login CTA                     | `--db-cta-bg` / `--db-cta-fg`                                    | `#000000` / `#ffffff`               | `#f3f5f8` / `#141518`               |
| Hairline Borders                    | `--db-border` / `--db-border-strong` / `--db-border-focus`       | `#e8ecf2` / `#d1d8e3` / `#0057ff`   | `#323640` / `#454b59` / `#6ea0ff`   |
| Typography                          | `--db-font-display` / `--db-font-sans` / `--db-font-mono`        | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | same                   |
| Rounded Geometry                    | `--db-radius-sm` / `--db-radius-md` / `--db-radius-lg` / `--db-radius-composer` | `10px` / `12px` / `16px` / `20px` | same            |
| Companion Motion                    | `--db-dur-fast` (`130ms`), `--db-dur-base` (`200ms`), `--db-dur-voice` (`280ms`) | `--db-ease-friendly: cubic-bezier(0.22, 1, 0.36, 1)` | same |

---

## Step 2: Progressive Scene Lookup

| When building...                                           | Inspect first                    | Signature patterns                                                                                                                                      |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Skill pills, voice waveforms, login CTA, 7-state inputs    | `primitives.tsx`                 | `<DoubaoOrbMark>`, `<DbButton variant="ink">`, `<DbSkillPill active>`, `<DbVoiceWaveform active>`, `<DbSendButton>`, `<DbTextField error>`, `<DbSwitch>` |
| Friendly companion welcome & multi-skill prompt entry      | `examples/landing.tsx`           | `.db-hero-wash` welcome stage, `20px` rounded voice & attachment composer, six companion skill pills, contextual prompt cards, stark `#000000` login    |
| Conversational thread with multimodal cards & voice bar    | `examples/content-or-chat.tsx`   | `#f5f6f8` soft sidebar with skill shortcuts, audio/image attachment turns, quick action chips (`扩写更自然`, `转成邮件`, `朗读语音`), live voice bar    |
| Side-by-side Writing Co-Editor & Image Generation Studio   | `examples/workspace.tsx`         | Dual studio switcher: interactive Writing document canvas with tone rewrite chips + Image Generation preset picker and live aspect-ratio gallery       |
| Phone + QR quick-scan login & voice timbre preferences     | `examples/auth-and-settings.tsx` | `+86` phone verification with `#000000` `12px` login button, inline `role="alert"` errors, QR quick-scan panel, and companion voice timbre controls      |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Multi-Skill Toggles**: Mark active skills with `aria-pressed="true"` and shift cleanly from `--db-bg-elevated` to `--db-primary-soft` + `--db-primary-border` + `--db-primary-text`.
2. **Voice-Call Indicator**: Pair `<DbVoiceWaveform>` with clear `aria-pressed` toggle semantics and pause `.db-voice-bar` motion automatically under `@media (prefers-reduced-motion: reduce)`.
3. **Focus & Validation**: Use `.db-composer-ring` (`--db-border-focus` + `--db-shadow-focus`) for inputs and composers, and `.db-input-error` + `aria-invalid="true"` + `role="alert"` for phone/code verification errors.

---

## Step 4: Do / Don't Examples

- **DO** use `--db-primary-soft` and `--db-primary-text` for active companion skill pills:
  ```tsx
  <button
    type="button"
    aria-pressed={active}
    style={{
      borderRadius: "var(--db-radius-pill)",
      backgroundColor: active ? "var(--db-primary-soft)" : "var(--db-bg-elevated)",
      border: `1px solid ${active ? "var(--db-primary-border)" : "var(--db-border)"}`,
      color: active ? "var(--db-primary-text)" : "var(--db-ink)",
    }}
  >
    帮我写作
  </button>
  ```
- **DON'T** hardcode `#000000` on login buttons without semantic tokens (it disappears in Dark Mode) or apply neon rainbow backgrounds across the consumer canvas.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, voice WebRTC/audio pipeline, and model SDK integration.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`.
- Swap `DoubaoOrbMark` for the host product emblem (never embed proprietary Doubao avatar illustrations).
- Verify Light (`:root`) and Dark (`.dark`) polarity, responsive `min-w-0` studio panes, and accessible form validation before shipping.
