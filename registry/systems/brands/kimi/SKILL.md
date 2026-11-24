# Kimi Warm-Crisp Paper & Long-Context Citations — AI Coding Skill (`kimi`)

Use this skill to build long-context document AI apps, multi-file research workbenches, citation-anchored chat threads with interactive Source Drawers, and crisp monochrome verification flows grounded in **Kimi's live design language**: warm-crisp paper surfaces (`#fbfaf9` Light / `#141416` Dark), pure white `20px` floating composers, stark `10px` monochrome CTAs (`#141414` / `#f4f4f6`), and surgical **Kimi Blue** (`#1783ff` / `#2486ff`) interactive footnote accents.

---

## Step 1: Read the Token Architecture

Read `DESIGN.md` and `tokens.css` before authoring UI. Always consume semantic --km-* variables rather than hardcoded hex values:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| Main Canvas / Elevated Sheet | `--km-bg-canvas` / `--km-bg-elevated` | `#fbfaf9` / `#ffffff` | `#141416` / `#24252b` |
| Sidebar & Subtle Wells | `--km-bg-sidebar` / `--km-bg-subtle` | `#f3f2f0` / `#eae8e4` | `#1b1c20` / `#31313a` |
| Ink Ladder (Primary / Body / Muted) | `--km-ink` / `--km-ink-body` / `--km-ink-muted` | `#141414` / `#222225` / `#5b5c61` | `#f4f4f6` / `#e2e3e8` / `#a2a4ad` |
| Stark Monochrome CTA | `--km-cta-bg` / `--km-cta-fg` | `#141414` / `#ffffff` | `#f4f4f6` / `#141416` |
| Kimi Blue Fill / Text / Soft | `--km-primary` / `--km-primary-text` / `--km-primary-soft` | `#1783ff` / `#0f6fe6` / `#eef6ff` | `#2486ff` / `#479cff` / `#1a2c44` |
| Hairline Borders & Highlight | `--km-border` / `--km-border-strong` / `--km-bg-highlight` | `#e6e4e0` / `#d5d2cc` / `#eef6ff` | `#32333d` / `#454754` / `#1a2c44` |
| Typography | `--km-font-display` / `--km-font-sans` / `--km-font-mono` | `Inter` / `Plus Jakarta Sans` / `JetBrains Mono` | same |
| Geometry | `--km-radius-btn` / `--km-radius-md` / `--km-radius-composer` / `--km-radius-pill` | `10px` / `12px` / `20px` / `9999px` | same |
| Motion | `--km-dur-fast` (`120ms`), `--km-dur-base` (`180ms`), `--km-dur-drawer` (`240ms`) | `--km-ease-crisp` | same |

---

## Step 2: Progressive Scene Lookup

| When building... | Inspect first | Signature patterns |
| :--- | :--- | :--- |
| Monochrome CTAs, Kimi Blue buttons, file pills, superscript citations | `primitives.tsx` | `<KmButton variant="cta">`, `<KmFilePill>`, `<KmCitationBadge>`, `<KmTextField>`, `<KmBadge>`, `<KmSwitch>`, `<KmSkeleton>` |
| 2M-character document AI entry & floating composer | `examples/landing.tsx` | Warm `#fbfaf9` paper canvas, centered `#ffffff` `20px` composer with removable document pill tray, research mode chips, quiet capability cards |
| Long-document chat with inline citations & Source Drawer | `examples/content-or-chat.tsx` | Left thread rail, uploaded file strip in user turn, clickable `[1][2][3]` Kimi Blue citations synced to a right-hand Source Drawer highlighting exact pages |
| Multi-document academic & deep research workspace | `examples/workspace.tsx` | Toggleable corpus file panel with 2M-char context budget bar, tabbed Literature Review / Data Matrix / Source Audit views, and exportable research brief |
| Crisp `10px` phone/QR login & Moonshot API settings | `examples/auth-and-settings.tsx` | Stark `#141414` + Kimi Blue phone verification with inline `role="alert"` validation, QR card, and switchable Moonshot API key & long-context controls |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Citation-to-Drawer Binding**: Render inline footnote citations via `<KmCitationBadge>` with `aria-pressed` and an accessible `aria-label` naming both index and source document. Activating a citation opens the Source Drawer and highlights the matched excerpt via `--km-bg-highlight` and `.km-cite-pulse`.
2. **Dark Mode Blue Discipline**: Keep white foreground ink (`--km-primary-fg`) strictly on `--km-primary` (`#1783ff` Light / `#2486ff` Dark) so UI controls clear `3.0:1`; use `--km-primary-text` (`#0f6fe6` Light / `#479cff` Dark) for text and inline citation badges.
3. **Validation & Focus Halos**: Apply `.km-composer-ring` (`--km-border-focus` + `--km-shadow-focus`) for keyboard focus, and `.km-input-error` + `aria-invalid="true"` + `role="alert"` for invalid phone numbers, verification codes, or API key names.
4. **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across `.km-control`, `.km-drawer-in`, `.km-msg-in`, `.km-cite-pulse`, `.km-spinner`, and `.km-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** pair stark monochrome primary buttons (`--km-cta-bg`) with surgical Kimi Blue footnote citations (`--km-primary-soft` / `--km-primary-text`):
  ```tsx
  <p style={{ color: "var(--km-ink-body)" }}>
    研发投入占营收比重提升至 18.4%
    <KmCitationBadge index={1} active={activeCite === 1} onClick={() => openSource(1)} />
  </p>
  ```
- **DON'T** flood Kimi surfaces with loud multi-color AI gradients or put white text over `#479cff` in Dark Mode:
  ```tsx
  {/* BAD: violates warm-paper restraint and fails dark-mode contrast */}
  <button className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
    Send
  </button>
  ```
- **DO** keep file attachment pills compact with clear extension badges, page/size metadata, and an accessible remove control.
- **DON'T** use `--km-ink-placeholder` for timestamps, page numbers, or corpus token budgets — always use `--km-ink-muted`.

---

## Step 5: Host Adoption Checklist

- Preserve the host app's router, file-upload pipeline, streaming client, and state management.
- Load `Inter`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via the URLs in `pack.json`.
- Replace `KimiCrescentMark` with the host brand emblem (never copy proprietary Moonshot AI or Kimi logos).
- Verify Light (`:root`) and Dark (`.dark`) polarity, mobile horizontal-overflow safety (`min-w-0`, `overflow-x-auto`), and citation drawer ergonomics before shipping.
