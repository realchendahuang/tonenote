# Adobe Spectrum 2 Creative Suite — AI Coding Skill (`adobe-spectrum`)

Use this skill to craft color-neutral creative studio workspaces, vector/asset inspectors, canvas review tools, and color-management preferences aligned with **Adobe Spectrum 2** (`adobe/spectrum-design-data` W3C DTCG tokens & `adobe/spectrum-css`, `Apache-2.0`): four-step achromatic grays (`#ffffff` / `#f8f8f8` / `#f3f3f3` / `#e9e9e9` light; `#1b1b1b` / `#222222` / `#2c2c2c` / `#393939` dark), cobalt-indigo focus (`#3b63fb` / `#5c85ff`), full-pill primary CTAs (`9999px`), and `8px` studio tool controls.

---

## Step 1: Verified Token Quick Reference (`tokens.css`)

| Role                        | CSS Token (`tokens.css`)                                                        | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :-------------------------- | :------------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Base Canvas / Panel L1      | `--spc-bg` / `--spc-layer-1`                                                    | `#f8f8f8` / `#ffffff`             | `#1b1b1b` / `#222222`             |
| Tool Rail L2 / Recessed L3  | `--spc-layer-2` / `--spc-layer-3`                                               | `#f3f3f3` / `#e9e9e9`             | `#2c2c2c` / `#393939`             |
| Artboard Stage              | `--spc-bg-artboard`                                                             | `#efefef`                         | `#141414`                         |
| Cobalt Accent / On-Accent   | `--spc-accent` / `--spc-ink-on-accent`                                          | `#3b63fb` / `#ffffff`             | `#5c85ff` / `#091026`             |
| Accent Soft / Ink           | `--spc-accent-soft` / `--spc-accent-ink`                                        | `#edf1ff` / `#2144d6`             | `#222b44` / `#94b4ff`             |
| Semantic Positive / Notice  | `--spc-positive-ink` / `--spc-notice-ink`                                       | `#076a41` / `#8a4b00`             | `#6ee0a8` / `#f7c266`             |
| Semantic Negative / Magenta | `--spc-negative-ink` / `--spc-magenta-ink`                                      | `#b41d1d` / `#9b1c64`             | `#ff9b95` / `#f598cc`             |
| Ink Hierarchy (1 / 2 / 3)   | `--spc-ink` / `--spc-ink-secondary` / `--spc-ink-muted`                         | `#131313` / `#464646` / `#595959` | `#f2f2f2` / `#c8c8c8` / `#b4b4b4` |
| Borders                     | `--spc-border` / `--spc-border-strong`                                          | `#dadada` / `#b8b8b8`             | `#3a3a3a` / `#565656`             |
| Radii                       | `--spc-radius-md` / `--spc-radius-lg` / `--spc-radius-pill`                     | `8px` / `12px` / `9999px`         | same                              |
| Motion                      | `--spc-dur-fast` (`130ms`), `--spc-dur-normal` (`180ms`), `--spc-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                         | Read first                       | Key primitives & patterns                                                                                                                                                                                                   |
| :------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neutral panels, pill CTAs, ActionButtons, 7-state fields | `primitives.tsx`                 | `<SpectrumButton variant="accent \| secondary \| quiet \| negative" loading>`, `<SpectrumActionButton selected>`, `<SpectrumPanel>`, `<SpectrumBadge>`, `<SpectrumTextField error>`, `<SpectrumSlider>`, `<SpectrumSwitch>` |
| Creative studio overview & color profile switcher        | `examples/landing.tsx`           | Four-step neutral showcase, pill CTAs, interactive Display P3 / sRGB / CMYK canvas preview                                                                                                                                  |
| Asset browser & right-hand property inspector            | `examples/workspace.tsx`         | Left tool rail, filterable artboard asset grid, live X/Y/W/H/opacity inspector sliders & zero-match recovery                                                                                                                |
| Artboard review with spatial annotation pins             | `examples/content-or-chat.tsx`   | Interactive clickable canvas pins, revision pills, threaded feedback composer & proof approval toggle                                                                                                                       |
| Workspace ICC color settings & seat management           | `examples/auth-and-settings.tsx` | Validated workspace & ICC profile form (`aria-invalid` + `role="alert"`), GPU switches, scrollable team seat table                                                                                                          |

---

## Step 3: 7-State Interactive & Accessibility Rules

1. **Focus Visibility**: Bind `.spc-focus-ring` (`--spc-shadow-focus`) on every pill button, ActionButton, slider, switch, and canvas pin; bind `.spc-input-shell` (`--spc-border-focus` + `--spc-focus-halo`) on text fields.
2. **Loading & Async Export**: Use `<SpectrumButton loading>` (`aria-busy="true"` + `<SpectrumSpinner />`) during artboard exports or profile saves, and `<SpectrumSkeleton>` for loading asset thumbnails.
3. **Inline Validation Errors**: Set `aria-invalid="true"`, `.spc-input-error`, and a `role="alert"` error message rendered in `--spc-negative-ink`.
4. **Reduced Motion**: Keep `.spc-btn-motion`, `.spc-popover-in`, `.spc-spinner`, `.spc-skeleton`, and `.spc-pulse` bound to `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Patterns

```tsx
// DO: Full-pill primary CTA + 8px ActionButton + achromatic panel tokens
<SpectrumPanel level={1} className="p-4">
  <SpectrumActionButton selected={tool === "select"}>Select</SpectrumActionButton>
  <SpectrumButton variant="accent">Export Display P3</SpectrumButton>
</SpectrumPanel>

// DON'T: Never hardcode white text on dark cobalt or tint studio grays blue
// BAD: <div className="bg-[#f0f4ff] rounded-none"><button className="bg-[#5c85ff] text-white">Export</button></div>
```

- **DO** apply `--spc-font-mono` and `.spc-tabular` to coordinates, hex swatches, zoom levels, and opacity percentages.
- **DO** wrap multi-column tables in `overflow-x-auto` and apply `min-w-0` to inspector grid tracks for `390px` safety.
- **DON'T** include proprietary Adobe trademarks, Creative Cloud icons, or Adobe Clean font binaries.

---

## Step 5: Host Adoption Checklist

- Load `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` in `brand.json`.
- Verify both Light (`:root`) and Dark (`.dark`) modes maintain `>= 4.5:1` contrast with zero hardcoded polarity hexes.
- Confirm keyboard navigation across tool rails, inspector sliders, canvas pins, and settings validation forms.
