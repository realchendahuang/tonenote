# WeChat WeUI Mobile Super-App — AI Coding Skill (`wechat-weui`)

Use this skill to craft mobile-first super-app hubs, grouped hairline cell lists, messaging timelines, bottom ActionSheets, and clean mobile settings screens grounded in **WeUI's CSS variable system (`Tencent/weui` & `Tencent/weui-wxss`)**: `#EDEDED` / `#111111` grouped canvases, `#FFFFFF` / `#191919` hairline cells, `#95EC69` outgoing chat bubbles, and WCAG 2.1 AA calibrated `#07C160` emerald action tones.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring screens. Always reference `--wui-*` semantic CSS variables:

| Role                           | CSS Token (`tokens.css`)                                | Light (`:root`)                   | Dark (`.dark`)                    |
| :----------------------------- | :------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Grouped Canvas / Cell Surface  | `--wui-bg-canvas` / `--wui-bg-surface`                  | `#ededed` / `#ffffff`             | `#111111` / `#191919`             |
| Sheet / Active Press Well      | `--wui-bg-elevated` / `--wui-bg-active`                 | `#f7f7f7` / `#ececec`             | `#232323` / `#2b2b2b`             |
| Signature Emerald + Dark Ink   | `--wui-brand-signature` / `--wui-ink-on-signature`      | `#07c160` / `#052614`             | `#07c160` / `#042111`             |
| Primary Button Fill + Ink      | `--wui-brand` / `--wui-ink-on-brand`                    | `#057a3d` / `#ffffff`             | `#07c160` / `#042111`             |
| Inline Emerald Link & Soft Tag | `--wui-brand-ink` / `--wui-brand-soft`                  | `#046b35` / `#e6f8ee`             | `#32df84` / `#112b1d`             |
| Content Ink Ladder             | `--wui-ink` / `--wui-ink-secondary` / `--wui-ink-muted` | `#191919` / `#4d4d4d` / `#555555` | `#f2f2f2` / `#b8b8b8` / `#a3a3a3` |
| Outgoing Chat Bubble           | `--wui-bubble-self` / `--wui-ink-on-bubble-self`        | `#95ec69` / `#111111`             | `#3eb575` / `#042111`             |
| Hairline & WeUI Link Blue      | `--wui-hairline` / `--wui-link`                         | `#e5e5e5` / `#435680`             | `#2c2c2c` / `#8ba8d9`             |
| Destructive Warn Fill & Ink    | `--wui-warn` / `--wui-ink-on-warn` / `--wui-warn-ink`   | `#c92a2a` / `#ffffff` / `#b82323` | `#c92a2a` / `#ffffff` / `#ff8a8a` |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                              | Read first                       | Key primitives & patterns                                                                                                                                                                                |
| :-------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WeUI buttons, cells, switches, AA emerald lab | `primitives.tsx`                 | `<BambooChatMark>`, `<WuiButton variant="primary \| default \| warn \| ghost" loading>`, `<WuiCellGroup>`, `<WuiCell>`, `<WuiSwitch>`, `<WuiBadge>`, `<WuiTopTips>`, `<WuiActionSheet>`, `<WuiSkeleton>` |
| Super-app services & mini-app launcher        | `examples/landing.tsx`           | `#EDEDED` / `#111111` grouped hub, quick services grid (Scan/Pay/Approvals/Docs), grouped notifications, and live bottom ActionSheet                                                                     |
| Hairline grouped inbox & half-screen sheet    | `examples/workspace.tsx`         | Mobile search bar, category filter pills, grouped hairline cell inbox, zero-result reset recovery, and interactive half-screen approval ActionSheet                                                      |
| Messaging stream & mini-app card bubble       | `examples/content-or-chat.tsx`   | Calibrated `#95EC69`/`#3EB575` outgoing bubbles, peer bubbles, embedded mini-service approval card, quick-reply composer, and bottom ActionSheet menu                                                    |
| Mobile verification & grouped settings        | `examples/auth-and-settings.tsx` | TopTips red validation banner, phone/OTP verification form, hairline-grouped preference switches, and destructive sign-out ActionSheet confirmation                                                      |

---

## Step 3: WCAG AA Calibration Law for `#07C160`

1. **NEVER render `#FFFFFF` text on raw `#07C160`** — that yields only `2.38:1` and fails WCAG AA completely.
2. **Use Dual-Role Emerald Tokens**:
   - Use `--wui-brand` (`#057A3D` in Light with `#FFFFFF` ink = `5.44:1` AA; `#07C160` in Dark with `#042111` ink = `7.15:1` AAA) for primary buttons.
   - Use `--wui-brand-signature` (`#07C160`) exclusively for switches, unread rings, icons, or badges paired with `--wui-ink-on-signature` (`#052614` / `#042111`, `>= 6.81:1`).
   - Use `--wui-brand-ink` (`#046B35` Light / `#32DF84` Dark) for inline emerald links and text accents.
3. **Grouped Hairline Quietness**: Separate grouped blocks with `8px–12px` bands of `--wui-bg-canvas` (`#EDEDED` / `#111111`) and `1px` `--wui-hairline` dividers inside cards — never heavy box shadows.

---

## Step 4: Do / Don't Anti-Examples

- **DO** assemble mobile screens from `<WuiCellGroup>` + `<WuiCell>` and calibrated `<WuiButton variant="primary">`:
  ```tsx
  <WuiButton variant="primary" size="lg">
    Confirm Transfer
  </WuiButton>
  ```
- **DON'T** put pure white text on `#07C160` or drop neon desktop SaaS gradients onto grouped mobile lists:
  ```tsx
  {
    /* BAD: 2.38:1 failing contrast and anti-WeUI chrome */
  }
  <button className="bg-[#07C160] text-white shadow-2xl rounded-full">Send</button>;
  ```
- **DO** present multi-option or destructive confirmations inside a `12px` top-rounded `<WuiActionSheet>` with a dedicated Cancel footer.
- **DON'T** ship WeChat / Weixin trademark logos — use the clean-room `BambooChatMark`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's router and state management while introducing `--wui-*` tokens.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs.
- Verify Light (`:root`), Dark (`.dark`), `390px` narrow mobile touch layout, ActionSheet focus/dismiss behavior, and WCAG 2.1 AA emerald contrast before shipping.
