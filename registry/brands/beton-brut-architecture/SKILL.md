# Béton Brut Architecture — AI Coding Skill (`beton-brut-architecture`)

Use this skill to build **museum architecture portals, concrete & daylight monographs, sculptural exhibition sites, and austere structural archives** rooted in Le Corbusier, Tadao Ando, and Barbican _béton brut_ — featuring board-formed raw concrete strata, dramatic diagonal architectural sunlight shafts, deep inset shadow coffers, and quiet museum-grade restraint.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All poured-concrete tonal strata, shadow recesses, and restrained architectural polychromy resolve through `:root` (Daylit Limestone Concrete — default) and `.dark` (Twilight Basalt Vault):

| Token                                 | `:root` (Daylit Concrete) | `.dark` (Twilight Basalt) | Role                                             |
| :------------------------------------ | :------------------------ | :------------------------ | :----------------------------------------------- |
| `--btn-bg`                            | `#e5e3dd`                 | `#141514`                 | Primary raw cast concrete canvas                 |
| `--btn-bg-surface`                    | `#d7d4cc`                 | `#1d1f1d`                 | Secondary formwork bays & toolbars               |
| `--btn-bg-elevated`                   | `#f0eee9`                 | `#262926`                 | Sunlit architectural plinths & slabs             |
| `--btn-bg-recess`                     | `#c9c5bc`                 | `#0d0e0d`                 | Deep shadow recesses & switch wells              |
| `--btn-ink`                           | `#1a1b19`                 | `#eae8e2`                 | Monumental elevation headings & primary ink      |
| `--btn-ink-secondary`                 | `#333531`                 | `#cbc8c0`                 | Monograph descriptions & specifications          |
| `--btn-ink-muted`                     | `#51534d`                 | `#a2a097`                 | Datum elevations & formwork coordinates          |
| `--btn-on-ink`                        | `#f0eee9`                 | `#141514`                 | Inverse ink inside monolithic ink buttons        |
| `--btn-seam` / `--btn-lintel`         | `#a9a499` / `#1a1b19`     | `#383b38` / `#eae8e2`     | `1px` cast-joint seam & `4px` cornice lintel     |
| `--btn-ochre-fill` / `--btn-on-ochre` | `#d19a41` / `#1a1b19`     | `#d9a44c` / `#141514`     | Architectural daylight CTA (`6.92:1` / `8.16:1`) |
| `--btn-ochre-text`                    | `#6b470c`                 | `#e5b766`                 | AA daylight ochre elevation markers              |
| `--btn-umber-fill` / `--btn-on-umber` | `#873523` / `#f5f2ec`     | `#d97a64` / `#141514`     | Corbusier burnt umber CTA (`7.33:1` / `6.03:1`)  |
| `--btn-umber-text`                    | `#7a2e1d`                 | `#eb947f`                 | AA burnt umber alerts & terracotta tags          |
| `--btn-steel-fill` / `--btn-on-steel` | `#2f4a61` / `#f2f4f5`     | `#7ea9cf` / `#141514`     | Weathering steel blue CTA (`8.37:1` / `7.38:1`)  |
| `--btn-steel-text`                    | `#2c465c`                 | `#92b9db`                 | AA steel technical labels & active focus         |
| `--btn-radius-cast`                   | `0px`                     | `0px`                     | Razor-crisp poured formwork edge                 |
| `--btn-dur-slab`                      | `320ms`                   | `320ms`                   | Calm monolithic settle (`--btn-ease-monolith`)   |

Typography: `--btn-font-display` (`Antonio` + `IBM Plex Sans` + CJK sans), `--btn-font-ui` (`IBM Plex Sans`), `--btn-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.btn-root`, `.btn-display`, `.btn-mono`, `.btn-board-formed`, `.btn-sun-shaft`, `.btn-recess`, `.btn-monolith-slab`, `.btn-transition`, `.btn-slab-emerge`, `.btn-light-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BtnMonolithMark>`, `<BtnIcon>`, `<BtnConcretePlate>`, `<BtnMonolithSlab>`, `<BtnButton>`, `<BtnInput>`, `<BtnBadge>`, `<BtnLoader>`, `<BtnTabs>`, `<BtnSwitch>`.

1. **Museum Restraint (Zero Pop Neo-Brutalism)**: Slabs carry `1px` cast-joint seams (`--btn-seam`), a heavy `4px` top cornice lintel (`--btn-lintel`), and quiet architectural soffit shadows (`--btn-shadow-soffit`) — NEVER thick comic borders or bright sticker drop shadows.
2. **Focus-Visible**: All controls use `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<BtnButton loading>` sets `aria-busy="true"`, or render `<BtnLoader />` (slow `1800ms` daylight sweep bar inside a recessed coffer).
5. **Error**: `<BtnInput error="..." />` marks `aria-invalid={true}`, borders in `var(--btn-umber)`, and renders `role="alert"` in `var(--btn-umber-text)`.
6. **Empty**: Present a recessed `.btn-recess` concrete coffer with an architectural datum mark and calm reset CTA.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Board-formed concrete ground, 4px top lintel, inset shadow recess & metric elevation mono
<BtnMonolithSlab elevation="EL. +12.40M" title="ATRIUM DAYLIGHT SECTION" lintel="ochre">
  <p className="btn-mono text-xs text-[var(--btn-ochre-text)]">PINE FORMWORK · 2260MM MODULOR</p>
  <BtnButton variant="monolith">Inspect Drawing</BtnButton>
</BtnMonolithSlab>

// DON'T: Pop neo-brutalism neon yellow stickers, 4px comic black drop shadows, or bubbly pills
<div className="rounded-xl border-4 border-black bg-[#ffee00] shadow-[8px_8px_0_#000000]">
  <span>Violates architectural Béton Brut restraint</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="btn-root min-h-full w-full overflow-x-hidden">`.
- Route all surfaces and architectural lighting strictly through `--btn-*` variables so Daylit Limestone (`:root`) and Twilight Basalt (`.dark`) swap cleanly.
- Apply `min-w-0` to every grid/flex child and wrap elevation ledgers in `overflow-x-auto` for clean `390px` mobile rendering.
