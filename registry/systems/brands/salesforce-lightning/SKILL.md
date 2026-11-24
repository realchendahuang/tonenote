# Salesforce Lightning Enterprise CRM — AI Coding Skill (`salesforce-lightning`)

Use this skill to craft B2B CRM workspaces, Lightning Global Navigation Chrome (3×3 App Launcher waffle + `#0176d3` underline tabs), multi-object record pages, interlocking chevron sales pipeline Path Steppers, Split-View lists, and docked bottom Utility Bars grounded in **Salesforce Lightning Design System 2 (`salesforce-ux/design-system`, `BSD-3-Clause`)** — using open fonts and `lucide-react` icons (excluding `CC-BY-ND-4.0` SLDS icons and Salesforce Sans).

---

## Step 1: Verified Token Quick Reference (`tokens.css`)

| Role                       | CSS Token (`tokens.css`)                                                                                                       | Light (`:root`, Default)                                              | Dark (`.dark`)                                                        |
| :------------------------- | :----------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------------------------------------------- |
| Canvas / Sky Utility Wash  | `--lds-bg` / `--lds-bg-sky`                                                                                                    | `#f3f3f3` / `#eef4ff`                                                 | `#101721` / `#15253a`                                                 |
| Nav Chrome / Utility Bar   | `--lds-nav-bg` / `--lds-nav-active-bar` / `--lds-utility-bg`                                                                   | `#ffffff` / `#0176d3` / `#ffffff`                                     | `#141d2b` / `#4da8ff` / `#141d2b`                                     |
| Record Card / Alt Header   | `--lds-surface` / `--lds-surface-alt` / `--lds-chevron-pending`                                                                | `#ffffff` / `#f8f9fb` / `#eef4ff`                                     | `#182230` / `#1f2c3e` / `#1b2d45`                                     |
| Cloud Blue / On-Brand      | `--lds-brand` / `--lds-ink-on-brand`                                                                                           | `#0176d3` / `#ffffff`                                                 | `#4da8ff` / `#041527`                                                 |
| Brand Link / Midnight Navy | `--lds-brand-ink` / `--lds-brand-dark`                                                                                         | `#015ba3` / `#032d60`                                                 | `#8cc8ff` / `#0b1c33`                                                 |
| Completed Green / On-Green | `--lds-green` / `--lds-ink-on-green`                                                                                           | `#1c6e3b` / `#ffffff`                                                 | `#38c97a` / `#041c10`                                                 |
| Semantic Amber / Red Ink   | `--lds-amber-ink` / `--lds-red-ink`                                                                                            | `#824c00` / `#ba0517`                                                 | `#f7c264` / `#ff969c`                                                 |
| Multi-Object Entity Badges | `--lds-obj-account` / `--lds-obj-opportunity` / `--lds-obj-contact` / `--lds-obj-case` / `--lds-obj-lead` / `--lds-obj-report` | `#4b57cf` / `#a85800` / `#0d7a64` / `#ba0517` / `#14747c` / `#0b6b9c` | `#7684ff` / `#f2aa3a` / `#38c9a8` / `#ff7a84` / `#3dd4d8` / `#56bdf2` |
| Ink Hierarchy (1 / 2 / 3)  | `--lds-ink` / `--lds-ink-secondary` / `--lds-ink-muted`                                                                        | `#181818` / `#444444` / `#595959`                                     | `#edf2f7` / `#c0cddb` / `#a2b4c8`                                     |
| Borders                    | `--lds-border` / `--lds-border-subtle`                                                                                         | `#c9c9c9` / `#e0e0e0`                                                 | `#33465e` / `#27374b`                                                 |
| Motion                     | `--lds-dur-fast` (`120ms`), `--lds-dur-path` (`180ms`), `--lds-dur-panel` (`200ms`), `--lds-ease-standard`                     | `cubic-bezier(0.2, 0, 0, 1)`                                          | same                                                                  |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                      | Read first                       | Key primitives & patterns                                                                                                                                                               |
| :-------------------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lightning Chrome, Utility Bar, Chevron Path, Object Badges, Form Labs | `primitives.tsx`                 | `<LdsLightningHeader>`, `<LdsUtilityBar>`, `<LdsPathStepper>`, `<LdsObjectBadge object="account \| opportunity \| contact \| case \| lead \| report">`, `<LdsButton>`, `<LdsTextField>` |
| Revenue Cloud Sales Home, forecast curve & Sales Assistant            | `examples/landing.tsx`           | `LdsLightningHeader`, interactive SVG quarterly revenue vs quota chart, Sales Assistant deal nudges, Key Deals stage advance, today's tasks, docked `LdsUtilityBar`                     |
| Split-View opportunity list, Record Header, Chevron Path & sub-tabs   | `examples/workspace.tsx`         | Filterable Split-View queue + Quick Create, editable Record Highlights Panel, interlocking 5-stage `LdsPathStepper` with Guidance for Success, Related/Details/Quotes/Chatter tabs      |
| Account Chatter feed, Activity Timeline & buying committee            | `examples/content-or-chat.tsx`   | Account Highlights Header, Call/Email/Task/Chatter composer, filterable timeline with likes & inline replies, buying committee & escalated case sidebar                                 |
| Lightning Setup console, territory validation & object sharing matrix | `examples/auth-and-settings.tsx` | Quick Find Setup tree, validated territory & SLA form (`aria-invalid` + `role="alert"`), automation switches, interactive CRUD & OWD sharing matrix                                     |

---

## Step 3: 7-State Interactive & Accessibility Rules

1. **Keyboard Focus**: Bind `.lds-focus-ring` (`--lds-shadow-focus`) on Path chevron pills, buttons, nav tabs, split-list items, and switches; bind `.lds-input-shell` on text fields.
2. **Loading & Async Save**: Use `<LdsButton loading>` (`aria-busy="true"` + `<LdsSpinner />`) and `<LdsSkeleton>` for record refreshes.
3. **Inline Validation Errors**: Set `aria-invalid="true"`, `.lds-input-error`, and `role="alert"` copy in `--lds-red-ink`.
4. **Reduced Motion**: Collapse transitions and keyframes (`.lds-btn-motion`, `.lds-panel-in`, `.lds-spinner`, `.lds-skeleton`, `.lds-pulse`) under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Patterns

```tsx
// DO: Lightning Global Chrome + Multi-Object Highlights + Interlocking Chevron Path + Utility Bar
<LdsLightningHeader locale={locale} activeTab="opportunities" />
<LdsCard className="space-y-3 p-4">
  <div className="flex items-center gap-2.5">
    <LdsObjectBadge object="opportunity" size="lg" />
    <h2 className="text-base font-bold">Northstar FY27 Expansion</h2>
  </div>
  <LdsPathStepper
    stages={stages}
    activeIndex={stageIdx}
    onSelect={setStageIdx}
    onComplete={advance}
    completeLabel="Mark Stage as Complete"
  />
</LdsCard>
<LdsUtilityBar locale={locale} />

// DON'T: Never put white ink on dark sky blue or bundle CC-BY-ND-4.0 SLDS icons/Salesforce Sans
// BAD: <button className="bg-[#4da8ff] text-white">Mark Stage Complete</button>
```

- **DO** apply `--lds-font-mono` and `.lds-tabular` on ARR amounts, probabilities, opportunity IDs, and close dates.
- **DO** wrap related-list and object-permission tables in `overflow-x-auto` for mobile horizontal safety.

---

## Step 5: Host Adoption Checklist

- Load `Plus Jakarta Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` in `pack.json`.
- Verify both Light (`:root`) and Dark (`.dark`) polarities pass `>= 4.5:1` contrast with zero hardcoded hex leaks.
- Confirm 3×3 App Launcher waffle, Split-View selection, Chevron Path progression, Utility Bar trays, and form validation work smoothly.
