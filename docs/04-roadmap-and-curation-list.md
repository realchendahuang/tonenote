# ToneNote V3 演进路线图与 170 套图鉴里程碑

> 当前线上状态（`https://tonenote.cherrybook.cc`）：**已收录 170 套精选设计系统（92 套全球品牌设计系统 + 78 套视觉美学流派，共 850 个同源可交互场景，91 套关联上游 GitHub 开源仓库与 SPDX 溯源，116 套含结构化参考来源）**。

---

## 一、 已完成里程碑

### Phase 1 · V2 中性美术馆重构与首发标杆
- [x] 收敛产品定位：100% 聚焦品牌设计系统与视觉美学流派，采用「中性美术馆外壳 + CSS 作用域隔离 + 渐进式 AI Context Pack」架构
- [x] 完成 `claude`、`notion`、`apple` 官网实测取样与同源交付闭环

### Phase 2 · V3 架构升级与 Remote MCP / DTCG 分发
- [x] 轻量化核心包 `@tonenote/core`：自动 CSS 作用域隔离与 XSS 加固、DEFLATE ZIP 打包、按需 `?cjk=1` 中英文混排护栏、W3C DTCG 2025.10 (`tokens.json`) 与 Figma Variables (`figma-variables.json`) 原生导出
- [x] Cloudflare Workers + Hono 边缘分发：`/packs/*`、`/api/brands`、`/llms.txt`、`/llms-full.txt`、`/sitemap.xml` 与无状态 Streamable HTTP Remote MCP (`/mcp`)

### Phase 3 · 百套广度扩容与发现体验升级
- [x] **百套级承载底座**：拆离 `registry/brands/<slug>/cover.tsx` 视口懒加载封套、移除 15 MB 测试产物 `bundle.ts`、补齐全部 `shortTag` / `tags` / `scenes[].role` / `scenes[].archetype` 元数据、4 大跨行业分类与流派六大谱系筛选
- [x] **广度翻倍（48 → 72 → 100 套）**：覆盖 50 套全球品牌设计系统与 50 套视觉美学流派，上线 `/compare` 双风格同屏交互对比台、详情页相似风格推荐、以及弹窗内一键复制 Cursor / Claude Code / Antigravity `mcpServers` JSON 配置

### Phase 4 · 150 套开源生态广度扩容、多格式 CSS 导出与质量门禁硬化
- [x] **全量 150 套封面拆离**：首批 48 个历史封面全部迁移至各自 `registry/brands/<slug>/cover.tsx`（150/150 覆盖、0 `var(--...)` 依赖），首屏 JS 体积保持极简
- [x] **Tailwind CSS v4 & shadcn/ui 原生导出器**：在 `@tonenote/core` 新增 `buildTailwindV4ThemeCss`（`@theme` + `@custom-variant dark`）与 `buildShadcnCssVariables`（`:root` / `.dark` / `@theme inline`），集成至交付抽屉与 `bundle.zip`，150/150 全量通过确定性测试
- [x] **发现体验升级**：首页筛选器支持 URL 查询参数双向同步（`?kind=` / `?category=` / `?cluster=` / `?polarity=` / `?q=`）与 `/` 快捷键聚焦搜索；`CURATED_COMPARE_PAIRS` 扩充至 **48 组**精选反差组合；六大流派谱系 **70/70 零孤儿**全覆盖
- [x] **GitHub 开源生态溯源（84 套 OSS-backed + 96 套结构化参考）**：在 `specs/brand.schema.json`、详情页、`/api/brands`、`/mcp`、`SKILL.md` 与单文件 Prompt 中结构化透出 `openSource`（`repoUrl` / `docsUrl` / `spdx` / `tokenSource` / `relationship` / `assetRestrictions`）与 `references`
- [x] **全仓 WCAG AA 对比度整治与 8 项校验门禁硬化**：升级 `scripts/validate-registry.ts` + `specs/brand.schema.json` 强制门禁：
  1. 强制 `cover.tsx` 存在且禁止使用 `var(--...)`
  2. 强制 `shortTag`、`tags`（`>= 4` 且无重复）、`kind`、`scenes[].role` 与 `scenes[].archetype`
  3. 强制 5 个唯一 `scene.id`（`primitives` / `landing` / `workspace` / `content-or-chat` / `auth-and-settings`）
  4. TSX 静态 `var(--...)` 漂移检测（所有场景引用变量必须在 `tokens.css` 声明）
  5. 强制 `color-scheme: light` / `color-scheme: dark`、禁止 `tokens.css` 冗余 `@import url(...)` 并检查 CJK 回退字体
  6. WCAG AA 对比度（`bg/fg`、`surface/fg`、`muted-foreground/bg` `>= 4.5:1`，`primary/primary-foreground` `>= 3.0:1`）与明暗极性亮度差门禁
  7. 跨文件校验 `MOVEMENT_CLUSTER_GROUPS`（70/70 零孤儿、零重复）与 `CURATED_COMPARE_PAIRS` 引用完整性
  8. `DESIGN.md` 结构完整性门禁（Markdown Token 表、WCAG/对比度章节、Anti-Slop 红线）
- [x] **新增 50 套精品设计系统（`TN-BRAND-101`..`150`，品牌 50 → 80、流派 50 → 70）**：
  - **Wave A1 · 16 套企业/基础设施与公共生态品牌系统（`101`..`116`）**：
    - 企业级设计与云平台：`adobe-spectrum` (Adobe Spectrum)、`aws-cloudscape` (AWS Cloudscape)、`atlassian-ads` (Atlassian Design System)、`salesforce-lightning` (Salesforce Lightning)、`redhat-patternfly` (Red Hat PatternFly)、`sap-fiori` (SAP Fiori Horizon)、`zendesk-garden` (Zendesk Garden)
    - 开发者数据与基础设施：`palantir-blueprint` (Palantir Blueprint)、`hashicorp-helios` (HashiCorp Helios)、`mongodb-leafygreen` (MongoDB LeafyGreen)、`twilio-paste` (Twilio Paste)
    - 公共政务、广播媒体与中文标杆生态：`uswds-civic` (USWDS Civic)、`bbc-gel` (BBC GEL)、`arco-design` (ByteDance Arco Design)、`tencent-tdesign` (Tencent TDesign)、`wechat-weui` (WeChat WeUI)
  - **Wave B1–B4 · 16 套开源色板、极客终端与历史艺术流派（`117`..`132`）**：
    - 自然与静谧（`calm-organic`）：新增 `nord-arctic`、`rose-pine`、`everforest-moss`、`kanagawa-wave`、`solarized-precision`
    - 复古系统与终端（`retro-computing`）：新增 `gruvbox-retro`、`dracula-vampire`、`charm-glam-tui`
    - 游戏与科幻（`gaming-scifi`）：新增 `tokyo-night`、`arwes-scifi-frame`
    - 材质与光学（`tactile-optical`）：新增 `win7-aero-glass`、`beton-brut-architecture`
    - 出版与学术（`print-editorial`）：新增 `monospace-grid-web`、`constructivist-agitprop`
    - 艺术运动与波普（`art-pop`）：新增 `de-stijl-neoplastic`、`midcentury-atomic`
  - **Wave A2 · 8 套高热度开源组件库、开发者工具与航旅产品系统（`133`..`140`）**：
    - 现代前端与开发者工具：`heroui` (HeroUI, MIT)、`mantine-ui` (Mantine UI, MIT)、`cloudflare-kumo` (Cloudflare Kumo, MIT)、`jetbrains-ring` (JetBrains Ring UI, Apache-2.0)
    - 企业中台与财务分析 BI：`tremor-bi` (Tremor BI, Apache-2.0)、`naive-ui` (Naive UI, MIT)、`element-plus` (Element Plus, MIT)
    - 国际航旅与多程预订：`kiwicom-orbit` (Kiwi.com Orbit, MIT)
  - **Wave C · 10 套极简硬件、主机游戏与经典美学流派（`141`..`150`，品牌 74 → 80、流派 66 → 70）**：
    - 极简硬件与工业设计（`hardware-minimal` 扩充至 4 套）：`teenage-engineering` (Teenage Engineering)、`leica-kamera` (Leica Kamera)、`polestar-ev` (Polestar EV Minimal)
    - 主机掌机与游戏娱乐（`gaming-entertainment` 扩充至 4 套）：`nintendo-switch` (Nintendo Switch OS)、`steam-deck` (Steam Deck OS)、`twitch-live` (Twitch Live)
    - 视觉美学流派（六大谱系 70/70 零孤儿）：`synthwave-outrun` (SynthWave '84 Outrun, MIT · `gaming-scifi` 12 套)、`monokai-classic` (Monokai Classic, MIT · `retro-computing` 14 套)、`topographic-cartography` (Topographic Cartography · `print-editorial` 11 套)、`terracotta-mediterranean` (Terracotta Mediterranean · `calm-organic` 11 套)

### Phase 5 · 160 套图鉴扩容、零依赖 `@tonenote/cli` 与 CSS 主题 HTTP 端点
- [x] **零依赖轻量 CLI（`packages/cli` · `@tonenote/cli`）**：发布零第三方依赖 Node.js CLI（`npx @tonenote/cli pull <slug> [--cjk] [--format all|core|tailwind|shadcn|dtcg|figma] [--dir <path>]`，支持 `list` / `search` / `info` / `pull` 原子落盘至 `.tonenote/<slug>/`），并内置进站内「交付 AI」弹窗一键复制栏
- [x] **Tailwind v4 / shadcn/ui 边缘 HTTP 端点**：Cloudflare Worker 新增 `/packs/:slug/tailwind-v4.css` 与 `/packs/:slug/shadcn-theme.css`（支持 `?cjk=1`、ETag/304 条件缓存与 CORS），同步透出至 `/api/brands`、`SKILL.md`、`/llms.txt` 与 Remote MCP
- [x] **新增 10 套 Wave D 精品设计系统（`TN-BRAND-151`..`160`，品牌 80 → 86、流派 70 → 74、共 800 个交互场景、87 套 OSS 溯源、106 套结构化参考）**：
  - 开源组件库与开发者工具（`developer-tool`）：`chakra-ui` (`TN-BRAND-151`, Chakra UI, MIT)、`radix-themes` (`TN-BRAND-152`, Radix Themes, MIT)、`daisy-ui` (`TN-BRAND-153`, daisyUI Semantic System, MIT)
  - 汽车工业、传媒出版与主机娱乐：`volvo-nordic` (`TN-BRAND-154`, Volvo Nordic Sanctuary · `automotive-industrial` 扩充至 5 套)、`economist-print` (`TN-BRAND-155`, Economist Print & Data · `media-publishing` 扩充至 6 套)、`xbox-fluent` (`TN-BRAND-156`, Xbox Dashboard & Fluent Gaming · `gaming-entertainment` 扩充至 5 套)
  - 视觉美学流派（六大谱系 74/74 零孤儿）：`spatial-vision-glass` (`TN-BRAND-157`, Spatial Vision Glass · `tactile-optical` 12 套)、`cyber-wireframe-vector` (`TN-BRAND-158`, Cyber Wireframe Vector · `gaming-scifi` 13 套)、`botanical-herbarium` (`TN-BRAND-159`, Botanical Herbarium · `calm-organic` 12 套)、`pop-art-benday` (`TN-BRAND-160`, Pop Art Ben-Day · `art-pop` 12 套)
- [x] **对比与资产同步升级**：`CURATED_COMPARE_PAIRS` 扩充至 **54 组**精选反差组合（新增 Chakra vs Radix、daisyUI vs HeroUI、Volvo vs Polestar、Economist vs FT、Xbox vs PlayStation、Spatial Vision Glass vs Win7 Aero），重绘 `160 Systems` OG 分享图与 `site.webmanifest`，全仓 160/160 通过 8 项严格门禁与 3 套 Vitest 单元测试

### Phase 6 · 170 套图鉴扩容、交互式 Token 实验室与双主题对比导出（当前）
- [x] **交互式 Token 实验室（`/playground` / `/$lang/playground`）**：支持以全站 170 套任意设计系统为基底，60fps 实时调优明暗极性、主色 / 前景色、画布与表面色、圆角尺度（`0px`–`22px`）及字体搭配（含 CJK 混排开关）；内置 4 组实时 **WCAG 2.1 AA 对比度验算**（`Canvas/Ink`、`Surface/Ink`、`Accent/On-Accent`、`Muted/Canvas`）与一键对比度自动修正、URL 查询参数状态分享，以及即时多格式导出（Tailwind v4 `@theme`、shadcn/ui CSS、W3C DTCG JSON、自定义 `tokens.css`），同步接入边缘 SEO Meta 与多语言 `/sitemap.xml`
- [x] **Dual-Theme Compare Export（双主题对比导出工作流）**：在 `@tonenote/core` 新增 `buildDualThemeComparisonCss`、`extractBrandTokens`、`computeWcagContrast` 与 `pickReadableForeground`；在 `/compare` 页面集成并排 Token Diff 面板，一键复制 / 下载可切换 `[data-theme="a"]` 与 `[data-theme="b"]` 的明暗双主题 CSS 包，并支持从任意对比面板一键跳转至 `/playground` 继续微调
- [x] **新增 10 套 Wave E 精品设计系统（`TN-BRAND-161`..`170`，品牌 86 → 92、流派 74 → 78、共 850 个交互场景、91 套 OSS 溯源、116 套结构化参考）**：
  - 开源组件库与开发者工具（`developer-tool`）：`shadcn-zinc` (`TN-BRAND-161`, shadcn/ui Zinc, MIT)、`storybook-ui` (`TN-BRAND-162`, Storybook UI, MIT)、`nuxt-ui` (`TN-BRAND-163`, Nuxt UI, MIT)
  - 传媒出版、家居零售与公共政务：`nyt-editorial` (`TN-BRAND-164`, NYT Editorial & Data Desk · `media-publishing` 扩充至 7 套)、`ikea-skapa` (`TN-BRAND-165`, IKEA Skapa Democratic Design · `fintech-commerce`)、`gov-singapore` (`TN-BRAND-166`, Singapore Gov SGDS, MIT · `civic-public` 扩充至 6 套)
  - 视觉美学流派（六大谱系 78/78 零孤儿）：`cathedral-illuminated` (`TN-BRAND-167`, Cathedral Illuminated · `print-editorial` 12 套)、`kinetic-swiss-poster` (`TN-BRAND-168`, Kinetic Swiss Poster · `art-pop` 13 套)、`cyber-bioluminescent` (`TN-BRAND-169`, Cyber Bioluminescent · `gaming-scifi` 14 套)、`japanese-kissa-vinyl` (`TN-BRAND-170`, Japanese Kissa Vinyl · `calm-organic` 13 套)
- [x] **对比与资产同步升级**：`CURATED_COMPARE_PAIRS` 扩充至 **60 组**精选反差组合（新增 `shadcn-zinc` vs `vercel-geist`、`storybook-ui` vs `figma-ui3`、`nuxt-ui` vs `naive-ui`、`nyt-editorial` vs `economist-print`、`ikea-skapa` vs `shopify-polaris`、`gov-singapore` vs `gov-uk`），重绘 `170 Systems` OG 分享图与 `site.webmanifest`，全仓 170/170 通过 8 项严格门禁与 3 套 Vitest 单元测试（25/25）

---

## 二、 Phase 6 验收清单与下一阶段规划

- [x] 补厚 `hardware-minimal`（Teenage Engineering / Leica / Polestar，共 4 套）、`gaming-entertainment`（Nintendo Switch / Steam Deck / Twitch / Xbox Fluent，共 5 套）、`media-publishing`（新增 Economist Print / NYT Editorial，共 7 套）、`civic-public`（新增 Singapore Gov SGDS，共 6 套）与 `automotive-industrial`（新增 Volvo Nordic，共 5 套）行业槽位
- [x] 发布零依赖轻量 CLI（`npx @tonenote/cli pull <slug> [--cjk] [--format ...]`）直接落盘至项目 `.tonenote/`
- [x] 扩展交互式 Token Playground 与多主题对比导出工作流
