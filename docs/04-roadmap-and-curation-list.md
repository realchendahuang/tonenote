# ToneNote V3 演进路线图与 140 套图鉴里程碑

> 当前线上状态（`https://tonenote.cherrybook.cc`）：**已收录 140 套精选设计系统（74 套全球品牌设计系统 + 66 套视觉美学流派，共 700 个同源可交互场景，82 套关联上游 GitHub 开源仓库与 SPDX 溯源，86 套含结构化参考来源）**。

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

### Phase 4 · 140 套开源生态广度扩容、多格式 CSS 导出与质量门禁硬化（当前）
- [x] **全量 140 套封面拆离**：首批 48 个历史封面全部迁移至各自 `registry/brands/<slug>/cover.tsx`（140/140 覆盖、0 `var(--...)` 依赖），首屏 JS 体积保持极简
- [x] **Tailwind CSS v4 & shadcn/ui 原生导出器**：在 `@tonenote/core` 新增 `buildTailwindV4ThemeCss`（`@theme` + `@custom-variant dark`）与 `buildShadcnCssVariables`（`:root` / `.dark` / `@theme inline`），集成至交付抽屉与 `bundle.zip`，140/140 全量通过确定性测试
- [x] **发现体验升级**：首页筛选器支持 URL 查询参数双向同步（`?kind=` / `?category=` / `?cluster=` / `?polarity=` / `?q=`）与 `/` 快捷键聚焦搜索；`CURATED_COMPARE_PAIRS` 扩充至 **42 组**精选反差组合；六大流派谱系 **66/66 零孤儿**全覆盖
- [x] **GitHub 开源生态溯源（82 套 OSS-backed + 86 套结构化参考）**：在 `specs/brand.schema.json`、详情页、`/api/brands`、`/mcp`、`SKILL.md` 与单文件 Prompt 中结构化透出 `openSource`（`repoUrl` / `docsUrl` / `spdx` / `tokenSource` / `relationship` / `assetRestrictions`）与 `references`
- [x] **全仓 WCAG AA 对比度整治与 8 项校验门禁硬化**：升级 `scripts/validate-registry.ts` + `specs/brand.schema.json` 强制门禁：
  1. 强制 `cover.tsx` 存在且禁止使用 `var(--...)`
  2. 强制 `shortTag`、`tags`（`>= 4` 且无重复）、`kind`、`scenes[].role` 与 `scenes[].archetype`
  3. 强制 5 个唯一 `scene.id`（`primitives` / `landing` / `workspace` / `content-or-chat` / `auth-and-settings`）
  4. TSX 静态 `var(--...)` 漂移检测（所有场景引用变量必须在 `tokens.css` 声明）
  5. 强制 `color-scheme: light` / `color-scheme: dark`、禁止 `tokens.css` 冗余 `@import url(...)` 并检查 CJK 回退字体
  6. WCAG AA 对比度（`bg/fg`、`surface/fg`、`muted-foreground/bg` `>= 4.5:1`，`primary/primary-foreground` `>= 3.0:1`）与明暗极性亮度差门禁
  7. 跨文件校验 `MOVEMENT_CLUSTER_GROUPS`（66/66 零孤儿、零重复）与 `CURATED_COMPARE_PAIRS` 引用完整性
  8. `DESIGN.md` 结构完整性门禁（Markdown Token 表、WCAG/对比度章节、Anti-Slop 红线）
- [x] **新增 40 套精品设计系统（`TN-BRAND-101`..`140`，品牌 50 → 74、流派 50 → 66）**：
  - **Wave A1 · 16 套企业/基础设施与公共生态品牌系统（`101`..`116`）**：
    - 企业级设计与云平台：`adobe-spectrum` (Adobe Spectrum)、`aws-cloudscape` (AWS Cloudscape)、`atlassian-ads` (Atlassian Design System)、`salesforce-lightning` (Salesforce Lightning)、`redhat-patternfly` (Red Hat PatternFly)、`sap-fiori` (SAP Fiori Horizon)、`zendesk-garden` (Zendesk Garden)
    - 开发者数据与基础设施：`palantir-blueprint` (Palantir Blueprint)、`hashicorp-helios` (HashiCorp Helios)、`mongodb-leafygreen` (MongoDB LeafyGreen)、`twilio-paste` (Twilio Paste)
    - 公共政务、广播媒体与中文标杆生态：`uswds-civic` (USWDS Civic)、`bbc-gel` (BBC GEL)、`arco-design` (ByteDance Arco Design)、`tencent-tdesign` (Tencent TDesign)、`wechat-weui` (WeChat WeUI)
  - **Wave B1–B4 · 16 套开源色板、极客终端与历史艺术流派（`117`..`132`）**：
    - 自然与静谧（`calm-organic` 10 套）：新增 `nord-arctic`、`rose-pine`、`everforest-moss`、`kanagawa-wave`、`solarized-precision`
    - 复古系统与终端（`retro-computing` 13 套）：新增 `gruvbox-retro`、`dracula-vampire`、`charm-glam-tui`
    - 游戏与科幻（`gaming-scifi` 11 套）：新增 `tokyo-night`、`arwes-scifi-frame`
    - 材质与光学（`tactile-optical` 11 套）：新增 `win7-aero-glass`、`beton-brut-architecture`
    - 出版与学术（`print-editorial` 10 套）：新增 `monospace-grid-web`、`constructivist-agitprop`
    - 艺术运动与波普（`art-pop` 11 套）：新增 `de-stijl-neoplastic`、`midcentury-atomic`
  - **Wave A2 · 8 套高热度开源组件库、开发者工具与航旅产品系统（`133`..`140`，品牌总数 66 → 74）**：
    - 现代前端与开发者工具：`heroui` (HeroUI, MIT)、`mantine-ui` (Mantine UI, MIT)、`cloudflare-kumo` (Cloudflare Kumo, MIT)、`jetbrains-ring` (JetBrains Ring UI, Apache-2.0)
    - 企业中台与财务分析 BI：`tremor-bi` (Tremor BI, Apache-2.0)、`naive-ui` (Naive UI, MIT)、`element-plus` (Element Plus, MIT)
    - 国际航旅与多程预订：`kiwicom-orbit` (Kiwi.com Orbit, MIT)

---

## 二、 下一阶段规划（Phase 5）

- [ ] 补厚 `hardware-minimal`（Teenage Engineering / Leica / Polestar）与 `gaming-entertainment`（Nintendo Switch / Steam Deck / Xbox / Twitch）两个细分行业槽位
- [ ] 发布零依赖轻量 CLI（`npx tonenote pull <slug> [--cjk]`）直接落盘至项目 `.tonenote/`
- [ ] 扩展交互式 Token Playground 与多主题对比导出工作流
