# LobeUI Matte Obsidian AI Studio — AI Coding Skill (`lobe-ui`)

Use this skill to craft multi-model AI chat workspaces, agent preset libraries, prompt playgrounds, and API key vaults inspired by **LobeUI / LobeHub**: matte obsidian `#000000` / `#0e0e0e` / `#161616` dark hierarchy (crisp `#ffffff` / `#f8f8f8` / `#f1f1f1` light), razor-thin `1px` translucent hairline borders, soft monochrome silver-white primary buttons, subtle ambient hero spotlight, collapsible parameter inspectors, token meters, and tool-call accordions.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring components. Consume these semantic CSS variables exclusively instead of hardcoded hex colors:

| Role                      | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                          | Light (`:root`)                   |
| :------------------------ | :------------------------------------------------------------------------------ | :----------------------------------------------- | :-------------------------------- |
| Root Canvas               | `--lbe-bg-canvas` / `--lbe-bg`                                                  | `#000000`                                        | `#ffffff`                         |
| Panel / Inspector Rail    | `--lbe-bg-panel`                                                                | `#0e0e0e`                                        | `#f8f8f8`                         |
| Card / Message Bubble     | `--lbe-bg-card`                                                                 | `#161616`                                        | `#ffffff`                         |
| Subtle Pill / Well        | `--lbe-bg-subtle`                                                               | `#1e1e1e`                                        | `#f1f1f1`                         |
| Code / Tool Payload       | `--lbe-bg-code`                                                                 | `#0b0b0b`                                        | `#f5f5f5`                         |
| Primary CTA Fill / Ink    | `--lbe-primary` / `--lbe-ink-on-primary`                                        | `#f5f5f5` / `#0a0a0a`                            | `#111111` / `#ffffff`             |
| Ink Hierarchy (1 / 2 / 3) | `--lbe-ink` / `--lbe-ink-secondary` / `--lbe-ink-muted`                         | `#f5f5f5` / `#b8b8b8` / `#949494`                | `#0a0a0a` / `#4a4a4a` / `#616161` |
| Hairline Borders          | `--lbe-border` / `--lbe-border-strong`                                          | `rgba(255,255,255,0.08)` / `0.16`                | `rgba(0,0,0,0.09)` / `0.18`       |
| Status Accents            | `--lbe-positive` / `--lbe-warning` / `--lbe-danger`                             | `#4ade80` / `#fbbf24` / `#f87171`                | `#15803d` / `#b45309` / `#dc2626` |
| Radii                     | `--lbe-radius-sm` / `--lbe-radius-md` / `--lbe-radius-lg` / `--lbe-radius-pill` | `8px` / `12px` / `16px` / `9999px`               | same                              |
| Typography                | `--lbe-font-display` / `--lbe-font-sans` / `--lbe-font-mono`                    | `Plus Jakarta Sans` / `Inter` / `JetBrains Mono` | same                              |
| Motion                    | `--lbe-dur-fast` (`140ms`), `--lbe-dur-panel` (`220ms`), `--lbe-ease-studio`    | `cubic-bezier(0.22, 1, 0.36, 1)`                 | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                    | Read first                       | Key primitives & interaction patterns                                                                                                                                                         |
| :------------------------------------------------------------------ | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monochrome controls, 7-state inputs, token meters & tool accordions | `primitives.tsx`                 | `<LobeButton variant="primary \| secondary \| ghost \| danger" loading>`, `<LobeTextField error>`, `<LobeTokenMeter>`, `<LobeToolAccordion>`, `<LobeBadge>`, `<LobeSwitch>`, `<LobeSkeleton>` |
| Ambient spotlight hero & live prompt preview                        | `examples/landing.tsx`           | `.lbe-ambient-hero` radial top glow, multi-model switcher tabs, live prompt preview dock, and latency telemetry cards                                                                         |
| Agent preset catalog with empty-state recovery                      | `examples/workspace.tsx`         | Filterable agent grid, search input with zero-result recovery CTA, pin toggles, and system prompt inspector drawer                                                                            |
| Multi-model chat with inspector & tool calls                        | `examples/content-or-chat.tsx`   | Collapsible model/temperature/top-p inspector, `<LobeTokenMeter>`, expandable `<LobeToolAccordion>` bubbles, and interactive composer                                                         |
| Provider API key vault & validated preferences                      | `examples/auth-and-settings.tsx` | Validated API key form (`aria-invalid` + `role="alert"`), reveal toggle, streaming/memory switches, and fallback router                                                                       |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, tab, accordion trigger, input, and switch MUST render a crisp focus halo via `.lbe-focus-ring` or `.lbe-input-shell` using `--lbe-border-focus` and `--lbe-shadow-focus`.
2. **Loading & Streaming**: Use `<LobeButton loading>` (embedded `<LobeSpinner>`) while dispatching prompts or verifying API keys, and `<LobeSkeleton>` for pending assistant frames.
3. **Inline Validation Errors**: Validate API keys, base URLs, and workspace identifiers before submission; bind `.lbe-input-error`, `aria-invalid="true"`, and a clear `role="alert"` message in `--lbe-danger-ink`.
4. **Disabled & Empty Recovery**: Visually soften disabled controls (`opacity-45 cursor-not-allowed`) and provide one-click filter reset buttons whenever search returns zero agents.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.lbe-btn-motion`, `.lbe-msg-enter`, `.lbe-cursor-blink`, `.lbe-spinner`, and `.lbe-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** use monochrome silver-white primary buttons and hairline-bordered obsidian cards:
  ```tsx
  <LobeCard surface="card" className="p-4">
    <LobeButton variant="primary">Run Agent</LobeButton>
  </LobeCard>
  ```
- **DON'T** slap heavy rainbow neon gradients or thick gray borders onto an obsidian AI studio:
  ```tsx
  {
    /* BAD: noisy off-brand gradient and weak contrast */
  }
  <button className="rounded-lg border-2 border-purple-500 bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white">
    Chat Now
  </button>;
  ```
- **DO** encapsulate tool calls inside `<LobeToolAccordion>` and format all token counts with `.lbe-tabular`.
- **DON'T** hardcode `#000000` or `#ffffff` hex values directly inside component markup—always bind `--lbe-*` variables so both `.dark` and `:root` stay balanced.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state stores, streaming transport, and TypeScript schemas.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json`.
- Keep all brand marks clean-room (`PrismChatMark` or the host's own brand mark — zero LobeHub trademark logos).
- Verify both Dark (`.dark`) and Light (`:root`) polarities, `390px` mobile stacking (`min-w-0` on grid/flex items), keyboard navigation, and inline form validation states before shipping.
