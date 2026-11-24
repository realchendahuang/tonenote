# Risograph Print / Halftone Overprint — AI Execution Skill (`risograph`)

Apply this protocol whenever generating independent art-book fair showcases, print-studio order workflows, zine spreads, or analog-print web interfaces grounded in **Risograph stencil-duplicator craft (`risograph`)**.

---

## 1. Verified Token Quick-Reference (`tokens.css`)

Import `tokens.css` once at your app root and rely strictly on `--rso-*` CSS variables (never hardcode Tailwind hex classes like `border-[#1c1b29]` that break in `.dark`):

| Semantic Token                                        | Light (`:root` Recycled Stock)                     | Dark (`.dark` Midnight Press)        | Role                                                       |
| :---------------------------------------------------- | :------------------------------------------------- | :----------------------------------- | :--------------------------------------------------------- |
| `--rso-paper`                                         | `#f7f3e8`                                          | `#14141c`                            | Full-page uncoated stippled substrate (`.rso-canvas`)      |
| `--rso-surface`                                       | `#fcf9f1`                                          | `#1e1e2a`                            | Primary proof sheet cards (`.rso-sheet`)                   |
| `--rso-surface-alt`                                   | `#efe9d8`                                          | `#272738`                            | Secondary trays & pre-press spec panels (`.rso-sheet-alt`) |
| `--rso-ink` / `--rso-ink-muted`                       | `#1c1b29` / `#5c5970`                              | `#f4efe2` / `#a6a0b5`                | Primary soy ink & colophon captions                        |
| `--rso-rule` / `--rso-rule-subtle`                    | `#1c1b29` / `rgba(28,27,41,0.22)`                  | `#f4efe2` / `rgba(244,239,226,0.22)` | `1.5px` sheet rules, button shadows & dashed dividers      |
| `--rso-pink` / `--rso-blue` / `--rso-yellow`          | `#ff48b0` / `#0078bf` / `#ffd800`                  | `#ff48b0` / `#0078bf` / `#ffd800`    | Pure spot drum fills, halftones & overprint layers         |
| `--rso-green` / `--rso-red`                           | `#00a95c` / `#f15060`                              | `#00a95c` / `#f15060`                | Approved proof fills & urgent/error ink borders            |
| `--rso-pink-ink` / `--rso-blue-ink` / `--rso-red-ink` | `#b8156b` / `#005b94` / `#b52131`                  | `#ff77c4` / `#64bfff` / `#ff7c89`    | WCAG AA+ calibrated small text on paper/press              |
| `--rso-on-light-drum` / `--rso-on-blue`               | `#1c1b29` / `#ffffff`                              | `#14141c` / `#ffffff`                | High-contrast ink locked onto solid drum fills             |
| `--rso-blend-mode`                                    | `multiply`                                         | `screen`                             | Automatic dual-mode overprint chemistry                    |
| `--rso-ease-feed` / `--rso-ease-step`                 | `cubic-bezier(0.22, 1, 0.36, 1)` / `steps(3, end)` | same                                 | Sheet feed (`260ms`) & mechanical stamp (`140ms`)          |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Compose layouts from the verified exports in `primitives.tsx`:

- **Structure & Overprint**: `<RsoCropFrame tone="surface"|"alt"|"paper">`, `<RsoOverprintText plateA plateB offset={0..6}>`, `<RsoMisregSlider>`, `<RsoMark>`, `<RsoStamp>` (6 dual-plate stamps), `<RsoIcon>` (`2px` stroke).
- **Actions & Form Controls**: `<RsoButton tone="pink"|"blue"|"yellow"|"green"|"red"|"paper"|"ink" loading>`, `<RsoDrumPill>`, `<RsoBadge>`, `<RsoInput error helper>`, `<RsoSwitch>`, `<RsoLoadingBar>`.
- **Mandatory 7-State Coverage**:
  1. **Default / Hover / Active**: `.rso-btn` carries a `3px 3px 0 var(--rso-rule)` press shadow, depresses `1px` on hover, and snaps flush (`3px, 3px`, `0px` shadow) on `:active` or `data-active="true"`.
  2. **Focus-Visible**: Every interactive control combines `.rso-focusable` + explicit `focus-visible:outline-2 focus-visible:outline-offset-2` (`--rso-blue` light / `--rso-yellow` dark).
  3. **Disabled**: Apply `disabled:opacity-50 disabled:cursor-not-allowed`; never let disabled press buttons shift on hover.
  4. **Loading**: Pass `loading` to `<RsoButton>` (sets `aria-busy` & animated ink dots) and pair async proof/form operations with `<RsoLoadingBar>`.
  5. **Error**: Validate forms client-side before submission; render `<RsoInput error={msg}>` with `aria-invalid`, `role="alert"`, `--rso-red` border + `2px` red shadow, and `--rso-red-ink` copy.
  6. **Empty / Ready**: Provide explicit pressroom empty/standby guidance with quick-reset actions rather than blank grids.

---

## 3. Movement-Specific Do / Don't Code Examples

**DO — Isolate dual-plate overprint layers and use WCAG `*-ink` tokens for small text:**

```tsx
<div className="rso-isolate relative overflow-hidden">
  <RsoOverprintText text="AUTUMN ZINE" plateA="pink" plateB="blue" offset={3} />
  <p style={{ color: "var(--rso-blue-ink)" }} className="text-xs font-bold">
    70 LPI · Uncoated 120 GSM
  </p>
</div>
```

**DON'T — Never use raw spot yellow as small text, hardcode dark-breaking hex, or keep `multiply` in dark mode:**

```tsx
{
  /* FORBIDDEN: low-contrast yellow text + hardcoded hex border + broken dark blend */
}
<div className="border-[#1c1b29] text-[#ffd800] mix-blend-multiply">
  Hard to read in light & invisible in dark
</div>;
```

**DO — Keep misregistration strictly on display art, never on body copy or form inputs (`0px` aligned):**

```tsx
<RsoInput label="Studio Email" error={errors.email} value={email} onChange={onChange} />
```

---

## 4. Host-App Integration & Anti-Breakage Checklist

- [ ] Wrap root pages in `.rso-canvas min-w-0 overflow-x-hidden` and place `min-w-0` on every flex/grid child so shifted plates and crop marks produce **0px horizontal overflow at 390px**.
- [ ] Load `Syne`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC` via Google Fonts or local CSS; never fall back to legacy Songti (`SimSun` / `STSong`) for CJK headlines.
- [ ] Wrap every overlapping `.rso-overprint-layer` inside `.rso-isolate` (`isolation: isolate`) so blend modes composite strictly against the paper sheet rather than the host shell.
- [ ] Keep zero glassmorphism blurs (`backdrop-filter`), zero smooth neon gradients, and zero rubbery spring bounce curves; honor `@media (prefers-reduced-motion: reduce)`.
- [ ] Keep user-facing page copy immersed in real publishing/printmaking workflows (editions, paper GSM, ink drums, proofs) — never leak design-system specs into product UI copy.
