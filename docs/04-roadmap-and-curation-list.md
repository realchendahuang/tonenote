# ToneNote V3 演进路线图与百套图鉴里程碑

> 当前线上状态（`https://tonenote.cherrybook.cc`）：**已上线 100 套精选设计系统（50 套全球品牌设计系统 + 50 套视觉美学流派，共 500 个同源可交互场景）**。

---

## 一、 已完成里程碑

### Phase 1 · V2 中性美术馆重构与首发标杆
- [x] 收敛产品定位：100% 聚焦品牌设计系统与视觉美学流派，采用「中性美术馆外壳 + CSS 作用域隔离 + 渐进式 AI Context Pack」架构
- [x] 完成 `claude`、`notion`、`apple` 官网实测取样与同源交付闭环

### Phase 2 · V3 架构升级与 Remote MCP / DTCG 分发
- [x] 轻量化核心包 `@tonenote/core`：自动 CSS 作用域隔离与 XSS 加固、DEFLATE ZIP 打包、按需 `?cjk=1` 中英文混排护栏、W3C DTCG 2025.10 (`tokens.json`) 与 Figma Variables (`figma-variables.json`) 原生导出
- [x] Cloudflare Workers + Hono 边缘分发：`/packs/*`、`/api/brands`、`/llms.txt`、`/llms-full.txt`、`/sitemap.xml` 与无状态 Streamable HTTP Remote MCP (`/mcp`)

### Phase 3 · 百套广度扩容与发现体验升级（当前）
- [x] **百套级承载底座**：拆离 `registry/brands/<slug>/cover.tsx` 视口懒加载封套、移除 15 MB 测试产物 `bundle.ts`、新增 `shortTag` / `tags` / 4 大跨行业分类与流派六大谱系筛选
- [x] **广度翻倍（48 → 72 → 100 套）**：
  - **50 套全球品牌设计系统**：覆盖 AI 与编辑、开发者与可观测性、金融与出行、效率协作、操作系统、企业中台、传媒出版（FT / Guardian / Wikipedia / Mozilla）、公共与轨交（GOV.UK / France DSFR / Japan Digital Agency / Deutsche Bahn / Swiss Post）、航天与汽车工业（Astro UXDS / Porsche / Siemens iX / Tesla）与主机娱乐（PlayStation）
  - **50 套视觉美学流派**：覆盖复古计算与终端（Classic Mac 1-Bit / WinXP Luna / MS-DOS / Teletext / Bloomberg Quant / Solari Split-Flap / Winamp）、游戏与科幻（LCARS / Cyberpunk / Fantasy RPG / PS1 JRPG / CS1.6 VGUI / Cassette Futurism）、出版与学术（Tufte / LaTeX / Blueprint CAD / Risograph / Punk Zine）、材质光学（Liquid Glass / Frutiger Aero / Paper Origami / 35mm Analog Film）、艺术波普（Bauhaus / Art Nouveau / Art Deco / Manga Halftone / Kawaii Pastel / Moorish Tile）与自然静谧（Solarpunk / Biophilic / Nordic Kinfolk / Neo-Oriental / Catppuccin）
- [x] **站内发现与对比**：上线 `/compare` 双风格同屏交互对比台、详情页相似风格推荐、以及弹窗内一键复制 Cursor / Claude Code / Antigravity `mcpServers` JSON 配置

---

## 二、 下一阶段规划（Phase 4）

- [ ] 补厚 `hardware-minimal`（Teenage Engineering / Leica / Polestar）与 `gaming-entertainment`（Nintendo Switch / Steam Deck / Xbox / Twitch）两个细分行业槽位
- [ ] 发布零依赖轻量 CLI（`npx tonenote pull <slug> [--cjk]`）直接落盘至项目 `.tonenote/`
- [ ] 将首批 48 个历史封面迁移至各自 `registry/brands/<slug>/cover.tsx`，进一步降低首屏 JS 体积
