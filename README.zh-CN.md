<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="60" height="60" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**不要紫色渐变，不要凑数副标题。**

_面向人类与 AI 编程代理的设计系统。_

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://tonenote.chendahuang.com/zh">在线官网 →</a> ·
  <a href="https://tonenote.chendahuang.com/zh/components">组件库</a> ·
  <a href="https://tonenote.chendahuang.com/zh/system/principles">11 条原则</a> ·
  <a href="https://tonenote.chendahuang.com/zh/ai">给 AI 用</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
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
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — 不要紫色渐变，不要凑数副标题。" width="100%" />
  </picture>
</a>

</div>

---

让 AI 帮你写界面，结果常常长一个样：紫色渐变、卡片套卡片、发光胶囊，还有把标题又重复一遍的副标题。

**Tone UI（v1.3）** 想把这些都去掉。它用 11 条直白好记的设计原则、一张干净的中性画布和一套真机验证机制，让人和 AI 都能稳定做出安静、耐看、好用的产品界面。

---

## 11 条设计原则

> _简约不简单，克制不放肆。_

| 编号 | 原则           | 一句话说清楚                                                                      |
| :--- | :------------- | :-------------------------------------------------------------------------------- |
| `01` | **奥卡姆剃刀** | 删掉它不影响理解和操作，那就删掉。                                                |
| `02` | **关注点分离** | 一页只做好一件事，别把横幅和推广塞进干活的界面里。                                |
| `03` | **渐进披露**   | 常用的直接摆在眼前，默认项静默生效，低频高级功能收起来按需展开。                  |
| `04` | **层次分明**   | 靠留白和对齐分出层级，别靠层层套边框；毛玻璃只给浮在上面的东西。                  |
| `05` | **单一焦点**   | 一屏只留一个主角。90% 中性底色、9% 单色墨阶、≤ 1% 强调色。                        |
| `06` | **直觉优先**   | 形状和常见图标一眼能看懂的，就别再写一句话解释。                                  |
| `07` | **清晰可辨**   | 选项摆出来让你选，不考记性。不要凑数副标题和假占位词，按钮直写「动词 + 对象」。   |
| `08` | **习惯一致**   | 顺应大家用熟的习惯（`⌘K`、`Esc`），全站保持同一套语言和组件气质。                 |
| `09` | **即时反馈**   | 过渡轻快克制、随时能打断（`≤ 250ms`）。切换时按钮不跳位，数字不抖动，加载不变宽。 |
| `10` | **容错可逆**   | 能撤销的直接做再给撤销；不可逆的先说清楚后果；出错和空状态永远指明下一步。        |
| `11` | **人人可用**   | 亮暗都清楚，键盘焦点看得见，手机热区够大，中文输入法按回车选词不误提交。          |

[去体验可以翻转的正反例卡片 →](https://tonenote.chendahuang.com/zh/system/principles)

---

## 界面一览

|                            亮色                             |                            暗色                            |
| :---------------------------------------------------------: | :--------------------------------------------------------: |
|  ![组件台亮色](./docs/assets/preview-components-light.png)  |  ![组件台暗色](./docs/assets/preview-components-dark.png)  |
|                   _194 项可交互组件演示_                    |              _干净克制的暗色层级，零泛灰眩光_              |
| ![设计原则亮色](./docs/assets/preview-principles-light.png) | ![设计原则暗色](./docs/assets/preview-principles-dark.png) |
|               _原则与工艺 · 正反例交互翻转卡_               |                 _5 大分组、27 项设计规范_                  |
|   ![Tokens 亮色](./docs/assets/preview-system-light.png)    |   ![Tokens 暗色](./docs/assets/preview-system-dark.png)    |
|             _默认纯墨单色 · AAA 19.9:1 对比度_              |            _暗色 AAA 18.9:1 与实时 OKLCH 配色_             |
|     ![给 AI 用亮色](./docs/assets/preview-ai-light.png)     |     ![给 AI 用暗色](./docs/assets/preview-ai-dark.png)     |
|          _专为 AI 设计 · 按需加载，省下大量上下文_          |               _离线验收与一键复制场景提示词_               |

---

## 为真实产品而生

- **默认足够干净，需要时也能换风格。** 默认纯白（`#ffffff`）和纯净暗黑（`#0a0a0b`），另外内置暖沙、冷石、纸张画布和 5 套经过对比度校准的强调色。
- **中英文排印原生舒服。** 自托管 Instrument Sans、Inter、IBM Plex Mono 与可切换中文字体（MiSans、HarmonyOS Sans、OPPO Sans），字阶、行高和间距开箱即用。
- **改完自己会检查。** 内置 52 条自动检查，覆盖对比度、嵌套边框、动效事故、手机端触控和文案套话，不让 AI 把界面改歪。
- **一份规范，跨端通用。** 提供完整的 React 19 和 Vue 3 组件库、零构建纯 CSS、受约束生成式 UI，并能同源导出 iOS、Android、Flutter、React Native、鸿蒙和微信小程序 Token。

---

## 快速上手

### 给 AI 编程代理用

支持 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode 和 DeepSeek Harness。

```bash
npx skills add realchendahuang/tonenote
```

装好直接提需求就行：

```text
请用 Tone UI 帮我做一个支持明暗双模式的账单与成员设置页。
严格遵循 11 条设计原则，交付前帮我验证一遍页面。
```

### 在 React + Tailwind CSS 中使用

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## 客观横向对比

Tone UI 并不适合所有项目。我们整理了两份坦诚的对比，明确写清其他方案强在哪里，以及**什么场景不要选 Tone UI**：

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)**（[在线看 ↗](https://tonenote.chendahuang.com/zh/comparisons)）
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)**

---

<details>
<summary><strong>展开更多：离线 CLI、Vue 3、Vanilla、原生端、隐私说明与本地开发</strong></summary>

### 离线 Skill CLI（`tone.mjs`）

零 npm 依赖本地运行（需 `Node.js 18+`；真机浏览器验收需 `Node.js 22+` 和本机 Chrome/Chromium/Edge），绝不上传源码。

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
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
npx @tonenote/cli skill install --global
```

### 支持的技术栈

| 技术栈                                | 内容                                                                                                                                                                 |
| :------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**        | **234** 项 Registry（**116** 原子 UI、**14** 模块切片、**10** Blocks）、`@tone-ui/sdk`、**59 组件** `@tone-ui/json-render`（基于 `@base-ui/react` + `motion/react`） |
| **Vue 3 / Nuxt**                      | **38** 个官方 SFC（`/r/tone-vue/registry.json` 共 **43** 项）、Tailwind v4 桥接、OKLCH Composables、GenUI、Takumi OG                                                 |
| **Vanilla / HTMX / 文档站 / SolidJS** | `tone.min.css`、`tone-vanilla.js`、`tone-sdk.js`、`tone-inspector.js`、VitePress / Starlight / Fumadocs 主题桥接                                                     |
| **原生端与小程序**                    | SwiftUI、Jetpack Compose、Flutter、React Native、鸿蒙 ArkUI、微信小程序 WXSS（`/r/tone/native/*`）                                                                   |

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

常用端点（`https://tonenote.chendahuang.com`）：`/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json`（W3C DTCG）· `/packs/tone/figma-variables.json` · [OpenUI × AG-UI 示例](./examples/openui-tone-ui/README.md)。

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

- [设计宪法（`DESIGN.md`）](./registry/systems/brands/tone/DESIGN.md) · [原则真源（`principles.ts`）](./packages/core/src/principles.ts) · [更新日志](./CHANGELOG.md) · [贡献指南](./CONTRIBUTING.zh-CN.md)

</details>

---

## 致谢

感谢以下优秀开源项目与创作者：[Oil UI](https://github.com/oil-oil/oil-ui)、[Base UI](https://base-ui.com)、[shadcn/ui](https://ui.shadcn.com)、[shadcn-vue](https://www.shadcn-vue.com)、[components.build](https://www.components.build)、[Radix Colors](https://www.radix-ui.com/colors)、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)、[Emil Kowalski](https://emilkowal.ski)、[Rauno Freiberg](https://rauno.me)、[Vercel `json-render`](https://github.com/vercel-labs/json-render)、[`skills.sh`](https://skills.sh)、[Impeccable](https://github.com/pbakaus/impeccable)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[Lucide](https://lucide.dev)，以及 **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0**。（[完整致谢 ↗](https://tonenote.chendahuang.com/zh/about#acknowledgments)）

---

## Star History

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

## License

[MIT](./LICENSE)
