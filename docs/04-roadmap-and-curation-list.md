# ToneNote V4 演进路线图与 211 套全生态里程碑

> [!NOTE]
> **历史归档文档（Archival）**：本文记录早期 V4 时期（211 套图鉴、Remote MCP 等）的历史路线图档案。Tone UI 现行版本演进请查阅 [CHANGELOG.md](../CHANGELOG.md)、零漂移底座见 [docs/08-zero-drift-architecture.md](./08-zero-drift-architecture.md)、v1.1 GenUI 2.0 架构见 [docs/09-generative-ui-architecture.md](./09-generative-ui-architecture.md) 及 [registry/systems/brands/tone/SKILL.md](../registry/systems/brands/tone/SKILL.md)。

> 当前线上状态（`https://tonenote.chendahuang.com`）：**已收录 211 套精选设计系统（111 套品牌参考 + 100 套风格主题，共 1,055 个同源可交互场景，96 套关联上游 GitHub 开源仓库与 SPDX 溯源，177 套含结构化参考来源，内置旗舰 MIT 开源体系 Tone UI v11.0）**。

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

### Phase 6 · 170 套图鉴扩容、交互式 Token 实验室与双主题对比导出

- [x] **交互式 Token 实验室（`/playground` / `/$lang/playground`）**：支持以全站设计系统为基底，60fps 实时调优明暗极性、主色 / 前景色、画布与表面色、圆角尺度（`0px`–`22px`）及字体搭配（含 CJK 混排开关）；内置 4 组实时 **WCAG 2.1 AA 对比度验算**（`Canvas/Ink`、`Surface/Ink`、`Accent/On-Accent`、`Muted/Canvas`）与一键对比度自动修正、URL 查询参数状态分享，以及即时多格式导出（Tailwind v4 `@theme`、shadcn/ui CSS、W3C DTCG JSON、自定义 `tokens.css`），同步接入边缘 SEO Meta 与多语言 `/sitemap.xml`
- [x] **Dual-Theme Compare Export（双主题对比导出工作流）**：在 `@tonenote/core` 新增 `buildDualThemeComparisonCss`、`extractBrandTokens`、`computeWcagContrast` 与 `pickReadableForeground`；在 `/compare` 页面集成并排 Token Diff 面板，一键复制 / 下载可切换 `[data-theme="a"]` 与 `[data-theme="b"]` 的明暗双主题 CSS 包，并支持从任意对比面板一键跳转至 `/playground` 继续微调
- [x] **新增 10 套 Wave E 精品设计系统（`TN-BRAND-161`..`170`，品牌 86 → 92、流派 74 → 78、共 850 个交互场景、91 套 OSS 溯源、116 套结构化参考）**：
  - 开源组件库与开发者工具（`developer-tool`）：`shadcn-zinc` (`TN-BRAND-161`, shadcn/ui Zinc, MIT)、`storybook-ui` (`TN-BRAND-162`, Storybook UI, MIT)、`nuxt-ui` (`TN-BRAND-163`, Nuxt UI, MIT)
  - 传媒出版、家居零售与公共政务：`nyt-editorial` (`TN-BRAND-164`, NYT Editorial & Data Desk · `media-publishing` 扩充至 7 套)、`ikea-skapa` (`TN-BRAND-165`, IKEA Skapa Democratic Design · `fintech-commerce`)、`gov-singapore` (`TN-BRAND-166`, Singapore Gov SGDS, MIT · `civic-public` 扩充至 6 套)
  - 视觉美学流派（六大谱系 78/78 零孤儿）：`cathedral-illuminated` (`TN-BRAND-167`, Cathedral Illuminated · `print-editorial` 12 套)、`kinetic-swiss-poster` (`TN-BRAND-168`, Kinetic Swiss Poster · `art-pop` 13 套)、`cyber-bioluminescent` (`TN-BRAND-169`, Cyber Bioluminescent · `gaming-scifi` 14 套)、`japanese-kissa-vinyl` (`TN-BRAND-170`, Japanese Kissa Vinyl · `calm-organic` 13 套)
- [x] **对比与资产同步升级**：`CURATED_COMPARE_PAIRS` 扩充至 **60 组**精选反差组合（新增 `shadcn-zinc` vs `vercel-geist`、`storybook-ui` vs `figma-ui3`、`nuxt-ui` vs `naive-ui`、`nyt-editorial` vs `economist-print`、`ikea-skapa` vs `shopify-polaris`、`gov-singapore` vs `gov-uk`），重绘 `170 Systems` OG 分享图与 `site.webmanifest`，全仓 170/170 通过 8 项严格门禁与 3 套 Vitest 单元测试（25/25）

### Phase 7 · 双百图鉴 200 套里程碑与客户端极速瘦身

- [x] **客户端分包瘦身（Client Bundle Slimming）**：新增超轻量 `@tonenote/core/gallery` 浏览器索引（`gallery-index.ts`，剥离重型 `signatureTraits` / `references` / `scenes` / `fontImportUrls`），将详情页、预览帧、对比台、实验室与 AI 交付抽屉迁移至 `apps/web/src/lib/pack-client.ts` 按需懒加载 `/packs/:slug/brand.json`；在 **200 套 / 1,000 场景** 规模下，客户端 `gallery-index` chunk 仅 **198.82 kB**（`70.25 kB` gzip）、`pack-client` chunk 仅 **11.07 kB**（`4.67 kB` gzip）、最大客户端 JS chunk 仅 **244.24 kB**（`76.62 kB` gzip），彻底消除 Vite `> 500 kB` 客户端分包告警
- [x] **新增 30 套 Wave F 双百收官设计系统（`TN-BRAND-171`..`200`，品牌 92 → 100、流派 78 → 100、共 1,000 个同源交互场景、94 套 OSS 溯源、146 套结构化参考）**：
  - **8 套标杆品牌设计系统（`TN-BRAND-171`..`178`，品牌满 100 套）**：
    - 可观测与协作平台：`datadog-ops` (`TN-BRAND-171`, Datadog Ops & APM Observability · `developer-tool`)、`miro-whiteboard` (`TN-BRAND-172`, Miro Whiteboard Canvas · `productivity-workspace`)
    - 传媒出版、汽车工业、精密硬件与战术电竞：`monocle-magazine` (`TN-BRAND-173`, Monocle Print & Radio Dispatch · `media-publishing` 扩充至 8 套)、`audi-ui` (`TN-BRAND-174`, Audi UI Progressive Cockpit · `automotive-industrial` 扩充至 6 套)、`dyson-engineering` (`TN-BRAND-175`, Dyson Engineering · `hardware-minimal` 扩充至 5 套)、`riot-valorant` (`TN-BRAND-176`, Riot VALORANT Tactical HUD · `gaming-entertainment` 扩充至 6 套)
    - Vue 开源组件生态：`prime-vue` (`TN-BRAND-177`, PrimeVue v4 Aura, MIT · `developer-tool`)、`vuetify-studio` (`TN-BRAND-178`, Vuetify 3 Blueprint Studio, MIT · `developer-tool`)
  - **22 套视觉美学流派（`TN-BRAND-179`..`200`，流派满 100 套，六大谱系 100/100 零孤儿）**：
    - 自然与静谧（`calm-organic` 13 → 17 套）：`scandinavian-hygge` (`179`)、`kyoto-matcha-tea` (`180`)、`desert-adobe-santa-fe` (`181`)、`ayurveda-indigo-dye` (`182`)
    - 材质与光学（`tactile-optical` 12 → 16 套）：`frosted-acrylic-fluent` (`183`)、`porcelain-celadon-glaze` (`184`)、`brushed-titanium-watch` (`185`)、`stained-glass-tiffany` (`186`)
    - 出版与学术（`print-editorial` 12 → 16 套）：`letterpress-woodtype` (`187`)、`maritime-nautical-chart` (`188`)、`vintage-passport-stamp` (`189`)、`astronomical-star-atlas` (`190`)
    - 艺术运动与波普（`art-pop` 13 → 17 套）：`op-art-vasarely` (`191`)、`psychedelic-60s-poster` (`192`)、`soviet-space-mosaic` (`193`)、`ukiyo-woodblock-poster` (`194`)
    - 复古系统与终端（`retro-computing` 14 → 17 套）：`amiga-workbench-13` (`195`)、`nextstep-cube-ui` (`196`)、`one-dark-atom` (`197`, MIT)
    - 游戏与科幻（`gaming-scifi` 14 → 17 套）：`pipboy-phosphor-crt` (`198`)、`mecha-cockpit-anime` (`199`)、`holographic-iridescent` (`200`, 双百纪念旗舰)
- [x] **对比台、资产与自动化测试同步升级**：`CURATED_COMPARE_PAIRS` 扩充至 **72 组**精选反差组合（新增 12 组覆盖全部 8 套 Wave F 品牌与六大谱系代表流派，含 `#200 holographic-iridescent` vs `amiga-workbench-13`），重绘 `200 Systems` OG 分享图与 `site.webmanifest`，全仓 **200/200** 通过 8 项严格门禁与全部 Vitest 单元测试

---

## 二、 Phase 7 双百里程碑验收清单

- [x] 实现 **100 品牌 + 100 流派 = 200 套设计系统（1,000 个同源交互场景）** 的双百均衡规模，六大流派谱系 **100/100 零孤儿**
- [x] 完成客户端分包瘦身（`@tonenote/core/gallery` + 按需 `/packs/:slug/brand.json`），在 200 套规模下实现 **0 条 Vite `> 500 kB` 客户端分包告警**
- [x] 持续深化行业与开源生态覆盖：`media-publishing`（8 套）、`civic-public`（6 套）、`automotive-industrial`（6 套）、`gaming-entertainment`（6 套）、`hardware-minimal`（5 套）与 28 套主流开源组件库 / 开发者工具（含 React / Vue / CSS 框架生态）
- [x] 全栈 AI 交付闭环稳定运行：`@tonenote/cli`、Remote MCP (`/mcp`)、`/llms.txt`、Tailwind v4 / shadcn / W3C DTCG / Figma Variables 边缘直出、`/compare` 双主题对比导出与 `/playground` 实时调色实验台

---

### Phase 8 · V4 架构全面升级与 211 套全栈生态里程碑（当前）

- [x] **新增 11 套品牌参考与旗舰 Tone UI v11.0（`TN-BRAND-101`..`111`，品牌 100 → 111、总计 211 套 / 1,055 个交互场景 / 96 套 OSS 溯源 / 177 套结构化参考）**：
  - **10 套中文生态与 AI 标杆产品（`101`..`110`）**：`deepseek` (DeepSeek)、`huawei-harmonyos` (HarmonyOS Design)、`xiaomi-hyperos` (Xiaomi HyperOS)、`feishu-lark` (Feishu / Lark)、`dingtalk` (DingTalk)、`xiaohongshu` (Xiaohongshu RED)、`bilibili` (Bilibili)、`doubao` (Doubao)、`kimi` (Kimi)、`qwen` (Qwen)
  - **官方旗舰全端液态玻璃体系（`TN-BRAND-111`）**：**Tone UI v11.0**（MIT）——Zinc 对齐纯白/深黑高对比内容基底 + 零配置 3 通道 RGB 色散 Liquid Glass、Inter Variable 微排版、1.5px 光学双态图标与 32 组跨端 SF/Material 映射、80+ 组件、8 阶图表与柱状图、7 款矢量空状态、按需模块化 shadcn Registry 与 iOS 26 `.glassEffect()` / Compose / 小程序原生导出
- [x] **Tone UI 模块化真源反转与展馆自举（Dogfooding）**：
  - 将 `glass`、`avatar`、`empty-state`、`icons`、`charts`、`mobile`、`ai` 抽离为 `registry/systems/brands/tone/modules/*.tsx` 真实模块化源码，彻底删除 `build-registry.ts` 中脆弱的 `sliceSourceBetween` 字符串切片逻辑，同时保持 `primitives.tsx` / `extensions.tsx` 100% 自包含可复制；
  - 展馆主站 `apps/web/src/styles/globals.css` 与 `tone-chrome.tsx` 直接自举 Tone UI v11.0 令牌与 3 通道 RGB 液态玻璃光学引擎，统一对齐 `v11.0`
- [x] **`@tonenote/core` 模块化重构与主题谱系晋升**：
  - 将 4,611 行 `exporters.ts` 拆分为 `color.ts`、`token-extractor.ts`、`export-tailwind.ts`、`export-shadcn.ts`、`export-native/{shared,swiftui,compose,miniprogram,index}.ts`（原 `exporters.ts` 保持向后兼容 barrel 导出），并让 `dtcg.ts` 与 `validate-registry.ts` 复用 `color.ts` 消除重复色值/对比度实现；
  - 将 `THEME_CLUSTER_GROUPS` / `ThemeClusterId` / `getThemeCluster` 晋升至 `packages/core/src/clusters.ts`，导出 `TONE_UI_VERSION = "11.0.0"`，在 `specs/system-pack.schema.json` 与全部 100 套 `registry/systems/themes/*/pack.json` 补齐显式 `cluster` 字段，并移除废弃的 `catalog` 生成产物
- [x] **首屏 CSS 瘦身、边缘动态 ZIP 与构建管线提速**：
  - 入口 `globals.css` 仅扫描 `registry/systems/*/*/cover.tsx`，将全量场景样式抽离至 `registry-preview.css` 随 `BrandPreviewFrame` 按需懒加载，彻底消除首页阻塞式 CSS 膨胀；
  - 停止预构建 422 份静态 `bundle.zip` / `bundle-cjk.zip`，改由 Cloudflare Worker 动态 DEFLATE 打包 + `caches.default` 边缘缓存；`build-registry.ts` 升级按 slug 增量内容哈希构建
- [x] **展馆交互架构精简与两项高质感轻量化新特性**：
  - 路由重构为显式 `/zh/*` & `/en/*` 工厂并修复未知顶层路径重定向 Bug（返回真 404）、`brand-components.ts` 升级 O(1) Map 索引、拆分 `BrandDetailPage` 与 `AiDeliveryDialog` 为清晰子模块并瘦身 CSS 导出 Tab；
  - 以零导航冗余的轻量化体验替代独立 `/playground` 与 `/compare` 路由：在详情页内嵌 **Inline Live Token Tuner**（主色/圆角实时调优 + 4 组 WCAG 2.1 AA 对比度验算与一键自动修正 + 定制 CSS 导出），在展馆卡片新增 **Quick Compare Pin Drawer**（固定最多 2 套系统，底部 Liquid Glass 悬浮坞一键展开全屏同场景分屏对比、Token Diff 与双主题 CSS 导出）
- [x] **模块化 Hono Worker、全站 211 套通用 Registry / 原生导出与 MCP v3.1**：
  - 2,057 行 `worker/index.ts` 拆分为 `lib/shared.ts` + `routes/{packs,registry,api,mcp,seo}.ts`；
  - 全站 211 套开放 **`GET /r/:slug/theme.json`**（`npx shadcn@latest add`）与 **`GET /packs/:slug/native/{Tokens.swift,Theme.kt,tokens.wxss}`**，`/api/systems` 支持 `?cluster=` 筛选并透出完整端点；
  - Remote MCP 升级至 **v3.1**：支持 JSON-RPC 批量请求、全站原生 Token 输出、新增 `recommend_design_system` 与 `audit_ui_compliance` 工具，完整支持 `resources/*` 与 `prompts/*`；
  - 上线每套系统动态 1200×630 SVG OG 卡片（`GET /og/:slug.svg`）、消除 Soft 404（真实 HTTP 404 + `noindex,nofollow`）并统一加强 CSP 等安全响应头
- [x] **零依赖 `@tonenote/cli` 全面升级**：
  - 修复 `pull` 场景拉取（`--scenes all|none|<csv>` 原子写入 `examples/*.tsx` + 路径穿越防护），新增 `--format swiftui|compose|wxss|native`（兼容 `tone` 回退 `/r/tone/native/*`）与 `.tonenote-lock.json` 版本锁文件；
  - 新增 `list` / `search` 的 `--cluster <id>` 筛选、`info <slug>` 展示 `cluster` / `shadcn` 命令 / 原生导出端点；
  - 新增 **`tonenote init <slug>`**（支持 `--agent cursor|claude|antigravity|windsurf|all` 或自动探测，通过 `<!-- tonenote:begin --> ... <!-- tonenote:end -->` 幂等写入规则绝不覆盖用户配置）、**`tonenote status`** 与 **`tonenote update [slug]`**
- [x] **CI 门禁与视觉回归冒烟**：
  - 新增 `.github/workflows/ci.yml` 全量自动门禁（`validate:registry --strict`、`check`、`typecheck:tsc`、`build`）与 `scripts/smoke-preview.mjs`（支持 `--slug` 与 `--changed` 的桌面 1440px / 移动端 390px Playwright 视觉冒烟脚本）

---

## 三、 Phase 8 / V4 里程碑验收清单

- [x] 规模与旗舰标准：**111 品牌（含 Tone UI v11.0）+ 100 风格主题 = 211 套设计系统（1,055 个同源交互场景）**，六大主题谱系显式落入 `pack.json` 且 100/100 零孤儿
- [x] 工程可维护性与性能：`@tonenote/core`、`apps/web/worker/`、`BrandDetailPage`、`AiDeliveryDialog` 与 `tone/modules/` 全面模块化；首屏 CSS 拆包瘦身、422 份预构建 ZIP 清零、增量按 slug 构建
- [x] 全栈 AI 与跨端生态闭环：全站 211 套 `shadcn/ui` Registry (`/r/:slug/theme.json`) + SwiftUI/Compose/WXSS 原生导出 + Remote MCP v3.1 (`recommend_design_system` / `audit_ui_compliance` / Resources / Prompts) + 零依赖 `@tonenote/cli` (`init` / `status` / `update`)
- [x] 自动化质量与 SEO 护城河：`.github/workflows/ci.yml`、`scripts/smoke-preview.mjs`、动态 `/og/:slug.svg`、真实 HTTP 404 与严格 CSP 安全响应头
