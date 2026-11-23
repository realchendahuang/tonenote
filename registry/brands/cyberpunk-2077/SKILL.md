# Cyberpunk 2077 Acid — AI Coding Skill (`cyberpunk-2077`)

Use this skill to build **netrunner cyberdeck consoles, chamfered sci-fi HUDs, breach-protocol hex puzzles, mission dispatch terminals, and high-voltage hazard poster landings** under the clean-room identity **NIGHTNET // KIRA** (夜网接入终端).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All chamfered frames, neon accents, and scanline overlays resolve cleanly across `.dark` (Urban Night Netrunner — Default) and `:root` (High-Voltage Hazard Poster Yellow):

| Token                 | `.dark` (Urban Night) | `:root` (Hazard Poster) | Role                                             |
| :-------------------- | :-------------------- | :---------------------- | :----------------------------------------------- |
| `--cpk-bg`            | `#09090e`             | `#fcee0a`               | Primary urban void / hazard yellow canvas        |
| `--cpk-bg-surface`    | `#13131d`             | `#fffdf0`               | Cyberdeck cards, consoles, mission tables        |
| `--cpk-bg-elevated`   | `#1b1b29`             | `#ffffff`               | Focused input panes, hex cells, modals           |
| `--cpk-ink`           | `#f4f5f9`             | `#0a0a0f`               | Primary display headings and HUD values          |
| `--cpk-ink-secondary` | `#c9cde0`             | `#22222c`               | Briefing copy, holocall logs, spec notes         |
| `--cpk-ink-muted`     | `#9399b4`             | `#464656`               | Serial metadata, latency ticks, hints            |
| `--cpk-yellow`        | `#fcee0a`             | `#fcee0a`               | Signature Electric Cyber Yellow                  |
| `--cpk-yellow-fill`   | `#fcee0a`             | `#0a0a0f`               | Primary CTA fill (paired with `--cpk-on-yellow`) |
| `--cpk-yellow-text`   | `#fcee0a`             | `#0a0a0f`               | AA-calibrated primary accent ink                 |
| `--cpk-crimson`       | `#ff003c`             | `#d90033`               | Neon Crimson ICE alert & error border            |
| `--cpk-crimson-text`  | `#ff5c82`             | `#a80026`               | AA-calibrated validation & threat copy           |
| `--cpk-cyan`          | `#00f0ff`             | `#007d8c`               | Netrunner Cyan telemetry & buffer highlights     |
| `--cpk-cyan-text`     | `#4cf4ff`             | `#005566`               | AA-calibrated cyan telemetry text                |
| `--cpk-cut-md`        | `14px`                | `14px`                  | Pure-CSS 45° chamfer corner notch size           |
| `--cpk-dur-shear`     | `90ms`                | `90ms`                  | Glitch-offset snap (`--cpk-ease-glitch`)         |

Typography: `--cpk-font-display` (`Rajdhani` + `Space Grotesk` + CJK sans), `--cpk-font-ui` (`Space Grotesk`), `--cpk-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.cpk-root`, `.cpk-chamfer`, `.cpk-chamfer-sm`, `.cpk-scanlines`, `.cpk-hazard-bar`, `.cpk-glitch-hover`, `.cpk-scan-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<CyberMark>`, `<CyberIcon>`, `<CyberChamferCard>`, `<CyberButton>`, `<CyberInput>`, `<CyberBadge>`, `<CyberBarcodeTag>`, `<CyberTabs>`, `<CyberToggle>`, `<CyberLoader>`, `<CyberBreachMatrix>`.

1. **Default / Hover / Active**: `<CyberButton>` uses pure-CSS 45° notched corners (`.cpk-chamfer-sm`), a serial index tag (`R25`), and a short glitch-slice shear on hover (`.cpk-glitch-hover`).
2. **Focus-Visible**: Every interactive button, hex cell, tab, toggle, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-40` on `<CyberButton>` and `<CyberInput>`.
4. **Loading**: Pass `loading` to `<CyberButton>` (sets `aria-busy` and shows `<CyberLoader size="xs" />`), or render `<CyberLoader label="..." />` for ICE decrypting progress. Honors `prefers-reduced-motion`.
5. **Error**: `<CyberInput error="..." />` borders in `var(--cpk-crimson)`, sets `aria-invalid={true}`, and outputs a `role="alert"` message in `var(--cpk-crimson-text)`.
6. **Empty**: Inside contract and quickhack consoles, render a chamfered empty-signal recovery block with a purge-filters `<CyberButton>` (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Wrap panels in dual-layer 45-degree chamfer frames with semantic AA inks
<CyberChamferCard tone="yellow" serial="V-2077 // BREACH" title="ICE BYPASS">
  <p className="cpk-mono text-xs text-[var(--cpk-cyan-text)]">BUFFER: BD → E9 → 55</p>
  <CyberButton variant="yellow" tag="_01">EXECUTE DAEMON</CyberButton>
</CyberChamferCard>

// DON'T: Use rounded SaaS cards or raw neon yellow text on white light mode
<div className="rounded-3xl bg-white text-[#fcee0a]">
  <button className="rounded-full shadow-lg">Generic Soft Pill</button>
</div>
```

- **Do** use `--cpk-yellow-text`, `--cpk-crimson-text`, and `--cpk-cyan-text` for all readable copy so both dark night and yellow poster light mode stay >= 4.5:1 AA.
- **Don't** round off 45° chamfer angles into friendly pills or include copyrighted game logos.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every page root in `<div className="cpk-root min-h-full w-full overflow-x-hidden">`.
- Load `Rajdhani`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Put `min-w-0` on all grid/flex children inside `<CyberChamferCard>` and keep `<CyberBreachMatrix>` grid columns fluid so `390px` viewports stay completely overflow-free.
- Always validate neural shard IDs (`KIRA-*`) and passkey length before granting jack-in access (see `examples/auth-and-settings.tsx`).
