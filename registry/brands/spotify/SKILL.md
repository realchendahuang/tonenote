# Spotify Encore Audio Stage — AI Coding Skill (`spotify`)

Use this skill when building music streaming apps, podcast studios, media libraries, audio players, or dark-first entertainment interfaces grounded in **Spotify's Encore Design System** (`#121212` / `#181818` / `#282828` dark charcoal surfaces, `#1db954` circular Play orbs with `#000000` ink, dynamic album-color hero washes, pill filters, and dense tracklists).

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Three-step charcoal surface ladder, Dynamic Album-Color Hero Wash gradients (Emerald / Crimson / Indigo / Amber), WCAG AAA `#000000` ink on `#1db954` Play orb rules, geometric display typography, and Anti-Slop redlines.
2. `tokens.css` — All `--spt-*` Dark + accessible Light tokens (`:root` + `.dark` with `color-scheme: dark`), `.spt-play-orb`, `.spt-media-card`, `.spt-track-row`, `.spt-hero-wash`, and `@keyframes spt-eq-bounce-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Charcoal ladder, circular `#1db954` Play orbs, pill filters, animated equalizer, scrubber, 200ms motion lab | `primitives.tsx` | `<SpotifyPlayOrb>`, `<SpotifyButton>`, `<SpotifyPillFilter>`, `<SpotifyEqualizerBars>`, `<SpotifyAlbumArt>`, `<SpotifyScrubber>`, `<SpotifySwitch>`, Dynamic Wash Switcher & Encore Motion Lab |
| Home discovery stage with shifting album-color washes, quick-access grid & mini transport | `examples/landing.tsx` | Interactive Emerald/Crimson/Indigo/Amber `.spt-hero-wash`, pill category filter bar, 2-row quick-pick cards with rising Play orbs, featured shelves, persistent bottom Now Playing strip |
| Full Web Player workspace with Library rail, dense tracklist & live scrubber | `examples/workspace.tsx` | Left Library sidebar with playlist switcher, dynamic-wash playlist header, `56px` `#1db954` Play orb, dense tracklist with `<SpotifyEqualizerBars>`, persistent bottom transport bar with seek & volume |
| Synced full-bleed lyrics view, artist liner notes & collaborative Jam queue | `examples/content-or-chat.tsx` | Full-bleed jewel-toned synced lyrics canvas (click any lyric line to seek), track switcher updating wash mood, liner notes metadata, interactive Jam queue upvoting |
| Audio quality, crossfade, 5-band EQ presets & charcoal pill sign-in | `examples/auth-and-settings.tsx` | Streaming bitrate / Lossless selector, crossfade scrubber (`0s–12s`), interactive 5-band EQ preset visualizer, clean pill-CTA account sign-in card |

---

## Step 3: Non-Negotiable Spotify Execution Rules

1. **Always pair `#1db954` Play orbs & green buttons with `#000000` ink (`--spt-on-green`)**: Never put white text on `#1db954` (fails WCAG AA at `2.38:1`). Black on `#1db954` achieves `8.12:1` AAA contrast, and Light Mode active green text MUST use `--spt-green-text` (`#0a662b`, `>= 5.24:1` on active/hover rows).
2. **Let charcoal recede so album color leads**: Keep 90%+ of chrome in `#121212` / `#181818` / `#282828` (Dark) or `#f6f6f6` / `#ffffff` (Light), applying saturated hue strictly through top `.spt-hero-wash` gradients and `#1db954` transport actions.
3. **Preserve pill vs. card geometry contrast**: Use `rounded-full` (`9999px`) on category filters and action pills, `50%` circles on Play orbs and artist avatars, and `8px` (`--spt-radius-md`) on album cards and track rows.
4. **Animate active playback with restraint**: Use the `200ms cubic-bezier(0.3, 0, 0, 1)` hover-rise on `.spt-card-orb` and 3-bar `.spt-eq-bar-*` equalizer pulse only on the active track—never bounce inactive rows.
5. **Maintain crisp Light Mode parity & clean-room assets**: Ensure every wash, card, and track row stays >= `4.5:1` in Light Mode with zero proprietary Spotify logos and zero Songti on CJK.
