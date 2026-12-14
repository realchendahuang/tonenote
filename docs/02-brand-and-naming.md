# 品牌定位与中英文命名规范

> [!NOTE]
> **历史归档文档（Archival）**：本文记录早期 ToneNote 多图鉴时期的命名规划（含早期 `@tonenote/mcp` 设想）。Tone UI v12.0 现行纯静态零漂移架构与规范请以 [README.md](../README.md)、[docs/08-zero-drift-architecture.md](./08-zero-drift-architecture.md) 及 [registry/systems/brands/tone/DESIGN.md](../registry/systems/brands/tone/DESIGN.md) 为准。

## 一、 确定命名与 Slogan

- **英文名称**：**`ToneNote`**
- **中文名称**：**氛围手册**
- **联合署名**：**`ToneNote · 氛围手册`**（前代草拟名《格调手记》《调笺》已弃用）
- **中文 Slogan**：**收藏顶级界面美学，写成 AI 读得懂的氛围手册。**
- **英文 Slogan**：**`Curating iconic UI aesthetics into context packs coding agents actually follow.`**
- **浏览器标题**：
  - 中文：`ToneNote · 氛围手册 — 开源 UI 设计系统与美学图鉴`
  - 英文：`ToneNote — Open-Source UI Design Systems & Visual Aesthetics`
- **生产域名**：`https://tonenote.chendahuang.com`
- **CLI / npm 包名规范**：`tonenote`（主包/CLI）、`@tonenote/core`（核心库与打包原语）、`@tonenote/mcp`（可选 MCP Server）
- **编号前缀**：`TN-BRAND-001`、`TN-BRAND-002` ...

---

## 二、 为什么选 `ToneNote · 氛围手册`

1. **一左一右咬住产品初心（「审美策展 × AI 落地」）**：
   - **Tone · 氛围**：面向人类直觉的一端——色阶、字律、材质肌理与界面气质，天然同时覆盖「品牌设计系统」与「视觉美学流派」。
   - **Note · 手册**：面向 Coding Agent 落地的一端——精确到像素、色值、贝塞尔曲线与同源 React 源码的可查工具书。
2. **零识读与多音字门槛**：
   - 摒弃生僻词与多音字歧义，自然呼应 Vibe Coding（氛围编程）时代语境，同时靠「手册」稳住理性、专业与可信的工具书底色。
3. **中性美术馆视觉原则**：
   - 网站自身导航、筛选、图谱页与源码浏览器坚持克制黑白暖灰体系，把视觉舞台让位给所展出的 48 套设计系统本身。

---

## 三、 视觉标识（「T · Note」）

- 方形圆角印底（`rx=7.5/32`）配合顶横梁与中垂轴构成几何 `T`，右下圆形音点落款构成 `Note` 意象。
- 严格遵循中性黑白单色体系（`#111110` 墨黑 / `#fafaf9` 暖素白），且 `favicon.svg` 支持浏览器浅/深色标签栏自动反色。

---

## 四、 查重记录与避坑档案（2026-11-18 核验）

选定 `ToneNote` 前，对多组候选词做过 npm、GitHub 主页、Google 检索与 DNS 初筛：

| 候选词                                                                         | 初筛结果（仅作当时快照记录）                                                                  | 弃用或备注原因 |
| :----------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------- | :------------- |
| **`tonenote`**                                                                 | npm 404（未占用）、GitHub 404（未占用）、`.dev`/`.design` 无 DNS 解析记录、搜索无主流软件冲突 | **最终选用**   |
| `uifieldbook` / `bookofui` / `patternnote`                                     | npm/GitHub/DNS 初筛干净                                                                       | 作为备选概念词 |
| `craftnote` / `vibenote` / `sensenote` / `formanote`                           | 已有同名 AI 笔记软件或效率应用                                                                | 弃用           |
| `uinotes`                                                                      | `uinotes.com` 已是知名 UI 截图灵感网站                                                        | 弃用           |
| `craftbook` / `specbook` / `vibebook` / `fieldbook` / `tastebook` / `tonebook` | 已有同名 App、硬件品牌或 GitHub/npm 占用                                                      | 弃用           |
| `vibesystem` / `styleframe` / `madeui` / `tastekit`                            | 分别与已有产品或站点撞车                                                                      | 弃用           |

---

## 五、 站点发布清单

- **线上域名**：`https://tonenote.chendahuang.com`
- **GitHub Repository**：`https://github.com/realchendahuang/tonenote`
- **品牌静态资产生成**：`pnpm run generate:assets`（产出 `apps/web/public/{favicon.ico,favicon.svg,logo.svg,apple-touch-icon.png,icon-192.png,icon-512.png,og-image.png,site.webmanifest}`）
