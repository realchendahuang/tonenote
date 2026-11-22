# DESIGN.md — Spotify Encore Audio Design System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`open.spotify.com`** and **Spotify.Design**: dark-first `#121212` / `#181818` / `#282828` charcoal surfaces, dynamic album-color hero washes, rationed `#1db954` circular Play orbs (`#000000` ink for WCAG AAA), geometric display typography (`Plus Jakarta Sans` / `DM Sans` + `Noto Sans SC`), and `200ms` Encore hover-rise motion.

---

## 1. Design Philosophy: Content-First Dark Acoustic Stage

Spotify's Encore architecture treats the UI shell like a darkened concert hall or listening room—every neutral surface recedes so cover artwork, artist portraits, and dynamic ambient color take center stage:

1. **Three-Step Charcoal Elevation (`#121212` → `#181818` → `#282828`)**: Live inspection of `open.spotify.com` confirms `rgb(18, 18, 18)` (`#121212`) as the foundational listening canvas, stepping up to `#181818` for resting playlist/album cards, `#1f1f1f`/`#242424` for toolbar wells, and `#282828` on card hover—communicating depth through calibrated lightness rather than heavy borders.
2. **Dynamic Album-Color Hero Washes**: Rather than locking every page to a monochrome slate, Spotify extracts the dominant hue from the active album or playlist and washes the upper 45% of the stage with a smooth downward gradient into `--spt-bg`. In ToneNote's spec, four curated atmospheric moods (**Emerald**, **Crimson**, **Indigo**, **Amber**) adapt seamlessly across Dark Mode (deep jewel gradients) and Light Mode (airy pastel tints) while guaranteeing >= `7:1` headline contrast.
3. **Rationed `#1db954` Spotify Green**: Signature green is strictly reserved for primary playback intent (circular Play orbs, active track indicator, active Shuffle/Repeat dots, progress bar hover fill, and verified switches). It NEVER floods entire cards or navigation bars.

---

## 2. Exact Surface, Wash & WCAG Contrast Token Ladder

| Role Token | Dark Mode (Default · Measured) | Light Mode (Crisp Accessible) | Usage & Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--spt-bg` | `#121212` | `#f6f6f6` | Primary Web Player canvas & main scroll stage |
| `--spt-bg-shell` | `#080808` | `#eaeaea` | Outer frame shell & transport dock gutter |
| `--spt-bg-surface` | `#181818` | `#ffffff` | Playlist cards, Library panels, settings sections |
| `--spt-bg-elevated` | `#242424` | `#efefef` | Search inputs, mini-player tiles, active tabs |
| `--spt-bg-highlight` | `#282828` | `#e4e4e4` | Card hover state, selected tracklist highlight |
| `--spt-ink` | `#ffffff` | `#121212` | Primary track/album titles (`18.7:1` AAA) |
| `--spt-ink-secondary` | `#dedede` | `#2e2e2e` | Secondary prose, liner notes (`12.6:1+` AAA) |
| `--spt-ink-muted` | `#b3b3b3` | `#565656` | Artist names, durations, metadata (`>= 6.4:1` AA+) |
| `--spt-green` / `hover` | `#1db954` / `#1ed760` | `#1db954` / `#19a34a` | Circular Play orbs & primary green pill CTAs |
| `--spt-on-green` | `#000000` | `#000000` | Ink/glyph on `#1db954` (`8.83:1` WCAG AAA) |
| `--spt-green-text` | `#1ed760` | `#0a662b` | Active track title & equalizer bars (`>= 5.24:1` AA+) |
| `--spt-pill-active-bg` | `#ffffff` (`#121212` ink) | `#121212` (`#ffffff` ink) | Selected category filter chip (`18.7:1` AAA) |
| **Dynamic Hero Washes** | Deep Emerald / Crimson / Indigo / Amber → `#121212` | Airy Pastel Emerald / Crimson / Indigo / Amber → `#f6f6f6` | Top stage ambient mood wash (`.spt-hero-wash`) |

---

## 3. Typography & CJK Mixed-Script Hierarchy

Live inspection of `open.spotify.com` shows `SpotifyMixUITitle` (`24px–72px`, weight `700–800`) for display titles and `SpotifyMixUI` (`13px–16px`, weight `400/600/700`) for track rows and pill navigation. Our clean-room open-source mapping preserves this exact voice:

- **Display Stack (`--spt-font-display`)**: `"Plus Jakarta Sans", "DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` — bold geometric warmth (`700–800`), tight tracking (`-0.03em`) on playlist hero titles and section headers.
- **UI Body Stack (`--spt-font-sans`)**: `"DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif` — clean optical openness for `14px` track titles and `12.5px` artist subtitles.
- **Tabular Timecodes (`--spt-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` on every track duration (`03:48`), scrubber readout, BPM, and play count so columns align vertically with zero shift.
- **CJK Rule**: Always render Chinese copy on modern geometric sans (`PingFang SC` / `Noto Sans SC`), strictly zero Songti.

---

## 4. Geometry, Acoustic Iconography & Play Orb Grammar

- **Three Distinct Radii Roles**:
  - **Cards & Track Rows (`6px–8px`)**: Crisp square-shouldered album covers (`6px`–`8px` radius) sit inside `8px`–`12px` media cards so album geometry stays authoritative.
  - **Pill Controls (`9999px`)**: Category filters (`All`, `Music`, `Podcasts`), search bars, and secondary CTA buttons use full capsules (`--spt-radius-pill`), matching live `open.spotify.com` `border-radius: 9999px`.
  - **Play Orbs & Artist Avatars (`50%`)**: Primary playback triggers are always pure circles (`40px`, `48px`, `56px`) filled with `#1db954` and centered `#000000` solid Play/Pause triangles.
- **Functional Icons (`lucide-react`, `1.75px` rounded stroke)**: Friendly, medium-weight acoustic strokes paired with solid filled active transport controls and the custom 3-bar `<SpotifyEqualizerBars>` indicator.

---

## 5. Encore Micro-Motion System

| Token | Value | Role |
| :--- | :--- | :--- |
| `--spt-dur-press` | `100ms cubic-bezier(0.3, 0, 0, 1)` | Tactile `scale(0.96)` press feedback on Play orbs & pills |
| `--spt-dur-fast` | `160ms cubic-bezier(0.2, 0, 0, 1)` | Pill filter toggles, heart saves, toolbar hover transitions |
| `--spt-dur-orb` | `200ms cubic-bezier(0.3, 0, 0, 1)` | Card Play orb hover-rise (`translateY(8px) → 0`, `opacity 0 → 1`) and `scale(1.05)` hover lift |
| `--spt-dur-wash` | `420ms cubic-bezier(0.22, 1, 0.36, 1)` | Dynamic Album-Color Hero Wash transition when switching playlists |
| **Equalizer Bars** | `620ms–840ms ease-in-out infinite` | Three staggered `.spt-eq-bar-*` columns pulsing on the active track row |

All animations and transitions collapse gracefully under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** place white `#ffffff` text or white icons on `#1db954` Spotify Green — white on `#1db954` measures `2.38:1` and fails WCAG AA. Always use `#000000` (`--spt-on-green`, `8.83:1` AAA).
- **DO NOT** use `#1db954` as raw text on white `#ffffff` Light Mode surfaces — use `--spt-green-text` (`#0a662b`, `>= 5.24:1` AA+).
- **DO NOT** turn every card neon green or add cyberpunk glow rings — Spotify is dark charcoal (`#121212`–`#282828`) first, with color emerging organically from album artwork washes.
- **DO NOT** include proprietary Spotify logos, trademarked wave-circle icons, or copyrighted album cover photography. Use clean-room geometric acoustic tiles (`<SpotifyAlbumArt>`).
- **DO NOT** omit `min-w-0` on grid columns or track titles — long bilingual track names must truncate cleanly with `0px` horizontal overflow at `390px` mobile width.
