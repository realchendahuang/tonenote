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

1. **给人逛的审美图鉴**：在极简中性美术馆外壳下，收录 **200 套**精选开源 **品牌设计系统（100 套）** 与 **视觉美学流派（100 套）**（共 **1,000 个**可交互同源场景，**94 套**已关联上游 GitHub 开源仓库与 SPDX 协议溯源，**146 套**含结构化参考来源）。前端通过轻量 `@tonenote/core/gallery` 索引与按需懒加载 `/packs/:slug/brand.json` 实现客户端瘦身（200 套规模下零 Vite `> 500 kB` 分包告警）。支持 URL 同步筛选（`?kind=` / `?category=` / `?cluster=` / `?polarity=` / `?q=`）与 `/` 快捷键秒搜，像挑黑胶唱片一样凭直觉选定风格，全屏沉浸体验真实交互页面（落地页、工作台、核心交互、登录设置与原语实验室），并可在 `/playground` 实时微调任意一套的色板、圆角与字型，或在 `/compare` 进行双风格同屏交互对比与双主题 CSS 导出。
2. **给 AI 读的同源手册**：不搞侵入式 `shadcn` 覆盖或重型编译管道。每套系统都是一份自洽、同源、可直接运行的审美上下文：
   - `SKILL.md` — AI 第一阅读入口（按任务索引该看哪个页面范例 + 防破版执行流程 + 开源上游溯源）
   - `DESIGN.md` — 深度设计圣经（真实测量色阶、字号字重、表面语法、间距节奏、WCAG 对比度规范、动效与 Anti-Slop 红线）
   - `tokens.css` — 无框架依赖的 CSS 变量与光学材质样式（可选 `?cjk=1` 中英文混排护栏）
   - **多格式主题导出、双主题合并与直出端点** — 一键复制 / 下载 / HTTP 直取 **Tailwind CSS v4 (`@theme`, `/packs/:slug/tailwind-v4.css`)**、**shadcn/ui CSS Variables (`:root` / `.dark` / `@theme inline`, `/packs/:slug/shadcn-theme.css`)**、**W3C DTCG 2025.10 (`tokens.json`)**、**Figma Variables (`figma-variables.json`)**，以及 `/compare` 一键导出的 `[data-theme="a"]` / `[data-theme="b"]` 明暗双主题对比 CSS 包
   - `primitives.tsx` & `examples/*.tsx` — **网站实时渲染的同一份自包含 React + Tailwind 源码**，100% 所见即所得。
   - `cover.tsx` & `@tonenote/core/gallery` — 200 套封套全部拆离为独立视口懒加载组件，搭配超轻量 `gallery-index` 与按需 `/packs/:slug/brand.json` 拉取，确保展馆首屏与路由切换保持极速轻量。

---

## 站内栏目

| 栏目 | 路径 | 内容 |
| :--- | :--- | :--- |
| **设计系统** | `/` (`/$lang`) | 200 套精选品牌设计系统（100）与视觉美学流派（100）封套展墙，支持分类、领域、流派六大谱系、明暗倾向、URL 同步筛选与 `/` 快捷键实时检索 |
| **同屏对比** | `/compare` (`/$lang/compare`) | 任选两套设计系统在相同场景下左右分屏实时交互对比，内置 **72 组**精选反差组合；配备并排 Token Diff 对比面板与 **Dual-Theme Compare Export**（一键复制 / 下载可切换 `[data-theme="a"]` / `[data-theme="b"]` 的明暗双主题 CSS，并支持一键跳转实验室继续调优） |
| **Token 实验室** | `/playground` (`/$lang/playground`) | **交互式 Token Playground**：以 200 套任意设计系统为基底，60fps 零重载调优明暗极性、主色、画布/表面色、圆角尺度与字型搭配（含 CJK 混排开关），内置 4 组实时 **WCAG 2.1 AA 对比度验算与一键自动修正**，支持 URL 分享链接与 Tailwind v4 / shadcn/ui / W3C DTCG / `tokens.css` 即时多格式导出 |
| **关于** | `/about` (`/$lang/about`) | 氛围手册初心、实时图鉴统计、四条设计坚持与 Clean-room 开源规范 |

### 最新里程碑（Phase 7 · 双百图鉴 200 套收官 + 客户端极速瘦身，`TN-BRAND-171`..`200`）

- **客户端分包瘦身（Client Bundle Slimming）**：拆分超轻量 `@tonenote/core/gallery` 浏览器索引（~199 kB / 70 kB gzip），详情页、对比台、实验室与交付弹窗按需异步拉取 `/packs/:slug/brand.json`（`pack-client` 仅 ~11 kB / 4.7 kB gzip），200 套 / 1,000 场景规模下最大客户端 JS chunk 仅 ~244 kB（77 kB gzip），彻底消除 Vite `> 500 kB` 分包告警。
- **Wave F · 8 套标杆品牌设计系统（品牌 92 → 100）**：`datadog-ops`（`TN-BRAND-171`, `developer-tool`）、`miro-whiteboard`（`TN-BRAND-172`, `productivity-workspace`）、`monocle-magazine`（`TN-BRAND-173`, `media-publishing` 8 套）、`audi-ui`（`TN-BRAND-174`, `automotive-industrial` 6 套）、`dyson-engineering`（`TN-BRAND-175`, `hardware-minimal` 5 套）、`riot-valorant`（`TN-BRAND-176`, `gaming-entertainment` 6 套）、`prime-vue`（`TN-BRAND-177`, MIT · `developer-tool`）、`vuetify-studio`（`TN-BRAND-178`, MIT · `developer-tool`）
- **Wave F · 22 套视觉美学流派（流派 78 → 100，六大谱系 100/100 零孤儿）**：
  - `calm-organic`（17 套）：`scandinavian-hygge`、`kyoto-matcha-tea`、`desert-adobe-santa-fe`、`ayurveda-indigo-dye`
  - `tactile-optical`（16 套）：`frosted-acrylic-fluent`、`porcelain-celadon-glaze`、`brushed-titanium-watch`、`stained-glass-tiffany`
  - `print-editorial`（16 套）：`letterpress-woodtype`、`maritime-nautical-chart`、`vintage-passport-stamp`、`astronomical-star-atlas`
  - `art-pop`（17 套）：`op-art-vasarely`、`psychedelic-60s-poster`、`soviet-space-mosaic`、`ukiyo-woodblock-poster`
  - `retro-computing`（17 套）：`amiga-workbench-13`、`nextstep-cube-ui`、`one-dark-atom`（MIT）
  - `gaming-scifi`（17 套）：`pipboy-phosphor-crt`、`mecha-cockpit-anime`、`holographic-iridescent`（`#200` 双百收官旗舰）

---

## 多种零门槛喂给 AI 与设计工具的方式

1. **零依赖 CLI（`@tonenote/cli`，推荐本地快速落盘）**  
   无需全局安装、零第三方依赖，原子写入项目 `.tonenote/<slug>/`，零污染 `src/`：
   ```bash
   npx @tonenote/cli pull <slug> [--cjk] [--format all|core|tailwind|shadcn|dtcg|figma] [--dir <path>]
   npx @tonenote/cli list [--kind brand|movement] [--category <cat>] [--mode light|dark]
   npx @tonenote/cli search "liquid glass"
   npx @tonenote/cli info <slug>
   ```
2. **渐进式 URL / Remote MCP（推荐给 Claude Code / Cursor / Antigravity）**  
   直接把线上入口发给 Agent，或一键复制站内弹窗中的 Remote MCP (`/mcp`) 配置，让它按 `SKILL.md` 按需查阅对应场景代码：
   - `https://tonenote.cherrybook.cc/packs/<brand>/SKILL.md`（支持 `?cjk=1`）
   - `https://tonenote.cherrybook.cc/mcp`（Streamable HTTP JSON-RPC 2.0）
3. **Tailwind v4 / shadcn/ui / Figma 主题 HTTP 直出**  
   支持通过边缘 HTTP 端点（支持 `?cjk=1`、ETag/304 与 CORS）或在站内「交付 AI」抽屉直接切换复制：
   - `https://tonenote.cherrybook.cc/packs/<brand>/tailwind-v4.css`（Tailwind CSS v4 `@theme` + `@custom-variant dark`）
   - `https://tonenote.cherrybook.cc/packs/<brand>/shadcn-theme.css`（shadcn/ui `:root` / `.dark` / `@theme inline`）
   - `https://tonenote.cherrybook.cc/packs/<brand>/tokens.json`（W3C DTCG 2025.10）与 `figma-variables.json`（Figma Variables）
4. **本地 ZIP 归档 & 单文件全量 Prompt**  
   一键下载 `/packs/<brand>/bundle.zip`（内置全量文档、CSS 预设、DTCG/Figma JSON 与场景 TSX），或针对无联网终端的网页对话窗口（v0 / Lovable / Chat）在站内抽屉按需勾选场景拼接复制。

---

## 仓库结构

```text
tonenote/
├── specs/
│   └── brand.schema.json            # 品牌设计系统清单校验规范（含 openSource / references / 5 场景强约束）
├── registry/
│   ├── README.md                    # 品牌包结构、Clean-room 与字体策略规范
│   └── brands/                      # 200 套自洽设计系统目录（100 品牌 + 100 流派，即官网渲染源与 AI 交付包）
├── packages/
│   ├── core/                        # 轻量化核心：类型定义、作用域隔离、Tailwind v4 / shadcn / 双主题对比 / DTCG / Figma 导出、WCAG 2.1 验算、CJK 注入、ZIP 打包
│   └── cli/                         # 零依赖 @tonenote/cli（list / search / info / pull，直接落盘至 .tonenote/）
├── scripts/                         # build-registry.ts、validate-registry.ts（8 项强校验门禁）、generate-brand-assets.mjs
└── apps/web/                        # Cloudflare Workers + Hono (/packs/*, /api/brands, /mcp, /llms.txt) + Vite + React SPA（展馆 / /compare / /playground）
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
