<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**不要紫色渐变，不要凑数副标题。**

_给人和 AI 的一套安静设计系统。_

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-zh-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-zh-light.webp" />
    <img src="./docs/assets/hero-before-after-zh-light.webp" alt="改前：常见 AI 紫渐变账单卡片，检出 7 条 MUST 违规。改后：安静克制的 Tone UI 账单界面，0 错误且 AAA 19.9:1 对比度。" width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/zh">在线官网 →</a> ·
  <a href="https://tonenote.chendahuang.com/zh/components">组件</a> ·
  <a href="https://tonenote.chendahuang.com/zh/system/principles">11 条原则</a> ·
  <a href="https://tonenote.chendahuang.com/zh/ai">给 AI 用</a>
</p>

---

我们每天打开的软件，太吵了。

闪烁的红点、卡片里套卡片的框线、生怕你看不见的渐变色，还有把标题再说一遍的副标题——每一处都在抢你的注意力。轮到 AI 帮我们写界面时，它学会了互联网上最喧哗的平均审美，然后把它复制到了每一个角落。

**但好工具不该让人累。**

真正的克制，不是冷漠，也不是简陋。它是深夜打开一个页面时，眼睛终于可以松一口气；是想做的事就在手边，不用在一堆徽章和说明里翻找；是留白替你喘气，细节默默托住你，而不是急着跳出来证明自己存在。

**好品味也不该那么脆弱。**

一个人静下心来打磨，很容易把一页做得干净漂亮。难的是赶进度的时候、团队越来越大的时候、AI 一次帮你改了十个页面的时候——那种安静感还在不在。

**Tone UI（v1.3）** 就是为此而生的。我们把反复删减后留下的判断，写成 11 条直白的设计原则，装进一张干净的中性画布和一套能真机验证的工具里。它替你守住那条底线，让速度和体面不必二选一。

---

## 11 条设计原则

> _简约不简单，克制不放肆。_

| 编号 | 原则           | 我们放在心上的事                                                                                                 |
| :--- | :------------- | :--------------------------------------------------------------------------------------------------------------- |
| `01` | **奥卡姆剃刀** | 拿掉它，事情依然清楚、手边依然顺手，那就放手拿掉。                                                               |
| `02` | **关注点分离** | 让人专心做眼前这一件事。推广、公告和别处的噪音，请留在门外。                                                     |
| `03` | **渐进披露**   | 最常用的轻轻递到眼前，能自动判断的默默做好；高级选项先收好，等你开口再展开。                                     |
| `04` | **层次分明**   | 用留白、对齐和呼吸感分出远近，而不是一层又一层画框；通透的玻璃，只留给真正浮在上面的东西。                       |
| `05` | **单一焦点**   | 一屏只留一个主角。九成安静底色，九分清晰墨阶，最多留一分颜色给真正值得注意的地方。                               |
| `06` | **直觉优先**   | 形状和熟悉的图标一眼就能会意，就不必再多说一句。好设计让人伸手就懂，不用读说明书。                               |
| `07` | **清晰可辨**   | 把选项摆在眼前，别考验记忆。不写凑数的副标题，不放冰冷的假词；每个按钮，都诚实地说出它会做什么。                 |
| `08` | **习惯一致**   | 尊重人早已养成的习惯（`⌘K`、`Esc`）。学会这一处，下一处也同样顺手。                                              |
| `09` | **即时反馈**   | 每一次点击都该有轻快、安静的回应，随时可以打断（`≤ 250ms`）。切换时按钮安稳不动，数字不左右乱晃。                |
| `10` | **容错可逆**   | 人都会点错。能挽回的，先帮你做再留一个「撤销」；不可逆的，先说清后果；出错和空白时，永远留一扇能继续往前走的门。 |
| `11` | **人人可用**   | 无论白天还是深夜，用键盘、触屏还是中文输入法，界面都该一样清楚、温和、不刁难人。                                 |

[去翻一翻正反例交互卡片 →](https://tonenote.chendahuang.com/zh/system/principles)

---

## 它看起来是这样

_以下截图会自动跟随你当前的 GitHub 亮色或暗色主题切换。_

<a href="https://tonenote.chendahuang.com/zh/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-showcase-light.webp" />
    <img src="./docs/assets/preview-zh-showcase-light.webp" alt="用 Tone UI 做出的真实作品与网站" width="100%" />
  </picture>
</a>

<p align="center"><sub>使用或借鉴 Tone 风格的真实作品 · <a href="https://tonenote.chendahuang.com/zh/showcase">浏览作品展 →</a><br />如果你也用 Tone UI 做出了作品，欢迎<a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">提交你的 Showcase →</a> · <a href="https://tonenote.chendahuang.com/zh/showcase#submit">查看投稿方式</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-components-light.webp" />
        <img src="./docs/assets/preview-zh-components-light.webp" alt="可交互组件演示" width="100%" />
      </picture>
      <br /><sub>可交互组件演示</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-principles-light.webp" />
        <img src="./docs/assets/preview-zh-principles-light.webp" alt="正反例交互翻转卡与设计规范" width="100%" />
      </picture>
      <br /><sub>正反例翻转卡 · 5 大分组设计规范</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-system-light.webp" />
        <img src="./docs/assets/preview-zh-system-light.webp" alt="默认纯墨单色与实时 OKLCH 配色" width="100%" />
      </picture>
      <br /><sub>亮色 AAA 19.9:1 / 暗色 18.9:1 · 实时 OKLCH</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-zh-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-zh-ai-light.webp" />
        <img src="./docs/assets/preview-zh-ai-light.webp" alt="专为 AI 编程代理设计的按需上下文与离线校验" width="100%" />
      </picture>
      <br /><sub>只拿任务真正需要的内容 · 离线验收</sub>
    </td>
  </tr>
</table>

---

## 交出去之前，自己先看一遍

自动化检查会替你盯着对比度、套娃边框、卡顿动效、手机端热区和套话文案。下面是对上面那张**「改前」**示例真实跑一遍离线审计的结果，以及改干净之后的样子：

```text
$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingBad.tsx
[tone-ui audit] FAIL · 1 file(s) · Clean: 0 · Remaining: 1 · MUST: 7 · SHOULD: 0
  [MUST] TONE-001:3  transition-all
  [MUST] TONE-003:5  font-bold (weights locked to 400 / 500 / 600)
  [MUST] TONE-004:7  outline-none without :focus-visible recovery
  [MUST] TONE-009:5  text-[11px], text-[10px] (12px floor)
  [MUST] TONE-011:3  from-purple-600, to-indigo-600, bg-white
  [MUST] TONE-013:6  "Manage your settings here", "john@acme.com"
  [MUST] TONE-015:8  bg-[#6d28d9]

$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingClean.tsx
[tone-ui audit] PASS · 1 file(s) · Clean: 1 · Remaining: 0 · MUST: 0 · SHOULD: 0
```

- **晨光与深夜，都刚刚好。** 默认纯白（`#ffffff`）与不刺眼的纯黑（`#0a0a0b`），支持暖沙、冷石、纸面画布与 5 套校准强调色，并统一采用 Apple G² 连续曲率圆角（卡片与控件 `superellipse(1.75)`、胶囊 `superellipse(1.06)`、正圆 `round`）。
- **把中文也当成主角。** 从第一行代码起就为双语排印认真打算——自托管 Instrument Sans、Inter、IBM Plex Mono，以及 MiSans、HarmonyOS Sans、OPPO Sans，行距、字重和留白都顺眼耐读。
- **三层 AI 工程体验，100% 离线（`<10ms`）。** `<= 4 KB` 精简 Skill、零依赖离线 CLI（`tone.mjs plan`、`scaffold`、`handoff`、`tokens --slice`、`audit --fix`）、按需加载的 Token 与 CSS 模块切片（`/packs/tone/{tokens,styles}/index.json`），以及 `30 KB` 索引化 `DESIGN.md`——让编程代理只取当前页面真正需要的上下文。
- **一份心意，带去所有屏幕。** 无论是 React 19、Vue 3、零构建 HTML 和文档站，还是 iOS、Android、Flutter、React Native、鸿蒙与微信小程序，都能带着同一种气质出门。

---

## 结合你的技术栈使用

在顶部装好 Skill 之后（支持 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode；DeepSeek Harness 目前仅做运行时环境检测，暂未提供自动安装目录），像平时一样提需求就行：

```text
请用 Tone UI 帮我做一个支持明暗双模式的账单与成员设置页。
遵循 11 条设计原则，完成后帮我验证一遍页面。
```

也可以直接通过 `shadcn` v3 Registry 安装 React 19 组件：

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## 坦诚说一句

Tone UI 并不想赢下所有场景。如果你需要极致的个性张扬、最庞大的社区插件海，或者想从零发散十种完全不同的艺术风格，别的工具会更适合你。我们写了这两份坦诚的对比，把其他方案更强的地方和**不该选 Tone UI 的时候**都摊开来说清楚：

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)**（[在线看 ↗](https://tonenote.chendahuang.com/zh/comparisons)）
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)**

---

<details>
<summary><strong>展开更多：离线 CLI、Vue 3、Vanilla、原生端、隐私说明与本地开发</strong></summary>

### 离线 Skill CLI（`tone.mjs`）

零 npm 依赖本地运行（需 `Node.js 18+`；离线 `plan`、`scaffold`、`tokens --slice` 与 `audit` 均在 `<10ms` 内完成；真机浏览器验收需 `Node.js 22+` 和本机 Chrome/Chromium/Edge），绝不上传源码。

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs plan "SaaS 账单与设置页" --offline
node ~/.agents/skills/tone-ui/scripts/tone.mjs scaffold settings --stack react
node ~/.agents/skills/tone-ui/scripts/tone.mjs tokens --slice geometry --offline
node ~/.agents/skills/tone-ui/scripts/tone.mjs css --slice 03-surfaces-glass
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --fix --write --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs handoff --to reviewer --review-pack .tone/review-pack
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

`check-update` 仅检查 `/.well-known/skills/index.json`（10 分钟节流、2s 超时、`.git` 仓静默），默认只提示不改文件，显式 `--update` 才做 SHA-256 校验更新。设 `TONE_NO_UPDATE_CHECK=1` 可关闭。

### 其他安装方式

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
```

> `@tonenote/cli` 与 `@tone-ui/*` 目前为工作区源码包，尚未发布至 npm。Web 端请直接通过下方 `shadcn` / `shadcn-vue` Registry URL 或静态 CDN 产物接入。

### 支持的技术栈

| 技术栈                                | 内容                                                                                                                                                                                                             |
| :------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 18/19 + Tailwind CSS v4**     | 完整 Registry（原子 UI、模块切片与 Blocks）、工作区 `@tone-ui/sdk` / `@tone-ui/json-render`（基于 `@base-ui/react` + `motion/react`；需 Tailwind v4，非 v4 或零构建项目请使用纯 CSS `/packs/tone/tone.min.css`） |
| **Vue 3 / Nuxt**                      | **38** 个官方 SFC（`/r/tone-vue/registry.json` 共 **43** 项）、Tailwind v4 桥接、OKLCH Composables、GenUI、Takumi OG                                                                                             |
| **Vanilla / HTMX / 文档站 / SolidJS** | 静态产物 `/packs/tone/tone.min.css`、`/packs/tone/tone-vanilla.js`、`/packs/tone/tone-sdk.js`、`/packs/tone/tone-inspector.js`、VitePress / Starlight / Fumadocs 主题桥接                                        |
| **原生端与小程序**                    | `/r/tone/native/*` 导出 SwiftUI、Jetpack Compose、Flutter、React Native、鸿蒙 ArkUI、微信小程序 WXSS Token；完整 GenUI 渲染包目前为源码/本地路径引入（`packages/native-*`）                                      |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 原生端 Token
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

在 `components.json` 中注册 `@tone` 后可简写安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

常用端点（`https://tonenote.chendahuang.com`）：`/r/tone/start.md` · `/r/tone/retrieval-map.json` · `/r/tone/lite.md` · `/packs/tone/tokens/index.json`（6 组切片，2.7–10 KB）· `/packs/tone/styles/index.json`（10 组 CSS 切片）· `/r/tone/recipes/index.md`（8 套样板，含 `ai-chat` 与 `pricing`）· `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/skill/review.md` · `/packs/tone/DESIGN.md`（约 `30 KB` 索引版）· `/r/tone/catalog.json` · `/packs/tone/tokens.json`（W3C DTCG）· `/packs/tone/figma-variables.json` · [OpenUI × AG-UI 示例](./examples/openui-tone-ui/README.md)。

### 本地开发

需要 `Node.js >= 22` 和 `pnpm >= 10`。

```bash
pnpm install
pnpm run dev                            # 构建 Registry 并启动本地工作台
pnpm run build:registry                 # 编译 Token、CSS、Registry、tone.mjs 与 AI 文档
pnpm run validate:registry -- --strict  # 零漂移校验
pnpm run check                          # 类型检查 + oxlint + oxfmt + Vitest
pnpm run build                          # 生产构建 + 10 语言 SSG 预渲染
pnpm run test:e2e                       # Playwright E2E 测试
pnpm run verify:gate                    # 真机视觉（16）+ 动效（12）门禁
pnpm run deploy                         # 完整构建、校验与 Cloudflare 上线
```

### 相关文档

- [设计宪法（`DESIGN.md`，约 30 KB 索引版）](./registry/systems/brands/tone/DESIGN.md) · [原则真源（`principles.ts`）](./packages/core/src/principles.ts) · [更新日志](./CHANGELOG.md) · [贡献指南](./CONTRIBUTING.zh-CN.md)

</details>

---

## 致谢

感谢一路启发我们的开源项目与创作者：[Oil UI](https://github.com/oil-oil/oil-ui)、[Base UI](https://base-ui.com)、[shadcn/ui](https://ui.shadcn.com)、[shadcn-vue](https://www.shadcn-vue.com)、[components.build](https://www.components.build)、[Radix Colors](https://www.radix-ui.com/colors)、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)、[Emil Kowalski](https://emilkowal.ski)、[Rauno Freiberg](https://rauno.me)、[Vercel `json-render`](https://github.com/vercel-labs/json-render)、[`skills.sh`](https://skills.sh)、[Impeccable](https://github.com/pbakaus/impeccable)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[Lucide](https://lucide.dev)，以及 **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0**。（[完整致谢 ↗](https://tonenote.chendahuang.com/zh/about#acknowledgments)）

---

<div align="center">

_愿我们做出的每一款软件，都少一分喧哗，多一分被尊重的感觉。_

[MIT](./LICENSE)

</div>
