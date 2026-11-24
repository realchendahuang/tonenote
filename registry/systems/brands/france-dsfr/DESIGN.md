# DESIGN.md — France DSFR Civic Design System (RGAA Full-Spec)

> Unofficial clean-room open-source study inspired by the **Système de Design de l'État — France DSFR** (`systeme-de-design.gouv.fr` & `github.com/GouvernementFR/dsfr`). Faithfully models both **official Light Mode** (`:root` — `#ffffff` / `#f6f6f6` / `#eeeeee`, Bleu France `#000091`, Rouge Marianne `#e1000f`) and **official Dark Mode** (`.dark` — `#161616` / `#1e1e1e` / `#242424`, Bleu France `#8585f6` paired with `#000091` ink on filled primary buttons). All UI surfaces belong to the fictional clean-room portal _Portail Civique Public_ with an abstract geometric tricolor bar (`CivicTricolorMark`) and open-source `Public Sans` + `IBM Plex Mono` + `Noto Sans SC`, using zero French Republic official crests, Marianne silhouettes, or proprietary Marianne font binaries.

---

## 1. Institutional Philosophy: Universal Access Without Ornament

France DSFR is engineered to unify thousands of citizen-facing public services under one recognizable, sober, and maximally accessible institutional language. Rather than chasing commercial SaaS trends, DSFR communicates **sovereign clarity, administrative neutrality, and RGAA 4.1 / WCAG 2.2 AA accessibility** through five structural pillars:

1. **Tricolor Institutional Discipline (`.dfr-tricolor-rule`)**: Bleu France (`#000091`) carries primary navigation, actions, and trust; crisp white (`#ffffff`) provides breathable editorial space; Rouge Marianne (`#e1000f`) is rationed with extreme restraint for the tricolor top discipline rule, statutory warning callouts, and destructive confirmation actions.
2. **Strict `0px` Sharp Civic Geometry (`--dfr-radius: 0px`)**: Every primary button, secondary button, bottom-bordered input, Mise en avant callout, alert frame, service Tuile, badge, segmented stepper bar, and loading skeleton resolves to crisp `0px` architectural corners. Zero pill buttons, zero bubbly SaaS radii, and zero blurred neon halos.
3. **Three-Tier Neutral Contrast Surfaces**: Spatial depth is created by disciplined tonal steps rather than heavy drop shadows — `--dfr-bg` (`#ffffff` Light / `#161616` Dark) for page canvas, `--dfr-bg-alt` (`#f6f6f6` / `#1e1e1e`) for alternate bands and hover states, and `--dfr-bg-contrast` (`#eeeeee` / `#242424`) for institutional form fields and Callout blocks.
4. **Signature Bottom-Bordered Inputs (`.dfr-input`)**: Unlike generic four-sided SaaS input boxes, DSFR text fields fill with `--dfr-bg-contrast` (`#eeeeee` Light / `#242424` Dark) and anchor their baseline with a decisive `2px` bottom stroke (`--dfr-border-strong`), shifting to `--dfr-blue` on focus and `--dfr-error` on validation failure.
5. **Stepwise Transparency (`Indicateur d'étapes` & `Mise en avant`)**: Complex administrative procedures are broken into clear numbered steps with a segmented horizontal progress bar, paired with `4px` left-bordered Callout panels (`.dfr-callout`) that isolate legal obligations, deadlines, and required evidence.

---

## 2. Official Light & Dark Color Architecture (RGAA / WCAG AA Audit)

Unlike civic systems that ship Light Mode only, France DSFR ships **both an official Light theme and an official Dark theme** (`modeProvenance: { light: "official", dark: "official" }`). Every foreground/background pair meets or exceeds **RGAA 4.1 / WCAG 2.2 AA (`>= 4.5:1`)** for normal text and `>= 3:1` for UI boundaries:

| Semantic Role                  | Token (`tokens.css`)                                         | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Verified Contrast & Usage                                                    |
| :----------------------------- | :----------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :--------------------------------------------------------------------------- |
| **Default Canvas**             | `--dfr-bg`                                                   | `#ffffff`                         | `#161616`                         | Page background (`18.1:1` with `--dfr-ink`)                                  |
| **Alternate Band**             | `--dfr-bg-alt`                                               | `#f6f6f6`                         | `#1e1e1e`                         | Footer, notice bands, tile hover (`16.7:1` / `16.4:1`)                       |
| **Contrast Fill**              | `--dfr-bg-contrast`                                          | `#eeeeee`                         | `#242424`                         | Bottom-bordered inputs, Callout fills (`15.5:1` / `15.3:1`)                  |
| **Bleu France Primary**        | `--dfr-blue`                                                 | `#000091`                         | `#8585f6`                         | Filled primary CTA, active stepper segment, Tuile foot                       |
| **Ink on Bleu France**         | `--dfr-ink-on-blue`                                          | `#ffffff`                         | `#000091`                         | **`14.3:1` AAA** (Light) / **`5.5:1` AA** (Dark — never white on `#8585f6`!) |
| **Bleu France Hover / Active** | `--dfr-blue-hover` / `--dfr-blue-active`                     | `#1212ff` / `#2323ff`             | `#b1b1f9` / `#c6c6fb`             | Crisp primary button hover & press states                                    |
| **Bleu France Text / Border**  | `--dfr-blue-ink` / `--dfr-border-blue`                       | `#000091`                         | `#8585f6`                         | Links, secondary button text/border (`14.3:1` / `6.5:1`)                     |
| **Bleu Soft Wash & Accent**    | `--dfr-bg-blue-soft` / `--dfr-blue-accent`                   | `#ececfe` / `#6a6af4`             | `#1b1b35` / `#8585f6`             | Active nav wash, `4px` Callout left border                                   |
| **Rouge Marianne Accent**      | `--dfr-red`                                                  | `#e1000f`                         | `#f95c5e`                         | Tricolor bar, red Callout `4px` accent rail                                  |
| **Danger Action / Ink**        | `--dfr-red-action` / `--dfr-ink-on-red`                      | `#c9191e` / `#ffffff`             | `#ff6b6b` / `#161616`             | **`5.7:1` AA** (Light) / **`6.5:1` AA** (Dark) destructive CTAs              |
| **Primary Title Ink**          | `--dfr-ink`                                                  | `#161616`                         | `#ffffff`                         | Headings, active labels (`18.1:1` AAA in both modes)                         |
| **Body Prose Ink**             | `--dfr-ink-body`                                             | `#3a3a3a`                         | `#cecece`                         | Body paragraphs, legal guidance (`11.3:1` / `11.7:1` AAA)                    |
| **Mention / Muted Ink**        | `--dfr-ink-muted`                                            | `#666666`                         | `#929292`                         | Hints, dates, reference captions (`5.7:1` / `5.9:1` AA)                      |
| **Borders & Input Baseline**   | `--dfr-border` / `--dfr-border-strong`                       | `#dddddd` / `#3a3a3a`             | `#353535` / `#cecece`             | Structural card dividers & `2px` input underline                             |
| **RGAA Focus Outline**         | `--dfr-focus`                                                | `#0a76f6`                         | `#2a7ffe`                         | Universal `2px` keyboard focus ring (`2px` offset)                           |
| **Success Semantic**           | `--dfr-success` / `--dfr-success-soft` / `--dfr-success-ink` | `#18753c` / `#b8fec9` / `#18753c` | `#27a658` / `#142c1d` / `#6ee7a0` | Approved dossiers, submitted receipts (`>= 5.2:1` AA)                        |
| **Warning Semantic**           | `--dfr-warning` / `--dfr-warning-soft` / `--dfr-warning-ink` | `#b34000` / `#fff1e0` / `#712800` | `#fc5d00` / `#362214` / `#ffb07a` | Action required, approaching deadlines (`>= 5.7:1` AA)                       |
| **Error Semantic**             | `--dfr-error` / `--dfr-error-soft` / `--dfr-error-ink`       | `#ce0500` / `#ffe9e9` / `#ce0500` | `#ff5655` / `#381818` / `#ff8c8b` | Form validation alerts & invalid input baseline (`>= 4.8:1` AA)              |
| **Info Semantic**              | `--dfr-info` / `--dfr-info-soft` / `--dfr-info-ink`          | `#0063cb` / `#e8edff` / `#0063cb` | `#518fff` / `#16243d` / `#8cb8ff` | Administrative guidance & system notices (`>= 4.9:1` AA)                     |

### The Ironclad Dark-Mode Bleu France Rule

- In Light Mode, `#000091` (`--dfr-blue`) carries `#ffffff` (`--dfr-ink-on-blue`) at `14.3:1` AAA.
- In Dark Mode, `#000091` sinks into `#161616` (`1.6:1` failure), so DSFR elevates `--dfr-blue` to **`#8585f6`** and flips `--dfr-ink-on-blue` to **`#000091`** (`5.5:1` AA). Placing `#ffffff` on `#8585f6` fails WCAG AA at `2.9:1` and is strictly forbidden.

---

## 3. Component Anatomy & Institutional Grammar

### Bottom-Bordered Institutional Input (`.dfr-input`)

- **Surface**: Solid `--dfr-bg-contrast` (`#eeeeee` Light / `#242424` Dark) with `0px` corners (`--dfr-radius`).
- **Baseline**: `border-bottom: 2px solid var(--dfr-border-strong)` (`--dfr-border-w-input`), eliminating visual box clutter while giving unmistakable write-here affordance.
- **States**: Hover shifts fill to `--dfr-bg-hover`; `:focus-visible` paints a `2px` `--dfr-focus` outline (`2px` offset) and highlights the bottom border in `--dfr-blue`; `.dfr-input-error` switches the bottom rule to `--dfr-error` with an inline `role="alert"` message in `--dfr-error-ink`.

### Mise en avant Callout (`.dfr-callout`)

- **Structure**: `--dfr-bg-contrast` fill, `0px` corners, `4px` solid left border (`--dfr-border-w-callout`) in `--dfr-blue-accent` (default) or `--dfr-red` (`.dfr-callout-red` for statutory warnings), padded cleanly (`20px–24px`) with clear heading, concise body copy, and optional secondary CTA.

### Service Tile / Tuile (`.dfr-tile`)

- **Structure**: `--dfr-bg-elevated` surface framed in `1px solid var(--dfr-border)` with an unmistakable `4px` bottom Bleu France rule (`border-bottom: 4px solid var(--dfr-blue)`), subtle `--dfr-shadow-tile`, and crisp hover tint to `--dfr-bg-alt`. Always uses `0px` corners.

### Stepper / Indicateur d'étapes (`DfrStepper`)

- **Structure**: Displays exact numerical progress (`Étape 2 sur 4`), bold current step heading, equal-width `0px` horizontal bars (`8px` tall, `--dfr-blue` for completed/current segments and `--dfr-bg-contrast` for upcoming steps), and an explicit muted `Étape suivante` preview line.

### Institutional Alert (`DfrAlert`)

- **Structure**: `1px` border in semantic tone (`--dfr-info`, `--dfr-success`, `--dfr-warning`, `--dfr-error`), paired with a solid vertical left icon rail carrying a high-contrast inverted glyph (`#ffffff` Light / `#161616` Dark) and structured heading + description on `--dfr-bg`.

---

## 4. Typography & Bilingual Civic Readability

- **Primary Sans (`--dfr-font-sans`)**: `"Public Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Public Sans delivers open-source government-grade humanist proportions with generous x-height and clear counters, serving as a clean-room stand-in for proprietary Marianne while keeping Simplified Chinese crisp and modern without Songti fallback.
- **Reference Mono (`--dfr-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Reserved for dossier IDs (`PCP-2026-4812`), citizen identifiers, RGAA audit versions, and timestamps, always paired with `.dfr-tabular` (`tabular-nums`).
- **Editorial Measure**: Keep official legal explanations and instructions within `62–72ch` with `1.5–1.6` line height so citizens using 200% browser zoom or screen magnifiers can read effortlessly.

---

## 5. Restrained Motion & RGAA Reduced Motion

| Token                 | Value                        | Institutional Role                                       |
| :-------------------- | :--------------------------- | :------------------------------------------------------- |
| `--dfr-dur-fast`      | `100ms`                      | Button hover fill, input bottom-border shift, Tuile tint |
| `--dfr-dur-normal`    | `180ms`                      | Accordéon disclosure and switch toggle transition        |
| `--dfr-dur-step`      | `260ms`                      | Stepper panel entrance (`.dfr-step-reveal`)              |
| `--dfr-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Decisive zero-overshoot institutional deceleration       |

All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`. Loading states rely on `.dfr-spinner` (`@keyframes dfr-spin`) and sharp `0px` `.dfr-skeleton` blocks (`@keyframes dfr-skeleton-pulse`).

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** round DSFR buttons, inputs, callouts, or service tiles into SaaS pills or soft `12px–24px` cards — keep `--dfr-radius: 0px`.
- **NEVER** render white text (`#ffffff`) on Dark Mode Bleu France (`#8585f6`) — always pair `#8585f6` with `#000091` (`--dfr-ink-on-blue`).
- **NEVER** replace bottom-bordered `.dfr-input` fields with faint all-around gray pill inputs or remove focus outlines (`--dfr-focus`).
- **NEVER** overuse Rouge Marianne (`#e1000f`) for generic decorative badges or marketing gradients; reserve red for the tricolor discipline bar, destructive actions, and statutory error/warning states.
- **NEVER** include French Republic official crests, Marianne silhouettes, or proprietary Marianne font files in clean-room implementations.
