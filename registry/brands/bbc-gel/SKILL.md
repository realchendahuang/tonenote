# BBC GEL Broadcast Grid — AI Coding Skill (`bbc-gel`)

Use this skill to design and implement public broadcasting newsfronts, live breaking-news wires, multi-screen rundown schedules, and accessibility-first media portals grounded in the **BBC GEL (Global Experience Language)** clean-room architecture: bold News Crimson (`#B80000`) mastheads, crisp `#141414` / `#FFFFFF` / `#F6F6F6` newsprint contrast (`#141414` / `#1E1E1E` / `#262626` in studio dark mode), Sport Yellow (`#FFD230`) paired strictly with `#141414` ink, named broadcast typographic hierarchy, and sharp `0px` editorial promo grids.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before building screens. Always reference `--gel-*` CSS variables rather than raw hex values:

| Role                         | CSS Token (`tokens.css`)                                       | Light (`:root`)                   | Dark (`.dark`)                    |
| :--------------------------- | :------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Newsprint / Canvas / Surface | `--gel-bg` / `--gel-bg-canvas` / `--gel-bg-surface`            | `#ffffff` / `#f6f6f6` / `#ffffff` | `#141414` / `#141414` / `#1e1e1e` |
| Masthead Band & Ink          | `--gel-bg-masthead` / `--gel-ink-on-masthead`                  | `#141414` / `#ffffff`             | `#0c0c0d` / `#ffffff`             |
| News Crimson Fill & Ink      | `--gel-crimson` / `--gel-ink-on-crimson`                       | `#b80000` / `#ffffff`             | `#b80000` / `#ffffff`             |
| Crimson Text Ink             | `--gel-crimson-ink` / `--gel-crimson-soft`                     | `#b80000` / `#fdf0f0`             | `#ff7878` / `#331616`             |
| Sport Yellow Accent          | `--gel-sport` / `--gel-sport-ink` / `--gel-sport-text`         | `#ffd230` / `#141414` / `#6e5400` | `#ffd230` / `#141414` / `#ffd230` |
| Service Channel Inks         | `--gel-world-ink` / `--gel-science-ink` / `--gel-culture-ink`  | `#006666` / `#0052a5` / `#6e2375` | `#4dd4d4` / `#74b8ff` / `#df9ee6` |
| Editorial Ink Ladder         | `--gel-ink` / `--gel-ink-secondary` / `--gel-ink-muted`        | `#141414` / `#3f3f42` / `#545458` | `#f4f5f6` / `#d0d2d6` / `#a8acb3` |
| Sharp Grid Geometry          | `--gel-radius-none` / `--gel-radius-xs` / `--gel-rule-service` | `0px` / `2px` / `4px`             | same                              |
| High-Contrast Focus          | `--gel-shadow-focus`                                           | `3px #ffd230 + 5px #141414`       | `3px #141414 + 5px #ffd230`       |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                                 |
| :---------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Broadcast controls, GEL type scale, focus rings | `primitives.tsx`                 | `<MeridianMark>`, `<GelButton variant="crimson \| solid \| outline \| sport \| ghost" loading>`, `<GelLiveBadge>`, `<GelServiceTag>`, `<GelCard>`, `<GelTextField error>`, `<GelSwitch>`, `<GelSpinner>`, `<GelSkeleton>` |
| Multi-column newsfront & breaking ticker        | `examples/landing.tsx`           | Dual-band charcoal + crimson broadcast masthead, breaking ticker strip, responsive lead promo + multi-column top stories, channel tab filtering, and Most Watched rail                                                    |
| Newsroom rundown & schedule workbench           | `examples/workspace.tsx`         | Channel/status filterable rundown table (`overflow-x-auto`), live breaking-slot override switch, slot detail readiness drawer, and one-click empty-state filter reset                                                     |
| Live breaking wire & broadcast player           | `examples/content-or-chat.tsx`   | Pulsing LIVE crimson beacon, simulated broadcast audio & closed-captions strip, Key Points summary rail, correspondent dispatches, and audience question submission                                                       |
| Account sign-in & accessibility settings        | `examples/auth-and-settings.tsx` | GEL error-summary alert box with field jump hints, strict form validation, live text-scale & closed-caption preview, regional edition selector, and push alert toggles                                                    |

---

## Step 3: Interactive States & Accessibility Discipline

1. **Dual-Ring High-Visibility Focus**: Every interactive button, link, tab, input, and switch MUST carry `.gel-focus` (`--gel-shadow-focus`), ensuring instant keyboard visibility on both white newsprint and `#B80000` crimson headers.
2. **Service Channel Polarity**: Use `--gel-crimson` (`#B80000`) with `--gel-ink-on-crimson` (`#FFFFFF`) for mastheads and LIVE badges in both modes; for inline crimson text or links on dark surfaces, ALWAYS switch to `--gel-crimson-ink` (`#FF7878`).
3. **Sport Yellow Contrast Law**: Pair `--gel-sport` (`#FFD230`) exclusively with `--gel-sport-ink` (`#141414`, `12.73:1` AAA). Never place white text on yellow.
4. **Error Summary First**: On form failure, render a top `role="alert"` error summary bordered in `--gel-error` alongside field-level `.gel-input-error` left-bar indicators (`aria-invalid="true"`).

---

## Step 4: Do / Don't Anti-Examples

- **DO** preserve sharp `0px` editorial grid frames (`--gel-radius-none`) with `4px` service bars and crisp `1px` hairlines (`--gel-border`):
  ```tsx
  <GelCard accent="news" className="p-4">
    <GelLiveBadge label="LIVE" />
  </GelCard>
  ```
- **DON'T** soften public-broadcast cards into `20px` glassmorphic tiles or paste white text on `#FFD230` Sport Yellow:
  ```tsx
  {
    /* BAD: consumer glassmorphism & failing yellow-white contrast */
  }
  <div className="rounded-3xl bg-[#FFD230] text-white shadow-2xl">Sport Live</div>;
  ```
- **DO** wrap newsroom rundown tables in `overflow-x-auto` and apply `min-w-0` on flex/grid children so `390px` viewports stay strictly free of horizontal overflow.
- **DON'T** embed BBC trademarks, three-square BBC logos, or proprietary BBC Reith binaries — always use clean-room marks (`MeridianMark`) and open-source web fonts.

---

## Step 5: Host Adoption Checklist

- Keep the host project's router, CMS bindings, and state store untouched; adopt `--gel-*` tokens and layout primitives incrementally.
- Load `Public Sans`, `Source Serif 4`, `Noto Sans SC`, and `IBM Plex Mono` via `brand.json` font URLs.
- Verify Light (`:root`), Dark (`.dark`), `390px` mobile column stacking, keyboard focus visibility, reduced-motion behavior, and clean-room branding before release.
