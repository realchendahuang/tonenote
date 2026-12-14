# ToneNote 市场调研与竞品全景分析

> [!NOTE]
> **历史归档文档（Archival）**：本文记录早期立项阶段的市场与竞品调研背景。Tone UI v12.0 现行架构与规范请以 [docs/08-zero-drift-architecture.md](./08-zero-drift-architecture.md)、[docs/07-framework-agnostic-architecture.md](./07-framework-agnostic-architecture.md) 及 [registry/systems/brands/tone/DESIGN.md](../registry/systems/brands/tone/DESIGN.md) 为准。

> 调研日期：2026-11-18  
> 调研范围：围绕 Vibe Coding / AI Coding 时代的 UI 设计灵感、组件市场、设计系统上下文（`DESIGN.md` / `SKILL.md` / MCP）及设计工程微交互库，对主要标杆与活跃竞品进行了公开站点与社区资料核验。

---

## 一、 行业背景与核心痛点

随着 Cursor、Claude Code、v0、Lovable、Bolt.new、Google Stitch 等工具普及，生成“能运行的页面”已不再是瓶颈，行业焦点转向解决以下两大痛点：

1. **AI Slop（千篇一律的 AI 廉价感）**：大模型在缺少视觉约束与交互细则时，往往输出默认 Tailwind 风格、通用紫蓝渐变、毫无物理阻尼的按钮与状态反馈，以及经不起边界情况（长文本、多语言换行、无障碍焦点、键盘导航）考验的界面。
2. **设计资产的三重割裂（缝合怪问题）**：
   - `DESIGN.md` / `SKILL.md` 类项目提供了全局美学规则，但**缺少可交互试玩与可直接安装的精细组件**；
   - 组件市场（如 `21st.dev`、`VibeUI`）组件数量极大，但**每个组件审美各自为政**，混用后页面风格打架，且侧重营销落地页区块（Hero / Pricing），缺少针对应用内部复杂交互的深度拆解；
   - 微交互灵感库（如 `detail.design`、`60fps`、`Ripplix`）审美极高，但多以**录屏/灵感展示为主**，缺少能够直接保护原项目结构、一键装进现有代码库的工程交付。

---

## 二、 核心标杆深度拆解：`vibedesign.tips` vs `detail.design`

### 1. [vibedesign.tips](https://vibedesign.tips/)（Kubai / `@kubai087`）

- **定位**：《999 个小技巧，让你 Vibe 的产品更有质感》（_999 small design tips for the products you vibe code_）。
- **已上线规模（实测快照）**：连载至 `No. 019 / 999`（`Since 2026`），首页展示 **34.1 万阅读（341K reads）**、**1.2 万赞藏（11.9K likes & saves）**；其中爆款单篇 `010 Liquid glass（液态玻璃材质）` 单篇达 **12.9 万阅读、2,038 赞藏**。
- **分类维度**：`All`、`Motion`、`Interaction`、`Components`、`Type & Layout`、`Effects`。
- **本地化**：全站原生支持 **16 种语言**（含简体中文、繁体中文、英、日、韩、西、葡、法、德、意、俄、土、阿、印、印尼、越）。
- **单篇解剖结构（以 `001 拟物按压按钮` 与 `010 液态玻璃` 为例）**：
  1. **可交互演示**：支持明暗模式切换、直接交互体验；
  2. **背景（Background）**：指出常见 AI/平庸写法的缺陷；
  3. **适用范围（Where it applies）** 与 **判断依据（How to decide）**：明确什么时候该用、什么时候不该用；
  4. **设计规则 & 参数表（Design rules & Parameters）**：精确到像素单位比例（如 `u = label size / 14`）、五层材质阴影定义、动效时长（`120ms / 140ms / 160ms`）、甚至 SVG `feDisplacementMap` 偏移公式与 `5×3` 背景亮度采样网格；
  5. **总结（Summary）**；
  6. **工程级 Agent Prompt**：明确约束 Claude Code / Cursor **先扫描现有设计系统与 Token、优先就地改造而非新建破坏性组件、保持原有 API 与无障碍属性不变**，并在结尾附上 `Deliver` 交付检查表。
- **商业/分发形态**：目前处于 Beta 全免费开放浏览，通过右上角 `Join the community` 与个人账号 `@kubai087`、关联产品（如 Lumno 浏览器扩展）建立社区与个人品牌导流。

### 2. [detail.design](https://detail.design/)（Rene Wang / `@detaildotdesign`）

- **定位**：`Detail · Where craft lives`——“收集让界面更好的设计小细节”，面向在意工艺质量的设计师与工程师。
- **创作者背景**：官网 About 页载明由前字节跳动（飞书 Lark、TikTok）及 LobeHub 设计工程师 Rene Wang（[rene.wang](https://rene.wang/)）于 2025 年发起；同一作者在 2026 年还推出了 [wording.design](https://wording.design/)（面向 AI 协作的精确设计词汇词典）以及开源 Agent Skill 仓库 [github.com/detaildotdesign/skill](https://github.com/detaildotdesign/skill)。
- **已上线规模（实测快照）**：首页显示 **20+ Exclusive content**、**2,000+ Followers**，支持**中英双语**（`/` 与 `/zh`）。
- **分类维度**：`Design`、`Interactivity`、`Motion`、`Copywriting`、`Accessibility`、`Easter Egg`。
- **单篇内容形态**：真实软件优秀细节的短视频/动图录屏卡片（Masonry 瀑布流）+ 简洁编辑注记或技术拆解外链；另设有 `Resources` 精选外链页，聚合了 `skills.sh` 上的 `emil-design-eng`、`ui-skills`、`extract-design-system` 等设计工程资源。
- **商业化形态**：
  1. **登录/会员分级**：部分内容标记为 Exclusive content；
  2. **克制的原生赞助位（`/sponsor`）**：每次仅开放 1 个月度赞助席位，直接以相同视觉风格的卡片嵌入首页网格首屏（不采用横幅 Banner），并同步出现在当月 Newsletter 中。

---

## 三、 五大竞品阵营全景对比

### 阵营 1：AI 设计 Prompt + 预览库（直接对标“参考 + 喂给 AI”）

| 产品               | 网址                                                      | 核心形态与实测规模                                                                                  | AI 交付方式                                    | 商业模式                                                                                 |
| :----------------- | :-------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **VibeUI**         | [vibeui.club](https://vibeui.club/)                       | 明确主打 _UI component library for vibe coding_，收录 **2,048 个** Components / Blocks / Animations | `shadcn` 兼容一键安装 + **Copy for AI** 提示词 | Freemium：免费每月 20 个；PRO **\$9/月**；Enterprise **\$18/月**（支持加密货币单次付费） |
| **Jiro Build**     | [jiro.build](https://jiro.build/)                         | 解决“心里有画面但不会向 AI 描述”，网页模板与区块预览，首页展示 **270+ builders**                    | Copy Prompt + **MCP** + Jiro Builder           | 付费订阅/买断（活动页展示终身买断 **\$99**，原价 \$199）                                 |
| **DesignPrompts**  | [designprompts.dev](https://designprompts.dev/)           | AI 时代的“CSS Zen Garden”，同一数据结构渲染 **12 套整页审美风格**                                   | 免登录预览并直接复制 Prompt + Builder          | 免费预览复制 + Builder 进阶路线                                                          |
| **VCI Components** | [vibecodecomponents.com](https://vibecodecomponents.com/) | **200+** 面向 Lovable / Cursor / Bolt 的 UI 组件 Prompt 与 React 代码                               | Copy-paste Prompt + React 组件                 | 商业组件包                                                                               |
| **Stitch Prompt**  | [stitchprompt.com](https://stitchprompt.com/)             | 垂直于 Google Stitch 的 **160+** 风格模板、8 篇教程与交互编辑器                                     | 风格模板 Prompt                                | 垂直提示词工具                                                                           |

### 阵营 2：AI 组件市场 & `shadcn` Registry 生态（强工程安装 + MCP）

| 产品                       | 网址                                                                                | 核心形态与实测规模                                                                                                             | AI 交付方式                                             | 商业模式                                                                                                                 |
| :------------------------- | :---------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------- |
| **21st.dev**               | [21st.dev](https://21st.dev/)                                                       | 社区化 React + Tailwind + shadcn 市场，标注 **12,000+ 组件/模板/主题**、**17,500+ 语义搜索图标**，首页展示 **13,576 位支持者** | CLI + **21st MCP** 直连 Cursor / Claude Code / Windsurf | Freemium：免费每天限复制 2 次；Builder 年付 **\$6/月**（原 \$8）；Builder + AI 年付 **\$15/月**；Team **\$7.50/席位/月** |
| **Monet Design**           | [monet.design](https://monet.design/)                                               | **1,007+ React UI 组件**、**28 个完整落地页模板**                                                                              | 单命令安装 + **Monet MCP**                              | 组件/SaaS 服务                                                                                                           |
| **Shadcn Studio**          | [shadcnstudio.com](https://shadcnstudio.com/)                                       | **1,100+ blocks**、100+ 页面、30+ 模板、Figma Kit、Theme/Bento/拖拽构建器                                                      | CLI + IDE 插件 + **MCP Server**                         | 免费层 + 一次付费终身买断                                                                                                |
| **Shadcnblocks / Tailark** | [shadcnblocks.com](https://shadcnblocks.com/) / [tailark.com](https://tailark.com/) | 专注 SaaS 营销页与功能区块的 `shadcn` 扩展库                                                                                   | `shadcn` Registry CLI                                   | 商业订阅 / 开源混合                                                                                                      |
| **registry.directory**     | [registry.directory](https://registry.directory/)                                   | 全网公开 `shadcn` 第三方 Registry 聚合搜索浏览器                                                                               | 预览代码 + 复制 `npx shadcn` 安装命令                   | 免费目录                                                                                                                 |

### 阵营 3：高质感微交互与动效开源组件库（消除“AI 味”的真实代码底座）

这一阵营大多由独立设计工程师打造，**绝大多数采用免费开源或 Free + Pro 模式**，并兼容 `shadcn` CLI 源码拷贝：

- **综合动效与落地页**：[Magic UI](https://magicui.design/)（光效、Bento 网格）、[Aceternity UI](https://ui.aceternity.com/)（200+ 强视觉 3D/背景组件与模板）
- **微交互与动效原语**：
  - [Motion Primitives](https://motion-primitives.com/)（开源 Motion 动效原语）
  - [Animate UI](https://animate-ui.com/)（可直接替换 Radix / Base UI / React Aria 导入路径的带动画组件）
  - [SmoothUI](https://smoothui.dev/)、[React Bits](https://reactbits.dev/)（纯开源文字动效/背景/交互卡片）
  - [Fancy Components](https://fancycomponents.dev/)（免费开源，偏灵动趣味的微交互）
  - [Cult UI](https://cult-ui.com/)（含 AI SDK 组件与 Agent Skills）
  - [Skiper UI](https://skiper-ui.com/)（非常规高级组件，Free + Pro 模式）
  - [Kokonut UI](https://kokonutui.com/)（开源，主打 AI 应用交互组件）
- **AI 原生与可定制底层系统**：**Fragments UI**（`usefragments`，基于 Base UI + 原生 MCP 工具）、**Meta Astryx**（`meta/astryx`，支持 `swizzle` 把组件源码直接吐进本地仓库给 Agent 修改）。

### 阵营 4：`DESIGN.md` / `SKILL.md` / Token 上下文规范层（开源传播力极强）

- **`awesome-design-md` / [getdesign.md](https://getdesign.md/)**：收录 **550+ 知名网站**独立拆解的 `DESIGN.md`，放到项目根目录就能让 AI 按指定品牌视觉语言编码（开源仓库在社区获得极高 Star，`getdesign.md` 站点另以 Catalog Pass 和 **\$29** Video Templates 变现）。
- **[Skills UI](https://skillsui.app/)**：针对 Claude / Cursor / Lovable / Bolt 的设计风格 `SKILL.md` 库 + 网页风格提取器。
- **[VibeDesign (vibedesign.tech)](https://vibedesign.tech/)**：从真实网页抽取 Design Tokens，生成 `DESIGN.md`、`SKILL.md` 的浏览器/工具产品。
- **[Design.dev](https://design.dev/)**：免费提供 `DESIGN.md` / `CLAUDE.md` / Cursor Rules 生成器与 300 个免费图标引流包（页内展示 **9,000+ 开发者订阅**）。
- **[skills.sh](https://skills.sh/) & 知名开源 Skills**：如 `ui-ux-pro-max-skill`、`taste-skill`（`design-taste-frontend`，含真机浏览器视觉检查）、`emilkowalski/skill/emil-design-eng`、`ibelick/ui-skills`、`detaildotdesign/skill`。
- **[TweakCN](https://tweakcn.com/)**：Tailwind CSS v4 与 `shadcn/ui` 的可视化主题/Token 实时编辑器。

### 阵营 5：传统高水准设计参考、MCP 升级站与上游生成工作台

- **灵感站加装 MCP**：[Details.so](https://details.so/)（真实网站区块 + Inspo Vault MCP，Pro/Max/Lifetime）、[Ripplix](https://ripplix.com/)（7,000+ 动画微交互 + MCP + Free Prompt）、[60fps.design](https://60fps.design/)（2,140 动效镜头 / 499 App / 32 Snippets + MCP）。
- **经典参考与付费深读**：[Uiland](https://uiland.design/)（505,383 设计参考）、[Mobbin](https://mobbin.com/)、[Checklist Design](https://www.checklist.design/)、[The Component Gallery](https://component.gallery/)、[Interfaces](https://interfaces.dev/)、[userinterface.wiki](https://userinterface.wiki/)、[Devouring Details](https://devouringdetails.com/)（Rauno Freiberg 的 23 章交互手册 + 23 个可下载 React 组件）；注：[designspells.com](https://designspells.com/) 实测当前返回 HTTP 402（付费墙状态）。
- **上游生成画布**：[Aura](https://aura.build/)（189,000 用户，导出 HTML/Figma）、[Superdesign](https://superdesign.dev/)（无限画布 AI 设计 Agent）、[Variant](https://variant.com/)（无限滚动多风格探索）、[ui.rip](https://ui.rip/)（网页转 React/Next.js + Tailwind 代码）。

---

## 四、 市场空白与 `ToneNote` 的核心机会

| 市场现状空白                                                   | `ToneNote ｜ 《格调手记》` 的切入点                                                                                                              |
| :------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| 很多优秀项目收费限流（如每日 2 次复制、月费订阅、付费买断）    | **100% 全免费 + 开源**：零门槛试用、学习、安装与社区 PR 共建                                                                                     |
| 风格文档、组件源码、微交互拆解三者互相割裂，拼装变“缝合怪”     | **三层正交统一**：所有组件只消费统一语义 Token，全站任意切换全局风格皮肤且保持高度一致                                                           |
| 偏重花哨落地页（Hero / Pricing），缺应用内部高频交互与设计决策 | **聚焦真实产品体验 + 微交互**：补足“何时用/何时不用”的判断规则与边界处理（多语言排版、安全区、加载连续性、键盘交互）                             |
| 人类看爽了但 AI 改坏现有项目（重写掉原有状态与布局）           | **Human + Agent 双交付**：既有 Before/After 可交互沙盒，又提供 `shadcn` Registry 一键安装、不破坏原工程的改造 Prompt、`DESIGN.md` 与轻量开源 MCP |
