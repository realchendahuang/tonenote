# Vuetify 3 Blueprint Studio — AI Coding Skill (`vuetify-studio`)

Use this skill to author structured Vue 3 application shells, collapsible NavigationDrawer + AppBar workspaces, multi-view DataIterators, and Snackbar notification ergonomics grounded in **Vuetify 3 (`vuetifyjs/vuetify`, MIT)**: crisp **Blueprint Cobalt** (`#1867C0` Light AA / `#6EC1FF` Dark) + **Blueprint Teal** (`#00796B` Light / `#4DB6AC` Dark), explicit **elevation shadows** (`--vtf-elevation-1` through `--vtf-elevation-8`), architectural `4px`–`8px` corners, and inverted high-contrast Snackbars.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before implementing UI. Consume `--vtf-*` CSS custom properties exclusively:

| Role                        | CSS Token (`tokens.css`)                                                              | Light (`:root`)                      | Dark (`.dark`)                         |
| :-------------------------- | :------------------------------------------------------------------------------------ | :----------------------------------- | :------------------------------------- |
| App Canvas & Surface Ladder | `--vtf-bg` / `--vtf-bg-card` / `--vtf-bg-muted`                                       | `#f5f7fa` / `#ffffff` / `#e8eef5`    | `#121212` / `#1e1e1e` / `#282c34`      |
| Blueprint Cobalt Primary    | `--vtf-primary` / `--vtf-primary-hover` / `--vtf-ink-on-primary`                      | `#1867c0` / `#1355a1` / `#ffffff`    | `#6ec1ff` / `#91d1ff` / `#071a2e`      |
| Blueprint Teal Secondary    | `--vtf-secondary` / `--vtf-secondary-hover` / `--vtf-ink-on-secondary`                | `#00796b` / `#006156` / `#ffffff`    | `#4db6ac` / `#75cbc3` / `#06211e`      |
| Content Ink Ladder          | `--vtf-ink` / `--vtf-ink-secondary` / `--vtf-ink-muted`                               | `#141a24` / `#364152` / `#4b586b`    | `#f3f6fa` / `#cdd5e0` / `#9fb0c4`      |
| Hairlines & Focus Ring      | `--vtf-border` / `--vtf-input` / `--vtf-ring`                                         | `#d8e1ec` / `#b8c6d8` / `#1867c0`    | `#2d333d` / `#414a58` / `#6ec1ff`      |
| Inverted Snackbar Bar       | `--vtf-snackbar-bg` / `--vtf-snackbar-ink` / `--vtf-snackbar-action`                  | `#1e242e` / `#f5f7fa` / `#7cc8ff`    | `#edf2f7` / `#141a24` / `#1355a1`      |
| Structured Elevation Ladder | `--vtf-elevation-1` / `--vtf-elevation-2` / `--vtf-elevation-4` / `--vtf-elevation-8` | Crisp multi-layer ambient + penumbra | Deep shadow + subtle `1px` surface rim |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                        | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                         |
| :------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cobalt/Teal buttons, elevation cards, chips & Snackbars | `primitives.tsx`                 | `<VeloDeckMark>`, `<VuetifyButton variant="elevated \| flat \| tonal \| outlined \| text \| secondary \| danger" loading>`, `<VuetifyCard elevation={0 \| 1 \| 2 \| 4 \| 8}>`, `<VuetifyChip>`, `<VuetifySnackbar>`, `<VuetifyInput error>`, `<VuetifySwitch>`, `<VuetifyTabs>`, `<VuetifyAlert>` |
| Blueprint showcase & elevation shadow inspector         | `examples/landing.tsx`           | Live `elevation-0` through `elevation-8` shadow explorer, button variant gallery, interactive Snackbar trigger demo, and Blueprint specification table                                                                                                                                            |
| NavigationDrawer + AppBar & DataIterator shell          | `examples/workspace.tsx`         | Signature Vuetify shell: collapsible rail `NavigationDrawer`, Cobalt `AppBar`, `DataIterator` toggling between Card Grid and dense Table (`overflow-x-auto`), pagination, and bottom `Snackbar` with Undo                                                                                         |
| Blueprint API docs & Snackbar timing simulator          | `examples/content-or-chat.tsx`   | Tabbed component API props table (`v-navigation-drawer`, `v-data-iterator`, `v-snackbar`) with live Snackbar simulator alongside an engineering review stream                                                                                                                                     |
| Blueprint auth & `createVuetify` configurator           | `examples/auth-and-settings.tsx` | Validated VeloDeck workspace login (`aria-invalid`, `role="alert"`) paired with interactive `createVuetify({ blueprint, defaults, theme })` generator and elevation matrix                                                                                                                        |

---

## Step 3: Structured Blueprint Discipline (Distinct from Pastel M3)

1. **Structured Elevation Shadows Over Pastel Tonal Wash**: Vuetify 3 Blueprint uses crisp neutral Light `#F5F7FA` / `#FFFFFF` and Dark `#121212` / `#1E1E1E` sheets separated by explicit elevation shadows (`--vtf-elevation-1`, `--vtf-elevation-2`, `--vtf-elevation-4`, `--vtf-elevation-8`) and sharp `4px`–`8px` corners—never lavender-pastel surfaces or 28px organic squircles.
2. **Dual-Polarity Cobalt & Teal Inversion**: Pair Light Cobalt `#1867C0` (`5.61:1`) and Teal `#00796B` (`5.32:1`) with `--vtf-ink-on-primary` / `--vtf-ink-on-secondary` (`#FFFFFF`), flipping in Dark mode to luminous `#6EC1FF` (`#071A2E` ink, `8.97:1` AAA) and `#4DB6AC` (`#06211E` ink, `6.91:1`).
3. **Inverted Snackbar Feedback Ergonomics**: `<VuetifySnackbar>` uses `--vtf-snackbar-bg` (`#1E242E` Light / `#EDF2F7` Dark) with `--vtf-snackbar-ink` (`>= 14.53:1`) and `--vtf-snackbar-action` (`>= 6.56:1`) so transient Undo/Dismiss notifications remain unmissable over cards and tables.
4. **Collapsible Rail + DataIterator Duality**: Allow NavigationDrawers to collapse cleanly between full width (`220px`) and icon rail (`60px`), and let DataIterators switch seamlessly between responsive Card Grid and `overflow-x-auto` Table views.

---

## Step 4: Do / Don't Anti-Examples

- **DO** express Vuetify elevation, Blueprint Cobalt actions, and inverted Snackbars with `--vtf-*` tokens:
  ```tsx
  <VuetifyCard elevation={2} title="DataIterator Shell">
    <div className="flex flex-wrap items-center gap-2 p-4">
      <VuetifyButton variant="elevated" size="sm">
        Deploy Blueprint
      </VuetifyButton>
      <VuetifyButton variant="secondary" size="sm">
        Teal Secondary
      </VuetifyButton>
    </div>
  </VuetifyCard>
  ```
- **DON'T** hardcode white text onto Dark Blueprint Cobalt (`#6EC1FF`) or import pastel M3 lavender surfaces:
  ```tsx
  {
    /* BAD: White text on #6EC1FF Dark Cobalt drops to 2.02:1 FAIL */
  }
  <button className="rounded-full bg-[#6ec1ff] px-4 py-2 text-white">Save</button>;
  ```
- **DO** wrap every DataIterator Table view and API props matrix in `overflow-x-auto` with `min-w-0` parent guards so `390px` viewports stay horizontally clean.
- **DON'T** embed official Vuetify logos or Vue trademarks—use clean-room `<VeloDeckMark>` inside the **VeloDeck Studio** domain.

---

## Step 5: Host Adoption Checklist

- Keep host Vue/React routers and data layers intact while binding visual styles strictly to `--vtf-*`.
- Load `Roboto`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs.
- Verify both Light (`#F5F7FA`/`#FFFFFF`) and Dark (`#121212`/`#1E1E1E`) polarities, confirm inverted Snackbar contrast in both modes, check NavigationDrawer rail collapse, and audit `390px` horizontal safety.
