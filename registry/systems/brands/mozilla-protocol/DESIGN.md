# DESIGN.md — Mozilla Protocol Editorial & Open-Web Design System

> Unofficial clean-room study inspired by the open-source **Mozilla Protocol** design system (`mozilla/protocol` and `protocol.mozilla.org`). All scenes feature the fictional clean-room civic publication **OpenWeb Commons (开放网络宣言)**, custom geometric zine SVG plates, and open-source Google Fonts (`Zilla Slab`, `Inter`, `JetBrains Mono`, `Noto Sans SC`) with zero Mozilla or Firefox fox logos.

---

## 1. Philosophy: Independent-Web Publication Boldness

Mozilla Protocol was built to represent the open web as a public resource—never a timid corporate brochure. Its visual personality balances **print-editorial authority** with **vibrant digital activism** through four recognizable rules:

1. **Zilla Slab Personality + Black-Highlight Strips**: Mechanical slab serifs (`--moz-font-slab`) give headings immediate civic weight. Setting key phrases inside tight solid black highlight bars (`--moz-highlight-bg: #000000`, `--moz-highlight-fg: #ffffff`, inverted cleanly in `.dark`) creates an unmistakable zine-press signature.
2. **Vibrant Open-Web Triad on Crisp Neutral Paper**: Pure `#ffffff` (`--moz-bg-canvas`), `#f9f9fa` (`--moz-bg-subtle`), and `#ededf0` (`--moz-bg-wash`) act as clean newsprint. Against that disciplined neutral ground, **Protocol Violet** (`#7542e5` light / `#b895ff` dark text), **Firefox Coral** (`#ff4f5e`), and **Open-Web Blue** (`#0060df`) punctuate primary CTAs, tracker alerts, and verified web links with unapologetic energy.
3. **Sharp `4px` Hard-Edged Cards & `2px` Structural Rules**: Where consumer apps inflate corners to `24px`, Protocol stays crisp at `4px` (`--moz-radius-sm` / `--moz-radius-md`). Cards carry crisp `1px–2px` strokes, top color-coded accent bars, and tactile `4px 4px 0 0` hard offset shadows (`--moz-shadow-hard`) on hover—evoking screenprinted posters and technical manuals.
4. **Honest Privacy Utility**: Editorial rhetoric is backed by concrete interactive tools—such as real-time Web-Privacy Shield tracker audits, fingerprinter counters, and transparent protection toggles.

---

## 2. Color Architecture (`:root` + `.dark`)

| Semantic Token                                          | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Editorial & Privacy Usage                                    |
| :------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :----------------------------------------------------------- |
| `--moz-bg-canvas` / `--moz-bg`                          | `#ffffff`                         | `#1c1b22`                         | Primary publication canvas                                   |
| `--moz-bg-subtle` / `--moz-bg-wash`                     | `#f9f9fa` / `#ededf0`             | `#23222b` / `#2b2a33`             | Sidebar callouts, charter strips, table zebra wells          |
| `--moz-bg-card` / `--moz-bg-elevated`                   | `#ffffff` / `#ffffff`             | `#2b2a33` / `#343340`             | Hard-edged `4px` editorial cards & audit panels              |
| `--moz-violet` / `--moz-violet-ink`                     | `#7542e5` / `#592acb`             | `#9059ff` / `#b895ff`             | Primary Protocol Violet CTAs, privacy shield highlights      |
| `--moz-coral` / `--moz-coral-ink`                       | `#ff4f5e` / `#c50042`             | `#ff6a75` / `#ff8a93`             | Blocked fingerprinters, urgent charter dispatches            |
| `--moz-blue` / `--moz-blue-ink`                         | `#0060df` / `#0060df`             | `#45a1ff` / `#73b8ff`             | Open-Web Blue links, verified standards actions, focus halos |
| `--moz-highlight-bg` / `--moz-highlight-fg`             | `#000000` / `#ffffff`             | `#f9f9fa` / `#1c1b22`             | Iconic bold black-highlight Zilla Slab headline strips       |
| `--moz-ink` / `--moz-ink-secondary` / `--moz-ink-muted` | `#000000` / `#42425a` / `#5e5e72` | `#f9f9fa` / `#cfcfd8` / `#9f9fad` | Editorial headlines, report body prose, byline metadata      |
| `--moz-border` / `--moz-border-strong`                  | `#cdcdd4` / `#000000`             | `#42414d` / `#8f8fa3`             | Hairline rules vs. crisp `2px` editorial borders             |
| `--moz-positive` / `--moz-warning` / `--moz-danger`     | `#008787` / `#ff9400` / `#d70022` | `#54ffbd` / `#ffbd4f` / `#ff6a75` | Protected score, medium risk, blocked high-severity trackers |

---

## 3. Typography & Slab-Serif Voice

- **Display Slab Stack (`--moz-font-slab`)**: `"Zilla Slab", "Noto Sans SC", Georgia, serif`. Used for manifesto hero lines, feature essay titles, pull quotes, and section markers. Pair tight tracking (`-0.02em`) and crisp `1.08` line height (`.moz-slab-heading`) for editorial punch.
- **UI & Long-Form Body Stack (`--moz-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Keeps 14px–16px prose, privacy audit descriptions, and form helpers effortless to scan.
- **Telemetry & Policy Monospace (`--moz-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Renders blocked tracker domains (`metrics.ad-broker.example`), DNS-over-HTTPS endpoints, and policy clause identifiers cleanly.
- **Tabular Metrics (`.moz-tabular`)**: Shield scores, blocked request counts, and millisecond scan timings remain strictly column-aligned.

---

## 4. Sharp `4px` Geometry & Hard-Offset Elevation

- **`--moz-radius-xs` (`2px`)**: Compact tracker severity tags and inline highlight strips.
- **`--moz-radius-sm` / `--moz-radius-md` (`4px`)**: Signature Mozilla Protocol buttons, form inputs, and editorial dispatch cards.
- **`--moz-radius-lg` (`8px`)**: Large feature banner frames and shield overview panels.
- **`--moz-radius-pill` (`9999px`)**: Reserved strictly for toggle switches (`MozSwitch`) and compact live-status counters.
- **Hard-Edged Shadows**: Cards rest cleanly on `--moz-shadow-card` with crisp `1px` or `2px` borders and snap to `--moz-shadow-hard` (`4px 4px 0 0 #000000`) or `--moz-shadow-hard-violet` on hover (`.moz-card-lift`) for authentic print-editorial tactility.

---

## 5. Motion Choreography

| Token              | Value                            | Role                                                                                    |
| :----------------- | :------------------------------- | :-------------------------------------------------------------------------------------- |
| `--moz-dur-snap`   | `120ms` (`--moz-ease-sharp`)     | Button press `translate(1px, 1px)`, border & focus transitions                          |
| `--moz-dur-card`   | `200ms` (`--moz-ease-sharp`)     | Editorial card lift (`-2px, -2px`) into crisp `4px` hard shadow                         |
| `--moz-dur-shield` | `320ms` (`--moz-ease-editorial`) | Black-highlight strip reveal (`moz-strip-slide`) & shield scan bar (`moz-shield-sweep`) |

All animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Clean-Room Emblems, Zine SVG Plates & 7-State Boundaries

- **Open-Bracket Compass Mark (`OpenWebCommonsMark`)**: Geometric angle-bracket emblem on a crisp `4px` Protocol Violet badge—zero Mozilla or Firefox fox iconography.
- **Editorial Zine SVG Plates (`MozEditorialIllustration`)**: Three clean-room geometric vector plates (privacy shield radar, open-web node constellation, manifesto megaphone grid) rendered strictly in Protocol Violet, Firefox Coral, Open-Web Blue, and Ink Black.
- **Accessible 7-State Forms**: `MozButton` covers default, hover, active, focus-visible, `loading` (`MozSpinner`), and `disabled`. `MozTextField` enforces explicit validation with `.moz-input-error`, `aria-invalid="true"`, and `role="alert"`.

---

## 7. Anti-Slop Redlines

- **NEVER** dilute Protocol's sharp `4px` editorial corners into squishy `24px` bubble cards or blurry pastel glassmorphism.
- **NEVER** abandon `Zilla Slab` (`--moz-font-slab`) on primary headlines—the contrast between expressive slab serifs and neutral Inter body text is Protocol's heartbeat.
- **NEVER** leave low-contrast dark purple `#7542e5` small text on `#1c1b22` dark surfaces—always use `--moz-violet-ink` (`#b895ff`) in dark mode.
- **NEVER** reproduce Mozilla or Firefox fox logos or trademarks; keep every scene anchored to clean-room **OpenWeb Commons**.
