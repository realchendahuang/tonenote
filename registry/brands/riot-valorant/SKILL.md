# Riot VALORANT Tactical HUD — AI Coding Skill (`riot-valorant`)

Use this skill to author sharp, high-contrast tactical esports HUDs, kinetic agent-select rosters, 5v5 match scoreboards, and competitive tournament consoles inspired by **VALORANT (`playvalorant.com`)**: stark tactical ivory (`#ECE8E1`) paired with deep tactical slate (`#0F1923` / `#182534`), **Kinetic Radiant Crimson** (`#C22032` Light AA / `#FF5C6C` Dark), **45° chamfered corners** (`.vlr-chamfer`), bold condensed uppercase Oswald headings, and crisp tabular scoreboard metrics.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before implementing UI. Consume `--vlr-*` CSS custom properties exclusively:

| Role                          | CSS Token (`tokens.css`)                                         | Light (`:root`)                   | Dark (`.dark`)                    |
| :---------------------------- | :--------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Ivory & Tactical Slate Ground | `--vlr-bg` / `--vlr-bg-subtle` / `--vlr-bg-muted`                | `#ece8e1` / `#e2ddd4` / `#ded9cf` | `#0f1923` / `#0a1118` / `#213245` |
| HUD Deck & Popover Plate      | `--vlr-bg-card` / `--vlr-bg-popover` / `--vlr-bg-hover`          | `#f7f5f0` / `#f7f5f0` / `#d4cec2` | `#182534` / `#1c2c3d` / `#2a3e54` |
| Radiant Crimson Primary       | `--vlr-primary` / `--vlr-primary-hover` / `--vlr-ink-on-primary` | `#c22032` / `#a31828` / `#ffffff` | `#ff5c6c` / `#ff7a87` / `#0f1923` |
| Defender Teal Secondary       | `--vlr-teal` / `--vlr-teal-hover` / `--vlr-ink-on-teal`          | `#0c6f69` / `#085954` / `#ffffff` | `#5ce1d6` / `#7eeae1` / `#071717` |
| Content Ink Ladder            | `--vlr-ink` / `--vlr-ink-secondary` / `--vlr-ink-muted`          | `#0f1923` / `#293847` / `#475563` | `#ece8e1` / `#cdd6df` / `#a8b6c4` |
| Blueprint Hairlines & Focus   | `--vlr-border` / `--vlr-border-strong` / `--vlr-ring`            | `#c9c3b8` / `#9fa6ad` / `#c22032` | `#2c3f54` / `#415973` / `#ff5c6c` |
| Tactical Status Ink           | `--vlr-amber-ink` / `--vlr-success-ink` / `--vlr-danger-ink`     | `#7b4600` / `#0c5e3e` / `#a51725` | `#fad47a` / `#7aeac0` / `#ff8591` |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                  | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                              |
| :------------------------------------------------ | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 45° chamfer buttons, agent cards, badges & inputs | `primitives.tsx`                 | `<ProtocolVMark>`, `<ValorantButton variant="crimson \| tactical \| teal \| outline \| ghost \| danger" loading>`, `<ValorantChamferCard>`, `<ValorantAgentCard>`, `<ValorantBadge>`, `<ValorantTabs>`, `<ValorantInput error>`, `<ValorantSwitch>`, `<ValorantAlert>` |
| Agent-select roster & seasonal briefing portal    | `examples/landing.tsx`           | Signature kinetic portal with 5 clean-room operatives (`KESTREL`, `VEIL`, `BASTION`, `PULSE`, `RIFT`), live Lock-In state toggle, 4-slot ability kit inspector, and tournament schedule strip                                                                          |
| 5v5 competitive scoreboard & round economy HUD    | `examples/workspace.tsx`         | Attack/Defense/All team filter, sortable 5v5 ACS / K/D/A / HS% / Credits table (`overflow-x-auto`), 13-round timeline strip, and active buy-phase loadout inspector                                                                                                    |
| Act balance patch notes & 5-stack squad comms     | `examples/content-or-chat.tsx`   | Tabbed Act patch briefing (Operatives / Weapons / Maps) paired with live squad callout chat and quick tactical tag composer (`[ECO]`, `[FORCE]`, `[ROTATE B]`)                                                                                                         |
| Competitor ID auth & live crosshair HUD studio    | `examples/auth-and-settings.tsx` | Validated `NAME#0000` Tag ID + 2FA login (`aria-invalid`, `role="alert"`) paired with an interactive SVG crosshair studio (line length, center dot, color) and regional server ping routing table                                                                      |

---

## Step 3: Kinetic Angular HUD Discipline

1. **Zero Soft Pill Bloat — Commit to 45° Chamfers**: Express competitive precision with `.vlr-chamfer` (`12px` diagonal corner clip), `.vlr-chamfer-sm` (`8px` clip), crisp `0px`–`2px` radii, and hairline double borders. Never wrap esports cards in `rounded-2xl` pill geometry.
2. **Dual-Polarity Crimson Foreground Inversion**: Dark-mode Kinetic Radiant Crimson (`--vlr-primary` `#FF5C6C`) MUST carry dark tactical slate ink (`--vlr-ink-on-primary` `#0F1923` = `5.91:1` AA+), while Light-mode Crimson (`#C22032`) carries pure white (`#FFFFFF` = `5.92:1` AA+). Never hardcode `text-white` onto `--vlr-primary`.
3. **Condensed Uppercase Headlines + Tabular Scoreboard Columns**: Render operative codenames, Act headings, and LOCK IN buttons in `--vlr-font-display` (`Oswald`, uppercase, tight tracking), and lock all ACS, K/D/A, HS%, ping, and credit figures inside `--vlr-font-mono` with `.vlr-tabular`.
4. **Attack Crimson vs Defender Teal Semantics**: Use `--vlr-primary` for Attacker / Lock-In / Spike urgency and `--vlr-teal` (`#5CE1D6` D / `#0C6F69` L) for Defender / Shield / Ready states, keeping team identification instantaneous.

---

## Step 4: Do / Don't Anti-Examples

- **DO** build 45° chamfered tactical CTAs and uppercase roster headers via `--vlr-*` tokens:
  ```tsx
  <ValorantChamferCard code="OP-01" title="KESTREL // DUELIST">
    <div className="flex flex-wrap items-center justify-between gap-2 p-4">
      <ValorantBadge tone="crimson">LOCKED IN</ValorantBadge>
      <ValorantButton variant="crimson" size="sm">
        LOCK OPERATIVE
      </ValorantButton>
    </div>
  </ValorantChamferCard>
  ```
- **DON'T** hardcode white text onto Dark Radiant Crimson or render unclipped rounded consumer cards:
  ```tsx
  {
    /* BAD: White text on #FF5C6C Dark Crimson drops to 3.04:1 FAIL */
  }
  <button className="rounded-full bg-[#ff5c6c] px-4 py-2 text-white">LOCK IN</button>;
  ```
- **DO** wrap every 5v5 scoreboard and server routing table in `overflow-x-auto` and apply `min-w-0` on flex/grid containers so `390px` viewports stay clean.
- **DON'T** include Riot Games logos, VALORANT trademarks, or copyrighted character names—use clean-room `<ProtocolVMark>` and fictional **APEX-5 Protocol** operatives.

---

## Step 5: Host Adoption Checklist

- Keep host routing, match telemetry APIs, and state management untouched while binding visual presentation strictly to `--vlr-*`.
- Load `Oswald`, `Barlow`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs.
- Verify both Dark (default `#0F1923`/`#182534`) and Light (`#ECE8E1`/`#F7F5F0`) polarities, confirm `--vlr-primary` ink flips cleanly (`#0F1923` D ↔ `#FFFFFF` L), verify 45° `.vlr-chamfer` corners clip cleanly without hiding focus rings on outer wrappers, and test `390px` horizontal safety.
