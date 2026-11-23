# Atlassian Design System Agile & Wiki — AI Coding Skill (`atlassian-ads`)

Use this skill to build agile sprint boards, issue trackers, engineering RFC wikis, and workflow settings grounded in **Atlassian Design System (`@atlaskit/tokens`)**: four-tier surface elevations (`sunken → default → raised → overlay`), Cobalt Blue (`#0c66e4` / `#579dff`), deep navy ink (`#172b4d`), compact `3px` controls, and six-tone uppercase semantic **Lozenges**.

---

## Step 1: Verified Token Quick Reference (`tokens.css`)

| Role                      | CSS Token (`tokens.css`)                                                      | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :------------------------ | :---------------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Sunken / Default Surface  | `--ads-bg-sunken` / `--ads-bg`                                                | `#f7f8f9` / `#ffffff`             | `#161a1d` / `#1d2125`             |
| Raised / Overlay Surface  | `--ads-bg-raised` / `--ads-bg-overlay`                                        | `#ffffff` / `#ffffff`             | `#22272b` / `#282e33`             |
| Cobalt Blue / On-Blue     | `--ads-blue` / `--ads-ink-on-blue`                                            | `#0c66e4` / `#ffffff`             | `#579dff` / `#161a1d`             |
| Cobalt Soft / Ink         | `--ads-blue-soft` / `--ads-blue-ink`                                          | `#e9f2ff` / `#0055cc`             | `#1c2b41` / `#85b8ff`             |
| Semantic Success / Moved  | `--ads-green-ink` / `--ads-amber-ink`                                         | `#216e4e` / `#7f5f01`             | `#7ee2b8` / `#f5cd47`             |
| Semantic Removed / New    | `--ads-red-ink` / `--ads-purple-ink`                                          | `#ae2e24` / `#5e4db2`             | `#fd9891` / `#b8acf6`             |
| Ink Hierarchy (1 / 2 / 3) | `--ads-ink` / `--ads-ink-secondary` / `--ads-ink-muted`                       | `#172b4d` / `#44546f` / `#596773` | `#dee4ea` / `#b6c2cf` / `#a3b2c2` |
| Borders                   | `--ads-border` / `--ads-border-strong`                                        | `#dcdfe4` / `#8590a2`             | `#38414a` / `#596773`             |
| Radii                     | `--ads-radius-xs` / `--ads-radius-sm` / `--ads-radius-md`                     | `3px` / `4px` / `8px`             | same                              |
| Motion                    | `--ads-dur-fast` (`110ms`), `--ads-dur-card` (`160ms`), `--ads-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                      | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                       |
| :-------------------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Elevation surfaces, Subtle/Bold Lozenges, 3px buttons, 7-state fields | `primitives.tsx`                 | `<AdsButton variant="primary \| default \| subtle \| danger" loading>`, `<AdsLozenge appearance="default \| inprogress \| success \| moved \| removed \| new" isBold>`, `<AdsSurface elevation="sunken \| default \| raised \| overlay">`, `<AdsBanner>`, `<AdsTextField error>`, `<AdsSwitch>` |
| Agile workspace overview & sprint readiness                           | `examples/landing.tsx`           | Product header bar, interactive sprint velocity preview, elevation showcase, semantic Lozenge tags                                                                                                                                                                                              |
| Four-column agile sprint board with card progression                  | `examples/workspace.tsx`         | Sunken Kanban columns (`To Do`, `In Progress`, `In Review`, `Done`), epic filter bar, raised cards with live status advance & detail panel                                                                                                                                                      |
| Engineering RFC wiki & review thread                                  | `examples/content-or-chat.tsx`   | Sidebar page tree, structured RFC sections, ADS Info/Decision banners, interactive sign-off checklist & comment composer                                                                                                                                                                        |
| Project workflow, webhook validation & permissions                    | `examples/auth-and-settings.tsx` | Validated project key & webhook form (`aria-invalid` + `role="alert"`), permission switches, scrollable automation table                                                                                                                                                                        |

---

## Step 3: 7-State Interactive & Accessibility Rules

1. **Keyboard Focus**: Bind `.ads-focus-ring` (`--ads-shadow-focus`) on every button, board card, filter chip, and switch; bind `.ads-input-shell` on text fields.
2. **Loading & Async Sync**: Use `<AdsButton loading>` (`aria-busy="true"` + `<AdsSpinner />`) and `<AdsSkeleton>` for loading backlog items.
3. **Inline Validation Errors**: Set `aria-invalid="true"`, `.ads-input-error`, and `role="alert"` error text in `--ads-red-ink`.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.ads-btn-motion`, `.ads-card-in`, `.ads-spinner`, `.ads-skeleton`, and `.ads-pulse`.

---

## Step 4: Do / Don't TSX Patterns

```tsx
// DO: Sunken column + raised issue card + 3px uppercase semantic Lozenge
<AdsSurface elevation="sunken" className="p-2.5 space-y-2">
  <AdsSurface elevation="raised" className="p-3 space-y-2">
    <AdsLozenge appearance="inprogress">In Progress</AdsLozenge>
    <AdsButton variant="primary" size="sm">
      Advance
    </AdsButton>
  </AdsSurface>
</AdsSurface>

// DON'T: Never round buttons into giant pills or put white text on dark cobalt/amber
// BAD: <button className="rounded-full bg-[#579dff] text-white">Create</button>
```

- **DO** apply `--ads-font-mono` and `.ads-tabular` on issue keys (`RS-412`) and story-point metrics.
- **DO** wrap multi-column rule tables in `overflow-x-auto` and apply `min-w-0` for `390px` safety.
- **DON'T** include Atlassian, Jira, or Confluence trademarks or copied proprietary docs.

---

## Step 5: Host Adoption Checklist

- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` in `brand.json`.
- Verify Light (`:root`) and Dark (`.dark`) surfaces keep sunken/default/raised/overlay contrast clear and `>= 4.5:1`.
- Confirm keyboard focus, form error alerts, card progression, and `390px` horizontal safety.
