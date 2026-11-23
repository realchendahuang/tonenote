# Retro VGUI Tactical — AI Coding Skill (`cs16-vgui`)

Use this skill to build **classic 2000s PC game server browsers, LAN lobby dialogs, tactical gear buy menus, developer console overlays, and compact operator option panels** grounded in olive-khaki `#4a5942` VGUI metal, crisp `1px` bevels, sunken `#2b3126` list wells, and warm brass-gold `#c4b550` headers.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All panels, sunken list wells, `1px` bevels, and brass-gold headers resolve through `.dark` (Classic Olive-Khaki VGUI — default) and `:root` (Field Manual Khaki Paper):

| Token               | `.dark` (Olive VGUI) | `:root` (Field Manual) | Role                                         |
| :------------------ | :------------------- | :--------------------- | :------------------------------------------- |
| `--vgu-bg`          | `#2b3126`            | `#d5d9cb`              | Outer lobby backdrop / clipboard canvas      |
| `--vgu-surface`     | `#4a5942`            | `#e6e8de`              | Primary VGUI dialog window metal / paper     |
| `--vgu-surface-alt` | `#3e4637`            | `#d5d9cb`              | Recessed sub-panel & inactive dialog tabs    |
| `--vgu-well`        | `#2b3126`            | `#f4f5ef`              | Sunken server table, loadout list & inputs   |
| `--vgu-well-deep`   | `#21261c`            | `#ecefe5`              | Developer console (`~`) output well          |
| `--vgu-bevel-light` | `#889180`            | `#ffffff`              | Crisp 1px top-left raised bevel highlight    |
| `--vgu-bevel-dark`  | `#21261c`            | `#7a8370`              | Crisp 1px bottom-right shadow bevel          |
| `--vgu-ink`         | `#eef2e6`            | `#1d2319`              | Primary dialog headings & server titles      |
| `--vgu-ink-muted`   | `#c9d1be`            | `#4b5743`              | Secondary IP/port specs & slot metadata      |
| `--vgu-gold`        | `#c4b550`            | `#6e6210`              | Brass-gold active indicators & icon accent   |
| `--vgu-gold-ink`    | `#e5d877`            | `#6e6210`              | AA-calibrated brass-gold headers on surface  |
| `--vgu-green`       | `#95e070`            | `#245c18`              | Low-ping latency (`< 25 ms`) & active shield |
| `--vgu-danger`      | `#ff9485`            | `#9e231a`              | High-ping alerts & RCON form errors          |

Typography: `--vgu-font-ui` (`IBM Plex Sans` / `Tahoma`), `--vgu-font-mono` (`IBM Plex Mono`, `tabular-nums`), `--vgu-radius` (`0px`), `--vgu-dur-snap` (`80ms`). Utilities: `.vgu-root`, `.vgu-mono`, `.vgu-bevel-raised`, `.vgu-bevel-sunken`, `.vgu-btn`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<VguiEmblemMark>`, `<VguiIcon>`, `<VguiDialog>`, `<VguiWell>`, `<VguiButton>`, `<VguiInput>`, `<VguiCheckbox>`, `<VguiTabs>`, `<VguiBadge>`, `<VguiLoader>`, `<VguiProgressMeter>`.

1. **Default / Hover / Active**: Strict `0px` corners with `.vgu-bevel-raised` (`#889180` top/left, `#21261c` right/bottom). Pressing `<VguiButton>` flips top/left and bottom/right bevel colors instantly and shifts content `1px`.
2. **Focus-Visible**: Every interactive button, tab, checkbox, input, and server row carries `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vgu-gold)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` without bevel press depression.
4. **Loading**: Pass `loading` to `<VguiButton>` (sets `aria-busy` + chunky 3-block `<VguiLoader />`), or render `<VguiLoader label="..." />` during server refresh / handshake. Honors `prefers-reduced-motion`.
5. **Error**: `<VguiInput error="..." />` highlights border with `var(--vgu-danger-border)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` strip using `--vgu-danger-bg` and `--vgu-danger`.
6. **Empty**: Inside `<VguiWell>`, display clear filter-recovery buttons when no LAN/Internet servers match (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Nest sunken list wells inside raised olive VGUI dialogs with 0px corners
<VguiDialog title="Find Servers — LAN-OPS 1.6" statusRight="12 ms">
  <VguiWell className="p-3">
    <span className="vgu-mono text-xs text-[var(--vgu-gold-ink)]">de_foundry · 14/16</span>
  </VguiWell>
</VguiDialog>

// DON'T: Add rounded SaaS pill borders, neon blur glows, or low-contrast yellow on khaki paper
<div className="rounded-2xl bg-[#e6e8de] text-[#c4b550] shadow-xl">
  Low-contrast brass breaks Light Mode readability
</div>
```

- **Do** keep copy 100% in-world (_LAN-OPS 1.6_, `de_foundry`, `cs_depot`, `$16,000`, `14 ms`, `RCON`, `net_graph`).
- **Don't** include proprietary game studio logos, rounded buttons, translucent frosted glass, or elastic bounces.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page in `<div className="vgu-root min-h-full w-full overflow-x-hidden">`.
- Load `IBM Plex Sans`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Enforce `min-w-0` on flex/grid children and wrap server ping tables inside `overflow-x-auto` wells so `390px` viewports stay completely free of horizontal overflow.
- Validate callsigns, squad tags (`OPS-*`), and RCON passwords before establishing a session (see `examples/auth-and-settings.tsx`).
