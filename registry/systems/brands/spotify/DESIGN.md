# DESIGN.md — Spotify Encore Audio Design System (Full-Spec)

> Unofficial clean-room study grounded in **`open.spotify.com`**, **`developer.spotify.com/documentation/design`**, and **Spotify.Design (Encore)**: dark-only consumer charcoal stage (`#121212` / `#181818` / `#282828`), dynamic album-color hero washes, current Encore **`#1ed760`** circular Play orbs (`#3be477` hover / `#1abc54` active, `#000000` ink = `11.5:1` WCAG AAA), `Spotify Mix` typography mapping, and `200ms` Encore hover-rise motion.
>
> **Mode Provenance (`modeProvenance: { dark: "official", light: "extrapolated" }`)**: Spotify's official consumer Web/Desktop/Mobile player is **dark-only**. The Light Mode (`:root`) in `tokens.css` is an explicitly labeled **non-official accessibility extrapolation** for host apps that require dual-mode parity.

---

## 1. Design Philosophy: Content-First Dark Acoustic Stage

Spotify's Encore architecture treats the UI shell like a darkened concert hall—every neutral surface recedes so cover artwork, artist portraits, and dynamic ambient color take center stage:

1. **Three-Step Charcoal Elevation (`#121212` → `#181818` → `#282828`)**: `#121212` serves as the foundational listening canvas, stepping up to `#181818` for resting playlist/album cards, `#242424` for toolbar wells, and `#282828` on card hover—communicating depth through calibrated lightness rather than heavy borders.
2. **Dynamic Album-Color Hero Washes**: Rather than locking every page to flat monochrome, Spotify extracts the dominant hue from the active album or playlist and washes the upper stage downward into `--spt-bg` (`.spt-hero-wash`).
3. **Current Encore `#1ed760` Action Green (vs. Legacy `#1db954`)**: Modern Encore Web Player uses luminous **`#1ed760`** (hover **`#3be477`**, active **`#1abc54`**) for circular Play orbs, active track titles, equalizer bars, and primary playback CTAs, paired strictly with `#000000` ink (`11.5:1` AAA). Classic `#1db954` is retained only as `--spt-green-legacy` for historical brand reference.

---

## 2. Exact Surface, Wash & WCAG Contrast Token Ladder

Every hex value below matches `tokens.css` 1:1:

| Role Token                     | Dark Mode (Official Default) | Light Mode (Extrapolated) | Usage & Verified Contrast                          |
| :----------------------------- | :--------------------------- | :------------------------ | :------------------------------------------------- |
| `--spt-bg`                     | `#121212`                    | `#f6f6f6`                 | Primary Web Player canvas & main scroll stage      |
| `--spt-bg-shell`               | `#080808`                    | `#eaeaea`                 | Outer frame shell & transport dock gutter          |
| `--spt-bg-surface`             | `#181818`                    | `#ffffff`                 | Playlist cards, Library panels, settings sections  |
| `--spt-bg-elevated`            | `#242424`                    | `#efefef`                 | Search inputs, mini-player tiles, active tabs      |
| `--spt-bg-highlight`           | `#282828`                    | `#e4e4e4`                 | Card hover state, selected tracklist highlight     |
| `--spt-ink`                    | `#ffffff`                    | `#121212`                 | Primary track/album titles (`18.7:1` AAA)          |
| `--spt-ink-secondary`          | `#dedede`                    | `#2e2e2e`                 | Secondary prose, liner notes (`12.6:1+` AAA)       |
| `--spt-ink-muted`              | `#b3b3b3`                    | `#565656`                 | Artist names, durations, metadata (`>= 6.4:1` AA+) |
| `--spt-green`                  | `#1ed760`                    | `#1ed760`                 | Official Encore Play orbs & primary green CTAs     |
| `--spt-green-hover` / `active` | `#3be477` / `#1abc54`        | `#3be477` / `#1abc54`     | Play orb & green button hover / active press       |
| `--spt-green-legacy`           | `#1db954`                    | `#1db954`                 | Legacy brand logo green (reference only)           |
| `--spt-on-green`               | `#000000`                    | `#000000`                 | Ink/glyph on `#1ed760` (`11.5:1` WCAG AAA)         |
| `--spt-green-text`             | `#1ed760` (`10.2:1` dark)    | `#0a662b` (`6.7:1` light) | Active track title & equalizer bars                |
| `--spt-pill-active-bg`         | `#ffffff` (`#121212` ink)    | `#121212` (`#ffffff` ink) | Selected category filter chip (`18.7:1` AAA)       |

---

## 3. Typography & CJK Mixed-Script Hierarchy

In May 2024 Spotify replaced `Circular` with its bespoke variable typeface **`Spotify Mix`** (designed with Dinamo), split into `SpotifyMixUITitle` and `SpotifyMixUI`:

- **Display Stack (`--spt-font-display`)**: `"Plus Jakarta Sans", "DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` — bold geometric-humanist warmth (`700–800`, `-0.03em` tracking).
- **UI Body Stack (`--spt-font-sans`)**: `"DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — clean optical openness for `14px` track titles and `12.5px` artist subtitles.
- **Tabular Timecodes (`--spt-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` on every duration (`03:48`), scrubber readout, and BPM.
- **CJK Rule**: Modern geometric sans (`PingFang SC` / `Noto Sans SC`), strictly zero Songti.

---

## 4. Geometry, Acoustic Iconography & Boundary States

- **Three Distinct Radii Roles**: `6px–8px` square-shouldered album covers inside `8px–12px` cards; `9999px` full pill filters/CTAs; `50%` pure circular Play orbs (`40px` / `48px` / `56px`) filled with `#1ed760` and `#000000` solid Play/Pause triangles.
- **Required Boundary States**:
  - **Loading**: `<SpotifySpinner>`, `<SpotifySkeleton>`, and `<SpotifyButton loading>` (`aria-busy`, spinner inline, disabled click) for device handoff, track buffering, and account switch.
  - **Form Error**: Account switch modal validates email & password with `aria-invalid`, `aria-describedby`, and `role="alert"` in `--spt-coral`.
  - **Keyboard Focus**: All Play orbs, pill filters, switches, buttons, and modal inputs carry `2px` `--spt-green` `focus-visible` outlines.

---

## 5. Encore Micro-Motion System

| Token              | Value                                  | Role                                                                          |
| :----------------- | :------------------------------------- | :---------------------------------------------------------------------------- |
| `--spt-dur-press`  | `100ms cubic-bezier(0.3, 0, 0, 1)`     | Tactile `scale(0.96)` press feedback on Play orbs & pills                     |
| `--spt-dur-fast`   | `160ms cubic-bezier(0.2, 0, 0, 1)`     | Pill filter toggles, heart saves, toolbar hover transitions                   |
| `--spt-dur-orb`    | `200ms cubic-bezier(0.3, 0, 0, 1)`     | Card Play orb hover-rise (`translateY(8px) → 0`) and `scale(1.05)` hover lift |
| `--spt-dur-wash`   | `420ms cubic-bezier(0.22, 1, 0.36, 1)` | Dynamic Album-Color Hero Wash transition when switching playlists             |
| **Equalizer Bars** | `620ms–840ms ease-in-out infinite`     | Three staggered `.spt-eq-bar-*` columns pulsing on the active track row       |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** place `#ffffff` text or white icons on `#1ed760` Encore Green (`1.85:1` fails WCAG AA) — always use `#000000` (`--spt-on-green`, `11.5:1` AAA).
- **DO NOT** use `#1ed760` as raw text on white `#ffffff` Light Mode surfaces — use `--spt-green-text` (`#0a662b`, `6.7:1` AA+).
- **DO NOT** default Play orbs back to legacy `#1db954` — current Encore Web Player uses `#1ed760` (hover `#3be477`, active `#1abc54`).
- **DO NOT** mix authenticated settings panels side-by-side with unauthenticated login forms; keep account switching inside an explicit modal triggered from the logged-in account card.
- **DO NOT** include proprietary Spotify logos, Spotify Mix binaries, or copyrighted album cover photography.
