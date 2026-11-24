# Spotify Encore Audio System — Executable AI Skill (`spotify`)

Use this skill when building music players, podcast studios, media libraries, audio equalizers, or dark-first entertainment interfaces grounded in **Spotify's Encore Design System** (`open.spotify.com` & `developer.spotify.com/documentation/design`).

---

## 1. Polarity & Provenance Rule First

- **Default to Dark Mode (`.dark`)**: Spotify's consumer Web/Desktop/Mobile apps are **dark-only** (`#121212` → `#181818` → `#282828`).
- **Light Mode (`:root`) is an extrapolated accessibility extension**: Only activate when the host app requires Light Mode; always rely on `--spt-green-text` (`#0a662b`) for readable green text on light surfaces.

---

## 2. Verified Token Cheat-Sheet (`tokens.css`)

All custom properties below exist verbatim in `tokens.css`:

| Category           | Exact Variable Names                                                                                            | Official Dark (`.dark`)                               | Extrapolated Light (`:root`)                          |
| :----------------- | :-------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------- | :---------------------------------------------------- |
| **Charcoal Stage** | `--spt-bg`, `--spt-bg-shell`, `--spt-bg-surface`, `--spt-bg-elevated`, `--spt-bg-highlight`                     | `#121212`, `#080808`, `#181818`, `#242424`, `#282828` | `#f6f6f6`, `#eaeaea`, `#ffffff`, `#efefef`, `#e4e4e4` |
| **Ink**            | `--spt-ink`, `--spt-ink-secondary`, `--spt-ink-muted`, `--spt-ink-subtle`                                       | `#ffffff`, `#dedede`, `#b3b3b3`, `#9e9e9e`            | `#121212`, `#2e2e2e`, `#565656`, `#646464`            |
| **Encore Green**   | `--spt-green`, `--spt-green-hover`, `--spt-green-active`, `--spt-on-green`, `--spt-green-text`                  | `#1ed760`, `#3be477`, `#1abc54`, `#000000`, `#1ed760` | `#1ed760`, `#3be477`, `#1abc54`, `#000000`, `#0a662b` |
| **Pill Filters**   | `--spt-pill-bg`, `--spt-pill-fg`, `--spt-pill-active-bg`, `--spt-pill-active-fg`                                | `#2a2a2a`, `#ffffff`, `#ffffff`, `#121212`            | `#e5e5e5`, `#121212`, `#121212`, `#ffffff`            |
| **Hero Washes**    | `--spt-wash-emerald`, `--spt-wash-crimson`, `--spt-wash-indigo`, `--spt-wash-amber`                             | Deep jewel gradient → `#121212`                       | Pastel tint gradient → `#f6f6f6`                      |
| **Typography**     | `--spt-font-display` (`Plus Jakarta Sans`), `--spt-font-sans` (`DM Sans`), `--spt-font-mono` (`JetBrains Mono`) | Maps 2024 `Spotify Mix` + tabular timecodes           | Same stacks across modes                              |

---

## 3. Core Primitives & Required Boundary States (`primitives.tsx`)

| Primitive                                                 | Props / Variants                                                                                       | Mandatory Boundary States                                                                                                |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| `SpotifyPlayOrb`                                          | `playing`, `size="sm" \| "md" \| "lg"`, `elevated`                                                     | `#1ed760` fill + `#000000` glyph, `scale(1.05)` + `#3be477` hover, `scale(0.96)` + `#1abc54` press, `focus-visible` ring |
| `SpotifyButton`                                           | `variant="green" \| "chalk" \| "surface" \| "ghost"`, `size="xs" \| "sm" \| "md"`, `loading?: boolean` | Full `9999px` pill, `hover` tint, `disabled` `opacity-45`, `loading` spinner + `aria-busy`, `focus-visible` ring         |
| `SpotifySpinner` / `SpotifySkeleton`                      | `size="xs" \| "sm" \| "md"` / layout classes                                                           | Reduced-motion safe buffering & device-transfer loaders                                                                  |
| `SpotifyEqualizerBars`                                    | `playing`, `color`                                                                                     | 3-bar active track indicator in `--spt-green-text`                                                                       |
| `SpotifyPillFilter` / `SpotifyScrubber` / `SpotifySwitch` | `role="tablist"`, `aria-label`, `role="switch"`                                                        | Keyboard accessible, smooth hover highlight, zero jitter                                                                 |

### Progressive Reference Lookup

- `examples/landing.tsx` — Dynamic album-wash stage, pill filters, quick-pick tiles, synced mini transport.
- `examples/workspace.tsx` — Library rail, playlist header wash, dense tracklist with equalizer bars, persistent scrubber.
- `examples/content-or-chat.tsx` — Full-bleed synced lyrics stage + collaborative Jam queue voting.
- `examples/auth-and-settings.tsx` — Authenticated Audio Quality, 5-band EQ, Spotify Connect device handoff, and on-demand Switch Account modal with form validation.

---

## 4. Brand-Specific Do / Don't Anti-Patterns

- **DO** use current Encore `#1ed760` (`--spt-green`) with `#000000` (`--spt-on-green`, `11.5:1` AAA) on Play orbs and green pill buttons.
- **DON'T** put `#ffffff` text on `#1ed760` (`1.85:1` fails AA) or revert Play orbs to legacy `#1db954`.
- **DO** let dynamic album washes (`.spt-hero-wash`) supply ambient color over calm `#121212`/`#181818` surfaces.
- **DON'T** place unauthenticated login forms side-by-side with logged-in audio settings — trigger account switching via a modal dialog.
- **DO** validate email/password inputs inline (`aria-invalid` + `role="alert"` in `--spt-coral`) before confirming sign-in.

---

## 5. Host-App Integration Checklist

1. Import `tokens.css` and load `Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json` `fontImportUrls`.
2. Wrap the player in `.spt-root` + `.dark` for authentic Encore presentation; apply `.spt-tabular` to all track durations and bitrates.
3. Put `min-w-0` and `truncate` on track titles and artist subtitles so dense tracklists never horizontally overflow on `390px` viewports.
4. Keep icons calibrated at `1.75px` via `<SpotifyIcon>`, and never embed proprietary Spotify logos or copyrighted cover art.
