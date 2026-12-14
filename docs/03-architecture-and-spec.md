# ToneNote V4 核心架构、Context Pack 规范与工程实现

> [!NOTE]
> **历史归档文档（Archival）**：本文记录 V4 时期（211 套图鉴 + 边缘 Worker）的早期架构设计，已被 Tone UI v12.0 纯静态零漂移架构取代。现行架构请查阅 [docs/08-zero-drift-architecture.md](./08-zero-drift-architecture.md) 与 [docs/07-framework-agnostic-architecture.md](./07-framework-agnostic-architecture.md)。

> 核心原则：**Content-as-Code & Single Source of Truth（单一真源）。网站预览实时运行的 React + Tailwind 源码，与交付给 AI Coding Agent、shadcn Registry 及跨端原生平台的设计上下文 100% 同源。**

---

## 一、 V4 五层闭环架构总览

ToneNote V4 面向 **211 套精选设计系统（111 套品牌参考 + 100 套风格主题，1,055 个同源交互场景）**，通过模块化源码、按 slug 增量构建、CSS 拆分加载、边缘动态分发与全栈 AI 协议，形成高性能、零冗余的五层闭环：

```text
Layer 0 · registry/systems/{brands,themes}/<slug>/（单一真源目录）
  ├── pack.json              -> 结构化清单（符合 specs/system-pack.schema.json，themes 含 cluster 枚举）
  ├── SKILL.md               -> AI 第一入口：渐进式任务索引、Token 速查表与防 AI Slop 流程
  ├── DESIGN.md              -> 深度设计圣经（实测色阶、字阶、表面语法、WCAG AA 对比度与红线）
  ├── tokens.css             -> 完整无框架 CSS 变量（:root + .dark + @keyframes）
  ├── cover.tsx              -> 展馆封面组件（零 var(--*) 依赖，仅供首屏 CSS 扫描）
  ├── primitives.tsx         -> 自包含原语与微交互（零 @/ 依赖，可直接复制给 AI）
  ├── examples/*.tsx         -> 4 套按该系统灵魂独立排布的完整业务场景
  └── [brands/tone/modules/] -> Tone UI v11.0 真实模块化源码（glass/avatar/empty-state/icons/charts/mobile/ai）
            │
            ├──► Layer 1 · scripts/ 增量构建与质量门禁
            │      - scripts/build-registry.ts：按 slug 增量内容哈希生成 apps/web/public/_packs/<slug>/*、
            │        apps/web/public/_r/tone/*、轻量 @tonenote/core/gallery 与 @tonenote/core/manifests
            │        （不再预构建 422 份 .zip，也不再生成冗余 catalog.ts）
            │      - scripts/validate-registry.ts：严格多维门禁（复用 @tonenote/core 色值与 WCAG 引擎）
            │      - scripts/smoke-preview.mjs：Playwright 桌面 (1440px) / 移动端 (390px) 视觉冒烟脚本
            │      - .github/workflows/ci.yml：CI 全量自动校验门禁
            │
            ├──► Layer 2 · packages/ 模块化核心库与零依赖 CLI
            │      - packages/core（@tonenote/core）：
            │          color.ts · token-extractor.ts · export-tailwind.ts · export-shadcn.ts
            │          export-native/{shared,swiftui,compose,miniprogram,index}.ts
            │          dtcg.ts · clusters.ts · pack.ts · zip.ts (DEFLATE) · types.ts (TONE_UI_VERSION)
            │      - packages/cli（@tonenote/cli）：
            │          100% 零第三方依赖（list / search / info / pull / init / status / update）
            │          支持 --scenes、--cluster、--format native|swiftui|compose|wxss、
            │          .tonenote-lock.json 追踪与幂等标记块 Agent 初始化
            │
            ├──► Layer 3 · Storefront SPA（apps/web/src/，由 Tone UI v11.0 自身驱动）
            │      - 直接引入 registry/systems/brands/tone/tokens.css 与 v11 3 通道 RGB 液态玻璃组件
            │      - CSS 拆分加载：入口 globals.css 仅扫描 cover.tsx；registry-preview.css 在 BrandPreviewFrame 内按需懒加载
            │      - 静态 /zh/* 与 /en/* 路由工厂 + 精确 404 处理 + O(1) Map 组件查找表
            │      - 详情页内联实时调色台（Inline Live Token Tuner + WCAG AA 验算与自动修正）
            │      - 展馆快速对比悬浮坞（Quick Compare Pin Drawer + 分屏交互对比 + 双主题 CSS 导出）
            │
            └──► Layer 4 · 模块化 Cloudflare Workers + Hono 边缘平台（apps/web/worker/）
                   ├── lib/shared.ts        -> Bindings、Origin 白名单、ETag/304、CSP 安全头、资产读取与筛选
                   ├── routes/packs.ts      -> /packs/:slug/*、边缘动态 DEFLATE ZIP + Cache API、
                   │                           全站 211 套 /packs/:slug/native/{Tokens.swift,Theme.kt,tokens.wxss}
                   ├── routes/registry.ts   -> 全站 211 套 /r/:slug/theme.json（shadcn v3）、
                   │                           Tone UI v11.0 /r/tone/*.json 与 /r/tone/native/*
                   ├── routes/api.ts        -> /api/systems & /api/systems.json（含 ?cluster= 与全量端点索引）
                   ├── routes/mcp.ts        -> Remote MCP v3.1（JSON-RPC 单/批量、6 Tools、Resources、Prompts）
                   └── routes/seo.ts        -> /og/:slug.svg 动态 OG 卡、/llms.txt、/sitemap.xml、真 404 与安全响应头
```

---

## 二、 关键技术决策与模块规范

### 1. Tone UI v11.0 模块化真源与展馆自举（Dogfooding）

- **反转切片方向**：`registry/systems/brands/tone/modules/` 以真实、可维护的模块文件承载 `glass`、`avatar`、`empty-state`、`icons`、`charts`、`mobile`、`ai` 等功能切片，彻底消除旧版按注释字符串切割巨型文件的脆弱逻辑；
- **同源双产出**：`scripts/build-registry.ts` 直接从 `modules/` 构建 `/r/tone/*.json` 细粒度 shadcn Registry 包，同时保持 `primitives.tsx` 与 `extensions.tsx` 100% 自包含（零 `@/` 导入、声明 `"use client";`、零 `transition-all`），确保 AI Agent 读取 `/packs/tone/primitives.tsx` 仍可直接复制运行；
- **展馆自举**：主站 `apps/web/src/styles/globals.css` 直接 `@import` Tone UI v11.0 的 `tokens.css` 并叠加极简画廊规则，组件外壳升级至 v11.0 3 通道 RGB 色散与双向自适应对比度液态玻璃。

### 2. 首屏 CSS 极速瘦身与作用域隔离（`scopeBrandCss`）

- **CSS 拆分加载**：入口样式 `apps/web/src/styles/globals.css` 仅通过 `@source "../../../../registry/systems/*/*/cover.tsx"` 扫描画廊封面所需工具类，大幅削减首页阻塞式 CSS 体积；全量场景样式抽离至 `apps/web/src/styles/registry-preview.css`，仅在进入详情页、全屏预览页或展开快速对比抽屉挂载 `BrandPreviewFrame` 时按需懒加载；
- **CSS 作用域隔离**：[pack.ts](../packages/core/src/pack.ts) 在浏览器渲染预览时将 `:root` 改写为 `[data-tn-brand="<slug>"]`，将 `.dark` 改写为 `[data-tn-brand="<slug>"][data-tn-mode="dark"]`，保证展馆外壳与被预览系统样式零串台；而 HTTP 分发 `/packs/:slug/tokens.css` 始终输出原汁原味的 `:root` 与 `.dark`。

### 3. `@tonenote/core` 模块化导出引擎与统一色值底座

原单体 `exporters.ts` 已拆分为职责清晰的独立模块（`exporters.ts` 保留为向后兼容 barrel 入口）：

| 模块 | 职责 |
| :--- | :--- |
| [color.ts](../packages/core/src/color.ts) | 全仓唯一 Hex/RGB/HSL 解析、透明度合成、`relativeLuminance`、`contrastRatio`、`computeWcagContrast` 与 `pickReadableForeground` 真源（`dtcg.ts` 与 `validate-registry.ts` 均复用此模块） |
| [token-extractor.ts](../packages/core/src/token-extractor.ts) | 从 `tokens.css` 与 `pack.json` 确定性提取明暗双模式语义令牌（`ModePalette`、字型、圆角、动效） |
| [export-tailwind.ts](../packages/core/src/export-tailwind.ts) | Tailwind CSS v4 `@theme`、`@custom-variant dark` 与 Tone UI 桥接导出 |
| [export-shadcn.ts](../packages/core/src/export-shadcn.ts) | shadcn/ui `:root` / `.dark` / `@theme inline` 与双主题对比 `[data-theme="a"|"b"]` CSS 导出 |
| `export-native/` | 拆分为 `shared.ts`、`swiftui.ts`、`compose.ts`、`miniprogram.ts`，面向全站 211 套生成原生代码 |
| [clusters.ts](../packages/core/src/clusters.ts) | 六大风格主题谱系类型与映射真源（`THEME_CLUSTER_IDS`、`THEME_CLUSTER_GROUPS`、`getThemeCluster`） |
| [zip.ts](../packages/core/src/zip.ts) | 纯 TypeScript 零依赖标准 DEFLATE ZIP 构建器 |

### 4. 边缘动态分发、通用 Registry 与 MCP v3.1

- **零预构建 ZIP + 边缘 Cache API**：`scripts/build-registry.ts` 不再往 `apps/web/public/_packs/` 写入 422 份静态 `.zip`；Worker 端 `routes/packs.ts` 在边缘按需动态 DEFLATE 打包 `/packs/:slug/bundle.zip` 并写入 Cloudflare `caches.default`（带 ETag/304），大幅缩减部署资产体积；
- **全站 211 套通用 `shadcn` 与原生导出**：
  - `GET /r/:slug/theme.json` 为任意品牌/风格动态输出符合 `https://ui.shadcn.com/schema/registry-item.json` 的 `registry:style` JSON（支持 `?cjk=1`）；
  - `GET /packs/:slug/native/{Tokens.swift,Theme.kt,tokens.wxss}` 为全部 211 套提供原生 Token 直出（`tone` 同时兼容 `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}`）；
- **Remote MCP v3.1（`/mcp`）**：支持 JSON-RPC 2.0 单请求与批量数组请求，除基础检索与全格式 Token 获取外，新增 **`recommend_design_system`**（基于产品简报多维打分推荐）与 **`audit_ui_compliance`**（检测未定义变量、硬编码色值、`transition-all` 及 WCAG 2.1 AA 对比度），并完整实现 MCP `resources/*` 与 `prompts/*` 能力；
- **真实 SEO 与安全加固**：每套系统通过 `GET /og/:slug.svg` 动态渲染 1200×630 矢量 OG 卡片；无效路由（如未知 slug 或非法顶级路径）由 Worker 返回真实 **HTTP 404** 与 `noindex,nofollow`（仍返回 SPA 壳以渲染友好 `NotFoundPage`），消除 Soft 404；全站统一附加 `Content-Security-Policy`、`X-Content-Type-Options: nosniff`、`Referrer-Policy` 与 `Permissions-Policy`。

### 5. 零依赖 `@tonenote/cli` 工程闭环

- **完整场景与原生格式**：`pull` 默认随 `--format all` 原子拉取全部非原语 `examples/*.tsx`（支持 `--scenes all|none|<csv>` 与严格路径穿越防护），并支持 `--format swiftui|compose|wxss|native`；
- **锁文件与增量升级**：每次拉取在目标目录写入 `.tonenote-lock.json`（记录 `schemaVersion`、`slug`、`origin`、`contentHash`、`format`、`cjk`、`scenes`、`pulledAt`、`files`），配合 `tonenote status` 对比线上 `/api/systems` 的 `contentHash` 与 `tonenote update [slug]` 无损刷新；
- **安全幂等 Agent 接入**：`tonenote init <slug>` 自动探测或按 `--agent <cursor|claude|antigravity|windsurf|all>` 生成/更新 `<!-- tonenote:begin --> ... <!-- tonenote:end -->` 标记块，绝不覆盖用户已有项目规则。
