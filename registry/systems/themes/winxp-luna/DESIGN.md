# DESIGN.md — XP Luna Desktop (`winxp-luna`)

> Clean-room millennium desktop aesthetic movement rooted in **Windows XP Luna (2001)**, **Zune / Royale Noir dark editions**, and **`botoxparty/XP.css`** — engineered for bilingual (`zh` / `en`) nostalgic desktop shells, two-pane file explorers, tabbed property dialogs, and Y2K instant messengers under the clean-room identity **LunaDesk 2001** (露娜桌面 2001).

---

## 1. Aesthetic Doctrine: Glossy Cobalt Optimism & Tactile 3px Bevels

At the turn of the millennium, personal computing broke free from battleship-gray rectangular boxes into sun-drenched cobalt blue, rolling grassy green, and warm parchment beige. **XP Luna Desktop** captures that unmistakable optimism without sacrificing modern accessibility or responsive engineering.

### Non-Negotiable Luna Shell Laws

1. **Glossy Cobalt Titlebar (`--wxp-titlebar-bg`)**: Every primary window opens with an `8px` top-rounded titlebar filled by the signature four-stop cobalt gloss gradient (`linear-gradient(180deg, #0997ff 0%, #0053ee 12%, #0050ee 88%, #06f 100%)`), subtle top specular rim, bold white caption text with deep navy drop shadow (`--wxp-titlebar-shadow`), and tactile square caption buttons culminating in a glossy coral-red Close button (`--wxp-crimson`).
2. **Warm Beige Dialog Canvas (`#ece9d8`) & Pure White Content Wells (`#ffffff`)**: Dialog chrome rests on warm parchment beige (`--wxp-bg`), never sterile cool gray. Document lists, chat logs, and form fields sit recessed inside crisp white `--wxp-bg-sunken` containers framed by steel-blue borders (`--wxp-rule-strong`).
3. **3px Beveled Buttons with Warm Orange Hover Glow**: Push buttons reject flat minimalism in favor of `3px` corners (`--wxp-radius-btn`), subtle top-to-bottom highlights (`--wxp-btn-bg`), dark ocean borders (`--wxp-btn-border`), and the hallmark warm amber-orange inner hover ring (`--wxp-orange-glow`).
4. **Grassy Green Start Pill & Collapsible Explorer Task Panes**: The bottom glossy taskbar anchors a rounded grassy-green Start pill (`--wxp-start-bg`) on the left and a recessed sky-blue notification tray (`--wxp-tray-bg`) on the right. Inside file workspaces, a sky-to-periwinkle sidebar (`--wxp-pane-bg`) hosts collapsible accordion task cards (`--wxp-pane-card-bg`) with crisp gradient headers.
5. **Authentic Dark Mode (Royale Noir / Zune Charcoal)**: Switching to `.dark` never invents generic neon purple; it transitions faithfully to the beloved **Royale Noir / Zune** aesthetic — matte obsidian charcoal (`#1e1f24` / `#2b2d34`), glossy graphite titlebars, and glowing warm Zune orange (`#f59e0b`) accents on Start pills, active tabs, and Explorer card headers.

---

## 2. Dual-Era Color Architecture (Luna Light × Royale Noir Dark)

All ink, label, badge, and validation roles maintain **>= 4.5:1 WCAG AA contrast** across both themes.

| Token                 | Light Mode (Default — Luna Blue) | Dark Mode (Royale Noir / Zune)  | Desktop Role                                 |
| :-------------------- | :------------------------------- | :------------------------------ | :------------------------------------------- |
| `--wxp-bg`            | `#ece9d8` (Warm Dialog Beige)    | `#1e1f24` (Royale Charcoal)     | Dialog canvas & window interior              |
| `--wxp-bg-surface`    | `#f5f3e8` (Cream Toolbar)        | `#25272e` (Graphite Bar)        | Menu bars, status strips, sub-panels         |
| `--wxp-bg-elevated`   | `#ffffff` (Crisp Paper White)    | `#2b2d34` (Noir Elevated Panel) | Property sheets, file detail cards           |
| `--wxp-bg-sunken`     | `#ffffff` (Recessed Field)       | `#15161b` (Deep Input Well)     | File lists, inputs, chat transcripts         |
| `--wxp-ink`           | `#11141a` (System Ink)           | `#f3f4f6` (Crisp Silver White)  | Primary headings & dialog labels (> 13:1)    |
| `--wxp-ink-secondary` | `#2f3542` (Dialog Body)          | `#cfd4de` (Soft Steel White)    | Descriptions, chat logs, table values        |
| `--wxp-ink-muted`     | `#525968` (Status Gray)          | `#9aa2b4` (Muted Graphite)      | Hints, timestamps, status readouts (> 5.6:1) |
| `--wxp-cobalt`        | `#0053ee` (Luna Cobalt)          | `#4b8bff` (Electric Cobalt)     | Window borders, selected rows, icons         |
| `--wxp-cobalt-text`   | `#0044c2` (Deep Cobalt Ink)      | `#7fb0ff` (Sky Cobalt Ink)      | AA-calibrated links & active specs           |
| `--wxp-green`         | `#3c9a3c` (Start Meadow Green)   | `#4ade80` (Progress Emerald)    | Start pill & segmented progress blocks       |
| `--wxp-orange`        | `#e59700` (Luna Hover Amber)     | `#f59e0b` (Zune Warm Orange)    | Hover glow, focus ring, active tab stripe    |
| `--wxp-crimson`       | `#d63220` (Caption Coral Red)    | `#f87171` (Alert Coral)         | Close buttons & error input borders          |

---

## 3. Typography Stack: Millennium Humanist × Crisp System Mono

- **Window & Dialog Display (`--wxp-font-title`)**: `"IBM Plex Sans", "Trebuchet MS", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — honors the open, friendly counters of early-2000s window captions while keeping bilingual Simplified Chinese headings razor-sharp.
- **Desktop UI Sans (`--wxp-font-ui`)**: `"IBM Plex Sans", "Tahoma", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — engineered for dense property tabs, menu bars, and Explorer file tables.
- **Path & Tray Monospace (`--wxp-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — formats `C:\LunaDesk\` paths, `LUNA-*` serial keys, file sizes, and notification-tray timestamps cleanly.

---

## 4. `1.75px` Desktop Iconography & Clean-Room Meadow Artwork

- **Icon Calibration (`XpIcon`)**: `lucide-react` tuned to `1.75px` stroke width (`1.85px` at `14px`, `1.75px` at `16px–18px`, `1.6px` at `22px`) for sturdy bitmap-era readability on beveled toolbars and collapsible Explorer cards.
- **Clean-Room Visual Motifs**: `<XpFlagMark>` renders an original four-pane glossy prism window flag (strictly clean-room, zero Microsoft trademarks); `<XpBlissBackdrop>` renders a pure SVG rolling green meadow beneath bright cumulus sky (transitioning to a tranquil indigo-and-amber dusk hillside in `.dark`).

---

## 5. Tactile Window Motion & Anti-Slop Redlines

| Token              | Value                                   | Purpose                                                  |
| :----------------- | :-------------------------------------- | :------------------------------------------------------- |
| `--wxp-dur-press`  | `90ms cubic-bezier(0.2, 0.85, 0.3, 1)`  | 3px beveled button click detent & warm orange hover ring |
| `--wxp-dur-fold`   | `160ms cubic-bezier(0.2, 0.85, 0.3, 1)` | Explorer task-pane card collapse/expand & tab switch     |
| `--wxp-dur-window` | `240ms cubic-bezier(0.2, 0.85, 0.3, 1)` | Dialog reveal & Start menu popup (`wxp-window-pop`)      |

- **Anti-Slop Redlines**: Never replace warm beige `#ece9d8` with generic SaaS gray, never omit the 3px beveled border and warm orange hover glow on buttons, never place low-contrast raw orange text on beige (use `--wxp-orange-text`), never include proprietary OS logos, and always enforce `min-w-0` + `overflow-x-hidden` so every XP window and taskbar scales cleanly down to `390px`.
