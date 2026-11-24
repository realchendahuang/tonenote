# ToneNote · 氛围手册

> **收藏顶级界面美学，写成 AI 读得懂的氛围手册。**  
> Curating iconic UI aesthetics into context packs coding agents actually follow (`https://tonenote.cherrybook.cc`).

---

## 为什么做 ToneNote · 氛围手册？

在 AI Coding 时代（Cursor、Claude Code、Antigravity、v0、Lovable 等），让 AI 写出“能跑的界面”不再困难，难的是写出真正有质感的界面。默认输出往往落入 **AI Slop（廉价感）**：刺眼的紫蓝渐变、生硬圆角、毫无节制的重阴影与混乱的信息密度。

市面上常见的两类解法都只走了一半：

- **纯文字 `DESIGN.md` 清单**：缺少可交互的多场景页面代码范例（Few-shot），AI 仍旧只能照着想象“盲写”布局；
- **散装组件市场 / 重型 CLI 装包**：零件各自为政拼成“缝合怪”，或者强行往用户老项目里塞模板与覆盖组件，破坏原有结构。

**ToneNote · 氛围手册** 将「审美图鉴」与「AI 设计手册」合二为一：

1. **分馆清晰的审美展馆**：在极简中性美术馆外壳下，将「设计系统」板块清晰划分为 **品牌参考（Brand References）** 与 **风格主题（Style Themes）** 两座独立展馆——平时逛馆互不打扰（品牌按行业领域浏览、风格主题按六大谱系浏览），主动检索时支持 `/` 快捷键全站分段搜索。点开即可全屏沉浸体验同源可交互场景（落地页、工作台、核心交互、登录设置与原语实验室），并可在 `/playground` 实时微调任意一套的色板、圆角与字型，或在 `/compare` 进行双风格同屏交互对比与双主题 CSS 导出。
2. **给 AI 读的同源上下文包（Context Pack）**：不搞侵入式 `shadcn` 覆盖或重型编译管道。每一套都是一份自洽、同源、可直接运行的审美上下文：
   - `pack.json` — 结构化元信息、字体替代策略、图标/动效规范、开源溯源或风格参考资料
   - `SKILL.md` — AI 第一阅读入口（按任务索引该看哪个页面范例 + 防破版执行流程）
   - `DESIGN.md` — 深度设计圣经（真实测量色阶、字号字重、表面语法、间距节奏、WCAG 对比度规范、动效与 Anti-Slop 红线）
   - `tokens.css` — 无框架依赖的 CSS 变量与光学材质样式（可选 `?cjk=1` 中英文混排护栏）
   - **多格式主题导出、双主题合并与直出端点** — 一键复制 / 下载 / HTTP 直取 **Tailwind CSS v4 (`@theme`, `/packs/:slug/tailwind-v4.css`)**、**shadcn/ui CSS Variables (`:root` / `.dark` / `@theme inline`, `/packs/:slug/shadcn-theme.css`)**、**W3C DTCG 2025.10 (`tokens.json`)**、**Figma Variables (`figma-variables.json`)**，以及 `/compare` 一键导出的 `[data-theme="a"]` / `[data-theme="b"]` 明暗双主题对比 CSS 包
   - `primitives.tsx` & `examples/*.tsx` — **网站实时渲染的同一份自包含 React + Tailwind 源码**，100% 所见即所得。

---

## 站内栏目

| 栏目             | 路径                                                | 内容                                                                                                                                                                                                  |
| :--------------- | :-------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **品牌参考**     | `/` (`/$lang`) · `/$lang/brands/$slug`              | 真实科技产品与开源设计系统的净室研读，按行业领域与明暗倾向浏览，提供上游开源协议与 Clean-room 溯源                                                                                                    |
| **风格主题**     | `/themes` (`/$lang/themes`) · `/$lang/themes/$slug` | 由艺术流派、材质工艺与复古计算文化演绎的非品牌界面风格，按六大谱系浏览，附带灵感参考与自由落地能力                                                                                                    |
| **同屏对比**     | `/compare` (`/$lang/compare`)                       | 任选两套品牌参考或风格主题在相同场景下左右分屏实时交互对比，支持按品牌对决 / 风格碰撞 / 跨界反差筛选精选组合，配备并排 Token Diff 与双主题 CSS 导出                                                   |
| **Token 实验室** | `/playground` (`/$lang/playground`)                 | 以任意品牌参考或风格主题为基底，60fps 零重载调优明暗极性、主色、画布/表面色、圆角尺度与字型搭配（含 CJK 混排开关），内置 4 组实时 **WCAG 2.1 AA 对比度验算与一键自动修正**，支持 URL 分享与多格式导出 |
| **关于**         | `/about` (`/$lang/about`)                           | 氛围手册初心、双馆架构与四条设计坚持                                                                                                                                                                  |

---

## 多种零门槛喂给 AI 与设计工具的方式

1. **零依赖 CLI（`@tonenote/cli`，推荐本地快速落盘）**  
   无需全局安装、零第三方依赖，原子写入项目 `.tonenote/<slug>/`，零污染 `src/`：
   ```bash
   npx @tonenote/cli pull <slug> [--cjk] [--format all|core|tailwind|shadcn|dtcg|figma] [--dir <path>]
   npx @tonenote/cli list [--kind brand|theme] [--category <cat>] [--mode light|dark]
   npx @tonenote/cli search "liquid glass"
   npx @tonenote/cli info <slug>
   ```
2. **渐进式 URL / Remote MCP（推荐给 Claude Code / Cursor / Antigravity）**  
   直接把线上入口发给 Agent，或一键复制站内弹窗中的 Remote MCP (`/mcp`) 配置，让它按 `SKILL.md` 按需查阅对应场景代码：
   - `https://tonenote.cherrybook.cc/packs/<slug>/SKILL.md`（支持 `?cjk=1`）
   - `https://tonenote.cherrybook.cc/mcp`（Streamable HTTP JSON-RPC 2.0）
3. **Tailwind v4 / shadcn/ui / Figma 主题 HTTP 直出**  
   支持通过边缘 HTTP 端点（支持 `?cjk=1`、ETag/304 与 CORS）或在站内「交付 AI」抽屉直接切换复制：
   - `https://tonenote.cherrybook.cc/packs/<slug>/tailwind-v4.css`（Tailwind CSS v4 `@theme` + `@custom-variant dark`）
   - `https://tonenote.cherrybook.cc/packs/<slug>/shadcn-theme.css`（shadcn/ui `:root` / `.dark` / `@theme inline`）
   - `https://tonenote.cherrybook.cc/packs/<slug>/tokens.json`（W3C DTCG 2025.10）与 `figma-variables.json`（Figma Variables）
4. **本地 ZIP 归档 & 单文件全量 Prompt**  
   一键下载 `/packs/<slug>/bundle.zip`（内置全量文档、CSS 预设、DTCG/Figma JSON 与场景 TSX），或针对无联网终端的网页对话窗口（v0 / Lovable / Chat）在站内抽屉按需勾选场景拼接复制。

---

## 仓库结构（面向多板块演进）

```text
tonenote/
├── specs/
│   └── system-pack.schema.json      # 设计系统包清单校验规范（brands / themes 强约束）
├── registry/
│   ├── README.md                    # Registry 结构、Clean-room 与字体策略规范
│   └── systems/                     # 「设计系统」板块真源（未来同级可扩展 components/、motion/）
│       ├── brands/<slug>/pack.json  # 品牌参考（TN-BRAND-xxx, kind="brand"）
│       └── themes/<slug>/pack.json  # 风格主题（TN-THEME-xxx, kind="theme"）
├── packages/
│   ├── core/                        # 轻量化核心：类型定义、作用域隔离、Tailwind v4 / shadcn / 双主题对比 / DTCG / Figma 导出、WCAG 2.1 验算、CJK 注入、ZIP 打包
│   └── cli/                         # 零依赖 @tonenote/cli（list / search / info / pull，直接落盘至 .tonenote/）
├── scripts/                         # build-registry.ts、validate-registry.ts、generate-brand-assets.mjs
└── apps/web/                        # Cloudflare Workers + Hono (/packs/*, /api/systems, /mcp, /llms.txt) + Vite + React SPA
```

---

## 本地开发与校验

```bash
pnpm install
pnpm run validate:registry -- --strict
pnpm run check
pnpm run typecheck:tsc
pnpm run build
pnpm run dev
```

---

## License

采用 **MIT License** 开源。所有品牌参考条目均标注为 **Unofficial Clean-room Open-Source Study**：不包含任何原厂商标矢量 Logo 或闭源专有字体二进制文件，所有示例业务文案均为 ToneNote 原创构建。
