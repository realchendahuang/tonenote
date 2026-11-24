# Qwen Violet-Indigo & Live Artifacts — AI Coding Skill (`qwen`)

Use this skill to build hybrid-thinking AI chat products, tunable thinking-budget interfaces (`0K` / `4K` / `16K` / `32K` tokens), synchronized **Live Artifacts** HTML+Code split preview workbenches, and open-weight DashScope / local vLLM/Ollama developer consoles grounded in **Qwen's design language**: cool lavender-neutral surfaces (`#ffffff` / `#f7f8fc` / `#f2f3f9` Light; `#111218` / `#181a22` / `#21232e` Dark) and Qwen Violet-Indigo (`#615ced` Light / `#7873f5` Dark).

---

## Step 1: Read the Token Architecture

Inspect `DESIGN.md` and `tokens.css` before writing UI. Consume semantic `--qw-*` custom properties exclusively so Light (`:root`) and Dark (`.dark`) themes flip cleanly:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`) |
| :-- | :-- | :-- | :-- |
| Canvas & Lavender Rail | `--qw-bg-canvas` / `--qw-bg-sidebar` | `#ffffff` / `#f7f8fc` | `#111218` / `#181a22` |
| Composer & Subtle Surface | `--qw-bg-surface` / `--qw-bg-subtle` | `#f2f3f9` / `#eaeaf4` | `#21232e` / `#2a2d3b` |
| User Bubble & Soft Iris Fill | `--qw-bg-bubble` / `--qw-primary-soft` | `#f0efff` / `#f0efff` | `#27254a` / `#27254a` |
| Ink Ladder (Primary / Body / Muted) | `--qw-ink` / `--qw-ink-body` / `--qw-ink-muted` | `#14151f` / `#222434` / `#5a5d72` | `#f3f4fa` / `#dfe1ee` / `#a4a8bd` |
| Qwen Violet-Indigo Accent | `--qw-primary` / `--qw-primary-text` / `--qw-primary-border` | `#615ced` / `#514bd8` / `#c8c5fb` | `#7873f5` / `#a29eff` / `#4d498c` |
| Borders & Thinking Rail | `--qw-border` / `--qw-border-strong` / `--qw-think-rail` | `#e3e5f0` / `#cdd0e2` / `#c8c5fb` | `#313445` / `#43475e` / `#4d498c` |
| Typography | `--qw-font-display` / `--qw-font-sans` / `--qw-font-mono` | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | same |
| Geometry | `--qw-radius-sm` / `--qw-radius-md` / `--qw-radius-lg` / `--qw-radius-composer` / `--qw-radius-pill` | `8px` / `12px` / `16px` / `20px` / `9999px` | same |
| Motion | `--qw-dur-fast` (`120ms`), `--qw-dur-base` (`180ms`), `--qw-dur-panel` (`240ms`) | `--qw-ease-prism: cubic-bezier(0.22, 1, 0.36, 1)` | same |

---

## Step 2: Progressive Scene Lookup

| When building... | Inspect first | Signature patterns |
| :-- | :-- | :-- |
| Model pills, thinking-budget slider, inputs, switches | `primitives.tsx` | `<QwenPrismMark>`, `<QwModelPill>`, `<QwThinkingBudgetSlider>`, `<QwThinkingBlock>`, `<QwButton>`, `<QwTextField>`, `<QwBadge>`, `<QwSwitch>`, `<QwSkeleton>` |
| Open-weight AI entry & model family lineup | `examples/landing.tsx` | `.qw-prism-horizon`, 4-model pill selector (`Qwen3-Max`, `Qwen3-Coder`, `Qwen-VL`, `QwQ-Thinking`), `20px` composer with inline budget slider, starter Artifact prompts, Apache-2.0 lineup |
| Chat thread + Live Artifacts split preview | `examples/content-or-chat.tsx` | Lavender sidebar, model switcher, collapsible thinking-budget readout, clickable Artifact cards synced to a right-hand Preview/Code split pane with expand & copy |
| Dedicated Live Artifacts & Code Studio | `examples/workspace.tsx` | Split Code + Interactive Preview workbench, selectable Qwen3-Coder templates, Desktop/Mobile viewport toggle, thinking-budget & DashScope/vLLM/Ollama parameters |
| Cloud login, DashScope keys & local deployment prefs | `examples/auth-and-settings.tsx` | OTP + Alibaba Cloud RAM SSO sign-in, DashScope API key manager, `dashscope.aliyuncs.com` vs. local vLLM/Ollama endpoint selector, default budget & Apache-2.0 privacy switches |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Thinking-Budget Controls**: Use semantic `role="radiogroup"` / `aria-checked` on compact tier pills (`0K` / `4K` / `16K` / `32K`) and `aria-valuetext` on range sliders so keyboard and screen-reader users control reasoning depth effortlessly.
2. **Synced Split Panes**: Give the Live Artifacts split preview clear `aria-label` landmarks, explicit Preview/Code toggles, copy feedback, and smooth `.qw-panel-in` entrance that collapses cleanly under `@media (prefers-reduced-motion: reduce)`.
3. **Focus & Validation**: Wrap inputs and composers with `.qw-composer-ring` (`--qw-border-focus` + `--qw-shadow-focus`); mark invalid fields with `.qw-input-error`, `aria-invalid="true"`, and `role="alert"`.

---

## Step 4: Do / Don't Examples

- **DO** tie active model pills and synced Artifact cards to semantic `--qw-primary-soft`, `--qw-primary-border`, and `--qw-primary-text` tokens:
  ```tsx
  <button
    type="button"
    aria-pressed={active}
    style={{
      borderRadius: "var(--qw-radius-pill)",
      backgroundColor: active ? "var(--qw-primary-soft)" : "var(--qw-bg-elevated)",
      border: `1px solid ${active ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
      color: active ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
    }}
  >
    Qwen3-Coder
  </button>
  ```
- **DON'T** slap loud neon gradients across controls or hardcode light-only hex colors inside components:
  ```tsx
  {/* BAD: breaks Dark Mode and violates Qwen's restrained lavender-indigo clarity */}
  <button className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 text-white">
    Generate Artifact
  </button>
  ```
- **DO** render inline emphasis and code identifiers with real semantic JSX (`<strong>`, `<code>`) rather than literal Markdown punctuation.

---

## Step 5: Host Adoption Checklist

- Keep the host project's router, inference SDK, streaming transport, and sandbox iframe runner intact.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URL declared in `pack.json`.
- Replace `QwenPrismMark` with the host product's own mark if shipping commercially (never embed proprietary Qwen trademark SVGs).
- Verify `:root` and `.dark` contrast pairs, mobile split-pane responsiveness (`min-w-0`, `overflow-x-auto`), and accessible form validation before shipping.
