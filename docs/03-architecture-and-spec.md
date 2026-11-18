# ToneNote 三层正交架构与开源交付规范

> 核心原则：**任何优秀的设计都可以拿过来，但必须经过“语义化解耦”与“双端格式化”，变成同一套有机体系里的标准积木。**

---

## 一、 核心架构：风格 × 系统 × 组件与交互

ToneNote 用三层解耦架构彻底解决“组件拼在一起像缝合怪”的问题：

```text
┌────────────────────────────────────────────────────────────────────┐
│ Layer 1 · Design Styles（设计风格馆 / 美学预设）                     │
│  - 定义一套完整的视觉气质：色彩倾向、字体配对、表面材质、圆角曲率、   │
│    阴影/边框哲学、动效物理性格、AI 禁止使用的反模式（Anti-patterns）   │
└───────────────────────────────┬────────────────────────────────────┘
                                │ 编译映射为标准化 CSS 变量与规则
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│ Layer 2 · Design System（设计系统底座 / AI 宪法）                   │
│  - 统一语义 Token 接口（bg / surface / ink / border / radius / ease）│
│  - 实时 Theme Customizer（密度、主色、圆角微调）                     │
│  - 一键导出：DESIGN.md / SKILL.md / tokens.css / .cursorrules       │
└───────────────────────────────┬────────────────────────────────────┘
                                │ 所有组件源码严禁写死样式，只读语义 Token
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│ Layer 3 · Components & Craft（组件与 UI/UX 交互库）                 │
│  - 基础交互控件 · 导航与浮层 · 内容排版 · 微交互动效 · UX 体验模式     │
│  - 自动编译为 shadcn Registry JSON / 独立 TSX / AI 改造 Prompt / MCP │
└────────────────────────────────────────────────────────────────────┘
```

### 这套架构带来 3 个直接效果
1. **全局一键换肤**：网站顶部常驻 **Style Switcher**。切换风格时，全站所有手记里的组件与交互 Demo 同步变化，直观验证“同一套交互在不同格调下的表现”。
2. **防止 AI 破版与风格漂移**：开发者选好自己项目的格调并导出 `DESIGN.md` + `tokens.css` 后，拉取 ToneNote 任意组件都能天然融入现有系统。
3. **外部贡献天然一致**：社区贡献者只要遵守 `specs/token-schema.draft.json` 的语义 Token 契约，提交的组件就能自动兼容全站已有和未来的所有风格预设。

---

## 二、 站内频道与内容组织

| 频道 | 收纳重点 | 典型例子 |
| :--- | :--- | :--- |
| **1. Styles（设计风格）** | 整站级的视觉美学与物理规则预设 | Swiss Editorial 瑞士编辑风、Precision Dark 精密暗黑、Tactile Glass 轻拟物/液态玻璃、Warm Paper 暖纸刊物风 |
| **2. Components（高质感组件）** | AI 默认容易写丑、缺状态机的基础与复合控件 | 多层级按压按钮、级联菜单、Command Palette、二合一登录框、数据表滚动指示器、AI 流式消息气泡 |
| **3. Interactions（UI/UX 微交互）** | 让产品“感觉对了”的物理动效与连续性细节 | 拖拽避让排序、卡片消失四法、滚动驱动倾斜/翻面、选项键按住显隐提示、错误态微震反馈 |
| **4. Patterns & Specs（体验法则与排版）** | 跨组件的系统决策、无障碍与排版规律 | 中英文混排与智能断行、Toast vs 内联通知选型规则、加载态/骨架屏连续性诊断、浮层层级规则 |

---

## 三、 每个条目的“标准五件套”交付物

无论灵感来自真实软件还是开源佳作，进入 ToneNote 的每一个正式条目都应包含以下 5 部分：

1. **可交互沙盒（Live Playground）**：
   - 支持直接上手交互（点击、拖拽、键盘导航）；
   - 鼓励提供 **Before（AI 默认平庸实现） vs After（ToneNote 精修版）** 对比开关；
   - 支持关键参数滑块实时调试（如动效时长、圆角系数、表面密度）及明暗/全局风格实时联动。
2. **设计决策卡（Design Spec）**：
   - 背景痛点（为什么默认写法不好）；
   - 适用范围 / 不适用范围（When to use / When NOT to use）；
   - 核心规则与量化参数表（时长 ms、曲线 cubic-bezier/spring、间距比例公式、a11y 焦点规则）。
3. **干净源码与一键安装（Code & Registry）**：
   - 自动打包为兼容 `shadcn` CLI 的静态 JSON（`npx shadcn@latest add https://<domain>/r/<slug>.json`）；
   - 提供零多余依赖的干净 TSX / Tailwind v4 源码直接复制。
4. **Agent 交付包（Prompt + Skill + MCP）**：
   - **防破版改造 Prompt**：明确要求 Agent 先读当前仓库的 Token 与现有组件库，优先在原组件 API 上升级材质与交互，不乱改页面布局与无障碍属性，附交付自检项；
   - 自动索引进全库 `llms.txt`、标准 `SKILL.md` 及开源只读 MCP Server。
5. **版权与灵感溯源（Credits & License）**：
   - 严格区分“开源适配”与“洁净重写”（见第四节）。

---

## 四、 开源合规与版权红线（核心治理原则）

ToneNote 目标是“把所有优秀设计聚合起来并完全开源”，必须从第一天立住干净、受设计社区尊重的合规规则：

1. **只收录宽松开源协议代码（MIT / Apache-2.0 / BSD / ISC）**：
   - 对符合条件的开源组件改编/Token 化后收录时，必须在 `meta.json` 与详情页显式保留原仓库 `sourceUrl`、原作者 `author` 与原始 `license`；
   - 严禁直接搬运闭源商业库（如付费 Pro 块、未授权模板、AGPL/专有源码）进仓库。
2. **非开源站点与真实 App 的优秀设计 → Clean-room（洁净室）原创重写**：
   - 借鉴真实软件或设计专栏（如 Linear、Raycast、`detail.design`、`vibedesign.tips` 等）展示的**设计原理、数学/物理参数与交互规律**（思想与规律不受代码版权限制）；
   - 由自己或贡献者用原创 MIT 代码从零实现，并在 `meta.json` 的 `inspiredBy` 字段大方署名并外链回原出处。
3. **CI 自动化质量门禁**：
   - PR 自动校验：`meta.json` 必须通过 Schema 校验、禁止出现未授权来源标记、源码不得硬编码裸颜色（强制走语义 Token）、必须通过 TypeScript 类型检查与基本无障碍属性检查。

---

## 五、 推荐技术栈（全免费开源托管方案）

| 层级 | 选型 | 理由 |
| :--- | :--- | :--- |
| **Monorepo 管理** | `pnpm` workspace + `turbo`（可选） | 方便同时管理官网展示站、Registry 构建器与独立 `tonenote-mcp` 包 |
| **官网与文档站** | **Next.js (App Router, Static Export)** + TypeScript | 生成静态站可零成本托管于 Cloudflare Pages / Vercel，兼顾 SEO 与客户端交互沙盒 |
| **样式引擎** | **Tailwind CSS v4** (`@theme`) + 原生 CSS Variables | 天然映射 ToneNote 语义 Token，也是当前 AI 模型生成精准度最高的前端样式体系 |
| **无障碍与动效基建** | **Base UI / Radix Primitives** + **Motion** | 保障焦点环、键盘操作、ARIA 语义与物理弹簧动效底层质量 |
| **组件分发协议** | **兼容 `shadcn` Registry Schema** | 构建阶段把 `registry/items/*` 与 `registry/styles/*` 编译为 `/public/r/*.json`，无需后端数据库 |
| **AI Agent 直连** | 轻量开源 **MCP Server** + `/llms.txt` | MCP Server 通过 `npx` 在本地运行并拉取静态 JSON 索引，零服务端算力成本即可服务 Cursor / Claude Code |
| **国际化** | 首发 **中英双语（`zh` / `en`）** | 目录级分离 `spec.zh.md` / `spec.en.md`，预留社区 PR 扩充多语言 |
