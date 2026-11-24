# Feishu / Lark Universe Design — AI Coding Skill (`feishu-lark`)

Use this skill to craft high-velocity enterprise collaboration interfaces grounded in **Feishu / Lark & Universe Design**: Universe Blue (`#3370ff` Light / `#4e83fd` Dark), crisp neutral surface ladders (`#ffffff` / `#f8f9fa` / `#f5f6f7` Light; `#14161a` / `#1d2026` / `#252932` Dark), disciplined `6px–8px` radii, Feishu Docs slash-block editing & inline comments, Multidimensional Bitable (`多维表格`) view tabs, Messenger pinned topic cards & emoji reactions, collapsible Feishu AI (`飞书智能伙伴`) sidebars, and enterprise SSO / QR authentication.

---

## Step 1: Read the Token Architecture

Inspect `DESIGN.md` and `tokens.css` before writing UI. Always reference semantic `--fs-*` variables rather than raw hex literals:

| Role                              | CSS Token (`tokens.css`)                                         | Light (`:root`)                     | Dark (`.dark`)                     |
| :-------------------------------- | :--------------------------------------------------------------- | :---------------------------------- | :--------------------------------- |
| Canvas / Sidebar / Surface        | `--fs-bg-canvas` / `--fs-bg-sidebar` / `--fs-bg-surface`         | `#ffffff` / `#f5f6f7` / `#f8f9fa`   | `#14161a` / `#1d2026` / `#252932`  |
| Primary & Muted Ink               | `--fs-ink` / `--fs-ink-secondary` / `--fs-ink-muted`             | `#1f2329` / `#51565d` / `#646a73`   | `#f0f2f5` / `#c5cbd6` / `#a6acb8`  |
| Universe Blue Primary / Text      | `--fs-primary` / `--fs-primary-text` / `--fs-primary-soft`       | `#3370ff` / `#245bdb` / `#eef3ff`   | `#4e83fd` / `#709cf2` / `#1f2c47`  |
| Feishu AI & Lark Mint Accents     | `--fs-ai-blue` / `--fs-ai-soft` / `--fs-mint` / `--fs-mint-ink`  | `#447fff` / `#f0f5ff` / `#00d6b9` / `#007a68` | `#6495ff` / `#1d2842` / `#00d6b9` / `#4de6cf` |
| Hairline Borders & Comment Anchor | `--fs-border` / `--fs-border-strong` / `--fs-comment-highlight`  | `#dee0e3` / `#c9cdd4` / `#fff5d6`   | `#373c46` / `#474e5c` / `rgba(245,184,46,0.16)` |
| Typography                        | `--fs-font-sans` / `--fs-font-mono`                              | `Inter` + CJK / `JetBrains Mono`    | same                               |
| Crisp Geometry                    | `--fs-radius-xs` / `--fs-radius-sm` / `--fs-radius-md`           | `4px` / `6px` / `8px`               | same                               |
| Motion                            | `--fs-dur-fast` (`120ms`), `--fs-dur-base` (`180ms`), `--fs-dur-panel` (`240ms`) | `--fs-ease-universe: cubic-bezier(0.2, 0.8, 0.2, 1)` | same |

---

## Step 2: Progressive Scene Lookup

| When building...                                           | Inspect first                    | Signature patterns                                                                                                                                      |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons, view tabs, Bitable tags, inputs, switches         | `primitives.tsx`                 | `<FeishuWingMark>`, `<FsButton>`, `<FsTag tone>`, `<FsViewTabs>`, `<FsAvatar>`, `<FsInput error>`, `<FsSwitch>`, `<FsCard>`, `<FsSkeleton>`            |
| Enterprise suite landing & interactive product preview     | `examples/landing.tsx`           | `.fs-hero-backdrop`, Universe Blue primary CTA, live workspace tabs switching Docs / Bitable / Feishu AI previews, organization metrics                |
| Feishu Docs & Multidimensional Bitable workspace           | `examples/workspace.tsx`         | Collapsible knowledge tree, Bitable `表格 / 看板 / 甘特` tabs with clickable status tags & record creator, Docs slash-block menu & inline comment drawer |
| Messenger threads, topic cards & Feishu AI companion       | `examples/content-or-chat.tsx`   | Chat list rail, pinned topic card (`话题置顶`), toggleable emoji reactions, embedded Doc preview card, collapsible right Feishu AI summary & task panel |
| Enterprise SSO, QR scan login & security console           | `examples/auth-and-settings.tsx` | QR quick-scan & SAML/OIDC SSO sign-in form with tenant switcher, plus watermark, external sharing, and active session security controls                 |

---

## Step 3: Interactive States & Accessibility Guardrails

1. **Crisp Radii Discipline**: Keep workspace controls at `--fs-radius-sm` (`6px`) and cards/tables at `--fs-radius-md` (`8px`). Never substitute heavy `24px` pill cards in dense enterprise tables.
2. **Semantic Roles & Validation**: Use `role="tablist"` / `role="tab"` / `aria-selected` on `<FsViewTabs>`, `role="switch"` / `aria-checked` on `<FsSwitch>`, and `.fs-field-error` + `aria-invalid="true"` + `role="alert"` on invalid `<FsInput>` fields.
3. **Inline Comment Contrast**: Pair `--fs-comment-highlight` with a crisp `2px` bottom border in `--fs-comment-border` so commented phrases remain distinct without hurting text readability in Dark Mode.
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.fs-control`, `.fs-panel-in`, `.fs-ai-pulse`, `.fs-spinner`, and `.fs-skeleton`.

---

## Step 4: Do / Don't Examples

- **DO** render Bitable status pills with soft calibrated fills and crisp `4px` (`--fs-radius-xs`) geometry:
  ```tsx
  <span
    className="inline-flex items-center px-2 py-0.5 text-[12px] font-medium"
    style={{
      borderRadius: "var(--fs-radius-xs)",
      backgroundColor: "var(--fs-success-soft)",
      color: "var(--fs-success-ink)",
    }}
  >
    已完成
  </span>
  ```
- **DON'T** wrap enterprise tables in oversized neon glass cards:
  ```tsx
  {/* BAD: violates Universe Design's crisp hairline clarity */}
  <div className="rounded-3xl bg-gradient-to-br from-blue-600/20 to-teal-400/20 shadow-2xl backdrop-blur-xl">
    Bitable
  </div>
  ```

---

## Step 5: Host Adoption Checklist

- Preserve the host application's routing, real-time sync engine, and auth provider while adopting `--fs-*` tokens.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`.
- Replace `FeishuWingMark` with the host organization's logo before shipping to production.
- Verify Light (`:root`) and Dark (`.dark`) parity, horizontal scroll containers (`overflow-x-auto`) on wide Bitable grids, and keyboard navigation on tabs and slash menus.
