# Claude Editorial & Product System — AI Coding Skill (`claude`)

Use this skill to craft interfaces in the unmistakable **warm parchment, charcoal product, and calm humanist** aesthetic of Claude (`claude.com`, `anthropic.com`, `claude.ai`, and `platform.claude.com`).

---

## Step 0: Choose the Right Official Register First

Before writing code, match the user's brief to one of Anthropic's three live registers (all share the exact same warm neutral & pastel tokens in `tokens.css`):

| User Brief | Register to Use | Default Polarity & Key Cue |
| :--- | :--- | :--- |
| Product marketing site, pricing, feature launch | **Product Dark (`claude.com`)** | Deep charcoal `#141413` with `#1a1918` / `#262624` full-bleed bands, `500`-weight upright serif display, pastel stacked showcase cards, ultra-subtle sky halo on top pricing tier |
| Research publication, company narrative, editorial essays | **Editorial Parchment (`anthropic.com`)** | Warm paper `#faf9f5`, `400`-weight serif display, `28px` pill header, `4px` sharp-corner editorial media, horizontal hairline metadata rows, dark `#141413` accordion footer |
| AI chat, Claude Code agent workflow, project workspace, docs | **Agent & Reading Workspace (`claude.ai` / Docs)** | Light `#faf9f5` or Dark `#141413` with recessed sidebar (`#f5f4ed` / `#1a1918`), `64ch` reading column, collapsible thinking/tool traces, split Artifact/Diff pane (`300`-weight serif H1 for developer docs) |

---

## Step 1: Read the Design Foundation (Mandatory)

Read both files in full before writing UI code:
1. `DESIGN.md` — Tri-register rules, exact 21-step warm gray scale, light/dark inverse pastel pairs, WCAG component states, Motion Choreography, 1.5px Iconography & 1.35px Editorial Line Art rules, UX copy standards, and Anti-Slop redlines.
2. `tokens.css` — All semantic CSS variables (`--claude-*`), 15-step fluid type scale, 18-step spacing tokens, icon scale/stroke tokens, 9 easing curves, `linear()` spring physics, signature motion utilities (`claude-spring-press`, `claude-accordion-panel`, `claude-tab-indicator`, `claude-thinking-pulse`, `claude-stream-line`, `claude-toast-enter`), and `.dark` overrides.

---

## Step 2: Progressive Few-Shot Lookup (Read Only What Matches Your Task)

Open the matching reference `.tsx` file and follow its exact proportions, typography weights, border steps, and interaction states:

| When the user asks you to build... | Read this reference file first | Key patterns to adopt |
| :--- | :--- | :--- |
| Reusable buttons, switches, sliding tabs, icons, editorial glyphs, motion lab, tool/thought traces, composers | `primitives.tsx` | High-contrast ink/paper primary CTAs (`480`/`500` weight), WCAG `#c6613f` clay send button, `ClaudeIcon` (`1.5px` stroke), `ClaudeEditorialGlyph` (`1.35px` single-stroke spot art), sliding `ClaudeSegmentedPill`, spring `ClaudeSwitch`, `ClaudeToolCallTrace`, `ClaudeThinkingAccordion` with `WarmRayMark` |
| Marketing site, product page, interactive workflow demo, pricing, footer | `examples/landing.tsx` | Two-tier product header, upright `500`-weight serif hero, full-bleed band alternation, stacked solid-pastel workflow cards with `0.5px` floating composer, 3-column hairline dispatch cards, 4-tier pricing with `TierGrowthMark` & subtle sky halo, dark accordion footer |
| Agentic coding workspace, project sidebar, tool execution trace, Artifact/Diff viewer | `examples/workspace.tsx` | `Pinned / Scheduled / Recents` recessed sidebar, tinted agent prompt bubble, inline code pills, collapsible `ClaudeToolCallTrace`, patch review action bar, `Preview / Diff / Code` right split pane |
| AI chat, long-form reading stream, reasoning disclosure, prompt starter | `examples/content-or-chat.tsx` | Centered `64ch` prose measure, live reading voice switcher (`Editorial Serif` / `Clean Sans`), smooth `0fr → 1fr` thinking disclosure, clean code block with copy state, empty-state starter prompts |
| Login screen, onboarding, error validation, workspace preferences | `examples/auth-and-settings.tsx` | 50/50 split auth layout with solid-oat architectural showcase frame (zero multi-color gradients), non-apologetic actionable form validation, official primary-ink & secondary-blue switches, live typography specimen |

---

## Step 3: Two-Pass Design & Self-Critique Workflow

Adopted from Anthropic's open-source `frontend-design` and `knowledge-work-plugins/design` methodology—never jump blindly into generic markup:

1. **Pass 1 — Compact Design Plan**:
   - Declare your chosen Register (`Product Dark`, `Editorial Parchment`, or `Workspace`), the 4–6 semantic tokens doing the heavy lifting, your display-vs-body typography roles, and a quick layout structure (alignment + band rhythm).
2. **Pass 2 — Anti-Slop Audit (Before & After Coding)**:
   - Strip out any **italicized accent word inside a headline**, tracked-out `ALL-CAPS` monospace eyebrows, decorative `A · B · C` middle-dot strings, non-sequential `01 / 02 / 03` badges, blanket `→` button suffixes, or multi-stop gradient cards.
   - Apply the **subtraction check**: inspect the rendered screen (or screenshot if browser tools are available) and remove at least one unnecessary border, badge, or decoration.
3. **Pass 3 — State & Copy Completeness**:
   - Verify keyboard `:focus-visible`, `prefers-reduced-motion`, mobile (`390px`) stacking, empty/loading/error states, and active-voice sentence-case UX copy (errors explain what happened + how to fix, without apologizing).

---

## Step 4: Non-Negotiable Execution Rules

1. **Never use cold Tailwind `slate-*` / `zinc-*` grays or sterile `#ffffff` / `#000000` main canvases.** Always ground layouts in `--claude-bg` (`#faf9f5` light / `#141413` dark).
2. **Never turn primary CTAs neon orange.** Primary CTAs are crisp near-black `#141413` (light) or warm alabaster `#faf9f5` (dark). Reserve clay (`#c6613f` for buttons with text, `#d97757` for icons/focus markers) strictly for active send controls and focused moments.
3. **Match serif weight to register (`500` product display, `400` editorial, `300` docs).** Never use `font-weight: 700` on serif display headlines.
4. **Use tonal surface stepping and `1px` warm borders over heavy shadows.** Reserve shadows for floating composers and elevated dialogs.
5. **Respect official control colors:** use `--claude-switch-primary-on` (ink) or `--claude-switch-secondary-on` (`#2c84db`) for toggle switches, and keep dark-mode inputs recessed (`#000000` or `#141413`).
6. **Enforce 1.5px Iconography & Calm Motion:** set `lucide-react` UI icons to `strokeWidth={1.5}` (`1.65` at `14px`) via `ClaudeIcon`, pair solid pastel blocks with `1.35px` single-stroke glyphs instead of gradient icon tiles or `Sparkles` clichés, and animate user-triggered state transitions only (never scroll fade-ups or bouncy hover cards).
7. **Adapt cleanly to the user's stack.** Preserve existing routes, state, and TypeScript contracts; translate tokens and hierarchy faithfully without copying proprietary trademarks or closed fonts.
