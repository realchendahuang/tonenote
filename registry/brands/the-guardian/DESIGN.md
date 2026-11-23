# DESIGN.md — The Guardian Source Broadsheet Design System

> Unofficial clean-room open-source design study inspired by **The Guardian Source Design System** (`guardian/csnx` and `theguardian.design`). Grounded in the signature deep Guardian Navy (`#052962`) masthead, iconic Support Yellow (`#ffe500`) reader-funding CTA paired strictly with `#052962` / `#121212` ink, crisp Light (`#ffffff` / `#f6f6f6`) and Night Edition Dark (`#12151a` / `#1c2028`) newsprint, the **5-Pillar editorial color system**, bold broadsheet serif typography, and live breaking-news timelines. All masthead marks, reporters, stories, and the fictional publication *The Civic Dispatch* (公民邮报) are clean-room open-source assets.

---

## 1. Editorial Philosophy: Independent Broadsheet Clarity

Broadsheet journalism does not whisper with frosted glass or hide hierarchy behind soft drop shadows. Every pixel on the page communicates **editorial authority, rapid scannability, and democratic reader-funded independence** through four structural pillars:

1. **Deep Guardian Navy Masthead + Support Yellow Signal**: The `#052962` (`--gdn-navy`) masthead grounds the publication with institutional permanence, while `#ffe500` (`--gdn-yellow`) acts as an unmistakable civic beacon exclusively reserved for reader support and high-priority contribution actions.
2. **The 5-Pillar Editorial Navigation System**: Rather than painting every story the same generic blue, every dispatch belongs to one of five editorial pillars—**News**, **Opinion**, **Sport**, **Culture**, and **Lifestyle**. Each pillar owns a distinct chromatic register that drives `4px` card top bars (`--gdn-rule-pillar`), section tab highlights, kicker labels, and live-wire tags.
3. **Sharp Broadsheet Grid vs. Full-Pill Utility Controls**: Editorial containers obey newspaper column architecture—sharp `0px` corners (`--gdn-radius-none`), `1px` vertical and horizontal hairlines (`--gdn-border`), and double-hairline section separators (`.gdn-rule-double`). Interactive buttons break from the grid in `9999px` full pills (`--gdn-radius-pill`) so actions are immediately distinguishable from static copy.
4. **Live Wire Urgency Without Motion Bloat**: Breaking news receives a single pulsing crimson LIVE beacon (`.gdn-live-pulse`) and crisp timestamped wire entries (`.gdn-dispatch-in`). Headlines, decks, and multi-column reading layouts remain completely stationary.

---

## 2. Color Architecture & Verified WCAG AA/AAA Contrast Matrix

### 2.1 Core Newsprint, Masthead & Supporter Polarity

| Semantic Role | Token | Light (`:root`) | Dark (`.dark`) | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| Primary Newsprint | `--gdn-bg` | `#ffffff` | `#12151a` | Base surface |
| Page Canvas | `--gdn-bg-canvas` | `#f6f6f6` | `#12151a` | Soft sheet backing |
| Editorial Card | `--gdn-bg-card` | `#ffffff` | `#1c2028` | Crisp card plane |
| Elevated Inset / Panel | `--gdn-bg-elevated` | `#ffffff` | `#232833` | Sidebar & modals |
| Subtle Rail / Well | `--gdn-bg-subtle` | `#f1f1f1` | `#191d24` | Most Viewed & metadata rails |
| Primary Ink | `--gdn-ink` | `#121212` | `#f3f5f8` | `18.8:1` Light / `15.0:1` Dark (AAA) |
| Secondary Ink | `--gdn-ink-secondary` | `#333333` | `#d0d5df` | `12.6:1` Light / `11.0:1` Dark (AAA) |
| Muted Ink (Bylines / Time) | `--gdn-ink-muted` | `#595959` | `#9aa3b2` | `7.0:1` Light / `6.3:1` Dark (AA/AAA) |
| Guardian Navy Masthead | `--gdn-navy` | `#052962` | `#052962` | `14.5:1` with `--gdn-ink-on-navy` (`#ffffff`) |
| Masthead Secondary Ink | `--gdn-ink-on-navy-muted` | `#c8d6eb` | `#c8d6eb` | `9.8:1` on `--gdn-navy` (AAA) |
| Support Yellow CTA Fill | `--gdn-yellow` | `#ffe500` | `#ffe500` | `11.8:1` with `--gdn-ink-on-yellow` (`#052962`), `15.2:1` with `--gdn-ink-on-yellow-dark` (`#121212`) |

### The Ironclad Support Yellow Contrast Law
- **ALWAYS** pair `--gdn-yellow` (`#ffe500`) and `--gdn-yellow-hover` (`#f3c100` / `#ffed4a`) exclusively with `--gdn-ink-on-yellow` (`#052962`, **`11.8:1` AAA**) or `--gdn-ink-on-yellow-dark` (`#121212`, **`15.2:1` AAA**).
- **NEVER** render white text (`#ffffff`) or light-gray icons on `#ffe500`—that drops to **`1.23:1`**, failing WCAG completely.

### 2.2 The 5-Pillar Color System (Light & Dark Verified >= 4.5:1)

Raw broadsheet accent hues like Opinion orange (`#e05e00`) and Culture warm ochre (`#a1845c`) pass `3:1` UI graphics contrast for 4px top bars, but fall below `4.5:1` for small `12px–14px` text on white. Following The Guardian Source token split, every pillar separates **Bar / Border Hue** from **Accessible Text Ink** and **Solid Fill Pairings**:

| Pillar | 4px Bar Token (Light / Dark) | Small-Text Ink Token (Light / Dark) | Soft Tint Token | Solid Fill + On-Fill Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **News** | `--gdn-pillar-news`: `#c70000` / `#ff6b5b` | `--gdn-pillar-news-ink`: `#ab0613` (`7.6:1`) / `#ff8a7d` (`7.1:1`) | `--gdn-pillar-news-soft` | `--gdn-pillar-news-fill` + `--gdn-pillar-news-on-fill` (`6.1:1` Light / `6.7:1` Dark) |
| **Opinion** | `--gdn-pillar-opinion`: `#e05e00` / `#ff9436` | `--gdn-pillar-opinion-ink`: `#a64400` (`6.1:1`) / `#ffa95c` (`8.4:1`) | `--gdn-pillar-opinion-soft` | `--gdn-pillar-opinion-fill` + `--gdn-pillar-opinion-on-fill` (`6.1:1` Light / `8.5:1` Dark) |
| **Sport** | `--gdn-pillar-sport`: `#0084c6` / `#4eb8f0` | `--gdn-pillar-sport-ink`: `#005689` (`7.8:1`) / `#72c9f7` (`8.2:1`) | `--gdn-pillar-sport-soft` | `--gdn-pillar-sport-fill` + `--gdn-pillar-sport-on-fill` (`7.8:1` Light / `7.9:1` Dark) |
| **Culture** | `--gdn-pillar-culture`: `#a1845c` / `#d4b88c` | `--gdn-pillar-culture-ink`: `#6b5840` (`6.8:1`) / `#e2caa3` (`9.4:1`) | `--gdn-pillar-culture-soft` | `--gdn-pillar-culture-fill` + `--gdn-pillar-culture-on-fill` (`6.8:1` Light / `9.9:1` Dark) |
| **Lifestyle** | `--gdn-pillar-lifestyle`: `#bb3b80` / `#f080be` | `--gdn-pillar-lifestyle-ink`: `#992663` (`7.1:1`) / `#f69bce` (`7.6:1`) | `--gdn-pillar-lifestyle-soft` | `--gdn-pillar-lifestyle-fill` + `--gdn-pillar-lifestyle-on-fill` (`7.1:1` Light / `7.8:1` Dark) |

### 2.3 Semantic Status Tokens
- **Breaking LIVE (`--gdn-live`, `--gdn-live-ink`, `--gdn-live-soft`)**: `#c70000` / `#ab0613` in Light; `#ff5943` / `#ff8a7d` in Dark.
- **Confirmed / Saved (`--gdn-positive`, `--gdn-positive-ink`, `--gdn-positive-soft`)**: `#185e36` in Light (`7.9:1`); `#63d494` / `#7ee0a8` in Dark (`8.8:1`).
- **Validation Error (`--gdn-error`, `--gdn-error-ink`, `--gdn-error-soft`)**: `#c70000` / `#ab0613` in Light (`7.6:1`); `#ff6b5b` / `#ff8a7d` in Dark (`7.1:1`).

---

## 3. Broadsheet Typography Hierarchy

- **Editorial Serif Stack (`--gdn-font-serif`)**: `"Newsreader", "Libre Baskerville", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", Georgia, serif`. Used for publication masthead titles, frontpage headlines, Opinion standfirsts, pull quotes, and long-form deck paragraphs. Latin headlines apply tight `-0.02em` tracking and crisp `1.12–1.18` leading (`.gdn-headline`), while Simplified Chinese resolves directly to crisp modern sans-serif (`PingFang SC` / `Noto Sans SC`) with **zero Songti serif fallback**.
- **UI & Navigation Sans (`--gdn-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Used for section navigation tabs, supporter pledge amounts, reading queue controls, newsletter descriptions, and form validation errors.
- **Newsroom Wire Monospace (`--gdn-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Reserved for live breaking timestamps (`14:22 GMT`), edition stamps, Most Viewed rank indices, and tabular contribution readouts (`.gdn-tabular`).

---

## 4. Broadsheet Geometry, Rules & Layout Cadence

- **Editorial Frames (`--gdn-radius-none`: `0px`)**: Frontpage cards, multi-column grids, key-event rails, and live blog dispatch cards stay square `0px`, separated by `1px` hairlines (`--gdn-rule-hairline` via `--gdn-border`) and topped with `4px` pillar bars (`--gdn-rule-pillar`).
- **Form Fields (`--gdn-radius-sm`: `4px`) & Callout Panels (`--gdn-radius-md`: `6px`)**: Inputs and structured alert banners carry subtle `4px`–`6px` corners with `1px` crisp borders (`--gdn-border-strong`), expanding to a visible focus halo (`--gdn-shadow-focus`) on focus.
- **Interactive Buttons (`--gdn-radius-pill`: `9999px`)**: Following Source's signature `<Button>` geometry, primary Support Yellow CTAs, Navy section actions, filter pills, and loading triggers are full pills (`9999px`) so readers immediately spot clickable controls inside dense text columns.
- **Responsive Stacking (`390px` Mobile Safety)**: Multi-column broadsheet layouts collapse cleanly to single columns at narrow viewports; every flex/grid child carries `min-w-0` and top-level shells apply `overflow-x-hidden` so long headlines or URLs never push horizontal overflow.

---

## 5. Composed Newsroom Motion System

| Token / Keyframe | Timing | Editorial Purpose |
| :--- | :--- | :--- |
| `--gdn-dur-fast` | `120ms` (`--gdn-ease-editorial`) | Full-pill hover fill and tab underline activation |
| `--gdn-dur-base` | `200ms` (`--gdn-ease-editorial`) | Pillar accent transition, input focus ring, and switch slide |
| `--gdn-dur-reveal` + `gdn-dispatch-in` | `280ms` (`--gdn-ease-editorial`) | New breaking-news blog dispatch entry reveal |
| `gdn-live-pulse` | `1800ms` infinite | Steady crimson heartbeat on LIVE breaking wire badges |
| `gdn-spinner` / `gdn-shimmer` | `720ms` / `1500ms` | Async wire refresh spinners and broadsheet card skeletons |

All transitions and keyframe animations collapse immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** place white text on `--gdn-yellow` (`#ffe500`); always use `--gdn-ink-on-yellow` (`#052962`) or `--gdn-ink-on-yellow-dark` (`#121212`).
- **NEVER** use raw `--gdn-pillar-opinion` (`#e05e00`) or `--gdn-pillar-culture` (`#a1845c`) for small body text on white newsprint—use their dedicated `-ink` tokens (`--gdn-pillar-opinion-ink`, `--gdn-pillar-culture-ink`) for `>= 6:1` legibility.
- **NEVER** bloat editorial news cards with `24px` SaaS border radii, heavy drop shadows, neon glow gradients, or glassmorphism blur.
- **NEVER** let dark mode collapse into washed-out gray or leave raw dark Light-mode pillar reds/blues unreadable against `#1c2028`.
- **NEVER** ship proprietary Guardian roundels, logos, or Guardian Egyptian binary font files—always use clean-room marks (`CivicDispatchMark`) and open-source web fonts.
- **NEVER** let Simplified Chinese broadsheet headlines fall back to Songti serif.
