# DESIGN.md — Digital Agency Japan Civic Design System (`digital-agency-jp`)

> Unofficial clean-room open-source study inspired by the **Digital Agency Japan Design System (DADS)** (`design.digital.go.jp` and `github.com/digital-go-jp/design-system-example-components`). Uses fictional clean-room entity **CivicDesk Digital (数智市民服务窗)** and open-source web fonts (`Inter`, `Noto Sans SC`, `JetBrains Mono`) with zero Japanese government emblems or proprietary assets.

---

## 1. Philosophy: Universal Public Legibility Without Exclusion

East-Asian public administration portals must remain calm, unambiguous, and fully operable for every resident—including seniors, low-vision readers, keyboard-only navigators, and smartphone users filing time-sensitive certificates. Digital Agency Japan's design system establishes a regional gold standard through four concrete structural choices:

1. **Digital Sea Blue (`#0017c1`) Anchored on Uncluttered Neutral Tiers**: Crisp `#ffffff`, `#f2f2f2`, and `#e6e6e6` surfaces in Light Mode (`#15171c`, `#1f222a`, `#292d38` in Dark Mode) eliminate visual noise so residents immediately locate primary actions and official guidance.
2. **Signature Double Yellow-Black Focus Outline**: Unlike subtle single-color focus rings that disappear against matching backgrounds, every interactive element exposes an inner `#1a1a1c` (`--djp-focus-black`) outline wrapped in a bold `#ffd43d` (`--djp-focus-yellow`) outer ring via `--djp-shadow-focus`. This guarantees instant focus visibility over white cards, grey forms, blue CTAs, and dark slates alike.
3. **Generous `1.7` Body Line-Height for Dense East-Asian Scripts**: Complex CJK characters and administrative prose become fatiguing at tight `1.3–1.4` Western SaaS line heights. Setting `--djp-leading-body` to `1.7` creates breathable horizontal scan rails across instructions, legal caveats, and certificate records.
4. **Explicit `必须 / 任意` (Required / Optional) Field Discipline**: Never rely on an ambiguous red asterisk alone. Every form input announces its requirement explicitly using accessible high-contrast tags paired with concrete input examples and actionable inline error messages.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role            | CSS Token                                  | Light (`:root`)       | Dark (`.dark`)        | Role & Contrast Notes                                          |
| :----------------------- | :----------------------------------------- | :-------------------- | :-------------------- | :------------------------------------------------------------- |
| **Primary Canvas**       | `--djp-bg-canvas` / `--djp-bg`             | `#ffffff`             | `#15171c`             | Main page backdrop                                             |
| **Card Surface**         | `--djp-bg-card`                            | `#ffffff`             | `#1f222a`             | Forms, service tiles, procedure panels                         |
| **Subtle Neutral Band**  | `--djp-bg-subtle`                          | `#f2f2f2`             | `#1f222a`             | Secondary bands, footer & filter wells                         |
| **Inset / Muted Well**   | `--djp-bg-muted`                           | `#e6e6e6`             | `#292d38`             | Summary boxes, skeletons, inactive rails                       |
| **Digital Sea Blue**     | `--djp-blue`                               | `#0017c1`             | `#7ca2ff`             | Primary CTA fill, active step nodes, focus brand cue           |
| **Ink on Sea Blue**      | `--djp-ink-on-blue`                        | `#ffffff`             | `#0b1226`             | `11.4:1` AAA Light / `8.1:1` AAA Dark                          |
| **Focus Yellow / Black** | `--djp-focus-yellow` / `--djp-focus-black` | `#ffd43d` / `#1a1a1c` | `#ffd43d` / `#1a1a1c` | Unmistakable double keyboard focus ring (`--djp-shadow-focus`) |
| **Primary Ink**          | `--djp-ink`                                | `#1a1a1c`             | `#f2f3f5`             | Headings, field values, body text (`17.4:1` Light)             |
| **Secondary Ink**        | `--djp-ink-secondary`                      | `#4d4d52`             | `#cfd3dc`             | Explanatory hints, procedural prose                            |
| **Muted Ink**            | `--djp-ink-muted`                          | `#66666c`             | `#9fa6b5`             | Metadata, timestamps, optional tags (`5.7:1` Light)            |
| **Required / Danger**    | `--djp-required` / `--djp-danger`          | `#ec0000`             | `#ff7a7a`             | `必须 / Required` badge, inline validation errors              |
| **Success**              | `--djp-success`                            | `#197a4b`             | `#4ade80`             | Issued certificates, verified submissions                      |
| **Warning**              | `--djp-warning`                            | `#926000`             | `#fbbf24`             | Action-needed notices, maintenance windows                     |

### Dark Mode Blue Polarity Rule

Never carry `#0017c1` directly as a text link or filled CTA onto `#15171c` dark surfaces (contrast falls below `2.1:1`). In `.dark`, `--djp-blue` automatically shifts to `#7ca2ff` paired with `--djp-ink-on-blue` (`#0b1226`) for filled buttons and `--djp-link` (`#8fb0ff`) for underlined links.

---

## 3. Typography & Universal Readability

- **Civic Sans Stack (`--djp-font-sans`)**: `"Inter", "Noto Sans SC", "PingFang SC", "Hiragino Sans", -apple-system, BlinkMacSystemFont, sans-serif`. Open counters ensure characters like `0/O`, `1/l/I`, and dense Chinese/Japanese administrative terms stay crisp at `14px–16px`.
- **Registry Monospace (`--djp-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Reserved for filing IDs (`CDD-2026-0419`), postal codes (`001-0419`), and verification hashes.
- **Line-Height Discipline**: Apply `--djp-leading-body` (`1.7`) on all body paragraphs, banner explanations, and form guidance; use `--djp-leading-heading` (`1.35`) on multi-line CJK headings so wrapped titles never collide.
- **Tabular Numerals (`.djp-tabular`)**: Always enable `tabular-nums` on step numbers, service fees, queue counts, dates, and certificate serials.

---

## 4. Measured Geometry, Forms & Step Trackers

- **Functional Radii**: `--djp-radius-sm` (`4px`) for `必须 / 任意` badges and checkboxes; `--djp-radius-md` (`8px`) for buttons, text fields, and notification banners; `--djp-radius-lg` (`12px`) for portal cards and confirmation summaries.
- **Minimum 44px Interactive Targets**: Primary buttons, text inputs, and disclosure headers maintain generous vertical padding (`44px–52px`) for reliable finger and assistive-pointer activation.
- **Structured Form Field Anatomy**:
  1. Bold field `<label>` paired inline with `<DjpTag tone="required">` (`必须 / Required`) or `<DjpTag tone="optional">` (`任意 / Optional`).
  2. Concrete format hint directly beneath the label (not hidden inside placeholder text that disappears on typing).
  3. High-contrast `1px` `--djp-border-strong` input border that upgrades to `--djp-shadow-focus` on focus and `.djp-input-error` (`--djp-danger` + `--djp-shadow-danger`) on validation error.
  4. Explicit error summary below the input with `role="alert"` and `aria-invalid="true"` on the control.
- **Step-by-Step Procedure Tracker**: Displays current step index, completed checkmarks, active Digital Sea Blue ring, and remaining steps in a linear horizontal rail (stacking cleanly on `390px` mobile screens).

---

## 5. Motion & Accessibility Restraint

- **Curve & Durations**: `--djp-ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`) at `--djp-dur-fast` (`120ms`), `--djp-dur-base` (`180ms`), and `--djp-dur-step` (`220ms`).
- **Zero Distracting Motion**: No bouncing cards, floating parallax, or decorative confetti on government forms. Every transition and keyframe (`djp-step-reveal`, `djp-focus-beacon`, `djp-spinner`, `djp-skeleton`) collapses immediately under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** suppress `:focus-visible` outlines or replace the `#ffd43d` + `#1a1a1c` double focus ring with a faint single-pixel blue glow.
- **NEVER** squeeze CJK civic body text down to `leading-tight` (`1.2–1.35`); preserve `--djp-leading-body` (`1.7`).
- **NEVER** rely on placeholder text alone to convey format rules or use color-only red borders without an explicit `role="alert"` message and `必须 / 任意` badge.
- **NEVER** render `#0017c1` text or solid buttons unmodified on `#15171c` dark backgrounds—always rely on the `.dark` token switch (`--djp-blue: #7ca2ff` + `--djp-ink-on-blue: #0b1226`).
- **NEVER** embed real Japanese government paulownia seals, imperial crests, or official agency trademarks.
