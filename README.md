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

1. **给人逛的审美图鉴**：在极简中性美术馆外壳下，收录 **100 套**精选开源 **品牌设计系统（50 套）** 与 **视觉美学流派（50 套）**。像挑黑胶唱片一样凭直觉选定风格，全屏沉浸体验真实交互页面（落地页、工作台、核心交互、登录设置与原语实验室）。
2. **给 AI 读的同源手册**：不搞侵入式 `shadcn` 覆盖或重型编译管道。每套系统都是一份自洽、同源、可直接运行的审美上下文：
   - `SKILL.md` — AI 第一阅读入口（按任务索引该看哪个页面范例 + 防破版执行流程）
   - `DESIGN.md` — 深度设计圣经（真实测量色阶、字号字重、表面语法、间距节奏、动效与 Anti-Slop 红线）
   - `tokens.css` — 无框架依赖的 CSS 变量与光学材质样式（可选 `?cjk=1` 中英文混排护栏）
   - `primitives.tsx` & `examples/*.tsx` — **网站实时渲染的同一份自包含 React + Tailwind 源码**，100% 所见即所得。

---

## 站内栏目

| 栏目 | 路径 | 内容 |
| :--- | :--- | :--- |
| **设计系统** | `/` (`/$lang`) | 100 套精选品牌设计系统与视觉美学流派封套展墙，支持分类、领域、流派谱系、明暗倾向与关键词实时检索 |
| **同屏对比** | `/compare` (`/$lang/compare`) | 任选两套设计系统在相同场景下左右分屏实时交互对比，内置多组精选反差组合 |
| **关于** | `/about` (`/$lang/about`) | 氛围手册初心、四条设计坚持与 Clean-room 开源规范 |

---

## 三种零门槛喂给 AI 的方式

1. **渐进式 URL（推荐给 Claude Code / Cursor / Antigravity）**  
   直接把线上入口发给 Agent，让它按 `SKILL.md` 按需查阅对应场景代码：
   - `https://tonenote.cherrybook.cc/packs/<brand>/SKILL.md`（支持 `?cjk=1`）
2. **极简本地落盘（`.tonenote/`）**  
   一键下载 `/packs/<brand>/bundle.zip` 或使用一条 `curl` + `unzip` 命令解压到项目 `.tonenote/<brand>/`，零污染 `src/`。
3. **单文件全量 Prompt**  
   针对无联网终端的网页对话窗口（v0 / Lovable / Chat），站内抽屉一键勾选需要的场景并拼接复制。

---

## 仓库结构

```text
tonenote/
├── specs/
│   └── brand.schema.json            # 品牌设计系统清单校验规范
├── registry/
│   ├── README.md                    # 品牌包结构、Clean-room 与字体策略规范
│   └── brands/                      # 100 套自洽设计系统目录（即官网渲染源，即 AI 交付包）
├── packages/core/                   # 轻量化核心：类型定义、作用域隔离、CJK 注入、ZIP 打包
├── scripts/                         # build-registry.ts、validate-registry.ts、generate-brand-assets.mjs
└── apps/web/                        # Cloudflare Workers + Hono (/packs/*, /llms.txt) + Vite + React SPA
```

---

## 本地开发与校验

```bash
pnpm install
pnpm run validate:registry
pnpm run typecheck
pnpm run test
pnpm run dev
```

---

## License

采用 **MIT License** 开源。所有品牌设计系统均标注为 **Unofficial Clean-room Open-Source Study**：不包含任何原厂商标矢量 Logo 或闭源专有字体二进制文件，所有示例业务文案均为 ToneNote 原创构建。
