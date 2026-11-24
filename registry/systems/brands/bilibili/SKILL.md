# Bilibili Pink-Cyan & Live Danmaku — AI Coding Skill (`bilibili`)

Use this skill to build structured video community portals, live scrolling Danmaku (`弹幕`) players, `一键三连` engagement strips, UP creator centers, and split QR + SMS login flows grounded in **Bilibili's live design language**: `#f1f2f3` canvas (`#17181a` Dark), `#ffffff` cards (`#1f2023` Dark), `6px`-radius `#f6f7f8` channel pills (`#282a2e` Dark), and dual **Bilibili Pink (`#fb7299` / `#e04a77`) + Cyan (`#00aeec` / `#0086c3`)** accents.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before writing UI. Always use semantic `--bili-*` tokens rather than raw hex literals:

| Role                                | CSS Token (`tokens.css`)                                              | Light (`:root`)                   | Dark (`.dark`)                    |
| :---------------------------------- | :-------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Canvas / Card / Channel Pill        | `--bili-bg` / `--bili-bg-card` / `--bili-bg-pill`                     | `#f1f2f3` / `#ffffff` / `#f6f7f8` | `#17181a` / `#1f2023` / `#282a2e` |
| Ink Ladder (Primary / Body / Muted) | `--bili-ink` / `--bili-ink-body` / `--bili-ink-muted`                 | `#18191c` / `#2f3238` / `#61666d` | `#f1f2f3` / `#dcdfe3` / `#a2a7ae` |
| Pink Primary / Foreground / Text    | `--bili-primary` / `--bili-primary-fg` / `--bili-primary-text`        | `#e04a77` / `#ffffff` / `#c93864` | `#fb7299` / `#18191c` / `#ff85a8` |
| Iconic Accents (Pink / Cyan / Coin) | `--bili-pink` / `--bili-cyan` / `--bili-coin`                         | `#fb7299` / `#00aeec` / `#f59e0b` | `#fb7299` / `#00aeec` / `#fbbf24` |
| Cyan Action / Readable Ink / Soft   | `--bili-cyan-solid` / `--bili-cyan-ink` / `--bili-cyan-soft`          | `#0086c3` / `#0073a3` / `#e6f7fd` | `#00aeec` / `#4cd0ff` / `#152b36` |
| Borders & Focus                     | `--bili-border` / `--bili-border-strong` / `--bili-border-focus`      | `#e3e5e7` / `#c9ccd0` / `#00aeec` | `#35373d` / `#474a52` / `#38c6f8` |
| Typography                          | `--bili-font-display` / `--bili-font-sans` / `--bili-font-mono`       | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | same               |
| Geometry                            | `--bili-radius-xs` / `--bili-radius-sm` / `--bili-radius-md` / `--bili-radius-lg` | `4px` / `6px` / `8px` / `12px` | same               |
| Motion                              | `--bili-dur-fast` (`130ms`), `--bili-dur-base` (`200ms`), `--bili-dur-burst` (`300ms`) | `--bili-ease-out` / `--bili-ease-pop` | same       |

---

## Step 2: Progressive Scene Lookup

| When building...                                            | Inspect first                    | Signature patterns                                                                                                                                         |
| :---------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dual Pink/Cyan buttons, 6px channel chips, Sanlian bar      | `primitives.tsx`                 | `<BiliScreenMark>`, `<BiliThumbArt>`, `<BiliButton variant="primary\|cyan">`, `<BiliChannelChip>`, `<BiliSanlianBar>`, `<BiliTextField>`, `<BiliSwitch>`   |
| Bilibili Home channel grid & 16:10 video discovery feed     | `examples/landing.tsx`           | `#f6f7f8` `6px` partition strip (`番剧`/`国创`/`科技`/`游戏`), featured banner carousel, `16:10` video cards with duration/views overlay and `UP` tag      |
| Interactive Video Player & Live Danmaku (`弹幕`) Theater    | `examples/content-or-chat.tsx`   | Dark `--bili-bg-player` viewport, toggleable `.bili-danmaku-lane` scrolling overlay, color-coded danmaku input bar, `一键三连` bar, and live danmaku table |
| UP Creator Center analytics & manuscript submission desk    | `examples/workspace.tsx`         | 4 KPI analytics cards, interactive video draft upload composer with cover & partition pickers, and status-filtered manuscript management table             |
| Split QR + SMS/Password login & danmaku preferences         | `examples/auth-and-settings.tsx` | Classic left QR scan + right SMS/password tab auth dialog with `role="alert"` validation, plus switchable quality & danmaku shield settings                |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Contrast-Safe Dual Accents**: Never render white labels on raw `--bili-pink` (`#fb7299`) or `--bili-cyan` (`#00aeec`) in Light Mode — use `--bili-primary` + `--bili-primary-fg` for Pink buttons and `--bili-cyan-solid` + `--bili-cyan-fg` for Cyan buttons.
2. **Danmaku Control & Motion Safety**: Always provide a keyboard-accessible toggle (`role="switch"` or `aria-pressed`) to disable scrolling danmaku, pause animations when video playback pauses (`.bili-danmaku-paused`), and disable scroll motion under `prefers-reduced-motion: reduce`.
3. **Triple-Combo (`一键三连`) Semantics**: Expose individual `aria-pressed` states on Like, Coin, and Star alongside the one-click triple combo button.
4. **Form Focus & Alerts**: Use `.bili-ring` (`--bili-border-focus` + `--bili-shadow-focus`) for focused inputs and `.bili-input-error` + `aria-invalid="true"` + `role="alert"` for invalid phone numbers, SMS codes, or missing submission titles.

---

## Step 4: Do / Don't Examples

- **DO** build Home channel partitions with crisp `6px` radius (`--bili-radius-sm`) and muted slate labels:
  ```tsx
  <button
    type="button"
    aria-pressed={active}
    style={{
      borderRadius: "var(--bili-radius-sm)",
      backgroundColor: active ? "var(--bili-primary-soft)" : "var(--bili-bg-pill)",
      color: active ? "var(--bili-primary-text)" : "var(--bili-ink-muted)",
      border: `1px solid ${active ? "var(--bili-primary-border)" : "var(--bili-border-subtle)"}`,
    }}
  >
    番剧
  </button>
  ```
- **DON'T** put white text on raw `#fb7299` in Light Mode or wash the entire page in neon pink-cyan gradients:
  ```tsx
  {/* BAD: fails contrast on light buttons and destroys neutral card separation */}
  <button style={{ backgroundColor: "#fb7299", color: "#ffffff" }}>投稿</button>
  ```
- **DO** keep the video viewport permanently dark (`--bili-bg-player`) across Light and Dark modes so colorful danmaku overlays maintain high contrast.
- **DON'T** hardcode `#ffffff` or `#f1f2f3` inside cards — consume `--bili-bg-card` and `--bili-bg` so Dark Mode flips cleanly.

---

## Step 5: Host Adoption Checklist

- Keep the host project's video player SDK (HLS/DASH), WebSocket danmaku stream, and upload pipeline intact.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Replace `BiliScreenMark` with the host brand emblem (never copy copyrighted 22/33 mascot art).
- Verify both Light (`:root`) and Dark (`.dark`) polarity, mobile horizontal-overflow safety (`min-w-0`, `overflow-x-auto`), and reduced-motion danmaku handling before shipping.
