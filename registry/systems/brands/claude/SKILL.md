# Claude Editorial & Product System — AI Coding Skill (`claude`)

Use this skill to craft interfaces in the unmistakable **warm parchment, charcoal product, and calm humanist** aesthetic of Claude (`claude.com`, `anthropic.com`, `claude.ai`, and `platform.claude.com`).

---

## Step 0: Choose the Right Official Register First

Before writing code, match the user's brief to one of Anthropic's three live registers (all share the exact same warm neutral & pastel tokens in `tokens.css`):

| User Brief                                                   | Register to Use                                    | Default Polarity & Key Cue                                                                                                                                                                                                                                                   |
| :----------------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product marketing site, pricing, feature launch              | **Product Dark (`claude.com`)**                    | Deep charcoal `#141413` (`--claude-bg`) with `#1a1918` / `#262624` full-bleed bands, `500`-weight upright serif display, pastel stacked showcase cards, ultra-subtle sky halo on top pricing tier                                                                            |
| Research publication, company narrative, editorial essays    | **Editorial Parchment (`anthropic.com`)**          | Warm paper `#faf9f5`, `400`-weight serif display, `28px` pill header, `4px` sharp-corner editorial media, horizontal hairline metadata rows, dark `#141413` accordion footer                                                                                                 |
| AI chat, Claude Code agent workflow, project workspace, docs | **Agent & Reading Workspace (`claude.ai` / Docs)** | Light `#faf9f5` or App Dark `#262624` (add `.cld-surface-app-dark` to apply `--cld-bg-app-dark`) with recessed sidebar (`#f5f4ed` / `#1f1e1d`), `64ch` reading column, collapsible thinking/tool traces, split Artifact/Diff pane (`300`-weight serif H1 for developer docs) |

---

## Step 1: Verified Token Quick-Reference (`tokens.css`)

Read `DESIGN.md` and `tokens.css` in full, and always route colors/typography through these verified local variables:

| Role                    | CSS Token                                                           | Light Value                               | Dark Value (Marketing / App)                                   |
| :---------------------- | :------------------------------------------------------------------ | :---------------------------------------- | :------------------------------------------------------------- |
| Page Canvas             | `--claude-bg` / `--cld-bg-app-dark`                                 | `#faf9f5`                                 | `#141413` (`claude.com`) / `#262624` (`.cld-surface-app-dark`) |
| Recessed Sidebar / Card | `--claude-bg-recessed` / `--claude-bg-card`                         | `#f5f4ed`                                 | `#1a1918` / `#1f1e1d` (App: `#1f1e1d` / `#30302e`)             |
| Primary & Muted Ink     | `--claude-ink` / `--claude-ink-muted`                               | `#141413` / `#5e5d59`                     | `#faf9f5` / `#9c9a92`                                          |
| Hairline Border & Error | `--claude-border` / `--claude-error`                                | `#e8e6dc` / `#bf4d43`                     | `#30302e` / `#bf4d43`                                          |
| Primary & Clay CTAs     | `--claude-btn-primary-bg` / `--claude-btn-clay-bg`                  | `#141413` / `#c6613f`                     | `#faf9f5` / `#c6613f`                                          |
| Typography              | `--claude-font-serif` / `--claude-font-sans` / `--claude-font-mono` | `Newsreader` / `Inter` / `JetBrains Mono` | Same (CJK falls back to modern sans, never Songti)             |

---

## Step 2: Progressive Few-Shot Lookup

Open the matching reference `.tsx` file and follow its exact proportions, typography weights, border steps, and interaction states:

| When the user asks you to build...                                                                 | Read this reference file first   | Key patterns to adopt                                                                                                                                                                                                                               |
| :------------------------------------------------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reusable buttons, inputs, skeletons, switches, sliding tabs, icons, tool/thought traces, composers | `primitives.tsx`                 | `ClaudeButton` (`primary`/`stone`/`outline`/`clay` + `loading`), `ClaudeInput` (`error` + `aria-invalid`), `ClaudeSkeleton`, `ClaudeIcon` (`1.5px` stroke), `ClaudeSegmentedPill`, `ClaudeSwitch`, `ClaudeToolCallTrace`, `ClaudeThinkingAccordion` |
| Marketing site, product page, interactive workflow demo, pricing, footer                           | `examples/landing.tsx`           | Two-tier product header, upright `500`-weight serif hero, full-bleed band alternation, stacked solid-pastel workflow cards, 3-column hairline dispatch cards, 4-tier pricing with `TierGrowthMark` & subtle sky halo, dark accordion footer         |
| Agentic coding workspace, project sidebar, tool execution trace, Artifact/Diff viewer              | `examples/workspace.tsx`         | `.cld-surface-app-dark`, `Pinned / Scheduled / Recents` recessed sidebar, tinted agent prompt bubble, inline code pills, collapsible `ClaudeToolCallTrace`, patch review action bar, `Preview / Diff / Code` right split pane                       |
| AI chat, long-form reading stream, reasoning disclosure, prompt starter                            | `examples/content-or-chat.tsx`   | `.cld-surface-app-dark`, centered `64ch` prose measure, live reading voice switcher (`Serif` / `Sans`), smooth `0fr → 1fr` thinking disclosure, clean code block with copy state, empty-state starter prompts                                       |
| Login screen, onboarding, error validation, workspace preferences                                  | `examples/auth-and-settings.tsx` | 50/50 split auth layout with solid-oat architectural showcase frame, non-apologetic actionable form validation (`aria-invalid` + `role="alert"`), submitting `loading` feedback, official primary-ink & secondary-blue switches                     |

---

## Step 3: Component 7-State & Edge-Case Rules

1. **Default / Hover / Active**: Color shifts settle in `60ms` (`--claude-dur-fast`); buttons depress with `.claude-spring-press` (`120ms linear()` micro-spring, `scale(0.985) translateY(0.5px)`).
2. **Focus-Visible**: Every interactive element exposes a `2px` `--claude-focus` (`#c46849`) outline with `2px` offset.
3. **Disabled**: `opacity: 0.45`, `pointer-events: none`; empty composer send action drops to `--claude-bg-subtle`.
4. **Loading**: Pass `loading` to `ClaudeButton` (`aria-busy="true"` + calm inline spinner) and use `ClaudeSkeleton` (`.claude-skeleton` warm-stone `1800ms` breathe) for async content—never neon shimmers or `animate-ping`.
5. **Error**: Set `aria-invalid="true"`, border `var(--claude-error)`, and render a plain `role="alert"` hint stating what happened + how to fix without apologizing.

---

## Step 4: Concrete Do / Don't Patterns

```tsx
// DO: Tonal surface stepping, semantic variables, upright 500-weight serif, loading & error edge states
<div className="cld-surface-app-dark bg-[var(--claude-bg)] text-[var(--claude-ink)]">
  <h1 style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}>
    Work through complex systems clearly
  </h1>
  <ClaudeInput label="Work email" error={emailError} value={email} onChange={...} />
  <ClaudeButton variant="primary" loading={isSubmitting}>Continue with email</ClaudeButton>
</div>

// DON'T: Cold Tailwind slate, raw hexes, giant terracotta hero buttons, or fake italic emphasis
<div className="bg-slate-950 text-white">
  <h1 className="font-serif font-bold">Work with <em className="text-[#d97757]">magic</em></h1>
  <button className="bg-[#d97757] text-white shadow-2xl hover:-translate-y-1">Submit →</button>
</div>
```

---

## Step 5: Two-Pass Audit & Host Migration Checklist

1. **Pass 1 — Plan**: Pick the Register (`Product Dark`, `Editorial Parchment`, or `Agent Workspace` with `.cld-surface-app-dark`), define display-vs-body roles, and verify `60ch–68ch` prose width.
2. **Pass 2 — Subtraction & Anti-Slop**: Remove italicized headline accents, uppercase monospace eyebrow clutter, decorative `·` dividers, multi-stop gradients, scroll fade-ups, and `Sparkles` icon clichés.
3. **Host Migration**: Import `tokens.css` once at root, map host `bg-background`/`bg-card`/`border`/`primary` tokens to `--claude-bg`/`--claude-bg-card`/`--claude-border`/`--claude-btn-primary-bg`, keep existing routes/TypeScript contracts intact, and verify both Light and Dark modes (plus `prefers-reduced-motion`) before shipping.
