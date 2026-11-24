# Xiaohongshu (RED) Lifestyle Masonry — AI Coding Skill (`xiaohongshu`)

Use this skill to build lifestyle discovery waterfalls, editorial note readers, creator analytics studios, and pill-first mobile verification experiences grounded in **Xiaohongshu's live design language**: pure `#ffffff` gallery canvas (`#121212` Dark), `#f7f7f7` pill search wells (`#262628` Dark), iconic RED Crimson (`#ff2442` / `#ff3b57`), measured `#333333` prose ink, `#00ab47` creator growth pills, `16px` rounded masonry cards, and left-visual / right-prose split note modals.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before writing UI. Always reference semantic `--xhs-*` tokens instead of raw hex literals:

| Role                               | CSS Token (`tokens.css`)                                              | Light (`:root`)                   | Dark (`.dark`)                    |
| :--------------------------------- | :-------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Gallery Canvas / Subtle Surface    | `--xhs-bg-canvas` / `--xhs-bg-surface`                                | `#ffffff` / `#f5f5f5`             | `#121212` / `#1b1b1c`             |
| Pill Search Well / Elevated Modal  | `--xhs-bg-pill` / `--xhs-bg-elevated`                                 | `#f7f7f7` / `#ffffff`             | `#262628` / `#262628`             |
| Ink Ladder (Title / Body / Muted)  | `--xhs-ink` / `--xhs-ink-body` / `--xhs-ink-muted`                    | `#1f1f1f` / `#333333` / `#666666` | `#f5f5f5` / `#e6e6e9` / `#a3a3a8` |
| RED Crimson Primary / Text / Soft  | `--xhs-primary` / `--xhs-primary-text` / `--xhs-primary-soft`         | `#ff2442` / `#d91632` / `#fff0f2` | `#ff3b57` / `#ff6b80` / `#30171d` |
| Collect Star / Creator Growth      | `--xhs-gold` / `--xhs-success` / `--xhs-success-ink`                  | `#ffb800` / `#00ab47` / `#007d33` | `#facc15` / `#00ab47` / `#4ade80` |
| Hairline Dividers                  | `--xhs-border` / `--xhs-border-subtle` / `--xhs-border-strong`        | `#ebebeb` / `6% black` / `#d4d4d8`| `#2e2e32` / `7% white` / `#424248`|
| Typography                         | `--xhs-font-display` / `--xhs-font-sans` / `--xhs-font-mono`          | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | same               |
| Geometry                           | `--xhs-radius-md` / `--xhs-radius-card` / `--xhs-radius-modal` / `--xhs-radius-pill` | `12px` / `16px` / `20px` / `9999px` | same            |
| Motion                             | `--xhs-dur-fast` (`140ms`), `--xhs-dur-base` (`200ms`), `--xhs-dur-pop` (`280ms`) | `--xhs-ease-out` / `--xhs-ease-pop` | same              |

---

## Step 2: Progressive Scene Lookup

| When building...                                            | Inspect first                    | Signature patterns                                                                                                                                      |
| :---------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Crimson pills, category chips, heart/star stats, inputs     | `primitives.tsx`                 | `<RedNoteMark>`, `<XhsNoteArt>`, `<XhsButton>`, `<XhsCategoryChip>`, `<XhsSearchPill>`, `<XhsActionStat>`, `<XhsTextField pill>`, `<XhsBadge>`, `<XhsSwitch>` |
| Pure white masonry Explore feed & split note modal          | `examples/landing.tsx`           | Slim left rail, `#f7f7f7` pill search bar, horizontal category chips, asymmetric 16px masonry grid, and click-to-open split Note Detail modal           |
| Dedicated split-pane Note Detail reader & comment thread    | `examples/content-or-chat.tsx`   | Left multi-slide lifestyle visual carousel + right sticky follow header, editorial prose, clickable `#话题标签`, heart/collect bar, and live reply box  |
| Creator Studio KPI dashboard & draft note publisher         | `examples/workspace.tsx`         | 7-day exposure/follower/engagement tiles with `#00ab47` trend pills, interactive draft composer, and status-filtered note performance list              |
| Dual-column QR + RED pill phone verification & privacy      | `examples/auth-and-settings.tsx` | QR quick-scan card paired with `+86` pill SMS validation form (`role="alert"`), plus switchable creator profile and privacy preferences                 |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Engagement State Semantics**: Always expose `aria-pressed` on `<XhsActionStat>` (Heart Like / Collect Star) and `<XhsCategoryChip>` filters so keyboard and assistive-tech users perceive active toggles immediately.
2. **Inline Link & Tag Legibility**: Use `--xhs-primary-text` (`#d91632` Light / `#ff6b80` Dark) for `#话题标签` links and crimson text buttons instead of raw `--xhs-primary` (`#ff2442`) on light surfaces.
3. **Validation & Focus Rings**: Pair `.xhs-ring` (`--xhs-border-focus` + `--xhs-shadow-focus`) on search/form wells and `.xhs-input-error` + `aria-invalid="true"` + `role="alert"` for invalid phone numbers, codes, or empty note titles.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.xhs-heart-pop`, `.xhs-fade-up`, `.xhs-card-hover`, `.xhs-spinner`, and `.xhs-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** keep masonry cards gallery-clean with `16px` rounded visuals, 2-line titles, and minimal footer attribution:
  ```tsx
  <article className="break-inside-avoid space-y-2">
    <div
      className="overflow-hidden border"
      style={{ borderRadius: "var(--xhs-radius-card)", borderColor: "var(--xhs-border-subtle)" }}
    >
      <XhsNoteArt theme="pour-over" aspect="3/4" />
    </div>
    <h3 className="line-clamp-2 px-1 text-[14px] font-medium" style={{ color: "var(--xhs-ink)" }}>
      雨天手冲一杯浅烘耶加雪菲，把书桌调成温柔的暖色
    </h3>
  </article>
  ```
- **DON'T** flood headers or discovery cards with loud neon red gradients or thick dark shadows:
  ```tsx
  {/* BAD: destroys Xiaohongshu's airy white gallery restraint */}
  <header className="bg-gradient-to-r from-rose-600 via-red-500 to-pink-500 shadow-2xl text-white">
    Explore
  </header>
  ```
- **DO** separate crimson filled CTAs (`--xhs-primary` + `--xhs-primary-fg`) from crimson inline text (`--xhs-primary-text` over `--xhs-bg-canvas` or `--xhs-primary-soft`).
- **DON'T** put timestamps or engagement counts in `--xhs-ink-placeholder` — always use `--xhs-ink-muted`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, image CDN, media upload, and auth backend.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`.
- Replace `RedNoteMark` with the host brand's own emblem (never copy official Xiaohongshu calligraphic trademarks).
- Verify both Light (`:root`) and Dark (`.dark`) polarity, mobile horizontal-overflow safety (`min-w-0`), and accessible modal close controls before shipping.
