# DESIGN.md — Doubao Companion AI Design System

> Unofficial clean-room open-source study grounded in live inspection of **Doubao** (`doubao.com/chat`). Captures Doubao's friendly approachable consumer-AI surface ladder (`#ffffff` canvas, `#f5f6f8` soft sidebar, `#f2f4f7` surface cards, `#e8ecf2` hairline border in Light; `#141518` / `#1c1e22` / `#24272d` / `#323640` in Dark), signature Doubao Blue (`#0057ff` Light / `#3b7bff` Dark, `#6ea0ff` dark text), active skill tints (`#edf3ff` / `#1d2b4a`), crisp `#000000` `12px`-radius login CTA, voice-first multimodal composer, and side-by-side writing/image studio. Uses the original geometric mark `DoubaoOrbMark` with zero proprietary Doubao avatar illustrations.

---

## 1. Philosophy & Visual Thesis: Everyday Companion, Effortless Multimodal

Unlike austere developer consoles or heavily skeuomorphic creative apps, Doubao is designed as an **approachable everyday AI companion** that makes writing, voice conversation, image generation, coding, web search, translation, and meeting notes feel immediately accessible:

1. **Bright Soft Surface Clarity**: The main reading canvas stays pure `#ffffff` (`#141518` in Dark Mode), framed by a whisper-soft `#f5f6f8` (`#1c1e22`) navigation sidebar and `#f2f4f7` (`#24272d`) card surfaces separated by `#e8ecf2` (`#323640`) hairlines.
2. **Vibrant Doubao Blue (`#0057ff`) Paired with Crisp Black Login Anchors (`#000000`)**: Doubao Blue energizes active skill pills (`#edf3ff` fill / `#0057ff` text), voice waveforms, focus halos, and the circular send disc, while primary account entry actions retain a stark `#000000` (`#f3f5f8` in Dark Mode) `12px`-radius pill-free button for unmistakable visual hierarchy.
3. **Skill-First & Voice-Ready Interaction**: Six core consumer skills (`帮我写作`, `图像生成`, `编程助手`, `AI 搜索`, `翻译`, `录音纪要`) sit directly around the `20px` rounded composer so users can pivot modalities — including real-time voice call — in one tap without hunting through nested settings.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`)                                | Light Mode (`:root` Default)                  | Dark Mode (`.dark`)                           | Product & Studio Role                                             |
| :-------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :---------------------------------------------------------------- |
| `--db-bg` / `--db-bg-canvas`                        | `#ffffff`                                     | `#141518`                                     | Primary chat canvas, welcome stage, writing editor backdrop       |
| `--db-bg-sidebar`                                   | `#f5f6f8`                                     | `#1c1e22`                                     | Friendly left navigation rail & skill shortcut drawer             |
| `--db-bg-surface`                                   | `#f2f4f7`                                     | `#24272d`                                     | Resting cards, prompt chips, input wells, studio control side     |
| `--db-bg-subtle`                                    | `#eaeef4`                                     | `#2d3139`                                     | Inline badges, inactive segment trays, `.db-skeleton`             |
| `--db-bg-elevated`                                  | `#ffffff`                                     | `#24272d`                                     | Floating `20px` composer, popovers, login & QR cards              |
| `--db-bg-hover`                                     | `#e8ecf2`                                     | `#2f333c`                                     | Sidebar thread hover wash, ghost icon button hover                |
| `--db-bg-bubble`                                    | `#edf3ff`                                     | `#1d2b4a`                                     | Right-aligned user chat bubble & selected skill wash              |
| `--db-bg-code` / `--db-bg-code-banner`              | `#f7f8fa` / `#eef1f6`                         | `#101114` / `#1e2026`                         | Coding assistant code blocks & copy header strip                  |
| `--db-ink` / `--db-ink-strong`                      | `#14161a` / `#000000`                         | `#f3f5f8` / `#ffffff`                         | Primary UI ink & high-contrast welcome headlines                  |
| `--db-ink-body`                                     | `#22262e`                                     | `#e2e6ed`                                     | Conversational replies, writing drafts, transcript prose          |
| `--db-ink-secondary`                                | `#484f5c`                                     | `#c2c8d3`                                     | Skill descriptions, secondary metadata, studio sub-labels         |
| `--db-ink-muted` / `--db-ink-placeholder`           | `#5c6370` / `#828a99`                         | `#a3aab6` / `#757d8c`                         | AA-calibrated captions & timestamps; placeholder strictly muted   |
| `--db-primary` / `--db-primary-hover`               | `#0057ff` / `#004ad9`                         | `#3b7bff` / `#2b6eff`                         | Send disc, active voice indicator, studio primary actions         |
| `--db-primary-active` / `--db-primary-fg`           | `#003db3` / `#ffffff`                         | `#538eff` / `#ffffff`                         | Pressed blue fill & crisp white foreground                        |
| `--db-primary-text`                                 | `#0057ff`                                     | `#6ea0ff`                                     | Active skill pill text, inline links, active tab labels           |
| `--db-primary-soft` / `--db-primary-soft-hover`     | `#edf3ff` / `#e0ebff`                         | `#1d2b4a` / `#25375e`                         | Active skill tint, new-chat button backing, voice call pill       |
| `--db-primary-border`                               | `#bfd4ff`                                     | `#33508a`                                     | Active skill pill perimeter & highlighted studio cards            |
| `--db-cta-bg` / `--db-cta-hover` / `--db-cta-fg`    | `#000000` / `#1f232b` / `#ffffff`             | `#f3f5f8` / `#ffffff` / `#141518`             | Signature stark `12px`-radius login CTA                           |
| `--db-success` / `--db-success-soft` / `--db-success-ink` | `#16a34a` / `#e8faee` / `#15803d`       | `#22c55e` / `#153322` / `#6ee79a`             | Voice ready status, completed transcription, login confirmation   |
| `--db-warning` / `--db-warning-soft` / `--db-warning-ink` | `#d97706` / `#fef5e7` / `#b45309`       | `#f59e0b` / `#342410` / `#fcd34d`             | Audio quality advisories, quota notices                           |
| `--db-danger` / `--db-danger-soft` / `--db-danger-ink`    | `#e11d48` / `#fff0f3` / `#be123c`       | `#fb7185` / `#3d141e` / `#fda4af`             | Form validation errors (`.db-input-error`), destructive resets    |
| `--db-border` / `--db-border-subtle` / `--db-border-strong` | `#e8ecf2` / `rgba(20,22,26,0.06)` / `#d1d8e3` | `#323640` / `rgba(255,255,255,0.07)` / `#454b59` | Hairline cards, composer outline, input strokes            |
| `--db-border-focus` / `--db-border-danger`          | `#0057ff` / `rgba(225,29,72,0.42)`            | `#6ea0ff` / `rgba(251,113,133,0.45)`          | Focus halo outline & invalid input border                         |
| `--db-glow-blue` / `--db-glow-sky`                  | Subtle `6.5%`–`11%` blue horizon tint         | Subtle `8%`–`12%` dark horizon tint           | `.db-hero-wash` top welcome backdrop                              |

---

## 3. Typography & Bilingual Hierarchy

- **Display Stack (`--db-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — friendly geometric letterforms that keep Chinese welcome greetings (`你好，我是豆包`) warm and modern.
- **Conversational UI Stack (`--db-font-sans`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — crisp everyday readability for multi-turn chats, writing co-editing, and audio meeting notes.
- **Monospace Stack (`--db-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.db-tabular` for voice timestamps, word counts, aspect ratios, and code blocks.

| Role                        | Token / Utility                  | Size / Leading        | Weight & Tracking         | Usage                                                          |
| :-------------------------- | :------------------------------- | :-------------------- | :------------------------ | :------------------------------------------------------------- |
| **Welcome Headline**        | `--db-font-display`              | `28px–38px` / `1.24`  | `600`, `-0.02em`          | Centered companion greeting on `.db-hero-wash`                 |
| **Studio / View Heading**   | `--db-font-display`              | `18px–22px` / `1.3`   | `600`, `-0.015em`         | Writing/Image studio titles & auth header                      |
| **Assistant Reply Prose**   | `--db-font-sans`                 | `15px` / `1.72`       | `400`, `0`                | Bubble-free conversational replies (`64ch–72ch`)               |
| **Skill Pills & Action Chips** | `--db-font-sans`              | `13px` / `1.4`        | `500`, `0`                | Six companion skill pills, quick follow-up chips               |
| **Sidebar & Helper Meta**   | `--db-font-sans`                 | `12px–13px` / `1.5`   | `400–500`, `0`            | Thread history items, audio duration labels, word count        |
| **Code & Telemetry**        | `--db-font-mono` + `.db-tabular` | `12px–13px` / `1.55`  | `400–500`, `tabular-nums` | Coding assistant output, voice timer, resolution metadata      |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **Approachable Radii Scale (`10px–20px`)**:
   - `--db-radius-sm` (`10px`): sidebar thread rows, quick follow-up chips, small icon controls.
   - `--db-radius-md` (`12px`): signature `#000000` login CTA, form inputs, writing toolbar buttons, code fences.
   - `--db-radius-lg` (`16px`): studio split panels, QR quick-scan card, generated image posters, audio note cards.
   - `--db-radius-composer` (`20px`): signature floating multimodal & voice-call prompt composer (`--db-shadow-composer`).
   - `--db-radius-pill` (`9999px`): six companion skill pills, circular `#0057ff` send disc, voice call toggle.
2. **Side-by-Side Creative Studio**: In `workspace.tsx`, control parameters and AI rewrite/style prompts sit on the left (`--db-bg-sidebar` / `--db-bg-surface`) while the live writing document or generated image gallery commands the right canvas (`--db-bg-canvas`), maintaining `min-w-0` safety on narrow screens.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `DoubaoOrbMark`, `DbIcon`, `DbButton`, `DbSkillPill`, `DbVoiceWaveform`, `DbSendButton`, `DbTextField`, `DbBadge`, `DbSwitch`, `DbCard`, `DbSpinner`, `DbSkeleton`.
- **Interactive Motion Tokens**: `--db-dur-fast` (`130ms`), `--db-dur-base` (`200ms`), `--db-dur-voice` (`280ms`), `--db-ease-friendly` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--db-ease-io` (`ease-in-out`). All transitions and `@keyframes db-*` collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

| Component                    | Default                                                    | Hover                              | Active / Focus-Visible                                             | Disabled / Loading / Error                                                    |
| :--------------------------- | :--------------------------------------------------------- | :--------------------------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`DbButton` (`primary`)**   | `--db-primary` (`#0057ff`), `--db-primary-fg`, `12px`/pill | `--db-primary-hover` (`130ms`)     | `scale(0.975)` (`.db-control`); `--db-shadow-focus`                | `disabled`: `opacity: 0.45`; `loading`: `<DbSpinner>`                         |
| **`DbButton` (`ink`)**       | `--db-cta-bg` (`#000000`), `--db-cta-fg`, `12px` radius    | `--db-cta-hover` (`130ms`)         | `scale(0.975)`; `--db-shadow-focus`                                | `disabled`: `opacity: 0.45`; crisp contrast across both light and dark modes  |
| **`DbSkillPill`**            | `--db-bg-elevated`, `1px` `--db-border`, `--db-ink`        | `--db-bg-hover` (`130ms`)          | `aria-pressed="true"`: `--db-primary-soft` + `--db-primary-border` + `--db-primary-text` | Keyboard focus halo via `--db-shadow-focus`                                   |
| **`DbVoiceWaveform`**        | Five centered rounded bars in `--db-primary-text`          | Gentle opacity lift when clickable | Active voice call animates `.db-voice-bar` (`1.15s`) staggered     | Resting state freezes softly; reduced motion stops bar animation cleanly      |
| **`DbTextField`**            | `--db-bg-surface`, `1px` `--db-border`, `12px` radius      | `--db-border-strong`               | `.db-composer-ring`: `--db-border-focus` + `--db-shadow-focus`     | `.db-input-error`: `--db-danger` + `--db-shadow-danger`, `aria-invalid`, `role="alert"` |

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

All foreground/background pairings across `:root` and `.dark` meet **WCAG 2.1 AA (`>= 4.5:1` body/muted text, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--db-ink` (`#14161a`) on `--db-bg` (`#ffffff`) = **`18.11:1`** (AAA); `--db-ink-strong` (`#000000`) on `#ffffff` = **`21.00:1`**.
  - `--db-ink-muted` (`#5c6370`) on `--db-bg` (`#ffffff`) = **`6.05:1`** (AA+) and on `--db-bg-surface` (`#f2f4f7`) = **`5.49:1`** (AA).
  - `--db-primary-fg` (`#ffffff`) on `--db-primary` (`#0057ff`) = **`5.52:1`** (AA); `--db-primary-text` (`#0057ff`) on `--db-primary-soft` (`#edf3ff`) = **`4.96:1`** (AA).
  - `--db-cta-fg` (`#ffffff`) on `--db-cta-bg` (`#000000`) = **`21.00:1`** (AAA).
- **Dark Mode (`.dark`)**:
  - `--db-ink` (`#f3f5f8`) on `--db-bg` (`#141518`) = **`16.72:1`** (AAA); `--db-ink-body` (`#e2e6ed`) on `#141518` = **`14.54:1`**.
  - `--db-ink-muted` (`#a3aab6`) on `--db-bg` (`#141518`) = **`7.81:1`** (AAA) and on `--db-bg-surface` (`#24272d`) = **`6.40:1`** (AA+).
  - `--db-primary-fg` (`#ffffff`) on `--db-primary` (`#3b7bff`) = **`3.84:1`** (passes UI control contrast `>= 3.0:1`).
  - `--db-primary-text` (`#6ea0ff`) on `--db-bg` (`#141518`) = **`7.07:1`** (AAA) and on `--db-primary-soft` (`#1d2b4a`) = **`5.44:1`** (AA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** drown Doubao's clean `#ffffff` / `#f5f6f8` consumer canvas in dark cyberpunk neon gradients or heavy glassmorphism blur stacks — keep atmospheric tint restrained to the gentle `.db-hero-wash`.
2. **DO NOT** replace the stark `#000000` `12px`-radius login CTA with muddy gray gradients, and always map it through `--db-cta-bg` / `--db-cta-fg` so Dark Mode inverts cleanly to `#f3f5f8` / `#141518`.
3. **DO NOT** scatter raw unstyled buttons for skills — always group companion modes into consistent `DbSkillPill` toggles with `--db-primary-soft` active states and `aria-pressed`.
4. **DO NOT** use `--db-ink-placeholder` (`#828a99`) for timestamps, word counts, or legal footers — reserve it strictly for input placeholders and use `--db-ink-muted` for all readable metadata.
5. **DO NOT** hardcode light hexes inside scenes (other than standalone cover previews) — consume `--db-*` variables everywhere so Light/Dark polarity switches instantaneously.
6. **DO NOT** embed proprietary Doubao cartoon avatar artwork or trademark SVGs — use the clean-room geometric `DoubaoOrbMark` emblem or the host product's own mark.
7. **DO NOT** let studio split panes or code blocks overflow mobile viewports — enforce `min-w-0` on flex children and `overflow-x-auto` on horizontal rails and code blocks.
