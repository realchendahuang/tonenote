# Salesforce Lightning Enterprise CRM — AI Coding Skill (`salesforce-lightning`)

Use this skill to craft B2B CRM workspaces, multi-object record pages, interactive sales pipeline Path Steppers, sky-blue utility bars, and split-view lists grounded in **Salesforce Lightning Design System (`salesforce-ux/design-system`, `BSD-3-Clause`)** — strictly clean-room with open fonts and `lucide-react` icons (excluding `CC-BY-ND-4.0` SLDS icons and Salesforce Sans).

---

## Step 1: Verified Token Quick Reference (`tokens.css`)

| Role                       | CSS Token (`tokens.css`)                                                               | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------- | :------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas / Sky Utility Wash  | `--lds-bg` / `--lds-bg-sky`                                                            | `#f3f3f3` / `#eef4ff`                         | `#101721` / `#15253a`                         |
| Record Card / Alt Header   | `--lds-surface` / `--lds-surface-alt`                                                  | `#ffffff` / `#f8f9fb`                         | `#182230` / `#1f2c3e`                         |
| Cloud Blue / On-Brand      | `--lds-brand` / `--lds-ink-on-brand`                                                   | `#0176d3` / `#ffffff`                         | `#4da8ff` / `#041527`                         |
| Brand Link / Midnight Navy | `--lds-brand-ink` / `--lds-brand-dark`                                                 | `#015ba3` / `#032d60`                         | `#8cc8ff` / `#0b1c33`                         |
| Completed Green / On-Green | `--lds-green` / `--lds-ink-on-green`                                                   | `#1c6e3b` / `#ffffff`                         | `#38c97a` / `#041c10`                         |
| Semantic Amber / Red Ink   | `--lds-amber-ink` / `--lds-red-ink`                                                    | `#824c00` / `#ba0517`                         | `#f7c264` / `#ff969c`                         |
| Multi-Object Entity Badges | `--lds-obj-account` / `--lds-obj-opportunity` / `--lds-obj-contact` / `--lds-obj-case` | `#4b57cf` / `#a85800` / `#0d7a64` / `#ba0517` | `#7684ff` / `#f2aa3a` / `#38c9a8` / `#ff7a84` |
| Ink Hierarchy (1 / 2 / 3)  | `--lds-ink` / `--lds-ink-secondary` / `--lds-ink-muted`                                | `#181818` / `#444444` / `#595959`             | `#edf2f7` / `#c0cddb` / `#a2b4c8`             |
| Borders                    | `--lds-border` / `--lds-border-subtle`                                                 | `#c9c9c9` / `#e0e0e0`                         | `#33465e` / `#27374b`                         |
| Motion                     | `--lds-dur-fast` (`120ms`), `--lds-dur-path` (`180ms`), `--lds-ease-standard`          | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                      |
| :-------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stage Path Stepper, Object Badges, Record Cards, 7-state fields | `primitives.tsx`                 | `<LdsPathStepper stages activeIndex onSelect onComplete>`, `<LdsObjectBadge object="account \| opportunity \| contact \| case">`, `<LdsButton variant="brand \| neutral \| outline \| destructive" loading>`, `<LdsCard>`, `<LdsBadge>`, `<LdsTextField error>`, `<LdsSwitch>` |
| Revenue Cloud overview & quarterly pipeline                     | `examples/landing.tsx`           | Sky-blue utility bar (`--lds-bg-sky`), interactive quarterly pipeline metrics, multi-object suite cards                                                                                                                                                                        |
| Split-View opportunity list, Record Header & Path Stepper       | `examples/workspace.tsx`         | Searchable left Split-View list, multi-object Record Header, interactive 5-stage `LdsPathStepper`, Highlights Panel & related contacts table                                                                                                                                   |
| Account activity timeline & call/email composer                 | `examples/content-or-chat.tsx`   | Multi-tab activity logger (Call / Email / Task), chronological vertical timeline with task check-off, stakeholder summary                                                                                                                                                      |
| Territory rule validation & object permission matrix            | `examples/auth-and-settings.tsx` | Validated territory code & routing rule form (`aria-invalid` + `role="alert"`), SLA toggles, scrollable permission table                                                                                                                                                       |

---

## Step 3: 7-State Interactive & Accessibility Rules

1. **Keyboard Focus**: Bind `.lds-focus-ring` (`--lds-shadow-focus`) on Path stage pills, buttons, split-list items, and switches; bind `.lds-input-shell` on text fields.
2. **Loading & Async Save**: Use `<LdsButton loading>` (`aria-busy="true"` + `<LdsSpinner />`) and `<LdsSkeleton>` for record refreshes.
3. **Inline Validation Errors**: Set `aria-invalid="true"`, `.lds-input-error`, and `role="alert"` copy in `--lds-red-ink`.
4. **Reduced Motion**: Collapse transitions and keyframes (`.lds-btn-motion`, `.lds-panel-in`, `.lds-spinner`, `.lds-skeleton`, `.lds-pulse`) under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Patterns

```tsx
// DO: Multi-object badge + Record Header + interactive 5-stage Path Stepper
<LdsCard>
  <div className="flex items-center gap-2.5">
    <LdsObjectBadge object="opportunity" />
    <h2 className="text-base font-bold">Northstar FY27 Expansion</h2>
  </div>
  <LdsPathStepper
    stages={stages}
    activeIndex={stageIdx}
    onSelect={setStageIdx}
    onComplete={advance}
  />
</LdsCard>

// DON'T: Never put white ink on dark sky blue or bundle CC-BY-ND-4.0 SLDS icons/Salesforce Sans
// BAD: <button className="bg-[#4da8ff] text-white">Mark Stage Complete</button>
```

- **DO** apply `--lds-font-mono` and `.lds-tabular` on ARR amounts, probabilities, opportunity IDs, and close dates.
- **DO** wrap related-list and permission tables in `overflow-x-auto` for `390px` horizontal safety.

---

## Step 5: Host Adoption Checklist

- Load `Plus Jakarta Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `fontImportUrls` in `brand.json`.
- Verify both Light (`:root`) and Dark (`.dark`) polarities pass `>= 4.5:1` contrast with zero hardcoded hex leaks.
- Confirm Split-View selection, Path Stepper progression, activity logging, and validation error announcements.
