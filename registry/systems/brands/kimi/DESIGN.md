# DESIGN.md — Kimi Warm-Crisp Paper & Long-Context Citation Design System

> Unofficial open-source design study grounded in live inspection of **Kimi** (`kimi.com`) and **Moonshot AI Open Platform** (`platform.moonshot.cn`). Captures Kimi's warm-crisp off-white paper canvas (`#fbfaf9` Light / `#141416` Dark), pure white floating `20px` document composer (`#ffffff`), stark `10px` monochrome primary CTAs (`#141414` Light / `#f4f4f6` Dark), restrained **Kimi Blue** interactive accents (`#1783ff` Light / `#2486ff` Dark), file-attachment pill trays, and inline superscript footnote citations `[1][2][3]` paired with an interactive Source Drawer. Uses the original geometric emblem `KimiCrescentMark` with zero proprietary Moonshot AI or Kimi trademark assets.

---

## 1. Philosophy & Visual Thesis: Warm Paper Quiet, Surgical Citation Precision

Kimi's visual identity is engineered around **reading and synthesizing massive multi-document corpora** — up to 2,000,000 Chinese characters in a single session — without fatiguing the eye. Three structural choices give Kimi its recognizable restraint:

1. **Warm-Crisp Paper Canvas (`#fbfaf9` → `#ffffff` → `#f3f2f0`)**: Instead of sterile pure white or heavy beige parchment, the main viewport sits on an imperceptibly warm paper tint (`#fbfaf9`) so the pure `#ffffff` floating composer and source cards lift gently off the page with whisper-quiet borders (`#e6e4e0`). Sidebars and subtle surfaces step calmly to `#f3f2f0` and `#eae8e4`. In Dark Mode, surfaces invert to cool-neutral obsidian (`#141416` → `#1b1c20` → `#24252b` → `#31313a`).
2. **Stark Monochrome Primary Actions (`#141414` / `#f4f4f6`) + Surgical Kimi Blue (`#1783ff` / `#2486ff`)**: Kimi separates *commitment* from *reference*. Primary action triggers (Send, Sign In, Export Brief, Issue API Key) wear stark high-contrast monochrome ink (`--km-cta-bg` / `--km-cta-fg`) at a crisp `10px` radius (`--km-radius-btn`). Kimi Blue is reserved strictly for interactive discovery: inline citation badges `[1]`, active source quote highlights, active research tabs, verification links, and keyboard focus halos.
3. **Document-First Evidence Provenance**: Attached PDFs, spreadsheets, and technical specs live as compact structured pills inside both the composer and conversation turns, while every synthesized claim links via clickable superscript badges directly to a verifiable page excerpt in the right-hand Source Drawer.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`) | Light Mode (`:root` Default) | Dark Mode (`.dark`) | Product & Reading Role |
| :--- | :--- | :--- | :--- |
| `--km-bg` / `--km-bg-canvas` | `#fbfaf9` | `#141416` | Primary warm paper viewport canvas, chat backdrop, auth backdrop |
| `--km-bg-elevated` | `#ffffff` | `#24252b` | Floating `20px` composer card, source drawer surface, modals |
| `--km-bg-sidebar` / `--km-bg-surface` | `#f3f2f0` | `#1b1c20` / `#24252b` | Left thread rail, corpus file sidebar, secondary control wells |
| `--km-bg-subtle` / `--km-bg-hover` | `#eae8e4` / `#e8e6e2` | `#31313a` / `#31313a` | File extension chips, table headers, row hover wash, `.km-skeleton` |
| `--km-bg-code` / `--km-bg-code-banner` | `#f5f4f1` / `#eae8e4` | `#101114` / `#1b1c20` | Structured code/JSON snippets and copy header bar |
| `--km-bg-highlight` | `#eef6ff` | `#1a2c44` | Active cited passage highlight inside the Source Drawer |
| `--km-ink` / `--km-ink-body` | `#141414` / `#222225` | `#f4f4f6` / `#e2e3e8` | Primary UI ink, headings, and long-form document synthesis prose |
| `--km-ink-secondary` | `#4c4d52` | `#c2c4cd` | Supporting metadata, file descriptions, inactive tabs, quoted context |
| `--km-ink-muted` | `#5b5c61` | `#a2a4ad` | AA-calibrated timestamps, page numbers, corpus token metrics |
| `--km-ink-placeholder` | `#7d7f86` | `#757782` | Input placeholders only — never used for essential captions or metadata |
| `--km-cta-bg` / `--km-cta-fg` | `#141414` / `#ffffff` | `#f4f4f6` / `#141416` | Stark `10px` monochrome primary CTAs (Send, Sign In, Export, Create Key) |
| `--km-primary` / `--km-primary-hover` | `#1783ff` / `#167ff7` | `#2486ff` / `#479cff` | Kimi Blue interactive fill, active switches, focused citation pill |
| `--km-primary-active` / `--km-primary-fg` | `#167cf2` / `#ffffff` | `#1783ff` / `#ffffff` | Pressed Kimi Blue fill and pure white foreground ink |
| `--km-primary-text` | `#0f6fe6` | `#479cff` | AA-safe inline citation text `[1]`, links, active mode labels |
| `--km-primary-soft` / `--km-primary-border` | `#eef6ff` / `#b8d8ff` | `#1a2c44` / `#2c507d` | Resting citation chip tint, active mode chip fill and stroke |
| `--km-success` / `--km-success-soft` / `--km-success-ink` | `#16c456` / `#ebfbf0` / `#0f7a37` | `#16c456` / `#143321` / `#5ce08b` | Verified citations, parsed file readiness, active API keys |
| `--km-warning` / `--km-warning-soft` / `--km-warning-ink` | `#d97706` / `#fef6e7` / `#9a5204` | `#f59e0b` / `#362612` / `#fbbf24` | Context window budget advisory, unverified cross-references |
| `--km-danger` / `--km-danger-soft` / `--km-danger-ink` | `#ff3849` / `#fff0f2` / `#c81e2d` | `#ff5c6a` / `#3f151b` / `#ff8f99` | Form validation alerts (`.km-input-error`), destructive key revocation |
| `--km-border` / `--km-border-strong` | `#e6e4e0` / `#d5d2cc` | `#32333d` / `#454754` | Hairline card perimeters, dividers, table rules, strong input edges |
| `--km-border-subtle` | `rgba(20, 20, 20, 0.06)` | `rgba(255, 255, 255, 0.07)` | Quiet inner separators and file pill frames |
| `--km-border-focus` / `--km-border-danger` | `#1783ff` / `rgba(255, 56, 73, 0.42)` | `#479cff` / `rgba(255, 92, 106, 0.45)` | Active keyboard focus perimeter and invalid input outline |

---

## 3. Typography & Bilingual Hierarchy

- **Display & Headline Stack (`--km-font-display`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — delivers quiet, confident editorial headlines without pretentious serif ornament.
- **Long-Context Reading & UI Stack (`--km-font-sans`)**: `"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — calibrated for dense bilingual tables, multi-page financial summaries, and inline footnote scanning.
- **Telemetry & Code Stack (`--km-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.km-tabular` for context-budget counters (`1,420,000 / 2,000,000`), page markers (`P.42`), file sizes, and Moonshot API keys.

| Role | Token / Utility | Size / Leading | Weight & Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Landing Headline** | `--km-font-display` | `30px–42px` / `1.22` | `600`, `-0.025em` | Warm paper entry headline above floating composer |
| **Workspace / Panel H1** | `--km-font-display` | `20px–24px` / `1.3` | `600`, `-0.02em` | Research brief titles, auth welcome, API settings header |
| **Synthesis Reading Prose** | `--km-font-sans` | `15px` / `1.74` | `400`, `0` | Assistant answers with inline superscript `[1]` citations (`64ch–72ch`) |
| **Source Excerpt Quote** | `--km-font-sans` | `13.5px` / `1.68` | `400`, `0` | Highlighted original document passage inside the Source Drawer |
| **Controls, Mode Chips & Pills** | `--km-font-sans` | `13px–14px` / `1.4` | `500`, `0` | `10px` CTAs, file attachment pills, research view tabs |
| **Citations & Token Meters** | `--km-font-mono` + `.km-tabular` | `11px–12.5px` / `1.45` | `500`, `tabular-nums` | Superscript `[1]` numbers, `P.18` page locators, context budget |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **Floating Composer Architecture**: On the landing canvas (`--km-bg-canvas`), a pure white `--km-bg-elevated` card rounded at `--km-radius-composer` (`20px`) lifts subtly via `--km-shadow-composer`. Its upper tray holds removable `KmFilePill` attachments, its middle zone accepts multi-line queries, and its bottom toolbar pairs research mode chips on the left with a crisp monochrome send button on the right.
2. **Three-Zone Citation Chat**: Collapsible `--km-bg-sidebar` (`248px`) thread list on the left, clean `--km-bg-canvas` document conversation in the center, and an on-demand interactive **Source Drawer** (`340px`, `--km-bg-elevated`, `--km-shadow-drawer`) on the right. Clicking any inline `[1]` badge opens or focuses the drawer on that exact document snippet and page number.
3. **Measured Radii Scale**:
   - `--km-radius-sm` (`8px`): sidebar items, inline code pills, small icon buttons, file extension badges.
   - `--km-radius-btn` (`10px`): measured Kimi primary buttons, text inputs, and tab triggers.
   - `--km-radius-md` (`12px`): file attachment pills, quote cards, data tables, QR container.
   - `--km-radius-lg` (`16px`): capability cards, research panels, settings groups.
   - `--km-radius-composer` (`20px`): signature floating multi-file input composer.
   - `--km-radius-pill` (`9999px`): mode selector chips, status badges, superscript citation pills.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `KimiCrescentMark`, `KmIcon`, `KmButton` (`cta`, `primary`, `outline`, `soft`, `ghost`, `danger`), `KmFilePill`, `KmCitationBadge`, `KmTextField`, `KmBadge`, `KmSwitch`, `KmCard`, `KmSpinner`, `KmSkeleton`.
- **Interactive Citation Badges (`KmCitationBadge`)**: Inline superscript pills resting in `--km-primary-soft` with `--km-primary-text` and `--km-primary-border`. When selected (`aria-pressed="true"`), the badge flips solidly to `--km-primary` fill with `--km-primary-fg` white numerals and triggers `.km-cite-pulse` on its matched passage card in the Source Drawer.

| Component | Default | Hover | Active / Focus-Visible | Disabled / Loading / Error |
| :--- | :--- | :--- | :--- | :--- |
| **`KmButton` (`cta`)** | `--km-cta-bg` (`#141414` / `#f4f4f6`), `--km-cta-fg`, `10px` radius | Subtle `opacity: 0.88` (`120ms`) | `scale(0.98)` (`.km-control`); `--km-shadow-focus` | `disabled`: `opacity: 0.42`; `loading`: `<KmSpinner>` |
| **`KmButton` (`primary`)** | `--km-primary` (`#1783ff` / `#2486ff`), `--km-primary-fg` | `--km-primary-hover` (`120ms`) | `--km-primary-active` + `scale(0.98)`; `--km-shadow-focus` | `disabled`: `opacity: 0.42`; `loading`: `<KmSpinner>` |
| **`KmFilePill`** | `--km-bg-surface`, `1px` `--km-border`, extension badge + page/size meta | `--km-bg-hover`, border tightens to `--km-border-strong` | Removable close icon (`aria-label`) or active corpus selection ring | Parsing/loading indicator or muted excluded state |
| **`KmCitationBadge`** | `--km-primary-soft`, `--km-primary-text`, `1px` `--km-primary-border` | Border strengthens; lifts focus to source preview | `aria-pressed="true"`: `--km-primary` fill + `--km-primary-fg` | Unverified flag switches to `--km-warning-soft` / `--km-warning-ink` |
| **`KmTextField`** | `--km-bg-elevated`, `1px` `--km-border`, `10px` radius | Border tightens to `--km-border-strong` | `.km-composer-ring`: `--km-border-focus` + `--km-shadow-focus` | `.km-input-error`: `--km-danger` + `--km-shadow-danger`, `aria-invalid`, `role="alert"` |

### Motion Tokens

- `--km-dur-fast` (`120ms`) with `--km-ease-io` / `--km-ease-crisp`: CTA hover/press, file pill removal, citation toggle.
- `--km-dur-base` (`180ms`): composer focus halo, tab switches, switch thumb travel.
- `--km-dur-drawer` (`240ms`) with `--km-ease-crisp` (`cubic-bezier(0.22, 1, 0.36, 1)`): `.km-drawer-in` Source Drawer entry and `.km-msg-in` reply settle.
- Every motion rule honors `@media (prefers-reduced-motion: reduce)` by collapsing transitions and keyframes to `0.01ms`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/surface pairing in both `:root` and `.dark` is mathematically verified against **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--km-ink` (`#141414`) on `--km-bg` (`#fbfaf9`) = **`17.67:1`** (AAA); `--km-ink-body` (`#222225`) on `#fbfaf9` = **`15.22:1`** (AAA).
  - `--km-ink-secondary` (`#4c4d52`) on `#fbfaf9` = **`8.09:1`** (AAA); on `--km-bg-surface` (`#f3f2f0`) = **`7.54:1`** (AAA).
  - `--km-ink-muted` (`#5b5c61`) on `#fbfaf9` = **`6.40:1`** (AA+); on `#f3f2f0` = **`5.96:1`** (AA). Note: `--km-ink-placeholder` (`#7d7f86`) is strictly restricted to non-essential placeholder copy — never for timestamps, page numbers, or disclaimers.
  - `--km-cta-fg` (`#ffffff`) on `--km-cta-bg` (`#141414`) = **`18.42:1`** (AAA).
  - `--km-primary-fg` (`#ffffff`) on `--km-primary` (`#1783ff`) = **`3.67:1`** (passes UI control contrast `>= 3.0:1`); `--km-primary-text` (`#0f6fe6`) on `#fbfaf9` = **`4.54:1`** (AA) and on `#ffffff` = **`4.73:1`** (AA).
  - Semantic pairs: `--km-danger-ink` on `--km-danger-soft` = **`5.16:1`**; `--km-success-ink` on `--km-success-soft` = **`5.08:1`**; `--km-warning-ink` on `--km-warning-soft` = **`5.46:1`**.
- **Dark Mode (`.dark`)**:
  - `--km-ink` (`#f4f4f6`) on `--km-bg` (`#141416`) = **`16.75:1`** (AAA); `--km-ink-body` (`#e2e3e8`) on `#141416` = **`14.36:1`** (AAA).
  - `--km-ink-secondary` (`#c2c4cd`) on `#141416` = **`10.58:1`** (AAA); `--km-ink-muted` (`#a2a4ad`) on `#141416` = **`7.40:1`** (AAA) and on `--km-bg-surface` (`#24252b`) = **`6.15:1`** (AA).
  - `--km-cta-fg` (`#141416`) on `--km-cta-bg` (`#f4f4f6`) = **`16.75:1`** (AAA).
  - `--km-primary-fg` (`#ffffff`) on `--km-primary` (`#2486ff`) = **`3.54:1`** (passes UI control contrast `>= 3.0:1`, intentionally avoiding `#479cff` behind white ink which falls to `2.81:1`).
  - `--km-primary-text` (`#479cff`) on `#141416` = **`6.54:1`** (AA+) and on `--km-primary-soft` (`#1a2c44`) = **`5.02:1`** (AA).
  - Semantic pairs: `--km-danger-ink` on `--km-danger-soft` = **`7.22:1`**; `--km-success-ink` on `--km-success-soft` = **`8.19:1`**; `--km-warning-ink` on `--km-warning-soft` = **`8.72:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** replace Kimi's warm-crisp `#fbfaf9` paper canvas with glaring `#ffffff`-on-`#ffffff` flat screens, heavy sepia parchment, or neon-violet cyberpunk dark themes.
2. **DO NOT** pair `#479cff` with pure white foreground text in Dark Mode (fails `3.0:1` UI contrast at `2.81:1`) — always use `--km-primary` (`#2486ff`) behind `--km-primary-fg` (`#ffffff`), and reserve `--km-primary-text` (`#479cff`) for text/icons on dark surfaces.
3. **DO NOT** wash primary buttons, hero headers, or composer borders in rainbow AI gradients — keep primary actions stark monochrome (`--km-cta-bg`) at `10px` radius and deploy Kimi Blue surgically for citations, active filters, and focus rings.
4. **DO NOT** treat citations as dead static numbers — every inline `[1][2][3]` superscript MUST remain keyboard-focusable and link clearly to verifiable document source metadata and page excerpts.
5. **DO NOT** render readable captions, file sizes, or legal copy in `--km-ink-placeholder` (`#7d7f86` / `#757782`) — always use `--km-ink-muted` or `--km-ink-secondary`.
6. **DO NOT** hardcode light-mode hex values inside components or drop `min-w-0` / `overflow-x-auto` on cross-document comparison matrices at mobile widths.
7. **DO NOT** copy Moonshot AI or Kimi proprietary trademark SVGs — use the original geometric `KimiCrescentMark` emblem or the host application's own mark.
