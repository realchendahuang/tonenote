# DESIGN.md — Kawaii Pastel Pop (`kawaii-pastel`)

> Clean-room Harajuku stationery & dopamine-candy design system rooted in **strawberry milk paper, lavender cream and mint soda sticker cards, chunky `2.5px` warm-cocoa outlines, soft `0 4px 0` jelly offset shadows, and twinkling 4-point sparkle stars** — crafted for bilingual (`zh` / `en`) mood journals, sticker clubs, pen-pal chats, and stationery apps under the fictional studio _MochiPop Studio_ (麻薯波普社).

---

## 1. Aesthetic Doctrine: Tactile Pastel Stationery × Jelly Pop

Kawaii Pastel Pop rejects cold enterprise minimalism and harsh pure-black brutalism in favor of **plump, friendly, touchable stationery**. Instead of `#000000` borders, every card, pill badge, and SVG sticker is drawn with a chunky `2.5px` **warm cocoa ink** (`#3b2236`), giving pastel surfaces rich chocolate-bar warmth and unmistakable comic clarity.

### Non-Negotiable Candy Laws

1. **Four-Flavor Pastel Card System**: Strawberry milk (`#fff5f8` canvas / `#ffe0ec` cards), lavender cream (`#f3e8ff`), mint soda (`#dbfae9`), and butter lemon (`#fef3c7`) work together like an organized Harajuku sticker sheet. In official Dark Mode, the palette transforms into **Dreamy Berry Twilight** (`#1d1424` / `#2a1d35`) with glowing cotton-candy pastel borders and deep berry-plum cards.
2. **Chunky `2.5px` Warm Cocoa Borders & `0 4px 0` Jelly Offset Shadows**: Cards (`.kwp-jelly`) and pill buttons (`.kwp-btn`) sit on solid vertical jelly shadows (`--kwp-shadow-jelly`) rather than diffuse blurred drop shadows. Pressing a button visibly squishes it downward (`translateY(2.5px)`) to `--kwp-shadow-jelly-press`.
3. **Bouncy Pill Badges & Sparkle Star SVGs**: Category tags, mood flavors, and habit counters live inside full pill silhouettes (`--kwp-radius-pill`) punctuated by crisp 4-point sparkle stars (`KwpSparkleSvg`) and custom chunky-outlined SVG stickers (`KwpStickerArt`).
4. **Polka-Dot & Stationery Grid Paper**: Subtle repeating polka-dot backdrops (`.kwp-root`) and fine graph stationery textures (`.kwp-grid-paper`) ground every journal spread without hurting copy legibility.

---

## 2. Dual-Mode Candy Color Architecture (WCAG AA+ Verified)

Both Strawberry Milk Light Mode and Dreamy Berry Twilight Dark Mode maintain **>= 4.5:1 WCAG AA contrast** across primary ink, muted metadata, primary CTAs, and validation alerts.

| Token               | Light Mode (Default — Strawberry Milk) | Dark Mode (Berry Twilight) | Stationery Role                          |
| :------------------ | :------------------------------------- | :------------------------- | :--------------------------------------- |
| `--kwp-bg`          | `#fff5f8` (Strawberry Milk)            | `#1d1424` (Berry Twilight) | Polka-dot canvas backdrop                |
| `--kwp-bg-surface`  | `#ffffff` (Marshmallow White)          | `#2a1d35` (Plum Cloud)     | Primary journal & composer cards         |
| `--kwp-bg-elevated` | `#fff9fb` (Whipped Cream)              | `#362544` (Velvet Berry)   | Nested sticker trays & sub-panels        |
| `--kwp-strawberry`  | `#ffe0ec` (Strawberry Cream)           | `#46233d` (Berry Jam)      | Sweet highlight & joy mood cards         |
| `--kwp-lavender`    | `#f3e8ff` (Lavender Cream)             | `#382552` (Twilight Lilac) | Cozy reflection & dream cards            |
| `--kwp-mint`        | `#dbfae9` (Mint Soda)                  | `#1d3c37` (Matcha Night)   | Calm focus & habit cards                 |
| `--kwp-lemon`       | `#fef3c7` (Butter Lemon)               | `#43341d` (Honey Custard)  | Sunny notes & daily tips                 |
| `--kwp-ink`         | `#3b2236` (Warm Cocoa)                 | `#fff2f8` (Whipped Pink)   | Primary headlines & labels (> 12.1:1)    |
| `--kwp-ink-muted`   | `#704d6a` (Plum Cocoa)                 | `#c9a8c4` (Sugar Lilac)    | Dates, tags & form hints (> 5.4:1)       |
| `--kwp-border`      | `#3b2236` (Cocoa Outline)              | `#d9a7ce` (Cotton Border)  | Chunky `2.5px` structural outlines       |
| `--kwp-pink-fill`   | `#c92668` (Berry Syrup)                | `#ff8fbc` (Cotton Pink)    | Primary jelly CTA fill (`--kwp-on-pink`) |
| `--kwp-pink-text`   | `#a91c57` (Jam Berry)                  | `#ffaad0` (Glow Pink)      | AA-calibrated berry accent copy          |
| `--kwp-error`       | `#d9264e` (Cherry Alert)               | `#ff6b8b` (Neon Cherry)    | Form error borders & icons               |

---

## 3. Typography Stack: Plump Candy Rounded × Friendly CJK

- **Display Rounded (`--kwp-font-display`)**: `"Fredoka", "Nunito", "PingFang SC", "Noto Sans SC", sans-serif` — soft rounded terminals deliver authentic kawaii packaging charm for headlines, sticker pack titles, and club wordmarks.
- **UI Stationery Sans (`--kwp-font-ui`)**: `"Nunito", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — open, warm, rounded counters keep long bilingual diary entries and pen-pal messages effortless to read.
- **Sticker Stamp Mono (`--kwp-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` — provides crisp tabular codes for pack numbers (`#080`), mood streaks, timestamps, and club passport IDs.

---

## 4. `2.2px` Gel-Pen Iconography & Clean-Room SVG Sticker Sheet

- **Icon Calibration (`KwpIcon`)**: `lucide-react` rendered at `2.2px` stroke width (`2.3px` at `14px`, `2.2px` at `16px`, `2.1px` at `18px`, `2.0px` at `22px`) to match chunky gel-pen outlines on pastel cards.
- **Original SVG Stickers (`KwpStickerArt`)**: Eight hand-crafted vector stickers (_Strawberry_, _Mochi_, _Sparkle Star_, _Fluffy Cloud_, _Candy Ribbon_, _Boba Cup_, _Melon Slice_, _Sleepy Moon_) drawn with bold cocoa strokes so users can stamp real visual charm onto journal entries and greeting cards with zero external images.

---

## 5. Jelly Spring Motion & Anti-Slop Redlines

| Token              | Value                                     | Stationery Purpose                            |
| :----------------- | :---------------------------------------- | :-------------------------------------------- |
| `--kwp-dur-press`  | `140ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Tactile jelly button squish & pill hover lift |
| `--kwp-dur-pop`    | `240ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Sticker stamp scale pop (`0.84 -> 1.06 -> 1`) |
| `--kwp-dur-settle` | `360ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Mood card filter reveal & passport switch     |

- **Anti-Slop Redlines**: Never place low-contrast pastel pink text directly on `#fff5f8` (always use `--kwp-pink-text` or `--kwp-ink`), never swap chunky `2.5px` borders and `0 4px 0` jelly offsets for blurry generic Tailwind shadows, never reference copyrighted character franchises, and put `min-w-0` on every grid/flex child so `390px` viewports never scroll horizontally.
