# Mozilla Protocol Editorial & Open-Web — AI Coding Skill (`mozilla-protocol`)

Use this skill to build bold independent-web publications, civic manifestos, privacy-audit consoles, and editorial product portals grounded in **Mozilla Protocol's design language**: crisp `#ffffff` / `#f9f9fa` / `#ededf0` paper surfaces (dark `#1c1b22` / `#2b2a33`), expressive **Zilla Slab** slab-serif headlines with iconic black-highlight strips, electric **Protocol Violet** (`#7542e5`, `#b895ff` dark), **Firefox Coral** (`#ff4f5e`), **Open-Web Blue** (`#0060df`), and sharp `4px` hard-edged editorial cards.

---

## Step 1: Read the Token Map First

Always read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--moz-*` custom properties instead of raw hex values:

| Role                   | CSS Token (`tokens.css`)                                  | Light (`:root`)                           | Dark (`.dark`)                    |
| :--------------------- | :-------------------------------------------------------- | :---------------------------------------- | :-------------------------------- |
| Canvas / Subtle / Wash | `--moz-bg-canvas` / `--moz-bg-subtle` / `--moz-bg-wash`   | `#ffffff` / `#f9f9fa` / `#ededf0`         | `#1c1b22` / `#23222b` / `#2b2a33` |
| Editorial Card         | `--moz-bg-card` / `--moz-border-strong`                   | `#ffffff` / `#000000`                     | `#2b2a33` / `#8f8fa3`             |
| Protocol Violet        | `--moz-violet` / `--moz-violet-ink`                       | `#7542e5` / `#592acb`                     | `#9059ff` / `#b895ff`             |
| Firefox Coral          | `--moz-coral` / `--moz-coral-ink`                         | `#ff4f5e` / `#c50042`                     | `#ff6a75` / `#ff8a93`             |
| Open-Web Blue          | `--moz-blue` / `--moz-blue-ink`                           | `#0060df` / `#0060df`                     | `#45a1ff` / `#73b8ff`             |
| Black-Highlight Strip  | `--moz-highlight-bg` / `--moz-highlight-fg`               | `#000000` / `#ffffff`                     | `#f9f9fa` / `#1c1b22`             |
| Fonts                  | `--moz-font-slab` / `--moz-font-sans` / `--moz-font-mono` | `Zilla Slab` / `Inter` / `JetBrains Mono` | same                              |
| Sharp Geometry         | `--moz-radius-sm` / `--moz-shadow-hard`                   | `4px` / `4px 4px 0 0 #000000`             | `4px` / `4px 4px 0 0 #000000`     |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & patterns                                                                                                                                            |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zilla Slab highlight strips, triad buttons, 7-state fields | `primitives.tsx`                 | `<MozSlabStrip>`, `<MozButton variant="violet \| blue \| coral \| secondary \| ghost \| danger" loading>`, `<MozCard accent>`, `<MozTextField error>`, `<MozSwitch>` |
| Editorial manifesto hero & dispatch cards                  | `examples/landing.tsx`           | Bold Zilla Slab black-highlight headline, top-striped `4px` hard-edged dispatch cards, interactive Open-Web Charter browser                                          |
| Web-privacy shield audit dashboard                         | `examples/workspace.tsx`         | Domain privacy score gauge, filterable tracker/fingerprinter blocker table, SVG category bar chart, per-rule switches, empty-state recovery                          |
| Long-form investigative report & annotations               | `examples/content-or-chat.tsx`   | Zilla Slab editorial essay, black-highlight pull quotes, interactive policy footnote inspector, community charter endorsement                                        |
| Relay identity & Enhanced Tracking Protection settings     | `examples/auth-and-settings.tsx` | Validated email/relay form (`aria-invalid` + `role="alert"`), Standard/Strict/Custom shield tiers, DNS-over-HTTPS switches                                           |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Keyboard Focus (`--moz-border-focus`)**: Every button, card link, filter chip, input, and switch exposes a sharp `3px` Open-Web Blue focus ring (`--moz-shadow-focus`) via `.moz-focus-ring` or `.moz-input-ring`.
2. **Seven-State Boundary Coverage**: Buttons support default, hover, hard-pressed active (`translate(1px, 1px)`), focus-visible, `loading` (with `<MozSpinner>`), and `disabled`. Text inputs display inline validation via `.moz-input-error`, `aria-invalid="true"`, and `role="alert"`.
3. **Readable Dark Mode Triad**: Use `--moz-violet-ink` (`#b895ff`) for dark-mode purple links and labels, paired with dark charcoal `--moz-ink-on-violet` (`#121018`) on bright `--moz-violet` (`#9059ff`) filled buttons.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.moz-btn-motion`, `.moz-card-lift`, `.moz-shield-sweep`, and `.moz-strip-slide`.

---

## Step 4: Do / Don't Rules

- **DO** pair expressive `--moz-font-slab` (`Zilla Slab`) display headlines with crisp `--moz-highlight-bg` (`#000000` light / `#f9f9fa` dark) strips for signature Mozilla Protocol editorial authority.
- **DON'T** replace `Zilla Slab` with generic geometric sans across hero manifestos or round editorial cards into soft `24px` consumer bubbles.
- **DO** enforce sharp `4px` corners (`--moz-radius-sm`), `2px` crisp borders (`--moz-border-strong`), and deliberate `4px` hard offset shadows (`--moz-shadow-hard`).
- **DON'T** use heavy purple-pink blurred SaaS gradients or include Mozilla / Firefox fox trademarks.
