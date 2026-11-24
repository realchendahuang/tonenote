# Cathedral Illuminated — AI Coding Skill (`cathedral-illuminated`)

Use this skill to build **digital codex archives, scholarly critical editions, literary & theological reading rooms, museum manuscript collections, and annotated editorial interfaces** rooted in 13th- to 15th-century Gothic illuminated manuscripts, British Library & Bodleian rubricated folios, and scriptorium marginalia craft — uniting warm aged parchment vellum, lapis ultramarine, vermilion rubric initial ink, burnished ochre-gold border fillets, historiated drop-caps, and candlelight scriptorium obsidian dark mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All aged parchment surfaces, iron-gall manuscript inks, mineral pigments, and burnished gold fillets resolve cleanly across `:root` (Aged Parchment Vellum — default Light) and `.dark` (Candlelight Scriptorium Obsidian):

| Token                                    | `:root` (Aged Parchment) | `.dark` (Candlelight Obsidian) | Role                                                                 |
| :--------------------------------------- | :----------------------- | :----------------------------- | :------------------------------------------------------------------- |
| `--ilm-bg`                               | `#f7f0df`                | `#171310`                      | Warm aged parchment vellum canvas / nocturnal scriptorium obsidian   |
| `--ilm-bg-surface`                       | `#efe5ce`                | `#211c17`                      | Secondary folio margin backing, filter bars, and lectern trays       |
| `--ilm-bg-elevated`                      | `#fcf7eb`                | `#2b241d`                      | Elevated illuminated calfskin folios, cards, and inputs              |
| `--ilm-bg-recess`                        | `#e5d8bc`                | `#110e0b`                      | Recessed inkwell troughs, empty drawers, and switch tracks           |
| `--ilm-bg-gloss`                         | `#f2e8cd`                | `#282017`                      | Marginalia gloss rail backing (`.ilm-gloss-rail`)                    |
| `--ilm-ink`                              | `#1e1610`                | `#f4ebd8`                      | Primary iron-gall manuscript ink (`15.70:1` / `15.59:1`)             |
| `--ilm-ink-secondary`                    | `#3c2e23`                | `#d4c6ac`                      | Codex body copy, paleography commentary, and folio notes             |
| `--ilm-ink-muted`                        | `#584637`                | `#b2a289`                      | Shelfmarks, quire dates, and captions (`>= 6.34:1` / `6.14:1`)       |
| `--ilm-on-ink`                           | `#fcf7eb`                | `#171310`                      | High-contrast inverse ink strictly inside `--ilm-ink` stamps         |
| `--ilm-border` / `--ilm-border-strong`   | `#cbb996` / `#7b633c`    | `#43372b` / `#876c43`          | Inner vellum hairlines & outer architectural folio rules             |
| `--ilm-gold-fillet`                      | `#b58932`                | `#d9ad52`                      | Burnished ochre-gold border fillets & decorative corner medallions   |
| `--ilm-lapis` / `--ilm-on-lapis`         | `#1b3b82` / `#fcf7eb`    | `#8ab4ff` / `#110e0b`          | Lapis ultramarine primary CTA & focus ring (`9.85:1` / `9.21:1`)     |
| `--ilm-lapis-text`                       | `#1b3b82`                | `#9bc0ff`                      | AA-verified ultramarine headings, active tabs, and shelfmark links   |
| `--ilm-vermilion` / `--ilm-on-vermilion` | `#a62119` / `#fcf7eb`    | `#ff7b70` / `#171310`          | Vermilion rubric initial ink & error stamp (`6.89:1` / `7.32:1`)     |
| `--ilm-vermilion-text`                   | `#8f1a13`                | `#ff9990`                      | AA-verified rubric pilcrows (`¶`), incipits, and `role="alert"`      |
| `--ilm-ochre` / `--ilm-on-ochre`         | `#7a510e` / `#fcf7eb`    | `#e5b85c` / `#171310`          | Burnished ochre-gold CTA & gilded foliation seal (`6.52:1`/`9.98:1`) |
| `--ilm-verdigris` / `--ilm-on-verdigris` | `#1f5c4a` / `#fcf7eb`    | `#75cdb0` / `#110e0b`          | Cloister verdigris conservation badge (`7.31:1` / `10.18:1`)         |
| `--ilm-radius-folio`                     | `2px`                    | `2px`                          | Knife-trimmed parchment folio edge corner                            |
| `--ilm-dur-folio`                        | `320ms`                  | `320ms`                        | Ceremonial vellum leaf transition (`--ilm-ease-vellum`)              |

Typography: `--ilm-font-display` (`Cinzel` + `Noto Serif SC` + CJK), `--ilm-font-serif` (`Cormorant Garamond` + `Noto Serif SC` + CJK), `--ilm-font-sans` (`IBM Plex Sans` + CJK), `--ilm-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.ilm-root`, `.ilm-display`, `.ilm-serif`, `.ilm-mono`, `.ilm-vellum-ruling`, `.ilm-folio`, `.ilm-recess`, `.ilm-gold-rule`, `.ilm-gloss-rail`, `.ilm-transition`, `.ilm-leaf-unfold`, `.ilm-gild-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<IlmCathedralSeal>`, `<IlmIcon>`, `<IlmDropCap>`, `<IlmMiniaturePlate>`, `<IlmFolioFrame>`, `<IlmMarginaliaNote>`, `<IlmRubricDivider>`, `<IlmButton>`, `<IlmInput>`, `<IlmBadge>`, `<IlmLoader>`, `<IlmTabs>`, `<IlmSwitch>`.

1. **Illuminated Folio Framing**: Major manuscript chambers use `<IlmFolioFrame>` with `1px` `--ilm-border-strong` outer rules, inset `--ilm-gold-fillet` hairlines, corner quatrefoil pips, and tabular shelfmarks (`AASC · MS. 1348`).
2. **Historiated Drop-Caps & Rubrication**: Begin major chapter incipits with `<IlmDropCap letter="I" tone="lapis" />` framed in burnished gold leaf filigree, paired with vermilion rubric labels (`--ilm-vermilion-text`) and pilcrows (`¶`).
3. **Focus-Visible**: Every interactive button, input, tab, and switch declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ilm-lapis)]`.
4. **Disabled & Loading**: `disabled:cursor-not-allowed disabled:opacity-45`; `<IlmButton loading>` sets `aria-busy="true"` with a calligraphic spinner, while standalone codex indexing renders `<IlmLoader />` (`.ilm-gild-sweep` inside `.ilm-recess`).
5. **Error & Empty**: `<IlmInput error="..." />` marks `aria-invalid={true}`, outlines in `var(--ilm-vermilion)`, and announces `role="alert"` in `var(--ilm-vermilion-text)`. Empty archive results render inside `.ilm-recess` with a cathedral seal and one-click filter reset.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Gilded folio frame, historiated drop-cap, vermilion rubric incipit & lapis CTA
<IlmFolioFrame shelfmark="MS. 1348 · FOL. 14r" rubric="¶ DE LUMINE ET COLORE" title="Treatise on Ultramarine">
  <div className="flex items-start gap-4">
    <IlmDropCap letter="I" tone="vermilion" />
    <p className="ilm-serif text-base leading-relaxed text-[var(--ilm-ink-secondary)]">
      In the finest scriptoria, crushed Afghan lapis is washed seven times before laying beside burnished gold leaf.
    </p>
  </div>
  <IlmButton variant="lapis">Inspect Marginalia Gloss</IlmButton>
</IlmFolioFrame>

// DON'T: Plastic fantasy RPG neon glow, glossy pill cards, or raw light-only hex literals
<div className="rounded-3xl bg-gradient-to-br from-[#6366f1] to-[#f59e0b] shadow-[0_0_30px_gold]">
  <span>Violates medieval parchment codicology and dual-polarity WCAG contrast</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="ilm-root min-h-full w-full overflow-x-hidden">`.
- Route every parchment fill, gold fillet stroke, lapis miniature path, and marginalia border through `--ilm-*` tokens so Aged Parchment Vellum (`:root`) and Candlelight Scriptorium Obsidian (`.dark`) invert cleanly with zero contrast regressions.
- Never use `--ilm-gold-fillet` for body copy or small text; reserve it exclusively for border fillets, decorative dividers, and SVG gold leaf while using `--ilm-ochre-text` for AA-compliant gold-ochre typography.
- Apply `min-w-0` to every flex/grid column and wrap multi-column collation tables inside `overflow-x-auto` (`min-w-[620px]`) so `390px` viewports stay completely free of horizontal overflow.
