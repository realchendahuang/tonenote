# ToneNote · 氛围手册

> **收藏顶级界面美学，写成 AI 读得懂的氛围手册。**  
> Curating iconic UI aesthetics into context packs coding agents actually follow (`https://tonenote.chendahuang.com`).

---

## 为什么做 ToneNote · 氛围手册？

在 AI Coding 时代（Cursor、Claude Code、Antigravity、Windsurf、v0、Lovable 等），让 AI 写出“能跑的界面”不再困难，难的是写出真正有质感的界面。默认输出往往落入 **AI Slop（廉价感）**：刺眼的紫蓝渐变、生硬圆角、毫无节制的重阴影与混乱的信息密度。

市面上常见的两类解法都只走了一半：

- **纯文字 `DESIGN.md` 清单**：缺少可交互的多场景页面代码范例（Few-shot），AI 仍旧只能照着想象“盲写”布局；
- **散装组件市场 / 重型 CLI 装包**：零件各自为政拼成“缝合怪”，或者强行往用户老项目里塞模板与覆盖组件，破坏原有结构。

**ToneNote · 氛围手册** 将「审美图鉴」与「AI 设计手册」合二为一，现已收录 **212 套精选设计系统（111 套品牌参考 + 101 套风格主题，1,060 个同源可交互场景，96 套上游开源溯源）**，并内置官方旗舰开源体系 **Tone UI v12.0（`TN-BRAND-111`）**：

1. **分馆清晰的审美展馆（由 Tone UI v12.0 自身驱动）**：
   - 在 Tone UI v12.0 纯白/深黑高对比内容基底与零配置 3 通道 RGB 色散 Liquid Glass 外壳下，清晰划分 **品牌参考（111 套）** 与 **风格主题（101 套，六大谱系零孤儿）** 两座展馆，支持 `/` 快捷键全站分段检索；
   - **详情页内联实时调色台（Inline Live Token Tuner）**：在任意设计系统的详情页直接实时微调主色与圆角尺度（`0px`–`20px`），即时联动预览舞台与 4 组 **WCAG 2.1 AA 对比度验算 + 一键自动修正**，一键复制/下载定制后的 `tailwind-v4.css`、`shadcn-theme.css` 或 `tokens.css`；
   - **展馆双系统快速对比抽屉（Quick Compare Pin Drawer）**：无需跳转独立页，在展馆卡片悬浮轻点即可固定最多 2 套系统，从底部 Tone UI Liquid Glass 悬浮坞一键展开全屏分屏交互对比、并排 Token Diff 与 `[data-theme="a"]` / `[data-theme="b"]` 双主题 CSS 导出。
2. **给 AI 读的同源上下文包（Context Pack）与全栈跨端直出**：
   - `pack.json` — 结构化元信息、风格谱系（`cluster`）、字体替代策略、图标/动效规范与 Clean-room / 开源溯源
   - `SKILL.md` — AI 第一阅读入口（按任务渐进式索引该读哪个页面范例 + 防破版执行流程）
   - `DESIGN.md` — 深度设计圣经（真实测量色阶、字号字重、表面语法、间距节奏、WCAG AA 对比度规范与 Anti-Slop 红线）
   - `tokens.css` — 无框架依赖的 CSS 变量与光学材质样式（可选 `?cjk=1` 中英文混排护栏）
   - **全站 212 套通用 `shadcn/ui` v3 Registry 与多格式 Web 导出** — 任意一套均支持 `npx shadcn@latest add https://tonenote.chendahuang.com/r/<slug>/theme.json` 一键安装，同时提供 **Tailwind CSS v4 (`@theme`)**、**shadcn/ui CSS Variables**、**W3C DTCG 2025.10 (`tokens.json`)** 与 **Figma Variables (`figma-variables.json`)** HTTP 直出
   - **全站 212 套跨端原生导出** — 边缘直出 **SwiftUI (`Tokens.swift`)**、**Jetpack Compose (`Theme.kt`)** 与 **微信小程序 (`tokens.wxss`)**；Tone UI v12.0 更内置完整 iOS 26 `.glassEffect()`、`ToneSFSymbol` / `ToneMaterialIcon` 与 `ToneHaptics` 原生套件
   - `primitives.tsx` & `examples/*.tsx` — **网站实时渲染的同一份自包含 React + Tailwind 源码**，100% 所见即所得。

---

## 站内栏目与核心体验

| 栏目 / 能力              | 路径 / 触发方式                                     | 内容                                                                                                                                                   |
| :----------------------- | :-------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **品牌参考**             | `/` (`/$lang`) · `/$lang/brands/$slug`              | **111 套**真实科技产品与开源设计系统净室研读（含旗舰 **Tone UI v12.0**），按行业领域与明暗倾向浏览，提供上游开源协议与 Clean-room 溯源                 |
| **风格主题**             | `/themes` (`/$lang/themes`) · `/$lang/themes/$slug` | **101 套**艺术流派、材质工艺与复古计算风格，按六大谱系（`retro-computing` / `gaming-scifi` / `print-editorial` / `tactile-optical` / `art-pop` / `calm-organic`）浏览 |
| **内联实时调色台**       | 任意系统详情页 · 设计规范解剖区                     | 60fps 零重载调优主色与圆角尺度（`0px`–`20px`），实时验算 4 组 **WCAG 2.1 AA 对比度**并支持一键自动修正与定制 CSS 导出                                  |
| **快速对比悬浮坞**       | 展馆卡片悬浮固定（最多 2 套）                       | 顶部零冗余导航；固定 1–2 套后浮现 Liquid Glass 底部悬浮坞，一键展开全屏同场景分屏交互对比、Token Diff 与双主题 CSS 导出                                |
| **全屏沉浸预览**         | `/$lang/brands/$slug/preview/$scene`                | 独立视口体验全部 5 个同源交互场景，支持桌面 / 平板 / 手机设备框与明暗/CJK 切换                                                                         |
| **关于与机器端点**       | `/about` (`/$lang/about`)                           | 氛围手册初心、212 套双馆计数、Tone UI v12.0 入口与全部机器发现端点（`/mcp`、`/llms.txt`、`/api/systems.json`、`/r/tone/registry.json`）               |

---

## 多种零门槛接入 AI、Web 与原生端的方式

### 1. 零依赖 CLI（`@tonenote/cli`，推荐本地快速落盘与 Agent 初始化）

无需全局安装、**100% 零第三方依赖**（仅依赖 Node >= 18 内置模块），原子落盘至 `.tonenote/<slug>/` 并自动写入 `.tonenote-lock.json` 追踪版本：

```bash
# 一键拉取上下文包（含 examples/*.tsx）并幂等写入 AI 规则（绝不覆盖已有规则）
npx @tonenote/cli init claude --agent cursor,claude --cjk
npx @tonenote/cli init tone --agent all --cjk

# 拉取全量上下文包、按需筛选场景，或直取 Web / 跨端原生 Token
npx @tonenote/cli pull claude --cjk --scenes all
npx @tonenote/cli pull linear --format tailwind --dir ./src/styles/linear
npx @tonenote/cli pull linear --format native --dir ./tokens/linear   # Tokens.swift + Theme.kt + tokens.wxss
npx @tonenote/cli pull apple --format swiftui

# 浏览、按六大风格谱系筛选、检索与查看端点
npx @tonenote/cli list --kind brand --category developer-tool
npx @tonenote/cli list --kind theme --cluster gaming-scifi
npx @tonenote/cli search "liquid glass" --cluster tactile-optical
npx @tonenote/cli info claude

# 检查本地追踪包的新旧状态并一键刷新（保留原有 format / cjk / scenes / origin）
npx @tonenote/cli status
npx @tonenote/cli update [slug]
```

> `tonenote init` 支持自动探测或显式指定 `--agent <cursor|claude|antigravity|windsurf|all>`，通过 `<!-- tonenote:begin --> ... <!-- tonenote:end -->` 标记块安全更新 `.cursor/rules/tonenote-<slug>.mdc`、`CLAUDE.md`、`.agents/skills/tonenote-<slug>/SKILL.md` 与 `.windsurfrules`。

### 2. 全站 212 套 `shadcn/ui` v3 Registry 一键安装

每一套设计系统都具备独立的 shadcn v3 `registry:style` 主题端点，Tone UI v12.0 还提供 12 个细粒度模块化组件切片：

```bash
# 任意品牌参考或风格主题（全部 212 套通用，支持 ?cjk=1）
npx shadcn@latest add https://tonenote.chendahuang.com/r/claude/theme.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/linear/theme.json

# Tone UI v12.0 按需模块化组件包（base / glass / avatar / empty-state / icons / charts / mobile / ai / fluid / editorial / ai-stream / data-grid / blocks / all）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json
```

### 3. Remote MCP Server v3.1（推荐给 Claude Code / Cursor / Antigravity / Windsurf）

连接无状态 Streamable HTTP JSON-RPC 2.0 端点 `https://tonenote.chendahuang.com/mcp`（支持单请求与 JSON-RPC Batch 批量请求）：

- **6 个开箱工具（Tools）**：
  - `list_design_systems` / `search_design_systems`（支持 `kind` / `category` / `cluster` / `mode` 筛选）
  - `get_design_system`（完整元信息、色板、开源溯源与端点清单）
  - `get_design_tokens`（全部 212 套支持 `css` / `tailwind-v4` / `shadcn` / `dtcg` / `figma` / `swiftui` / `compose` / `miniprogram`）
  - `recommend_design_system`（输入产品简报与目标平台，智能打分推荐 Top-N 匹配系统并附带推荐理由与安装命令）
  - `audit_ui_compliance`（输入代码/CSS/色对，自动检测未定义 `var(--*)`、硬编码色值、禁用 `transition-all` 及 WCAG 2.1 AA 对比度合规）
- **MCP Resources（`resources/list` · `resources/read`）**：直接读取 `tonenote://systems` 与 `tonenote://packs/{slug}/{file}`
- **MCP Prompts（`prompts/list` · `prompts/get`）**：内置 `apply-design-system`、`migrate-to-tone-ui` 与 `audit-ui-compliance` 三套参数化标准提示词

### 4. 边缘 HTTP 直出端点（Web、跨端原生、动态 ZIP 与 OG 卡片）

所有端点均在 Cloudflare Workers 边缘运行，支持 `?cjk=1`（文本/CSS 端点）、ETag/304 条件缓存与 CORS：

- **AI 上下文与渐进式文档**：`/packs/<slug>/{SKILL.md,DESIGN.md,pack.json,primitives.tsx,examples/<scene>.tsx}`、`/llms.txt`、`/llms-full.txt`
- **Web 主题与设计令牌**：`/packs/<slug>/{tokens.css,tailwind-v4.css,shadcn-theme.css,tokens.json,figma-variables.json}`
- **跨端原生导出（212 套全覆盖）**：`/packs/<slug>/native/{Tokens.swift,Theme.kt,tokens.wxss}`（Tone UI 同时提供 `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}`）
- **边缘动态 DEFLATE ZIP（带 Cache API 缓存）**：`/packs/<slug>/bundle.zip`
- **每套系统独立 SVG Open Graph 分享卡**：`/og/<slug>.svg`（1200×630 动态渲染）

---

## 仓库结构（V4 模块化架构）

```text
tonenote/
├── .github/workflows/ci.yml           # 全量门禁 CI（validate:registry --strict、check、typecheck:tsc、build）
├── specs/
│   └── system-pack.schema.json        # 设计系统包清单 JSON Schema（含 brands/themes 与六大 cluster 枚举校验）
├── registry/
│   ├── README.md                      # Registry 结构、Clean-room 与字体策略规范
│   └── systems/                       # 212 套设计系统唯一真源
│       ├── brands/<slug>/             # 111 套品牌参考（TN-BRAND-001..111，tone 含模块化源码 modules/*.tsx）
│       └── themes/<slug>/             # 101 套风格主题（TN-THEME-001..101，含显式 cluster 字段）
├── packages/
│   ├── core/                          # 模块化核心：color.ts / token-extractor.ts / export-tailwind.ts / export-shadcn.ts
│   │                                  #   / export-native/{swiftui,compose,miniprogram}.ts / dtcg.ts / clusters.ts / pack.ts / zip.ts
│   └── cli/                           # 零依赖 @tonenote/cli（list / search / info / pull / init / status / update）
├── scripts/
│   ├── build-registry.ts              # 按 slug 增量哈希构建 _packs/*、_r/tone/* 与轻量浏览器索引（零预构建 ZIP）
│   ├── validate-registry.ts           # 严格多维质量门禁（复用 @tonenote/core WCAG 与色值引擎）
│   ├── smoke-preview.mjs              # 基于 Playwright 的增量桌面/移动端视觉冒烟检查脚本
│   └── generate-brand-assets.mjs      # 站点图标、Manifest 与品牌资产生成
└── apps/web/
    ├── src/                           # Tone UI v12.0 驱动的极简美术馆 SPA（CSS 拆分按需加载、内联调色台、快速对比抽屉）
    └── worker/                        # 模块化 Hono Edge Worker（lib/shared.ts + routes/{packs,registry,api,mcp,seo}.ts）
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

# 可选：针对改动或指定设计系统运行桌面 (1440px) 与移动端 (390px) 视觉冒烟检查
node scripts/smoke-preview.mjs --slug claude
node scripts/smoke-preview.mjs --changed
```

---

## License

采用 **MIT License** 开源。所有品牌参考条目均标注为 **Unofficial Clean-room Open-Source Study**（官方原创开源体系 `tone` 为 MIT 原创）：不包含任何原厂商标矢量 Logo 或闭源专有字体二进制文件，所有示例业务文案均为 ToneNote 原创构建。
