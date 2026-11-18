# 品牌定位与中英文命名规范

## 一、 确定命名

- **中文名称**：**《格调手记》**
- **英文名称**：**`ToneNote`**
- **CLI / npm 包名规范**：`tonenote`（主包/CLI）、`@tonenote/mcp`（MCP Server）、`@tonenote/registry`（可选校验与构建工具）
- **编号前缀**：`TN-001`、`TN-002` ...（适合作为手记卡片、版本归档与分享配图的标志性视觉元素）

---

## 二、 为什么选 `ToneNote ｜ 《格调手记》`

1. **设计师语境下的高级感**：
   - **Tone（格调 / 调性）** 精准概括了产品要解决的核心命题——在写任何功能代码之前，先为产品的色彩、排版、质感、留白与交互物理感定好“调性”（Tone & Manner）。
   - **Note（手记 / 手札）** 带有独立设计出版物、设计工程师随身笔记本的克制与温度，比 `Hub` / `Tools` / `AI` 更耐看、不容易过时。
2. **中英文对称、便于传播与工程输入**：
   - `ToneNote` 仅 8 个字母、双音节押韵；CLI 输入 `npx tonenote` 简短顺手；中文《格调手记》一眼传神。
3. **跨“Vibe Coding”热词周期**：
   - 不把品牌词死绑在某一个年份的流行口号上，即使未来 AI 编程范式继续演进，“为界面定调的设计手记”依然成立。

---

## 三、 标语（Tagline）备选

### 中文
- **主选**：*先定调，再编码。面向 AI Coding 的开源设计系统、美学风格与交互手记。*
- **极简版**：*为 AI 时代的软件定好格调。*

### English
- **Primary**: *Set the tone before you code. Open-source design systems, visual styles, and interaction craft for AI coding.*
- **Minimal**: *Design tone, systems, and craft — open-source for humans and coding agents.*

---

## 四、 查重记录与避坑档案（2026-11-18 核验）

选定 `ToneNote` 前，对多组“Note / Book / Craft”类候选名做过 npm、GitHub 主页、Google 检索与 Google DNS（`NS` 记录）初筛：

| 候选词 | 初筛结果（仅作当时快照记录） | 弃用或备注原因 |
| :--- | :--- | :--- |
| **`tonenote`** | npm 404（未占用）、GitHub 404（未占用）、`.dev`/`.design` 无 DNS 解析记录、搜索无主流软件冲突 | **最终选用** |
| `uifieldbook` / `bookofui` / `patternnote` | npm/GitHub/DNS 初筛干净 | 作为备选概念词（可用于站内栏目或副标题） |
| `craftnote` / `vibenote` / `sensenote` / `formanote` | 已有同名 AI 笔记软件或效率应用 | 弃用，避免商标与检索撞车 |
| `uinotes` | `uinotes.com` 已是知名 UI 截图灵感网站 | 弃用 |
| `craftbook` / `specbook` / `vibebook` / `fieldbook` / `tastebook` / `tonebook` | 已有同名 App、硬件品牌或 GitHub/npm 占用 | 弃用 |
| `vibesystem` / `styleframe` / `madeui` / `tastekit` | 分别与 Monday Vibe Design System、`styleframe.dev`、`madeui.com`、`tastekit.ai` 撞车 | 弃用 |

---

## 五、 品牌账号与域名占坑待办清单

正式对外发布前，建议按优先级尽快检查并锁定以下资源（以注册商实时查询为准）：

- [ ] **GitHub Organization**：`https://github.com/tonenote`
- [ ] **域名（主选）**：`tonenote.dev` 或 `tonenote.design`（实际注册时在 Cloudflare Registrar / Porkbun 核实可购与续费价格）
- [ ] **npm 包占位**：`tonenote`（发布基础 CLI 或占位包）与 `@tonenote` 作用域
- [ ] **社交传播账号**：X（Twitter）、即刻、小红书（保持同一头像与中英文名 `ToneNote / 格调手记`）
