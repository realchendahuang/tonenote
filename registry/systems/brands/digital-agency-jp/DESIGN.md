# DESIGN.md — Digital Agency Japan Design System (`digital-agency-jp`)

> Unofficial clean-room open-source study inspired by the **Digital Agency Japan Design System (DADS)** (`design.digital.go.jp`, `@digital-go-jp/design-tokens`, and `github.com/digital-go-jp/design-system-example-components-react`). Uses fictional clean-room municipal portal **Mirai Municipal Digital Desk (未来市デジタル窓口)** and open-source Google Fonts (`Noto Sans JP`, `Noto Sans SC`, `Noto Sans Mono`) with zero real Japanese government seals, paulownia crests, or proprietary agency trademarks.

---

## 1. Philosophy: Human-Friendly Public Digital Infrastructure

The Digital Agency Japan Design System (DADS) exists to fulfill a single civic mandate: **digital public administration that leaves no resident behind** (_誰一人取り残されない、人に優しいデジタル化_). Unlike consumer apps designed primarily for young, tech-fluent audiences on high-DPI displays, municipal and national e-Government portals serve seniors filing pension updates, parents registering newborn allowances at midnight, visually impaired residents navigating with screen readers and keyboard-only focus, and households checking emergency shelter status during earthquakes or typhoons.

Four structural design pillars define this visual grammar:

1. **Uncluttered Neutral Architecture Anchored by Digital Sea Blue (`#0017c1`)**: Light mode restricts structural backdrops to pure white (`#ffffff`), Solid Grey 50 (`#f2f2f2`), and Solid Grey 100 (`#e6e6e6`), while Dark Mode shifts cleanly to Night Slate (`#15171c`, `#1f222a`, `#292d38`). Zero decorative gradients, blurred glass panels, or marketing clutter compete with statutory deadlines, service fees, or emergency warnings.
2. **Signature DADS Double Yellow-Black Focus Indicator**: Standard browser focus outlines or faint blue glow rings vanish when keyboard focus lands on a blue button, tinted notice banner, or dark navigation bar. DADS solves this unconditionally with a dual-layer ring—a crisp `2px` inner black border (`#1a1a1c`) framed by a high-luminance `4px` Focus Yellow outer halo (`#ffd43d`) via `--djp-shadow-focus`. Every interactive element remains unmistakably locatable against any background polarity.
3. **East-Asian Universal Typography (`Noto Sans JP` + `1.7` Leading)**: Complex kanji, kana, and Simplified Chinese administrative terms become fatiguing when compressed to Western SaaS `1.3–1.4` line heights. Pairing official `Noto Sans JP` (with `Noto Sans SC` fallback) at `--djp-leading-body` (`1.7`) with `Noto Sans Mono` tabular codes establishes generous horizontal eye-tracking rails across forms, ordinances, and confirmation receipts.
4. **Zero-Ambiguity Civic Form & Emergency Grammar**: Forms never hide validation rules inside transient placeholders or rely on an unexplained red asterisk. Every control declares an explicit `必须 / 必須 / Required` or `任意 / Optional` tag, persistent format examples above the input, `44px+` touch geometry, inline `role="alert"` error panels, structured breadcrumbs, and high-priority emergency banners.

---

## 2. DADS Color 2.0 Architecture & Polarity Rules (`:root` + `.dark`)

DADS Color 2.0 organizes color into two strict tiers: **Primitive Scales** (Solid Grey neutral ramp, Blue 50–1200, Red, Green, Yellow, Orange) and **Semantic Decision Tokens** (`--djp-*` in `tokens.css`). Application code must always consume semantic tokens so Light Mode (`:root`) and Dark Mode (`.dark`) invert contrast safely without broken links or low-contrast fills.

### 2.1 Complete Semantic Token Matrix

| Semantic Role                     | CSS Token (`tokens.css`)                                                | Light (`:root`)                        | Dark (`.dark`)                                            | Contrast & Civic Usage                                                  |
| :-------------------------------- | :---------------------------------------------------------------------- | :------------------------------------- | :-------------------------------------------------------- | :---------------------------------------------------------------------- |
| **Primary Canvas**                | `--djp-bg` / `--djp-bg-canvas`                                          | `#ffffff`                              | `#15171c`                                                 | Root page background (`L=1.00` Light / `L=0.008` Dark)                  |
| **Card Surface**                  | `--djp-bg-card`                                                         | `#ffffff`                              | `#1f222a`                                                 | Service directory tiles, form containers, ward status cards             |
| **Subtle Neutral Band**           | `--djp-bg-subtle`                                                       | `#f2f2f2`                              | `#1f222a`                                                 | Hero search panels, filter bars, summary boxes (DADS Solid Grey 50)     |
| **Inset / Muted Well**            | `--djp-bg-muted`                                                        | `#e6e6e6`                              | `#292d38`                                                 | Inactive step badges, loading skeletons, switch tracks (Solid Grey 100) |
| **Interactive Hover Tint**        | `--djp-bg-hover`                                                        | `#eaeef8`                              | `rgba(124, 162, 255, 0.14)`                               | Tertiary button hover, navigation item hover                            |
| **Civic Footer Band**             | `--djp-bg-footer`                                                       | `#f2f2f2`                              | `#1a1d24`                                                 | Grounded multi-column municipal footer surface                          |
| **Digital Sea Blue (Primary)**    | `--djp-blue`                                                            | `#0017c1`                              | `#7ca2ff`                                                 | Primary CTA fill, active nav indicator, active step node (Blue 900)     |
| **Primary Hover / Active**        | `--djp-blue-hover` / `--djp-blue-active`                                | `#00118f` / `#000b61`                  | `#9ab8ff` / `#5f8bff`                                     | Pressed & hover states for primary actions                              |
| **Primary Soft Surface & Border** | `--djp-blue-soft` / `--djp-blue-border`                                 | `#e8f1fe` / `#8cb2f8`                  | `rgba(124, 162, 255, 0.16)` / `rgba(124, 162, 255, 0.42)` | Selected service cards, active step panels, info tags                   |
| **Ink on Primary Blue**           | `--djp-ink-on-blue`                                                     | `#ffffff`                              | `#0b1226`                                                 | `11.4:1` AAA Light / `7.6:1` AAA Dark on `--djp-blue`                   |
| **Focus Yellow / Inner Black**    | `--djp-focus-yellow` / `--djp-focus-black`                              | `#ffd43d` / `#1a1a1c`                  | `#ffd43d` / `#1a1a1c`                                     | Invariant double focus ring colors across both modes                    |
| **Focus Ring Shadow**             | `--djp-shadow-focus`                                                    | `0 0 0 2px #1a1a1c, 0 0 0 6px #ffd43d` | `0 0 0 2px #1a1a1c, 0 0 0 6px #ffd43d`                    | Applied to `:focus-visible` via `.djp-focus`                            |
| **Primary Content Ink**           | `--djp-ink`                                                             | `#1a1a1c`                              | `#f2f3f5`                                                 | Headings, prose, field values (`17.4:1` Light / `16.4:1` Dark, AAA)     |
| **Secondary Content Ink**         | `--djp-ink-secondary`                                                   | `#4d4d52`                              | `#cfd3dc`                                                 | Descriptions, procedural guidance (`8.4:1` Light / `12.1:1` Dark, AAA)  |
| **Muted / Metadata Ink**          | `--djp-ink-muted`                                                       | `#66666c`                              | `#9fa6b5`                                                 | Hints, timestamps, captions (`5.74:1` Light / `7.1:1` Dark, AA+)        |
| **Hyperlink / Visited Link**      | `--djp-link` / `--djp-link-visited`                                     | `#0017c1` / `#5b21b6`                  | `#8fb0ff` / `#c4b5fd`                                     | Distinct link & visited state encoding for long research sessions       |
| **Structural Borders**            | `--djp-border` / `--djp-border-subtle`                                  | `#cccccc` / `#e6e6e6`                  | `#3a3f4d` / `#2b303c`                                     | Card frames, section dividers, list hairlines                           |
| **Control Border (3:1+ UI)**      | `--djp-border-strong`                                                   | `#66666c`                              | `#737b8f`                                                 | Input fields, optional tags, unselected switches (WCAG 1.4.11)          |
| **Required Tag & Danger**         | `--djp-required` / `--djp-danger`                                       | `#ec0000`                              | `#ff7a7a`                                                 | `必须 / Required` fill, error field outline, danger banner accent       |
| **Required / Danger Soft & Ink**  | `--djp-danger-soft` / `--djp-danger-ink`                                | `#fdeeee` / `#b90000`                  | `rgba(255, 107, 107, 0.16)` / `#ff9c9c`                   | Error banners, validation alerts (`>= 6.1:1` contrast)                  |
| **Required Soft & Ink**           | `--djp-required-soft` / `--djp-required-ink`                            | `#fdeeee` / `#b90000`                  | `rgba(255, 107, 107, 0.16)` / `#ff9c9c`                   | Inline mandatory guidance accents                                       |
| **Error Ring Shadow**             | `--djp-shadow-danger`                                                   | `0 0 0 3px rgba(236, 0, 0, 0.2)`       | `0 0 0 3px rgba(255, 122, 122, 0.25)`                     | Non-focused invalid field outline halo (`.djp-input-error`)             |
| **Emergency Banner Surface**      | `--djp-emergency-bg` / `--djp-emergency-border` / `--djp-emergency-ink` | `#fff5f5` / `#c90000` / `#990000`      | `#2e181b` / `#ff7a7a` / `#ffb3b3`                         | Disaster preparedness & urgent municipal alerts (`DjpEmergencyBanner`)  |
| **Success Semantic Set**          | `--djp-success` / `--djp-success-soft` / `--djp-success-ink`            | `#197a4b` / `#e8f5ee` / `#125c38`      | `#4ade80` / `rgba(74, 222, 128, 0.15)` / `#86efac`        | Issued certificates, verified submissions, normal shelter readiness     |
| **Warning Semantic Set**          | `--djp-warning` / `--djp-warning-soft` / `--djp-warning-ink`            | `#926000` / `#fff6db` / `#6e4800`      | `#fbbf24` / `rgba(251, 191, 36, 0.16)` / `#fde68a`        | Action-needed supplements, scheduled maintenance notices                |
| **Info Semantic Set**             | `--djp-info` / `--djp-info-soft` / `--djp-info-ink`                     | `#0017c1` / `#e8f1fe` / `#00118f`      | `#7ca2ff` / `rgba(124, 162, 255, 0.16)` / `#b2c8ff`       | General municipal announcements, in-review filing badges                |

### 2.2 Dark Mode Digital Sea Blue Inversion Rule

Digital Sea Blue (`#0017c1`) delivers `11.4:1` AAA contrast against `#ffffff` white in Light Mode, making it unmistakable as a civic anchor. However, placing `#0017c1` directly on `#15171c` Night Slate collapses contrast to `1.88:1`, failing WCAG AA completely.

In `.dark`, `--djp-blue` automatically elevates to high-luminance `#7ca2ff`, while `--djp-ink-on-blue` inverts from `#ffffff` to deep navy `#0b1226` (`7.6:1` AAA contrast). Inline links shift to `--djp-link` (`#8fb0ff`, `8.9:1` on `#15171c`). Because every component reads semantic tokens, dark polarity remains authoritative without washed-out buttons or unreadable blue links.

### 2.3 Contrast Floors (WCAG 2.2 AA / AAA Verification)

- **Primary prose on canvas (`--djp-ink` / `--djp-bg`)**: `17.4:1` Light / `16.4:1` Dark (exceeds WCAG AAA `7:1`).
- **Primary prose on card (`--djp-ink` / `--djp-bg-card`)**: `17.4:1` Light / `14.5:1` Dark (AAA).
- **Muted metadata on canvas (`--djp-ink-muted` / `--djp-bg`)**: `5.74:1` Light / `7.1:1` Dark (exceeds WCAG AA `4.5:1`).
- **Primary button text (`--djp-ink-on-blue` / `--djp-blue`)**: `11.4:1` Light / `7.6:1` Dark (exceeds AAA `7:1` and `3:1` large-text / UI floors).
- **Form input boundaries (`--djp-border-strong` vs `--djp-bg-card`)**: `>= 4.5:1` Light / `>= 3.4:1` Dark (exceeds WCAG 1.4.11 non-text `3:1` threshold).

---

## 3. Signature DADS Double Yellow-Black Focus Indicator

The most recognizable visual signature of the Digital Agency Japan Design System is its **high-contrast double focus ring** (`--djp-shadow-focus`).

### 3.1 Optical Mechanics

```css
--djp-focus-yellow: #ffd43d;
--djp-focus-black: #1a1a1c;
--djp-shadow-focus: 0 0 0 2px #1a1a1c, 0 0 0 6px #ffd43d;
```

- **Why two concentric rings?**
  1. Against **white (`#ffffff`) or light grey (`#f2f2f2`)** surfaces, the `2px` inner `#1a1a1c` ring provides an immediate `17.4:1` edge boundary while the `4px` outer `#ffd43d` yellow band acts as an unmistakable high-visibility beacon.
  2. Against **Digital Sea Blue (`#0017c1`)** or **Night Slate (`#15171c`)** surfaces, a dark ring alone blends in, whereas the outer `#ffd43d` yellow halo delivers `12.5:1` luminance separation against `#15171c` and `9.1:1` against `#0017c1`.
  3. Applying `position: relative; z-index: 2;` on `.djp-focus:focus-visible` ensures the `6px` focus footprint is never clipped by adjacent grid tiles, sibling buttons, or table cell borders.
- **Error + Focus Precedence**: When a user tabs into an invalid input carrying `.djp-input-error`, `.djp-input-error:focus-visible` deliberately overrides `--djp-shadow-danger` with `--djp-shadow-focus` while preserving the `--djp-danger` border color so keyboard position is never obscured by error styling.

---

## 4. Typography System (`Noto Sans JP` + `Noto Sans Mono`)

Digital Agency Japan officially standardizes on **Noto Sans JP** (with **BIZ UDPGothic** as a complementary universal-design fallback) and **Noto Sans Mono** for administrative codes, ensuring legibility across dense Japanese kana/kanji, Simplified Chinese, and Latin numerals.

### 4.1 Font Family Stacks

- **Primary Civic Sans (`--djp-font-sans`)**:
  `"Noto Sans JP", "Noto Sans SC", "PingFang SC", "Hiragino Sans", -apple-system, BlinkMacSystemFont, sans-serif`
  - Loaded via Google Fonts at weights `400` (Regular), `500` (Medium), and `700` (Bold) alongside `Noto Sans SC` (`400;500;600;700`) so mixed Japanese/Chinese municipal screens render with uniform stroke weight and zero unintended Songti/Mincho fallback.
- **Administrative & Registry Monospace (`--djp-font-mono`)**:
  `"Noto Sans Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
  - Used exclusively for municipal filing IDs (`MIR-2026-0419`), postal codes (`001-0419`), ISO timestamps (`2026-04-19 09:14`), fee totals (`¥300`), and official ordinance notice numbers. Always paired with `.djp-tabular` (`font-variant-numeric: tabular-nums`) so tables, step counts, and fee summaries align vertically without jitter.

### 4.2 Civic Type Scale & East-Asian Line-Height Discipline

| Role                         | Size (Desktop / Mobile) | Weight        | Line-Height                      | Tracking  | Usage                                            |
| :--------------------------- | :---------------------- | :------------ | :------------------------------- | :-------- | :----------------------------------------------- |
| **Portal Hero H1**           | `36px` / `24px`         | `800` / `700` | `--djp-leading-heading` (`1.35`) | `-0.02em` | Municipal landing hero headline                  |
| **Page Title H1**            | `28–30px` / `24px`      | `800` / `700` | `--djp-leading-heading` (`1.35`) | `-0.02em` | Procedure workspace, certificate filing, sign-in |
| **Section Heading H2**       | `20px` / `18px`         | `800` / `700` | `1.4`                            | `-0.01em` | Life-event directory, ward status, step titles   |
| **Card / Notice Heading H3** | `16px`                  | `800` / `700` | `1.4`                            | `0`       | Service card title, emergency banner title       |
| **Standard Body Prose**      | `14–16px`               | `400–500`     | `--djp-leading-body` (`1.7`)     | `0.015em` | Instructions, disclosures, ordinances, alerts    |
| **Field Label & Control**    | `14px`                  | `700`         | `1.45`                           | `0`       | Form labels, primary & secondary buttons         |
| **Helper Hint / Metadata**   | `12px`                  | `500–600`     | `--djp-leading-body` (`1.7`)     | `0.01em`  | Persistent format examples, dates, ward captions |
| **Registry Code / Badge**    | `11–12px`               | `700`         | `1.2`                            | `0.02em`  | `必须 / 任意` badges, `MIR-2026-0419`, fees      |

**Why `1.7` Body Line-Height?** CJK characters occupy a near-square em-box with dense horizontal strokes (`住民票の写し`, `跨区迁入地址变更登记`). At `1.35` or `1.4`, consecutive lines visually fuse for older readers and users with astigmatism. Enforcing `--djp-leading-body` (`1.7`) plus subtle `0.015em` letter spacing on `.djp-body` creates clean horizontal reading channels across every screen.

---

## 5. Layout Architecture, Radii & 44px+ Touch Geometry

### 5.1 Functional Geometry Tokens

DADS avoids both harsh `0px` brutalist edges and oversized consumer `24px` pill cards. Radii map strictly to component scale:

- `--djp-radius-sm` (`4px`): `必须 / 任意` requirement tags, status tags, quick-filter chips, breadcrumb focus pads, loading skeletons.
- `--djp-radius-md` (`8px`): Buttons, text inputs, notification & emergency banners, step tracker tiles, disclosure accordions, ward status rows.
- `--djp-radius-lg` (`12px`): Hero search container, service directory cards, dossier cards, confirmation panels.

Elevation stays flat and structural: `--djp-shadow-card` (`0 1px 2px rgba(26, 26, 28, 0.06)`) defines resting separation alongside crisp `1px` `--djp-border` strokes, while `--djp-shadow-elevated` (`0 4px 16px rgba(26, 26, 28, 0.08)` Light / `0 8px 24px rgba(0, 0, 0, 0.5)` Dark) highlights focused side summaries and sign-in forms.

### 5.2 Minimum 44px Touch Targets & Mobile Stacking

- Standard `<DjpButton size="md">` maintains `min-h-[44px]` (`size="lg"` reaches `min-h-[52px]`; compact utility actions use `min-h-[36px]` only inside dense toolbars with generous gap).
- `<DjpTextField>` inputs enforce `min-h-[44px]` with generous `px-3.5 py-2.5` padding.
- `<DjpDisclosure>` headers enforce `min-h-[48px]` full-width tap zones.
- Every grid column carries `min-w-0` and root containers apply `overflow-x-hidden` so `390px` smartphones stack hero search, 4-step trackers, ward status boards, and multi-column footers with zero horizontal overflow.

### 5.3 Municipal Portal Page Anatomy

A complete DADS-aligned civic page follows a predictable top-to-bottom reading hierarchy:

1. **Municipal Utility Strip** (`--djp-bg-subtle`): Official domain authenticity cue, multilingual indicator, and citizen text-size toggle (`標準 / 大`).
2. **Global Header & Primary `<nav>`** (`--djp-bg-card`): Clean-room geometric municipal mark (`CivicDeskMark`), portal title, top-level navigation tabs with `aria-current="page"`, and primary account/tracking actions.
3. **Breadcrumb Trail** (`<DjpBreadcrumb>`): Explicit hierarchical path ending with bold `aria-current="page"` so deep-linked citizens always know where they are in the administrative tree.
4. **Emergency / Civic Notification Region** (`<DjpEmergencyBanner>` / `<DjpBanner>`): Disaster readiness or statutory service notices immediately above the main content fold.
5. **Primary Task Workspace**: Search-first service directory, filterable dossier desk, or 4-step filing form.
6. **Multi-Column Civic Footer** (`--djp-bg-footer`): Municipal address, telephone support hours, categorized service/disaster links, privacy policy, and accessibility help desk.

---

## 6. Component Anatomy & Interactive States

### 6.1 Civic Buttons (`<DjpButton>`)

Four strict semantic variants with `2px` solid borders (so secondary/outline buttons never wash out in high-contrast mode):

- **`primary`**: `--djp-blue` fill + `--djp-ink-on-blue` bold ink. Reserved for the single primary progression action per form step or card (`Start Online Application`, `Submit Application`, `Verify & Sign In`).
- **`secondary`**: `--djp-bg-card` surface + `2px` `--djp-blue` border + `--djp-blue` ink; hovers to `--djp-blue-soft`. Used for secondary actions (`Track Filing`, `Back to Step 1`, `Download PDF`).
- **`tertiary`**: Transparent surface + underlined `--djp-link` ink; hovers to `--djp-bg-hover`. Used for low-emphasis inline dismissals or auxiliary navigation.
- **`danger`**: `--djp-danger-soft` surface + `2px` `--djp-danger` border + `--djp-danger-ink` text. Reserved for destructive withdrawals (`Withdraw Application`).
- **Loading & Disabled States**: `loading` sets `disabled`, `aria-busy="true"`, and renders `<DjpSpinner>` inline without shifting button height; `disabled` reduces opacity to `50%` with `cursor: not-allowed`.

### 6.2 Structured Form Fields (`<DjpTextField>`)

Every civic text input follows DADS's strict four-part vertical anatomy:

1. **Bold `<label>` + Requirement Badge (`<DjpTag>`)**: Explicit solid red `必须 / Required` (`--djp-required` fill, white text) or bordered `任意 / Optional` (`--djp-border-strong` on `--djp-bg-card`). Never rely on a solitary `*`.
2. **Persistent Format Hint (`aria-describedby`)**: Positioned directly _above_ the input box so format instructions (`Example: 001-0419`) stay readable while typing and during autofill.
3. **High-Contrast Input Box**: `1px` `--djp-border-strong`, `min-h-[44px]`, `--djp-radius-md` (`8px`), `.djp-focus` double yellow-black focus outline.
4. **Inline Validation Alert (`role="alert"`)**: When invalid, pairs `aria-invalid="true"` and `.djp-input-error` with a `4px` left-bordered `--djp-danger-soft` box explaining exactly how to fix the input. Multi-field failures also surface a top `<DjpBanner tone="error">` summary.

### 6.3 Emergency & Semantic Notification Banners

- **`<DjpEmergencyBanner>`**: Uses `--djp-emergency-bg`, `2px` `--djp-emergency-border` with a `6px` left bar, inverted red badge (`DISASTER PREPAREDNESS`), tabular JST timestamp, bold `--djp-emergency-ink` headline, and optional quick action button.
- **`<DjpBanner tone="info | success | warning | error">`**: Uses `2px` perimeter border + `6px` semantic left bar, `18px` leading icon, bold semantic title (`--djp-info-ink`, `--djp-success-ink`, `--djp-warning-ink`, `--djp-danger-ink`), and `1.7` body prose. Applies `role="alert"` on errors and `role="status"` on informational/success notices.

### 6.4 Step-by-Step Procedure Tracker (`<DjpStepTracker>`)

Renders linear civic procedures (e.g., `1. Certificate -> 2. Applicant Form -> 3. Review -> 4. Receipt`) in a responsive 2-column mobile / 4-column desktop `<nav><ol>` grid:

- **Completed steps**: `--djp-success` border and circular checkmark badge; clickable to revisit and amend earlier inputs without data loss.
- **Active step (`aria-current="step"`)**: `--djp-blue-soft` fill, `2px` `--djp-blue` border, and solid `--djp-blue` numbered node.
- **Upcoming steps**: `--djp-bg-subtle` well, `--djp-border` outline, `--djp-bg-muted` numbered node.

### 6.5 Disclosures (`<DjpDisclosure>`) & Switches (`<DjpSwitch>`)

- `<DjpDisclosure>` pairs an `aria-expanded` button (`min-h-[48px]`) with a smooth rotating chevron and `.djp-step-reveal` body panel for expandable administrative FAQs.
- `<DjpSwitch>` renders a `48px × 28px` accessible `role="switch"` track (`--djp-blue` checked / `--djp-bg-muted` unchecked with `--djp-border-strong`) and high-contrast sliding thumb.

---

## 7. Iconography, Spot Graphics & Clean-Room Boundaries

- **Calibrated Stroke Icons (`<DjpIcon>`)**: Built on `lucide-react` at four disciplined sizes (`xs: 14px / 2px`, `sm: 16px / 1.85px`, `md: 18px / 1.85px`, `lg: 22px / 1.75px`). Always pair icons with explicit text labels so elderly users never have to guess icon metaphors.
- **Clean-Room Civic Visuals**: Portal identity uses the original geometric `CivicDeskMark` lattice emblem and structured semantic-token vector spot graphics (such as the citizen IC card & sealed certificate schematic on the portal landing page). Official Japanese government paulownia crests, imperial seals, and real agency trademarks are strictly excluded.

---

## 8. Motion Restraint & `prefers-reduced-motion`

Civic software must never startle, distract, or induce vestibular discomfort during high-stakes administrative filings.

- **Easing**: Single calm deceleration curve `--djp-ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`). Zero spring overshoot, zero hover-elevation bounce, zero parallax scrolling.
- **Durations**:
  - `--djp-dur-fast` (`120ms`): Color, border, and double focus-ring transitions.
  - `--djp-dur-base` (`180ms`): Disclosure chevron rotation and switch thumb shift.
  - `--djp-dur-step` (`220ms`): Step-panel and disclosure reveal (`@keyframes djp-step-reveal`, subtle `4px` vertical fade-in).
- **Prefixed Keyframes**: `djp-step-reveal`, `djp-focus-beacon`, `djp-spin`, and `djp-shimmer`.
- **Mandatory Reduced-Motion Collapse**: `@media (prefers-reduced-motion: reduce)` immediately collapses all `.djp-focus` transitions and `djp-*` animations to `0.01ms` (`animation-iteration-count: 1`). Never animate validation error messages, legal deadlines, or receipt IDs.

---

## 9. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER suppress `:focus-visible` outlines** or swap the signature DADS `#ffd43d` + `#1a1a1c` double focus ring (`--djp-shadow-focus`) for a faint single-color glow.
2. **NEVER default to Inter-only typography** on a Digital Agency Japan surface; always lead `--djp-font-sans` with `Noto Sans JP` (with `Noto Sans SC` / `PingFang SC` fallback) and `--djp-font-mono` with `Noto Sans Mono`.
3. **NEVER compress East-Asian civic prose** to tight `1.2–1.35` line heights; preserve `--djp-leading-body` (`1.7`) on all body text, banners, and form guidance.
4. **NEVER rely on placeholder text alone** for required format rules or use an unexplained `*` instead of explicit `必须 / Required` and `任意 / Optional` badges plus `role="alert"` inline error summaries.
5. **NEVER place raw `#0017c1` text or filled buttons directly onto `#15171c` dark backgrounds**; always consume `--djp-blue`, `--djp-ink-on-blue`, and `--djp-link` so `.dark` shifts automatically to `#7ca2ff` / `#0b1226` / `#8fb0ff`.
6. **NEVER ship floating cards on half-empty pages without a civic `<nav>`, breadcrumb trail, and structured footer**, and never inject meta-specification copy (like contrast ratios or QA checklists) into citizen-facing product screens.
7. **NEVER embed official Japanese government seals, paulownia crests, or real agency trademarks**; keep all marks and civic spot vectors clean-room.
