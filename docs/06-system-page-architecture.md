# Tone UI 官网重构与「系统」全景展示页架构设计文档（对标 Apple HIG 完整版）

> [!NOTE]
> **历史架构草图（Archival）**：本文记录早期 `/system` 页面首批重构设计（当时规划 38 个单点模块）。现行站点已将规范入口永久迁移为 **`/guidelines` 与 `/guidelines/$topic`**（零重定向，6 大分组、24 项规范），并与 `scripts/site-meta.ts` 全站纯静态 SSG 联动。现行规范清单请以 [apps/web/src/components/system/system-topics.ts](../apps/web/src/components/system/system-topics.ts) 与 [scripts/site-meta.ts](../scripts/site-meta.ts) 为准。

> **文档编号**：`06-system-page-architecture.md`  
> **文档状态**：v2（基于 Apple 中文《人机界面指南》实地全量盘点升级，Markdown 第一真源）  
> **实地对标基准**：`https://developer.apple.com/cn/design/human-interface-guidelines/`（2026-12 实测抓取全站 6 大板块、102 个主题）  
> **上承总纲**：[docs/05-brand-design-system-spec.md](./05-brand-design-system-spec.md)  
> **核心目标**：彻底删除 `/showcases` 与 `/foundations`（**不做任何重定向**），将全站顶栏收敛为 **`首页 / 组件 / 系统`**；对标 Apple HIG 的信息架构与单页聚焦体验，在 **`/system`** 完整覆盖现代设计系统的 **5 大分组、38 个严格单点特性模块**，每个模块只重点展现 1 种设计特性，并全部通过 Tone UI 真实组件组合活体演示。

---

## 一、 Apple《人机界面指南》（HIG）全量实地调研盘点

实测抓取 Apple 中文开发者 HIG 官网全部 6 大顶级目录（共 102 个页面），其完整信息架构与 Tone UI 的吸收取舍如下：

### 1.1 Apple HIG 完整版图（实测 6 大板块 · 102 主题）

| Apple HIG 顶级板块 | 实测总数 | 涵盖的全部主题（中文官网实测） | 对 Tone UI 的吸收与取舍 |
| :--- | :---: | :--- | :--- |
| **1. 入门指南** (`getting-started`) | 9 | `设计原则` + 8 个平台设计指引（iOS / iPadOS / macOS / tvOS / visionOS / watchOS / 游戏 / iPhone Duo） | **全额吸收**「设计原则」与「跨平台设计适配」；去掉 tvOS/watchOS/visionOS/游戏等 Apple 硬件专属页 |
| **2. 基础** (`foundations`) | 18 | `无障碍`、`App 图标`、`品牌`、`颜色`、`深色模式`、`图标`、`图像`、`沉浸式体验`、`包容性`、`布局`、`材质`、`动态效果`、`隐私`、`从右到左`、`SF 符号`、`空间布局`、`字体排印`、`编写` | **核心宝库**：其中 16 项完全适用于通用 Web/跨端设计系统（尤其把 `深色模式`、`材质`、`隐私`、`从右到左`、`编写` 全部独立单列）；另补齐 Apple 默认隐含、但 Web 设计系统必须显性化的 `Token 换肤`、`信息密度`、`圆角与边框`、`阴影与海拔`、`堆叠层级` |
| **3. 模式** (`patterns`) | 25 | `数据图表化`、`协作和共享`、`拖放`、`数据输入`、`反馈`、`文件管理`、`全屏显示`、`启动`、`直播观看 App`、`加载`、`管理账户`、`管理通知`、`模态化`、`多任务处理`、`提供帮助`、`用户引导`、`播放音频`、`提供触感反馈`、`播放视频`、`打印`、`评分和评论`、`搜索`、`设置`、`撤销和重做`、`体能训练` | **最关键启发**：Apple 绝不把高频交互模式揉成一团，而是把 `数据图表化`、`数据输入`、`反馈`、`加载`、`模态化`、`搜索`、`设置`、`撤销和重做`、`用户引导`、`协作和共享`、`文件管理`、`管理通知`、`打印`、`音频/触感` 全部拆成单点专题；剔除 `直播观看`/`体能训练` 等垂直业务 |
| **4. 输入** (`inputs`) | 13 | 通用 4 项：`聚焦和选择`、`手势`、`键盘`、`指针设备`；硬件专属 9 项（操作按钮、Apple Pencil、相机控制、数码表冠、眼睛、游戏控制、陀螺仪、附近交互、遥控器） | **全额吸收通用 4 项**，叠加 Web 独有的 **8 态交互状态机**与 **中文 IME 护栏**；剔除 Apple 硬件专属输入 |
| **5. 组件** (`components`) | 8 大类 | 内容、布局和组织、菜单和操作、导览和搜索、呈现方式、选择和输入、状态、系统体验 | **已独立成 Tone UI 一级导航「组件」（`/components`）**，不在「系统」页重复堆砌 |
| **6. 技术** (`technologies`) | 29 | `生成式 AI`、`机器学习`、`旁白`（VoiceOver），其余 26 项为 Apple 生态 SDK（Apple Pay / CarPlay / HealthKit / HomeKit / iCloud / NFC / Siri / Wallet 等） | **重点吸收** `生成式 AI`（独立单列）与 `旁白/读屏`（并入无障碍），并以 Tone UI 原生优势替换硬件 SDK：`W3C DTCG / Figma / SwiftUI / Compose / WXSS / Remote MCP` |

### 1.2 Apple Design 门户 & HIG 的可借鉴精华 vs Tone UI 自有灵魂边界

实地截屏调研 Apple Design 主门户（`/cn/design/`）与 HIG 子站（`/cn/design/human-interface-guidelines/`）后，明确**“大胆借鉴顶级做法 + 牢牢守住我们自己产品设计系统的独特灵魂”**的边界：

| 维度 | 借鉴 Apple Design 的顶级手法 | 坚持 Tone UI 自己的产品设计系统灵魂 |
| :--- | :--- | :--- |
| **首页首屏气质** | 极简大留白 + 标志性建筑几何原语构图（大号 G² 连续圆角、细线制图辅助圆与十字准星、真实核心控件并置）+ 一句沉稳宣言 | 坚持 **Radix Sand 暖中性画布 + 90/9/1 克制单点强调色**；**不抄** Apple 首屏高饱和彩虹色带，并让首屏原语可直接点击换色/切明暗 |
| **目录与找内容** | 左栏顶部实时 **`过滤`** 框 + 统一细线小图标的 **可折叠分层树** + 点进分组呈现 **3 列图形化视觉卡片总览墙** | 所有视觉卡片采用 Tone 统一的暖中性建筑线框与 `1.5px` 单色图标，而非鲜黄/鲜绿高饱和糖果底色 |
| **单特性页体验** | 一页只讲透 1 个特性；标题下仅 1 句精准定义；页头/右侧展示**适用平台图标**（Web / iOS / Android / 小程序） | **超越静态配图**：Apple 多数页面放静态插画，Tone UI 全部 38 个单特性页核心区一律用 **Tone 真实可交互组件组合**活体演示 |
| **模式拆解深度** | 不偷懒合并：把加载、反馈、搜索、设置、模态、撤销、引导、隐私、RTL、打印、生成式 AI 全部拆成独立专题 | 叠加 Apple 隐含在 OS 里但自家多产品必须显性化的底座：**OKLCH 一键品牌换肤**（一套母体长出多产品）、**三档信息密度**、**中文排印与 IME 护栏**、**AI/MCP 机器交付** |
| **细节与收尾** | 页脚清爽分组 + 外观切换（浅色 / 深色 / 跟随系统）+ 语言切换 | 保持全站 `1320px` 连续建筑轨道线与零冗余废话文案铁律 |

---

## 二、 Tone UI 全站三极信息架构与清理策略

### 2.1 全站顶栏导航（极简三极 + AI 快捷交付）
- **左侧**：Tone Apple G² 建筑印章 + 字标（回首页）
- **居中平铺导航**（彻底取消旧「文档 ▾」重复下拉和「示例」入口）：
  - **`首页`**（`Home`）→ `/{locale}`
  - **`组件`**（`Components`）→ `/{locale}/components`
  - **`系统`**（`System`）→ `/{locale}/system`
  - **`给 AI 用`**（`For AI`）→ 呼出 `AiDeliveryDialog`
- **右侧**：`⌘K` 搜索、GitHub、浅/深色切换
- **页脚**：`首页 / 组件 / 系统 / 关于`、核心组件快链、机器协议资源（`llms.txt`、`registry.json`、`tokens.json`、`/mcp`）、语言切换。

### 2.2 路由全表与旧路径彻底删除（不做重定向）

| 路径 | 归属 | 说明 |
| :--- | :--- | :--- |
| `/` · `/zh` · `/en` | **首页** (`OverviewPage`) | 精简品牌定位 + 首屏代表性实景体验 + 快速接入（移除原「全页示例」区块） |
| `/components` · `/components/$name` | **组件** (`ComponentsPage`) | 81 个原子/复合组件索引、实时预览、源码与 Props API |
| `/system` | **系统总览** (`SystemPage`) | 仿 Apple HIG 首页：5 大分组的视觉卡片目录墙，鸟瞰整套设计系统全貌 |
| `/system/$topic` | **系统单特性页** (`SystemPage`) | 38 个单点特性各自拥有独立规范 URL，左侧可折叠树 + 右侧单特性活体组件组合舞台 |
| `/about` | **关于** (`AboutPage`) | 技术架构、原生桥接与开放协议端点 |

> **严格执行删除（零重定向，直接落入 404 `NotFoundPage`）**：
> - 彻底删除 `/foundations`（及 `/zh/foundations`、`/en/foundations`）
> - 彻底删除 `/showcases`、`/showcases/$scene`（及 `/zh/...`、`/en/...`）
> - 彻底删除 `/examples`、`/examples/$scene`
> - 清理历史 `/brands/$slug`、`/brands/$slug/preview/$scene` 中对 `/showcases` 的依赖（`/brands/tone/preview/$scene` 如无外部需求一并移除）

---

## 三、 「系统」页（`/system`）交互骨架与单页模板

### 3.1 桌面端 & 移动端交互体验
- **桌面端两栏骨架**（复用 `1320px` 建筑线框）：
  - **左栏（`260px` Sticky 侧栏）**：
    - 顶部实时 **`过滤`** 输入框（支持中英文标题、slug、关键词即时筛查 38 个模块）；
    - 下方 **5 大可折叠分组树**（当前所在分组自动展开，其余可随手展开/收起；每项带统一样式的 `1.5px` 线性图标）；
    - 顶部置顶「系统总览」入口，点击回到 5 大分组卡片目录墙。
  - **右栏（单特性聚焦舞台，最大宽 `960px`）**：
    - 处于 `/system` 时：展示 5 大分组的极简视觉卡片网格，可按分组快速跳进任意特性；
    - 处于 `/system/$topic` 时：一次**只呈现当前这 1 个特性**，正常视口 1–1.5 屏看完。
- **移动端（`< lg`）**：顶部「目录抽屉按钮 + 当前分组横向滚动 Tab 条」，支持单手左右切 Tab。
- **多方式翻页**：
  - 左侧目录点击切换；
  - 顶部当前分组内左右快捷切换（可选轻量 Pill 条）；
  - 底部 **`← 上一项：{title}` / `下一项：{title} →`** 章节翻页条（带进度 `06 / 38`）；
  - 全局键盘 **`←` / `→`** 翻页（自动避开输入框、滑块、弹层焦点）。

### 3.2 每个单特性模块的统一页面骨架（严格克制、零废话）
```text
┌──────────────────────────────────────────────────────────────────────┐
│  [视觉基础 · 06 / 38]                        适用：Web · iOS · Android│
│  色彩                                             [该特性专属交互栏]  │
│  ──────────────────────────────────────────────────────────────────  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  活体组件组合舞台（Component Composition Stage）                 │  │
│  │  · 100% 用 Tone UI 真实原子组件拼装                             │  │
│  │  · 只重点展现本模块的唯一 1 个设计特性                           │  │
│  │  · 交互状态、参数调节即时反馈在真实组件组合上                    │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────┐ ┌────────────────────────────────┐ │
│  │  核心 Token / 规则速查        │ │  设计要点（3–4 条精炼准则）     │ │
│  │  (可一键点击复制变量与值)      │ │  (遵循反废话红线，直指决策)     │ │
│  └──────────────────────────────┘ └────────────────────────────────┘ │
│                                                                      │
│  [← 上一项：Token 与换肤]                        [下一项：深色模式 →] │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 四、 「系统」页完整 5 大分组 · 38 个单点特性模块清单

> 每个模块严格遵守 **「1 模块 = 1 特性 = 1 组真实组件组合活体舞台」**。下表逐项标注与 Apple HIG 的对应关系及组件组合方案。

### 第一组 · 入门与品牌（Getting Started & Brand · 4 项）

| # | Slug | 中文 / 英文 | 对标 Apple HIG | 唯一聚焦特性 | 真实组件组合演示 & 实时交互 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `principles` | 设计原则 / Principles | 入门 / 设计原则 | 建筑克制哲学、90/9/1 配比立场、**品牌展陈面 vs 产品工作台面**边界 | 左右并排两个真实微型界面切片（展陈面卡片 vs 工作台面卡片），切换高亮两者在字阶、纹理、玻璃与密度上的分界 |
| 02 | `identity` | 品牌与标志 / Brand & App Icons | 基础 / 品牌 + App 图标 | 无字母 Apple G² 建筑印章、0.25× 安全留白、最小尺寸、Lockup 与亮/暗/反白三版 | 真实导航头 Lockup + 三色印章 + 安全留白标尺 + 16/24/32px 缩放检验 + SVG/PNG Brand Kit 一键下载 |
| 03 | `graphics` | 辅助图形与影像 / Graphics & Images | 基础 / 图像 | 建筑精密网格、角标准星、1.5px 细线空态图形、截图 `--tone-shadow-border` 防融白与深色影像压暗 | 真实产品截图卡片 + 细线空态卡片 + 精密网格舞台；开关切换「轮廓影保护」「暗色压暗」「网格显隐」 |
| 04 | `redlines` | 正反红线 / Do & Don't | 贯穿 HIG 正反图例 | 10 组核心设计红线（色彩/圆角/玻璃/字重/数字/Loading/文案/焦点/动效/暗色） | 左右并排的 **10 组真实活体 Do vs Don't 组件对照卡**，按分类筛选直观对比正反差异 |

### 第二组 · 视觉基础（Foundations · 12 项）

| # | Slug | 中文 / 英文 | 对标 Apple HIG | 唯一聚焦特性 | 真实组件组合演示 & 实时交互 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 05 | `tokens` | Token 与换肤 / Tokens & Theming | *(Web 工程增强)* | Primitive → Semantic → Component 三层单向引用、意图命名、OKLCH 派生与 shadcn 映射 | 三层 Token 链路卡联动真实控件组（按钮/输入框/徽章/进度条），选 6 套预设或自定义 HEX 实时查看派生变量与一键复制 CSS |
| 06 | `color` | 色彩 / Color | 基础 / 颜色 | 90% Radix Sand 14 阶暖中性 + 9% 四级墨迹 + 1% 单点强调 + 5 组 Flexoki 语义状态色与 WCAG AA | 真实「侧栏 + 列表卡片 + 按钮 + 5 组状态条」组合 + 核心色板/14 阶灰阶点击复制；切 6 套强调色看 1% 落点联动 |
| 07 | `dark-mode` | 深色模式 / Dark Mode | 基础 / 深色模式 | 非简单反色：暖黑分层（`#111110 → #151514 → #222220`）、暗色亮度抬升与双校准对比度 | **同屏左右双面实时对照**：左强制亮色、右强制暗色，渲染同一组卡片/表单/表格/徽章，两边操作实时镜像同步 |
| 08 | `typography` | 字体与排印 / Typography | 基础 / 字体排印 | Geist + Tone CJK Sans 无衬线混排、400/500/600 字重锁定、15px 相对字阶、行高与 `tabular-nums` | 真实「文章卡片 + 财务数据表 + 代码行 + 快捷键」排印标本；实时切 `13/14/15/16px` 字号与开关对比 `tabular-nums` |
| 09 | `layout` | 布局与间距 / Layout & Spacing | 基础 / 布局 | 4px 间距阶梯、6 档响应式断点、4/8/12 栏栅格、容器最大宽、`65ch` 阅读行宽与安全区 | 真实页眉+多栏卡片+表单组+65ch 段落骨架；开关「显示间距标尺」标出 `6/12/16/20/24px`，切换断点看栅格列数变化 |
| 10 | `density` | 信息密度 / Density | *(专业生产力增强)* | 容器级 `[data-tone-density="compact" \| "default" \| "spacious"]` 三档节律与同页一致原则 | 同一套真实「筛选条 + 数据列表 + 设置表单 + 按钮组」，一键切三档密度实时看控件高（`30/36/44px`）与留白联动 |
| 11 | `shape` | 圆角与边框 / Shape & Borders | *(Apple G² 核心)* | Apple G² 连续曲率 `superellipse(1.75)`、5 阶锁定圆角（`6/10/16/22/pill`）、同心公式与 4 阶描边 | 真实**四层嵌套组件组合**（弹窗→卡片→输入框/按钮→徽章/开关）+ 4 阶边框标本；悬停高亮同心公式、切 G² vs G¹ 对比 |
| 12 | `materials` | 材质与浮层玻璃 / Materials | 基础 / 材质 | 实色布局法则 vs 4 阶纯 CSS 精工浮层玻璃（`Substrate / Vessel / Lens / Floating`）、凹槽与微斜边 | 同一柔和光晕画布上并置实色面板与 4 阶玻璃真实控件（顶栏/展陈卡/胶囊按钮/弹层菜单）；一键切实色降级 `solid` |
| 13 | `elevation` | 阴影与海拔 / Elevation & Shadows | *(Geist / 深度增强)* | 5 阶海拔（`xs / sm / soft / md / popover`）、亮色 Shadow-Border 轮廓影、暗色 `1px` 顶部高光 | 5 级逐级抬升的真实组件台阶（齐整网格零掉行），一键切亮色轮廓影 vs 暗色顶部高光对比 |
| 14 | `layering` | 堆叠层级 / Layering & Z-Index | *(系统工程增强)* | 8 阶语义 Z-Index（`0 → 80`）与 Scrim 遮罩，保证 Popover(`60`) 高于 Modal(`50`) 不裁切 | 可交互多层微缩舞台（列表 + 吸顶头 + Dock + 弹窗 + 弹窗内下拉 + Toast + Tooltip），点任意层高亮对应层与变量 |
| 15 | `icons` | 图标与符号 / Icons & Symbols | 基础 / 图标 + SF 符号 | 恒定 `1.5px` 光学描边、5 档尺寸（`12–24px`）、3 态权重（`outline / duotone / filled`）与 32 组跨端映射 | 真实导航栏+工具条+按钮图标组合；实时切尺寸与权重，附可搜索的 Lucide ↔ SF Symbols ↔ Material 映射表 |
| 16 | `writing` | 微文案与格式 / Writing & Format | 基础 / 编写 | 直接/精准/平静的语气、动词词典、报错三要素、真减号 `−` / 缺失值 `—` / 中英紧凑大数 | 真实空态卡 + 三段式报错卡 + 按钮动词正反对照 + 可输入试玩的 `formatToneNumber` 实时格式化器 |

### 第三组 · 输入与交互（Inputs & Interaction · 6 项）

| # | Slug | 中文 / 英文 | 对标 Apple HIG | 唯一聚焦特性 | 真实组件组合演示 & 实时交互 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 17 | `states` | 交互状态机 / Interaction States | *(控件 craft 核心)* | 完整 8 态谱系（`rest/hover/selected/focus-visible/active/error/loading/disabled`）、优先级与**锁宽防抖 Loading** | 按钮/输入框/列表行/开关 8 态实操矩阵；可真实点击试锁宽防抖 Loading、切换 error/disabled 验优先级 |
| 18 | `focus-pointer` | 聚焦、选择与指针 / Focus & Pointer | 输入 / 聚焦和选择 + 指针设备 | 双层 `:focus-visible` 键盘焦点环、精确 Hover（防移动粘滞）、多选/选区高亮与右键上下文菜单 | 真实可 Tab 遍历工具组 + 可多选列表（`--tone-bg-selected`）+ 可触发的右键菜单与光标语义展示 |
| 19 | `keyboards` | 键盘与快捷键 / Keyboards | 输入 / 键盘 | 全局快捷键惯例（`⌘K` / `/` / `Esc` 逐层关闭 / `↑↓` 游标）、焦点陷阱与**中文 IME `isComposing` 护栏** | 真实可输入搜索框（展示中文拼音选字回车不误提交）+ 真实 `ToneKbd` 快捷键清单 + 实时按键响应指示 |
| 20 | `touch-gestures` | 触控与手势 / Touch & Gestures | 输入 / 手势 + 模式 / 拖放 | 移动端 `≥44×44px` 触控热区（`.tone-touch-target`）、滑动确认（`ToneSlideToConfirm`）、拖拽排序与防误触 | 真实图标按钮条（开关「透视 44×44px 热区框」）+ 可真实拖动的滑动确认控件与拖拽列表项 |
| 21 | `motion` | 动态效果 / Motion | 基础 / 动态效果 | 速度优先（常规 ≤250ms、进慢出快 Enter `160ms` / Exit `110ms`）、4 组物理弹簧与**何时明确禁动画** | 真实分段控件（`Snappy`）、开关滑块（`Tactile`）、折叠面板（`Fluid`）、抽屉（`Gentle`）实操手感 + `0ms` 命令行对比 + 减弱动效开关 |
| 22 | `sound-haptics` | 微声与触觉 / Audio & Haptics | 模式 / 播放音频 + 触感反馈 | 默认静音 Opt-in、6 种 8–24ms Web Audio 合成微声、`25ms` 冷却防连发与 iOS/Android 原生触觉映射 | 绑定真实微声的滑块/开关/确认按钮/越界输入/收藏按钮组合 + 开启总开关实时试听 + 6 声学波形与 Haptics 对照表 |

### 第四组 · 体验模式（Patterns · 11 项）

| # | Slug | 中文 / 英文 | 对标 Apple HIG | 唯一聚焦特性 | 真实组件组合演示 & 实时交互 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 23 | `charting` | 数据可视化 / Charting Data | 模式 / 数据图表化 | 8 阶分类（前 3 暖灰 + 后 5 油墨）、5 阶顺序、3 阶发散色板、色盲双编码与去图表垃圾 | 真实趋势折线 + 柱状图 + 热力矩阵 + 涨跌发散条组合卡；切换 3 套色板与「色盲双编码高亮」 |
| 24 | `entering-data` | 数据输入与表单 / Entering Data | 模式 / 数据输入 | 表单节奏、标签与辅助说明层次、**Reward Early, Punish Late** 校验时机（失焦报错、修正时实时消错）与选填标注 | 一组真实可填写的表单组合（邮箱/名称/密码/选填项），亲手输入即可体验失焦校验与实时修复反馈 |
| 25 | `feedback` | 反馈与通知 / Feedback & Alerts | 模式 / 反馈 + 管理通知 | 4 级反馈选型决策树：局部 `Inline / Alert`、全局 `Banner`、瞬态 `Toast`、阻断 `Dialog` 与站内通知未读态 | 4 枚实时触发按钮配真实演示区，点一下即刻弹出对应层级真实组件，并直观呈现各自的适用边界 |
| 26 | `loading` | 加载策略 / Loading | 模式 / 加载 | 按耗时分 4 档：`<150ms` 乐观更新、`150ms–3s` 锁宽按钮、首屏同构骨架屏（防 CLS）、可量化进度条/进度环 | 4 个真实可点击模拟的场景卡片（收藏乐观切态 / 提交锁宽 / 骨架屏↔真列表零跳动切换 / 进度条推进） |
| 27 | `modality` | 模态与呈现 / Modality | 模式 / 模态化 + 全屏显示 | 何时打断用户（`Dialog`）、何时侧滑保留上下文（`Sheet / Drawer`）、何时轻浮层（`Popover`）及焦点管理 | 同一业务卡片内提供 4 种呈现触发器（Popover / Sheet / Dialog / 全屏聚焦），亲测不同打断强度与 `Esc` 收口 |
| 28 | `searching` | 搜索与命令 / Searching | 模式 / 搜索 | 即时过滤、全局 `⌘K` 命令面板、关键词高亮、历史/分类筛选与**零结果兜底**（不留白死胡同） | 内嵌真实微型命令搜索面板组合，支持实时敲字过滤、切分组与触发优雅零结果回退状态 |
| 29 | `settings` | 设置与偏好 / Settings | 模式 / 设置 + 管理账户 | 设置项分组架构、开关类**即改即存** vs 敏感配置**显式保存 + 未保存浮条提示**、账户危险区隔离 | 真实精简设置面板组合：拨动即时生效开关（轻 Toast 确认），修改文本项底部浮现「放弃 / 保存变更」浮层条 |
| 30 | `undo-destructive` | 撤销与容错 / Undo & Destructive | 模式 / 撤销和重做 | **低风险优先 Undo 撤销**（不做烦人弹窗）、中风险 `ConfirmDialog`（默认聚焦取消）、高风险输入名/滑动确认 | 真实 3 级操作演示台：点「归档」直接执行并弹可点撤销条；点「删除」弹轻量确认；点「销毁空间」需二次输入确认 |
| 31 | `onboarding` | 引导与空状态 / Onboarding & Empty | 模式 / 用户引导 + 提供帮助 | 首次进入的空状态公式（图标 + 一句事实 + 单一行动按钮）、渐进披露与轻量上下文提示（Tooltip / Callout） | 真实可切换的「首次空态 → 填入首条数据 → 带轻提示的正常态」演进演示卡片 |
| 32 | `collaboration` | 协作、分享与文件 / Collaboration | 模式 / 协作和共享 + 文件管理 | 多人头像栈与在线态、角色权限分享面板、文件上传/导出状态与链接复制反馈 | 真实「协作者头像组 + 分享权限下拉 + 文件导出进度/状态卡」紧凑组件组合 |
| 33 | `generative-ai` | 生成式 AI 体验 / Generative AI | 技术 / 生成式 AI | 独立 `--tone-ai` 紫靛语义、流式输出防滚动抢夺、可折叠思考态、工具调用卡与**高风险人工审批 Diff** | 紧凑真实的 AI Agent 交互切片（思考折叠 + 工具调用状态 + 带批准/拒绝的结构化 Diff 审批卡），可一键重播流式过程 |

### 第五组 · 包容、隐私与多端（Inclusivity, Privacy & Platforms · 5 项）

| # | Slug | 中文 / 英文 | 对标 Apple HIG | 唯一聚焦特性 | 真实组件组合演示 & 实时交互 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 34 | `accessibility` | 无障碍与系统偏好 / Accessibility | 基础 / 无障碍 + 包容性 + 技术 / 旁白 | WCAG 对比度、ARIA Live Region（`polite` vs `alert`）与视觉系统偏好降级（`reduced-motion` / `reduced-transparency` / `contrast:more` / `forced-colors`） | 同一张真实复合卡片，配 4 枚实时环境模拟开关，即时检验动效静默、实色退化与高对比描边强化 |
| 35 | `rtl-i18n` | 从右到左与国际化 / RTL & I18n | 基础 / 从右到左 | CSS 逻辑属性镜像、方向性图标翻转（前进/返回翻，对勾/时钟不翻）、超长文本（德/俄语膨胀 +35%）防爆截断 | 同一组真实导航/卡片/按钮组合，一键切 `LTR ↔ RTL` 与「超长多语言压力文案」，直看镜像与省略保护 |
| 36 | `printing` | 打印与离线韧性 / Printing & Offline | 模式 / 打印 | `@media print` 隐藏悬浮玻璃/Dock/装饰阴影切白纸黑字防跨页腰斩 + 离线/断网 Banner 与重试态 | 同一张真实报表卡片，一键切换「屏幕态 / 打印排版预览 / 离线只读态」直观检验韧性表现 |
| 37 | `privacy` | 隐私、权限与信任 / Privacy & Trust | 基础 / 隐私 | 敏感信息默认脱敏（API Key / 手机号按需显隐）、按需请求权限（带明确理由）与可逆撤销入口 | 真实「密钥脱敏复制卡 + 上下文权限请求卡（说明用途+拒绝无惩罚）+ 数据授权开关」组合 |
| 38 | `platforms` | 跨端原生与交付 / Platforms & Delivery | 入门 / 多平台设计 | 单一真源确定性衍生 **Web / iOS SwiftUI / Android Compose / 微信小程序 / W3C DTCG / Figma / Remote MCP**，共享 Token 且尊重各端原生惯例 | 顶部 5 端切换器，左侧展示该平台原生交互约定，右侧实时预览对应生成代码与直链下载 |

---

## 五、 旧页面与冗余代码彻底清理清单（零重定向）

### 5.1 待删除文件
- `apps/web/src/routes/showcases-page.tsx`
- `apps/web/src/routes/foundations-page.tsx`
- `apps/web/src/components/showcase-stage.tsx`
- `apps/web/src/components/showcases/`（全部 4 个文件）
- `apps/web/src/components/docs/foundations/`（全部现有交互资产拆解提纯迁入 `apps/web/src/components/system/` 后删除旧目录）
- 检查并清理仅服务于 showcases 的遗留文件（如 `preview-hud.tsx`、`brand-preview-frame.tsx`、`brand-preview-page.tsx`）

### 5.2 待同步更新文件
1. **`apps/web/src/router.tsx`**：注册 `/system` 与 `/system/$topic`（裸路径、`/zh`、`/en`）；彻底删除 `/foundations`、`/showcases`、`/showcases/$scene`、`/examples`、`/examples/$scene`（**不加任何 redirect**）。
2. **`apps/web/src/components/app-shell.tsx` & `docs-shell.tsx`**：顶栏平铺 **`首页 | 组件 | 系统`** + `给 AI 用`；清理所有旧「文档 ▾」「样式」「示例」链接。
3. **`apps/web/src/routes/overview-page.tsx`**：移除原「全页示例」板块，替换为直达「系统」5 大分组的极简导航入口；首屏「调色台」指向 `/{locale}/system/tokens`。
4. **`apps/web/src/lib/locale-url.ts` & `i18n.ts` & `global-command-menu.tsx`**：替换为 `/system` 与 `/system/$topic` 路由辅助器；`⌘K` 支持全文搜索直达全部 38 个「系统」模块。
5. **`apps/web/worker/routes/seo.ts` & `worker/index.test.ts` & `scripts/smoke-preview.mjs`**：移除 `/foundations` 与 `/showcases` 的元数据与 sitemap，注册 `/system` 与全部 38 个 `/system/$topic` 的中英文 SEO 元数据与 sitemap，同步更新测试断言。
6. **文档收口**：同步更新 `README.md`、`docs/05-brand-design-system-spec.md`、`registry/systems/brands/tone/DESIGN.md`、`SKILL.md` 中的官网链接至 `/zh/system`。

---

## 六、 工程目录与性能优化规划

为保证 38 个富交互模块既维护清晰、又保持极轻的首屏加载体积，按 5 大分组拆分为独立懒加载 chunk：

```text
apps/web/src/
├── routes/
│   └── system-page.tsx                   # /system（总览卡片墙）与 /system/$topic（单特性聚焦页）
└── components/system/
    ├── system-topics.ts                  # 5 大分组、38 个主题元数据真源（slug / 分组 / 图标 / 平台 / 中英文标题 / 搜索词）
    ├── system-shell.tsx                  # 左侧带实时「过滤」的可折叠分组树 + 移动端横滑 Tab + 底部上下翻页 + 键盘翻页
    ├── system-stage-primitives.tsx       # 统一单特性页眉（含平台徽标）、活体舞台容器、Token 速查条、要点卡
    ├── system-overview.tsx               # /system 仿 Apple HIG 5 大分组 3 列视觉卡片目录墙
    ├── group-brand.tsx                   # 01–04：入门与品牌（lazy）
    ├── group-foundations-core.tsx        # 05–10：视觉基础·上（lazy）
    ├── group-foundations-craft.tsx       # 11–16：视觉基础·下（lazy）
    ├── group-inputs.tsx                  # 17–22：输入与交互（lazy）
    ├── group-patterns-core.tsx           # 23–28：体验模式·上（lazy）
    ├── group-patterns-flow.tsx           # 29–33：体验模式·下（lazy）
    └── group-resilience.tsx              # 34–38：包容、隐私与多端（lazy）
```

- **打包性能**：7 个内容分组全部 `React.lazy` 按需加载，每次切换只拉取当前所属分组，零首屏冗余。
- **质量验收门禁**：全量 Typecheck + `pnpm run validate:registry -- --strict` + Vitest + 浏览器实测桌面（`1440px`）与移动（`390px`）在亮/暗双模式下的视觉与翻页体验，确认无误后直接构建部署上线。
