# Split-Flap Departure Board — Solari Terminal 04 AI Coding Skill (`split-flap`)

Use this skill to build **mechanical airport/rail departure timetables, live flapping message boards, concourse gate dispatch consoles, PA broadcast logs, and terminal operator portals** rooted in matte anodized charcoal cabinets, brushed aluminum terminal halls, and hinged split-flap character cassettes.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, flap tiles, and signal lamps resolve through `.dark` (Matte Anodized Charcoal Cabinet — default) and `:root` (Brushed Aluminum Terminal Hall holding dark mechanical flap cassettes):

| Token                 | `.dark` (Charcoal Cabinet) | `:root` (Aluminum Hall) | Role                                             |
| :-------------------- | :------------------------- | :---------------------- | :----------------------------------------------- |
| `--flp-bg`            | `#121316`                  | `#e7e9ec`               | Primary terminal chassis / concourse wall        |
| `--flp-bg-surface`    | `#1b1d22`                  | `#f3f4f6`               | Secondary dispatch cards & console panels        |
| `--flp-bg-elevated`   | `#24272e`                  | `#ffffff`               | Raised inspector decks & form modules            |
| `--flp-cabinet-bezel` | `#0b0c0e`                  | `#181a1f`               | Dark mechanical flap cassette frame              |
| `--flp-tile-top`      | `#181a20`                  | `#1d2026`               | Upper half of split-flap character tile          |
| `--flp-tile-bottom`   | `#111317`                  | `#14161b`               | Lower shaded half of character tile              |
| `--flp-tile-seam`     | `#050607`                  | `#07080a`               | `1px` horizontal center hinge seam               |
| `--flp-tile-pin`      | `#6d7382`                  | `#8b92a1`               | Left & right metallic hinge side pins            |
| `--flp-ink`           | `#f1f3f7`                  | `#121418`               | Primary headings & operator copy                 |
| `--flp-ink-secondary` | `#c7ccd6`                  | `#383d47`               | Concourse notes & schedule details               |
| `--flp-ink-muted`     | `#969daa`                  | `#555c69`               | Gate labels, channel specs & captions            |
| `--flp-yellow`        | `#f5c518`                  | `#f5c518`               | Glowing departure yellow signal lamp             |
| `--flp-yellow-text`   | `#f5c518`                  | `#9a6f00`               | AA-calibrated yellow text on canvas              |
| `--flp-emerald-text`  | `#4ade80`                  | `#15803d`               | Boarding / on-time status copy                   |
| `--flp-coral-text`    | `#ff7b7b`                  | `#b91c1c`               | Delay alerts & validation error copy             |
| `--flp-dur-flap`      | `190ms`                    | `190ms`                 | Single flap hinge drop (`--flp-ease-mechanical`) |

Typography: `--flp-font-display` (`Oswald` + CJK sans), `--flp-font-ui` (`Inter`), `--flp-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.flp-root`, `.flp-cabinet`, `.flp-tile`, `.flp-hinge-active`, `.flp-lamp-blink`, `.flp-rotor-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<FlapTerminalMark>`, `<FlapIcon>`, `<SplitFlapCell>`, `<SplitFlapWord>`, `<FlapCabinet>`, `<FlapButton>`, `<FlapLoader>`, `<FlapInput>`, `<FlapStatusLamp>`, `<FlapSegmentTabs>`, `<FlapSwitch>`.

1. **Default / Hover / Active**: Crisp `3px`–`4px` machined aluminum corners (`--flp-radius-tile`, `--flp-radius-bay`) and `140ms` lamp snaps via `.flp-transition`. Never apply glossy neon blobs or mushy springs.
2. **Focus-Visible**: Every interactive button, switch, tab, flight row, and input uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<FlapButton>` and `<FlapInput>`.
4. **Loading**: Pass `loading` to `<FlapButton>` (sets `aria-busy` + `<FlapLoader size="xs" />`), or render `<FlapLoader label="..." />` while syncing drum telemetry. Honors `prefers-reduced-motion`.
5. **Error**: `<FlapInput error="..." />` switches border to `var(--flp-coral)`, sets `aria-invalid={true}`, and displays an accessible `role="alert"` message in `var(--flp-coral-text)`.
6. **Empty**: Provide clear one-click schedule recovery inside a bordered `--flp-bg-surface` bay whenever departure filters match zero flights (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Keep mechanical flap cassettes dark across both Dark and Light modes, and use --flp-yellow-text on aluminum halls
<FlapCabinet title="DEPARTURES · CONCOURSE B">
  <SplitFlapWord text="TOKYO HND" length={10} tone="yellow" cycleKey={flipWave} />
</FlapCabinet>
<span className="flp-mono text-xs text-[var(--flp-yellow-text)]">GATE B14 · ON TIME</span>

// DON'T: Render bright #f5c518 text directly on light #e7e9ec aluminum surfaces
<div className="bg-[#e7e9ec] text-[#f5c518]">Unreadable yellow on aluminum</div>
```

- **Do** keep every label authentic to _Solari Terminal 04_ (flight numbers, concourse gates, drum cadence, PA dispatch channels).
- **Don't** use continuous idle flapping on static rows or embed real airline trademarks.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap each scene root in `<div className="flp-root min-h-full w-full overflow-x-hidden">` so `.dark` charcoal cabinets and `:root` brushed aluminum halls cascade uniformly.
- Load `Oswald`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Wrap long `<SplitFlapWord>` strips in `min-w-0` flex-wrap or horizontal scroll containers inside `<FlapCabinet>` so `390px` viewports never overflow.
- Always validate dispatcher credentials before signing in (see `examples/auth-and-settings.tsx` email, `T4-*` badge code, and passcode checks).
