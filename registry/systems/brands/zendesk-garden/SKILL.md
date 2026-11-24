# Zendesk Garden Support Workbench — AI Coding Skill (`zendesk-garden`)

Use this skill to build calm customer-support workbenches, help centers, multi-pane ticket conversations, omnichannel queues, and macro rails grounded in **Zendesk Garden**: Deep Kale (`#03363d`) navigation chrome, calm paper-linen surfaces (`#f8f9f9` / `#ffffff` / `#f6f4ef` Light; `#0f1618` / `#151e21` / `#1c2524` Dark), warm sand & terracotta accents (`#f4ebe1` / `#983612`), Garden Blue primary controls (`#1f73b7` Light with `#ffffff` ink; `#66b6ee` Dark with `#0a171c` ink), and unmistakable warm ochre Internal Notes (`#fff8e6` Light / `#2b2211` Dark).

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before writing UI code. Consume these exact `--zgd-*` tokens rather than hardcoding raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                      | Light (`:root`)                               | Dark (`.dark`)                                |
| :------------------------ | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas / Pane / Warm Well | `--zgd-bg` / `--zgd-surface` / `--zgd-surface-warm`                           | `#f8f9f9` / `#ffffff` / `#f6f4ef`             | `#0f1618` / `#151e21` / `#1c2524`             |
| Deep Kale Chrome & Ink    | `--zgd-kale` / `--zgd-kale-ink` / `--zgd-kale-muted`                          | `#03363d` / `#ffffff` / `#b6d6d8`             | `#072a2f` / `#eef2f3` / `#9dc2c6`             |
| Warm Sand & Terracotta    | `--zgd-sand` / `--zgd-terracotta-ink`                                         | `#f4ebe1` / `#983612`                         | `#322019` / `#f5a582`                         |
| Garden Primary CTA & Ink  | `--zgd-primary` / `--zgd-primary-hover` / `--zgd-ink-on-primary`              | `#1f73b7` / `#144a75` / `#ffffff`             | `#66b6ee` / `#8ccaf5` / `#0a171c`             |
| Danger CTA & Ink          | `--zgd-danger` / `--zgd-ink-on-danger`                                        | `#cc3340` / `#ffffff`                         | `#ff7a84` / `#140b0c`                         |
| Ink Hierarchy             | `--zgd-ink` / `--zgd-ink-secondary` / `--zgd-ink-muted`                       | `#293239` / `#47535c` / `#55616a`             | `#eef2f3` / `#c5d1d5` / `#99adb4`             |
| Hairlines & Halo Focus    | `--zgd-border` / `--zgd-border-strong` / `--zgd-focus`                        | `#d8dcde` / `#87929d` / `#1f73b7`             | `#2a393e` / `#587078` / `#66b6ee`             |
| Ticket Status Inks        | `--zgd-new-ink` / `--zgd-open-ink` / `--zgd-pending-ink` / `--zgd-solved-ink` | `#7a4d00` / `#9e242f` / `#144a75` / `#225740` | `#f5c55d` / `#ff969e` / `#8ccaf5` / `#7cd9b0` |
| Internal Note Ochre       | `--zgd-note-bg` / `--zgd-note-border` / `--zgd-note-ink`                      | `#fff8e6` / `#d99b26` / `#5e3d00`             | `#2b2211` / `#d49b38` / `#f5d07a`             |
| Geometry & Typography     | `--zgd-radius-sm` / `--zgd-radius-md` / `--zgd-font-sans` / `--zgd-font-mono` | `4px` / `8px` / `DM Sans` / `JetBrains Mono`  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                     | Read first                       | Key primitives & interaction patterns                                                                                                                                           |
| :--------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Support chrome, buttons, ticket badges, wells, forms | `primitives.tsx`                 | `<CanopyLeafMark>`, `<ZgdTopBar>` (agent presence toggle), `<ZgdButton>`, `<ZgdTicketStatus>`, `<ZgdWell>`, `<ZgdTextField>`, `<ZgdSwitch>`, `<ZgdDotsLoader>`, `<ZgdSkeleton>` |
| Help Center landing & knowledge search               | `examples/landing.tsx`           | Deep Kale `#03363d` instant KB search hero, expandable service health bar, warm sand topics with article reader, community Q&A, smart ticket deflection                         |
| Omnichannel ticket views & queue table               | `examples/workspace.tsx`         | Deep Kale global icon rail, collapsible Views sidebar, multi-ticket top tab bar, priority/channel queue table, bulk Apply Macro & status updates                                |
| Multi-pane ticket conversation & macros              | `examples/content-or-chat.tsx`   | 3 live switchable ticket tabs, editable properties & tags, Public/Internal ochre composer, `/` slash-macro autocomplete, split Submit button, customer rail                     |
| Agent authentication & routing rules                 | `examples/auth-and-settings.tsx` | Validated agent SSO & signature preview, omnichannel concurrency sliders, SLA target editor, searchable macro permission table with live switches                               |

---

## Step 3: Interactive States & 7-State Boundary Rules

1. **Default**: Rest hairline `.zgd-pane` cards on `--zgd-bg` with calm `--zgd-ink` readability and generous line height.
2. **Hover**: Primary buttons deepen/brighten to `--zgd-primary-hover` in `--zgd-dur-fast` (`100ms`); ticket rows wash quietly to `--zgd-surface-hover`.
3. **Active**: Composer switches cleanly between Public Reply (`--zgd-surface`) and Internal Note (`--zgd-note-bg` + `--zgd-note-border`).
4. **Keyboard Focus (`focus-visible`)**: Every interactive control displays a `2px solid var(--zgd-focus)` outline plus soft `3px` `--zgd-focus-halo`.
5. **Disabled**: Apply `disabled` (`opacity-50 cursor-not-allowed`) without hover transitions.
6. **Loading**: Use `<ZgdButton loading>` (`aria-busy="true"` + `<ZgdDotsLoader>`) for ticket updates and `<ZgdSkeleton>` blocks while fetching conversations.
7. **Error & Empty Recovery**: Invalid fields apply `.zgd-input-error`, `aria-invalid="true"`, and `role="alert"` inline copy in `--zgd-open-ink`; empty ticket views render an explicit reset button.

---

## Step 4: Do / Don't Anti-Examples

- **DO** separate Internal Notes visually with `--zgd-note-bg`, `--zgd-note-border`, and `--zgd-note-ink`, and route primary CTAs through `--zgd-primary` + `--zgd-ink-on-primary`:
  ```tsx
  <ZgdButton variant="primary">Submit as Solved</ZgdButton>
  ```
- **DON'T** put white text over Dark Mode `#66b6ee` or disguise Internal Notes on a plain white box:
  ```tsx
  {
    /* BAD: fails dark WCAG AA and risks sending internal remarks to customers */
  }
  <button className="bg-[#66b6ee] text-white">Send Internal Note</button>;
  ```
- **DO** enclose ticket queues in `overflow-x-auto` and use `.zgd-tabular` for ticket IDs and SLA timers.
- **DON'T** embed Zendesk geometric Z logos or noisy neon gradients.

---

## Step 5: Host Adoption Checklist

- Preserve the host desk's routing, ticket API, and state management; adopt `--zgd-*` tokens cleanly across existing panes.
- Load `DM Sans`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `pack.json`.
- Swap `<CanopyLeafMark>` for the host company's clean-room logo — zero Zendesk trademarks.
- Verify Light (`:root`) and Dark (`.dark`) contrast (`>= 5.0:1`), `390px` mobile stacking, keyboard focus halos, and `prefers-reduced-motion` before shipping.
