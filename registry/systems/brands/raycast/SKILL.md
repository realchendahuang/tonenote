# Raycast Obsidian Command Launcher — Executable AI Skill (`raycast`)

Use this skill when building keyboard-first command palettes, macOS-style floating launchers, extension marketplaces, AI quick-ask overlays, or obsidian-glass developer tools grounded in **Raycast** (`raycast.com` & native macOS launcher).

---

## 1. Choose Carrier Register First

| Target Surface                             | Primary Surface & Glass                                                                    | Typography Stack                                                | Accent Strategy                                                                                                    |
| :----------------------------------------- | :----------------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Web Product / Store** (`raycast.com`)    | `#0a0a0d` / `#07080a` obsidian + `.ray-ambient-hero` radial crimson wash                   | `Inter` (`ss03`) + `Geist Mono` (`tabular-nums`)                | `#e6e6e6` luminous metal primary CTA + `#ff6363` brand accents                                                     |
| **Desktop Launcher / Overlay** (macOS app) | `.ray-launcher-shell` (`--ray-glass` + `blur(20px) saturate(160%)` + `1px` `--ray-border`) | `Inter` / `-apple-system` (`SF Pro`) + `Geist Mono` / `SF Mono` | Keyboard-first selected rows (`--ray-bg-selected`), sculpted `.ray-kbd` keycaps, anchored `.ray-popover` `⌘K` menu |

---

## 2. Verified Token Cheat-Sheet (`tokens.css`)

All custom properties below exist verbatim in `tokens.css` (`:root` Light + `.dark` Default):

| Category              | Exact Variable Names                                                                                                  | Dark Values                                                         | Light Values                                                           |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------ | :--------------------------------------------------------------------- |
| **Surfaces**          | `--ray-bg`, `--ray-bg-canvas`, `--ray-bg-surface`, `--ray-bg-panel`, `--ray-bg-elevated`                              | `#0a0a0d`, `#07080a`, `#111216`, `#17181d`, `#202229`               | `#f5f5f8`, `#eeeef3`, `#ffffff`, `#f7f7fa`, `#ffffff`                  |
| **Glass & Borders**   | `--ray-glass`, `--ray-glass-popover`, `--ray-border`, `--ray-border-subtle`, `--ray-specular-top`                     | `rgba(20,21,27,.78)`, `rgba(24,26,33,.94)`, `rgba(255,255,255,.12)` | `rgba(255,255,255,.84)`, `rgba(255,255,255,.96)`, `rgba(15,16,20,.12)` |
| **Ink**               | `--ray-ink`, `--ray-ink-secondary`, `--ray-ink-muted`, `--ray-ink-subtle`                                             | `#f5f5f7`, `#c8cad0`, `#989ba6`, `#9498a6`                          | `#111216`, `#373942`, `#555866`, `#626573`                             |
| **Brand Crimson**     | `--ray-crimson`, `--ray-crimson-text`, `--ray-crimson-deep`, `--ray-crimson-solid`                                    | `#ff6363`, `#ff8a8a`, `#e5484d`, `#c92a35`                          | `#ff6363`, `#c82832`, `#b01f28`, `#c82832`                             |
| **Metal CTA**         | `--ray-cta-bg`, `--ray-cta-fg`, `--ray-cta-shadow`                                                                    | `#e6e6e6` / `#141518`                                               | `#14151a` / `#ffffff`                                                  |
| **Extension Accents** | `--ray-blue`, `--ray-green`, `--ray-amber`, `--ray-purple`                                                            | `#56c2ff`, `#5fc992`, `#ffbc33`, `#b88cff`                          | `#0969da`, `#16794b`, `#9a5b00`, `#6e40c9`                             |
| **Motion**            | `--ray-dur-snap` (`80ms`), `--ray-dur-press` (`100ms`), `--ray-dur-popover` (`140ms`), `--ray-dur-launcher` (`180ms`) | `--ray-ease-out`: `cubic-bezier(0.2, 0.8, 0.2, 1)`                  | `--ray-ease-smooth`: `cubic-bezier(0.16, 1, 0.3, 1)`                   |

---

## 3. Core Primitives & Required Boundary States (`primitives.tsx`)

| Primitive                                                  | Props / Variants                                                                                       | Mandatory Boundary States                                                                                                                         |
| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `RaycastButton`                                            | `variant="metal" \| "crimson" \| "glass" \| "ghost"`, `size="xs" \| "sm" \| "md"`, `loading?: boolean` | `hover` brightness/bg, `active` `scale(0.98)`, `focus-visible` 2px `--ray-crimson` ring, `disabled` `opacity-45`, `loading` spinner + `aria-busy` |
| `RaycastSpinner` / `RaycastSkeleton`                       | `size="xs" \| "sm" \| "md"` / width & height classes                                                   | Reduced-motion safe loading indicators for async search, AI responses, and cloud sync                                                             |
| `RaycastKbd` / `RaycastShortcut`                           | `keys: string[]`, `pressed?: boolean`                                                                  | Tabular `Geist Mono`, sculpted bottom bezel, tactile `1px` press detent                                                                           |
| `RaycastAppIcon`                                           | `tone="crimson" \| "blue" \| "green" \| "amber" \| "purple" \| "neutral"`, `size="sm" \| "md" \| "lg"` | Calibrated `1.65px` `RaycastIcon` inside specular macOS squircle                                                                                  |
| `RaycastTag` / `RaycastSwitch` / `RaycastSegmentedControl` | `tone`, `role="switch"`, `role="tablist"`                                                              | Full `aria-checked` / `aria-selected`, `focus-visible` outline, zero-bounce `140ms` transitions                                                   |

### Progressive Reference Lookup

- `examples/landing.tsx` — Obsidian radial-glow hero, `#e6e6e6` metal CTA, live fuzzy-search hero launcher.
- `examples/workspace.tsx` — Full `.ray-launcher-shell`, interactive `⌘K` `.ray-popover` Action Panel, Extension Store grid.
- `examples/content-or-chat.tsx` — Floating AI Quick-Ask overlay with model/context pills and code copy.
- `examples/auth-and-settings.tsx` — Interactive hotkey selector, window preferences, extension alias table, validated Cloud Sync sign-in.

---

## 4. Brand-Specific Do / Don't Anti-Patterns

- **DO** split brand graphic crimson (`--ray-crimson: #ff6363`) from text crimson (`--ray-crimson-text: #ff8a8a` dark / `#c82832` light) and solid white-ink crimson (`--ray-crimson-solid: #c92a35` / `#c82832`).
- **DON'T** put `#ffffff` text directly on `#ff6363` (`3.28:1` fails AA) or use `#ff6363` text on `#ffffff` Light Mode surfaces.
- **DO** wrap every floating launcher and `⌘K` Action Panel in `.ray-launcher-shell` / `.ray-popover` with `1px solid var(--ray-border)` and `backdrop-filter: blur(20px)`.
- **DON'T** add bouncy spring overshoot or slow stagger delays to search lists — row selection must snap in `80ms`.
- **DO** validate forms inline with `aria-invalid`, `role="alert"`, and actionable recovery copy in `--ray-crimson-text`.
- **DON'T** write CSS token names, pixel specs, or WCAG metrics into end-user-facing product copy.

---

## 5. Host-App Integration Checklist

1. Import `tokens.css` (and load `Inter` + `Geist Mono` + `Noto Sans SC` from `pack.json` `fontImportUrls`).
2. Wrap the branded surface with `.ray-root-type` and apply `.dark` on the container or `<html>` for the default Obsidian register.
3. Add `min-w-0` on every flex/grid child and `overflow-x-clip` on outer wrappers so `390px` viewports never overflow horizontally.
4. Keep icons calibrated at `1.65px` stroke via `<RaycastIcon>`, and never embed proprietary Raycast logos or binary fonts.
