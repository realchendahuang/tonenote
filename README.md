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

1. **给人逛的审美图鉴**：在极简中性美术馆外壳下，收录 **150 套**精选开源 **品牌设计系统（80 套）** 与 **视觉美学流派（70 套）**（共 **750 个**可交互同源场景，**84 套**已关联上游 GitHub 开源仓库与 SPDX 协议溯源，**96 套**含结构化参考来源）。支持 URL 同步筛选（`?kind=` / `?category=` / `?cluster=` / `?polarity=` / `?q=`）与 `/` 快捷键秒搜，像挑黑胶唱片一样凭直觉选定风格，全屏沉浸体验真实交互页面（落地页、工作台、核心交互、登录设置与原语实验室）。
2. **给 AI 读的同源手册**：不搞侵入式 `shadcn` 覆盖或重型编译管道。每套系统都是一份自洽、同源、可直接运行的审美上下文：
   - `SKILL.md` — AI 第一阅读入口（按任务索引该看哪个页面范例 + 防破版执行流程 + 开源上游溯源）
   - `DESIGN.md` — 深度设计圣经（真实测量色阶、字号字重、表面语法、间距节奏、WCAG 对比度规范、动效与 Anti-Slop 红线）
   - `tokens.css` — 无框架依赖的 CSS 变量与光学材质样式（可选 `?cjk=1` 中英文混排护栏）
   - **多格式主题导出** — 一键复制 / 下载 **Tailwind CSS v4 (`@theme`)**、**shadcn/ui CSS Variables (`:root` / `.dark` / `@theme inline`)**、**W3C DTCG 2025.10 (`tokens.json`)** 与 **Figma Variables (`figma-variables.json`)**
   - `primitives.tsx` & `examples/*.tsx` — **网站实时渲染的同一份自包含 React + Tailwind 源码**，100% 所见即所得。
   - `cover.tsx` — 150 套全部拆离为独立视口懒加载封套组件，确保展馆首屏轻量极速。

---

## 站内栏目

| 栏目 | 路径 | 内容 |
| :--- | :--- | :--- |
| **设计系统** | `/` (`/$lang`) | 150 套精选品牌设计系统（80）与视觉美学流派（70）封套展墙，支持分类、领域、流派六大谱系、明暗倾向、URL 同步筛选与 `/` 快捷键实时检索 |
| **同屏对比** | `/compare` (`/$lang/compare`) | 任选两套设计系统在相同场景下左右分屏实时交互对比，内置 48 组精选反差组合 |
| **关于** | `/about` (`/$lang/about`) | 氛围手册初心、实时图鉴统计、四条设计坚持与 Clean-room 开源规范 |

### 最新收录（Wave C · 10 套极简硬件、主机游戏与经典美学流派，`TN-BRAND-141`..`150`）

- **极简硬件与工业设计（`hardware-minimal`）**：`teenage-engineering`（Teenage Engineering）、`leica-kamera`（Leica Kamera）、`polestar-ev`（Polestar EV Minimal）
- **主机掌机与游戏娱乐（`gaming-entertainment`）**：`nintendo-switch`（Nintendo Switch OS）、`steam-deck`（Steam Deck OS）、`twitch-live`（Twitch Live）
- **视觉美学流派与开源色板（`aesthetic-movement`）**：`synthwave-outrun`（SynthWave '84 Outrun，MIT）、`monokai-classic`（Monokai Classic，MIT）、`topographic-cartography`（Topographic Cartography）、`terracotta-mediterranean`（Terracotta Mediterranean）

---

## 多种零门槛喂给 AI 与设计工具的方式

1. **渐进式 URL / Remote MCP（推荐给 Claude Code / Cursor / Antigravity）**  
   直接把线上入口发给 Agent，或一键复制站内弹窗中的 Remote MCP (`/mcp`) 配置，让它按 `SKILL.md` 按需查阅对应场景代码：
   - `https://tonenote.cherrybook.cc/packs/<brand>/SKILL.md`（支持 `?cjk=1`）
   - `https://tonenote.cherrybook.cc/mcp`（Streamable HTTP JSON-RPC 2.0）
2. **极简本地落盘（`.tonenote/`）**  
   一键下载 `/packs/<brand>/bundle.zip`（内置 `SKILL.md`、`DESIGN.md`、`tokens.css`、`tailwind-v4.css`、`shadcn-theme.css`、`tokens.json`、`figma-variables.json` 与全量场景 TSX），或使用一条 `curl` + `unzip` 命令解压到项目 `.tonenote/<brand>/`，零污染 `src/`。
3. **Tailwind v4 / shadcn/ui / Figma 主题直出**  
   在站内「交付 AI」抽屉直接切换复制 Tailwind CSS v4 `@theme`、shadcn/ui `globals.css` 主题变量、W3C DTCG 2025.10 或 Figma Variables JSON。
4. **单文件全量 Prompt**  
   针对无联网终端的网页对话窗口（v0 / Lovable / Chat），站内抽屉一键勾选需要的场景并拼接复制。

---

## 仓库结构

```text
tonenote/
├── specs/
│   └── brand.schema.json            # 品牌设计系统清单校验规范（含 openSource / references / 5 场景强约束）
├── registry/
│   ├── README.md                    # 品牌包结构、Clean-room 与字体策略规范
│   └── brands/                      # 150 套自洽设计系统目录（80 品牌 + 70 流派，即官网渲染源与 AI 交付包）
├── packages/core/                   # 轻量化核心：类型定义、作用域隔离、Tailwind v4 / shadcn / DTCG / Figma 导出、CJK 注入、ZIP 打包
├── scripts/                         # build-registry.ts、validate-registry.ts（8 项强校验门禁）、generate-brand-assets.mjs
└── apps/web/                        # Cloudflare Workers + Hono (/packs/*, /api/brands, /mcp, /llms.txt) + Vite + React SPA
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

采用 **MIT License** 开源。所有品牌设计系统均标注为 **Unofficial Clean-room Open-Source Study**：不包含任何原厂商标矢量 Logo 或闭源专有字体二进制文件，所有示例业务文案均为 ToneNote 原创构建。
