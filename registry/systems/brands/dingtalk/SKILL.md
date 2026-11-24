# DingTalk Enterprise Workbench & AI Assistant — AI Coding Skill (`dingtalk`)

Use this skill to craft enterprise collaboration workspaces, modular OA workbenches, organization-verified IM threads with DING read receipts, slash-triggered AI Assistant command palettes, and multi-tenant admin consoles grounded in **DingTalk's design language**: pure white `#ffffff` and `#f5f7fa` slate rails (Dark `#121417` / `#1b1e23` / `#23272e`), measured `#171a1d` ink, bold `600`-weight pure black hero headlines with stark black pill CTAs, and **DingTalk Blue** (`#007fff` / `#0070e8` Light; `#389bff` with `#09131f` foreground in Dark).

---

## Step 1: Read the Token Architecture

Inspect `DESIGN.md` and `tokens.css` before writing UI. Always bind styles to semantic `--dt-*` custom properties so Light (`:root`) and Dark (`.dark`) polarities remain contrast-safe:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| Canvas & Workbench Rail | `--dt-bg-canvas` / `--dt-bg-sidebar` | `#ffffff` / `#f5f7fa` | `#121417` / `#1b1e23` |
| Surface & Hover Well | `--dt-bg-surface` / `--dt-bg-hover` | `#f5f7fa` / `#edf0f5` | `#23272e` / `#2e343d` |
| Elevated Card & IM Bubble | `--dt-bg-elevated` / `--dt-bg-bubble` | `#ffffff` / `#e8f3ff` | `#23272e` / `#172b45` |
| Ink Ladder (Body / Display / Muted) | `--dt-ink` / `--dt-ink-display` / `--dt-ink-muted` | `#171a1d` / `#000000` / `#555c66` | `#f2f4f8` / `#ffffff` / `#a3acb9` |
| DingTalk Blue Action & Foreground | `--dt-primary` / `--dt-primary-fg` / `--dt-primary-text` | `#0070e8` / `#ffffff` / `#0066e6` | `#389bff` / `#09131f` / `#4da6ff` |
| Brand Soft Wash & Perimeter | `--dt-primary-soft` / `--dt-primary-border` | `#e8f3ff` / `#a8d1ff` | `#172b45` / `#295387` |
| Stark Hero Pill CTA | `--dt-cta-bg` / `--dt-cta-fg` | `#000000` / `#ffffff` | `#ffffff` / `#121417` |
| Semantic OA / DING States | `--dt-success-ink` / `--dt-warning-ink` / `--dt-danger-ink` | `#007a45` / `#a34f00` / `#c42323` | `#3dd68c` / `#ffb547` / `#ff8585` |
| Hairline Borders | `--dt-border` / `--dt-border-strong` | `#e2e6ed` / `#cbd2dc` | `#323842` / `#454d5b` |
| Typography & Geometry | `--dt-font-sans` / `--dt-font-mono` / `--dt-radius-md` / `--dt-radius-pill` | `Inter` + CJK / `JetBrains Mono` / `12px` / `9999px` | same |

---

## Step 2: Progressive Scene Lookup

| When building... | Inspect first | Signature patterns |
| :--- | :--- | :--- |
| Buttons, hero pills, read receipts, OA badges, inputs | `primitives.tsx` | `<DingSparkMark>`, `<DtButton variant="cta \| primary \| soft">`, `<DtReadReceiptBadge>`, `<DtApprovalStatus>`, `<DtInput>`, `<DtSwitch>`, `<DtSkeleton>` |
| Enterprise AI landing & stark black hero CTA | `examples/landing.tsx` | `.dt-hero-surface`, bold `600`-weight `--dt-ink-display` slogan, stark black `--dt-cta-bg` pill paired with DingTalk Blue workspace preview tabs and enterprise trust strip |
| Workbench tiles, org-chart & live OA approvals | `examples/workspace.tsx` | Modular Workbench tiles (`考勤打卡`, `OA 审批`, `智能人事`, `报销`, `日程`, `低代码`), interactive org-chart department filter, and live approve/reject/transfer OA approval cards with DING nudge |
| Enterprise IM, DING receipts & `/` AI Assistant | `examples/content-or-chat.tsx` | Verified enterprise chat rail, clickable DING read-receipt popover (`已读 18/20` + unread roster + one-click DING remind), embedded OA card, and `/` AI Assistant slash command bar |
| Org-switch QR/SMS auth & security admin panel | `examples/auth-and-settings.tsx` | Dual-mode DingTalk QR scan / SMS login with multi-tenant organization switcher plus admin toggles for DING quotas, screen watermarks, screenshot guard, and AI Assistant access |

---

## Step 3: Interaction & Accessibility Guardrails

1. **Dark Mode Blue Contrast**: Always pair `--dt-primary` with `--dt-primary-fg` (`#ffffff` in Light, `#09131f` in Dark). Never hardcode `text-white` on `--dt-primary`.
2. **DING Read-Receipt Disclosure**: Expose clickable `<DtReadReceiptBadge>` controls as semantic `<button aria-expanded>` elements so keyboard users can open unread rosters and trigger one-click DING reminders.
3. **Slash Command Ergonomics**: Keep `/` AI Assistant menus reachable by keyboard (`Enter` / `Escape`) or direct click, anchoring them cleanly above the composer with `--dt-shadow-popover` and `.dt-slide-up`.
4. **Validated Enterprise Forms**: Apply `.dt-field-ring` for focus feedback and `.dt-input-error` + `aria-invalid="true"` + `role="alert"` on SMS/mobile login and admin policy fields.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.dt-ding-pulse`, `.dt-slide-up`, `.dt-spinner`, `.dt-skeleton`, and `.dt-control`.

---

## Step 4: Do / Don't Examples

- **DO** pair `--dt-primary` with `--dt-primary-fg` and tabular numerals on enterprise actions:
  ```tsx
  <button
    className="dt-control dt-tabular px-4 py-2 text-[13px] font-medium"
    style={{
      borderRadius: "var(--dt-radius-sm)",
      backgroundColor: "var(--dt-primary)",
      color: "var(--dt-primary-fg)",
    }}
  >
    同意审批
  </button>
  ```
- **DON'T** hardcode white text over sky blue or turn enterprise workbenches into neon glassmorphism:
  ```tsx
  {/* BAD: fails Dark Mode contrast on #389bff and breaks DingTalk's clean enterprise restraint */}
  <button className="bg-[#389bff] text-white shadow-[0_0_24px_#389bff]">
    Approve
  </button>
  ```
- **DO** separate marketing authority (`--dt-cta-bg` stark pill) from daily workflow actions (`--dt-primary` DingTalk Blue).
- **DON'T** render readable timestamps, org member counts, or approval hints in `--dt-ink-placeholder` — always use `--dt-ink-muted` or `--dt-ink-secondary`.

---

## Step 5: Host Adoption Checklist

- Keep the host project's authentication provider, org directory API, IM transport, and approval engine intact.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`.
- Replace `DingSparkMark` with the host enterprise mark (never reproduce DingTalk's proprietary wing trademark SVG).
- Verify Light (`:root`) and Dark (`.dark`) contrast, mobile responsiveness (`min-w-0`, `overflow-x-auto`), and bottom safe clearance before shipping.
