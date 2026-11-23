# 1980s Teletext Ceefax — AI Coding Skill (`teletext-ceefax`)

Use this skill to build **1980s European Teletext broadcast magazines, P100–P888 page-numbered news indices, block-mosaic weather & sports dashboards, live subtitle feeds, and TV decoder control panels** under the clean-room broadcaster _TELEFAX 800_ (电文广播 800).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces and all 8 authentic Teletext colors automatically switch between `.dark` (Pitch-Black Broadcast CRT — default) and `:root` (Archival Broadcast Print Mode) while maintaining **>= 4.5:1 WCAG AA contrast**:

| Token               | `.dark` (CRT Broadcast) | `:root` (Archival Print) | Role                                                           |
| :------------------ | :---------------------- | :----------------------- | :------------------------------------------------------------- |
| `--ttx-bg`          | `#000000`               | `#f3f2ea`                | Pitch-black broadcast screen / print sheet                     |
| `--ttx-bg-surface`  | `#0d0e15`               | `#e7e5da`                | Magazine index panels & table headers                          |
| `--ttx-bg-elevated` | `#171926`               | `#ffffff`                | Highlighted teletext story blocks & inputs                     |
| `--ttx-ink`         | `#ffffff`               | `#111217`                | Primary broadcast body copy                                    |
| `--ttx-ink-muted`   | `#9aa3b5`               | `#515566`                | Subpage counters, timestamps, channel tags                     |
| `--ttx-yellow`      | `#ffff00`               | `#855c00`                | Headlines, lead summaries, page highlights                     |
| `--ttx-yellow-fill` | `#ffff00`               | `#e0b000`                | Fastext YELLOW key & mosaic bars (`--ttx-on-yellow`)           |
| `--ttx-cyan`        | `#00ffff`               | `#006675`                | Subheads, numbered index rows, weather labels                  |
| `--ttx-green`       | `#00ff00`               | `#0a6e24`                | Live broadcast clock, stock quotes, OK status                  |
| `--ttx-green-fill`  | `#00ff00`               | `#0e7528`                | Fastext GREEN key (`--ttx-on-green`)                           |
| `--ttx-magenta`     | `#ff5cff`               | `#99008a`                | Special alerts, broadcast bulletins, TV tags                   |
| `--ttx-red`         | `#ff5555`               | `#bf1515`                | Breaking headlines & accessible error copy                     |
| `--ttx-red-fill`    | `#cc1f1f`               | `#c41616`                | Fastext RED key & breaking badge (`--ttx-on-red`)              |
| `--ttx-blue-fill`   | `#2255ff`               | `#1440cc`                | Double-height header band & Fastext BLUE key (`--ttx-on-blue`) |
| `--ttx-radius`      | `0px`                   | `0px`                    | Strict character-cell rectangular corners                      |

Typography: `--ttx-font-pixel` (`Silkscreen`), `--ttx-font-mono` (`IBM Plex Mono`, `tabular-nums`), `--ttx-font-ui`. Utilities: `.ttx-root`, `.ttx-scanlines`, `.ttx-pixel`, `.ttx-mono`, `.ttx-mosaic-strip`, `.ttx-flash-code`, `.ttx-block-seek`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<TelefaxLogoMark>`, `<TtxIcon>`, `<TtxHeaderBar>`, `<TtxMosaicBanner>`, `<TtxFastextBar>`, `<TtxLoader>`, `<TtxButton>`, `<TtxInput>`, `<TtxBadge>`, `<TtxToggle>`, `<TtxCarouselSubpage>`, `<TtxPixelWeatherMap>`.

1. **Default / Hover / Active**: Strict `0px` corners (`--ttx-radius`) with discrete frame-step transitions (`--ttx-dur-step` / `--ttx-ease-step` via `.ttx-step`). Zero rounded pills or smooth blur animations.
2. **Focus-Visible**: Every button, page input, Fastext key, toggle, and directory row uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttx-yellow)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<TtxButton>` and `<TtxInput>`.
4. **Loading**: Pass `loading` to `<TtxButton>` (sets `aria-busy` + `<TtxLoader size="xs" />`), or display `<TtxLoader pageCode="P204" label="..." />` during page seek. Honors `prefers-reduced-motion`.
5. **Error**: `<TtxInput error="..." />` sets border to `var(--ttx-red)`, adds `aria-invalid={true}`, and displays a `role="alert"` diagnostic in `var(--ttx-red)`.
6. **Empty**: Provide a `P404 PAGE NOT IN CAROUSEL` recovery panel with a direct button back to `P100` (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame every magazine page with P100 header, mosaic banner, and 4-color Fastext keys
<TtxHeaderBar pageNumber="100" sectionLabel="TELEFAX 800" onJumpPage={handleJump} />
<TtxMosaicBanner title="TELEFAX 800" subtitle="MAIN INDEX · P100" />
<TtxFastextBar
  red={{ label: "101 NEWS", onClick: () => jump("101") }}
  green={{ label: "200 CITY", onClick: () => jump("200") }}
  yellow={{ label: "400 WEATHER", onClick: () => jump("400") }}
  blue={{ label: "888 SUBS", onClick: () => jump("888") }}
/>

// DON'T: Render pure #ffff00 text on light archival paper or apply soft drop shadows
<div className="rounded-xl shadow-md bg-[#f3f2ea] text-[#ffff00]">
  Unreadable yellow text on light paper
</div>
```

- **Do** keep all copy 100% in-world (_TELEFAX 800_, 3-digit `P100`–`P888` pages, subpage carousels, Fastext keys, regional broadcast weather).
- **Don't** include proprietary broadcaster logos, smooth consumer gradients, or illegible neon-on-white combinations.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="ttx-root min-h-full w-full overflow-x-hidden">` (optionally adding `.ttx-scanlines`).
- Load `Silkscreen`, `IBM Plex Mono`, and `Noto Sans SC` via `brand.json`.
- Apply `min-w-0` on every flex/grid container and use a 2×2 mobile grid scaling to a 4-column desktop grid on `<TtxFastextBar>` so `390px` viewports never overflow horizontally.
- Validate station callsigns (`TX-*`), broadcaster emails, and transmission keys before unlocking broadcast controls (see `examples/auth-and-settings.tsx`).
