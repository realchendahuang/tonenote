# Tone UI 品牌设计体系总纲（Brand House Design System Specification）

> [!NOTE]
> **历史演进蓝图（Archival Blueprint）**：本文记录 v12 初期（82 原子组件、早期 `mcp.ts` / 字体方案）的体系规划。现行权威设计宪法、Token 规则与渐进式 AI 交付规范请以 [registry/systems/brands/tone/DESIGN.md](../registry/systems/brands/tone/DESIGN.md)、[registry/systems/brands/tone/SKILL.md](../registry/systems/brands/tone/SKILL.md) 及 [docs/08-zero-drift-architecture.md](./08-zero-drift-architecture.md) 为准。

> **文档状态**：v12 → v13 演进蓝图（Markdown 第一真源）  
> **适用对象**：品牌与产品设计师、前端 / 设计工程师、跨端原生开发者、AI Coding Agent  
> **核心母体**：`Tone UI`（`TN-BRAND-111`，MIT 开源 · `React 19 + Tailwind CSS v4 + @base-ui/react + motion/react`）  
> **规则口径**：本文遵循 RFC 2119 规范级别——`MUST`（红线强制，进 CI / MCP 门禁）、`SHOULD`（强烈建议，偏离需说明理由）、`MAY`（可选增强）。  
> **现状标记**：`[已落代码]` 表示已在仓库实现；`[已落代码·待上文档]` 表示代码已有但官网 Foundations / `DESIGN.md` 未显性呈现；`[v13 待补]` 表示本轮规划新增。

---

## 0. 为什么要重写这份总纲

经过对 Tone UI v12.0 源码（`tokens.css`、82 个原子组件、14 个模块切片、`dtcg.ts`、`theme-engine.ts`、`mcp.ts`）的全量盘点，以及对全网与 GitHub 头部品牌设计系统的横向调研，我们发现一个非常关键的事实：

> **Tone UI 的工程实现工艺，已经大幅领先于它当前的文档体系与品牌规则表达。**

代码里其实已经埋好了极高水准的底座——例如 6 种 8–24ms Web Audio 低饱和微声学（`modules/format.ts`）、32 组跨端原生图标映射表（`modules/icons.tsx`）、W3C DTCG 2025.10 与 Figma Variables 原生导出（`packages/core/src/dtcg.ts`）、4 档浮层玻璃阶梯、`prefers-contrast: more` / `forced-colors` / `@media print` 完整降级——但它们大多沉在源码里，官网 Foundations 页目前仅展出了 `颜色 / 排印 / 圆角 / 动效 / 主题 / 表面` 6 块。

同时，对照真正成熟的 **Brand House Design System（品牌级设计系统）**，Tone UI 在 **品牌识别规范、正面微文案（UX Writing）、多档信息密度（Density）、交互模式决策树、Do / Don't 视觉对照、RTL 韧性与治理流程** 上仍有明确补强空间。

这份总纲的目标不是照搬巨型企业的笨重官僚文档，而是**守住 Tone UI「简约不简单，克制不放肆」的建筑感灵魂**，吸收全网最顶尖设计系统的结构精华，形成一套**既能指导人类审美决策、又能被 AI Agent 机器执行的唯一真源规范**。

---

## 1. 全网与 GitHub 头部方案深度对标

我们重点调研了全球与中文社区最具代表性的 9 个标杆体系，提炼出**对 Tone UI 真正有价值的吸收点**与**必须警惕的排异点**：

| 标杆体系 | 开源 / 公开形态 | 最值得 Tone UI 吸收的核心设计 | Tone UI 明确拒绝 / 差异化取舍 |
| :--- | :--- | :--- | :--- |
| **Vercel Geist** (`vercel.com/geist`) | 公开文档 + Geist 字体开源 | ① **Shadow-as-Border**（用 `1px` 柔和轮廓影替代生硬灰线）；② **Materials 表面角色**（按卡片/菜单/弹窗封装表面而非散写阴影）；③ **Foundations + Brand Assets** 同级并列，极简克制、贴近代码 | 拒绝纯冷灰单极化；Tone UI 坚持 **Radix Sand 暖中性底盘**，长时阅读更温润 |
| **GitHub Primer** (`github.com/primer`) | 全套 MIT 开源（`primitives` / `react` / `brand`） | ① **Brand UI 与 Product UI 明确分层**；② **RFC 2119 规则分级**（`MUST` / `SHOULD`）让规范可执行；③ **显式三档密度 Token**（`condensed / normal / spacious`） | 拒绝多套历史框架包袱（ViewComponent + CSS Modules 混存）；Tone UI 坚持单一 Tailwind v4 + Base UI 源码直出 |
| **Shopify Polaris** (`github.com/Shopify/polaris`) | 开源 + 业界最强内容规范 | ① **Voice（恒定品牌声音）与 Tone（场景动态语气）分离**；② **同页密度一致原则**（一页只用一种密度节奏）；③ 极成熟的 **反馈分级 / 报错 / 空状态写作范式** | 拒绝偏电商后台的厚重容器感；保持 Tone UI 的轻盈留白与零冗余副标题铁律 |
| **Apple HIG** | 平台级品牌规范 | ① **G² 连续圆角（Squircle）与同心圆角公式**；② **内容优先、色彩退让**；③ **动效与触觉（Haptics）一体化设计**；④ 系统级无障碍偏好自适应 | 拒绝大面积无节制液态玻璃影响可读性；Tone UI 严守**玻璃仅用于浮层** |
| **Linear / Stripe & Interface Craft**（Emil Kowalski / Rauno Freiberg） | 公开方法论 + `animations.dev` / `interfaces.dev` | ① **速度优先于炫技**（高频操作 ≤ 160ms 或零过渡，进慢出快）；② **细节韧性**：锁宽防抖 Loading、`tabular-nums`、方向感知弹层、键盘优先；③ 极度克制的单点强调色 | 拒绝暗色优先导致的亮色敷衍；Tone UI 坚持**亮/暗双模式同等级人工校准** |
| **Adobe Spectrum 2** (`spectrum.adobe.com`) | 公开规范 + 开源组件 | ① **Foundation → Platform → Product 级联层**；② **面向生成式 AI 的专门 UX 规范**（AI 语义识别、思考过程、信任边界与人工确认） | 拒绝重度娱乐化渐变插画侵入生产工作台；AI 语义保持 `--tone-ai` 油墨克制 |
| **ByteDance Semi / Arco Design** (`DouyinFE/semi-design`, `arco-design`) | MIT 开源，中文 B 端标杆 | ① **原生 CJK 方块字行高与度量校准**；② 面向中文密集表格与复杂表单的**紧凑密度档位**；③ 完善的本地化数字/日期边界 | 拒绝臃肿 Sass 变量体系与黑盒式配置组件；坚持轻量源码拥有权（shadcn 范式） |
| **W3C DTCG 2025.10 + Figma Variables + Code Connect** | 开放标准（`$value` / `$type`） | ① **Primitive → Semantic → Component 三层清晰引用链**；② **按意图命名、禁按外观命名**；③ JSON 驱动多端与 Figma 双向同步 | 拒绝为了三层而过度拆碎简单组件；仅在存在跨主题特例时引入 Component Token |
| **AI-Native Design Systems**（MCP / `llms.txt` / JSON Schema） | 2025–2026 新兴工程范式 | ① 社区实测表明：面向 Coding Agent 时，**结构化 JSON 元数据 + MCP 按需查询**比整篇 Markdown 节省约 **80% Token** 且一致性更高；② 规范需带可执行防呆红线（Anti-Slop Guardrails） | 拒绝只服务 AI 而牺牲人类审美可读性；坚持 **Human（可读手册 + 活体演示）与 Agent（JSON / MCP / `SKILL.md`）双轨同源** |

---

## 2. Tone UI 当前成熟度体检（代码实测 vs 体系缺口）

对照成熟品牌设计系统的 **5 大层、20 个核心子维度**，Tone UI v12.0 当前的真实落位如下：

| 层次 | 维度 | 当前状态 | 仓库实测依据 / 缺口说明 |
| :--- | :--- | :--- | :--- |
| **L1 品牌识别** | 1. 品牌哲学与设计红线 | `[已落代码]` | `DESIGN.md` 确立「简约不简单，克制不放肆」、90/9/1 与 6 条 Anti-Slop 红线 |
| | 2. 标志与 Brand Kit 规范 | `[v13 待补]` | `generate-brand-assets.mjs` 有 `T.` 印章，但缺安全留白、最小尺寸、Lockup、禁例与下载页 |
| | 3. 品牌声音与微文案（UX Writing） | `[v13 待补]` | 仅有反面红线（禁废话副标题），缺正面动词词典、报错三要素、空状态公式与中英排印文风 |
| | 4. 辅助图形、插画与影像规范 | `[v13 待补]` | 已有 `.tone-optical-grid` / `.tone-precision-grid` 精密网格，缺空状态插画调性与截图/影像规则 |
| **L2 视觉基础** | 5. 三层 Token 架构与命名契约 | `[已落代码·待上文档]` | `tokens.css` 已有原始色阶 + 语义层 + 部分组件层，需正式成文命名契约并清洗历史别名 |
| | 6. 色彩系统 & OKLCH 引擎 | `[已落代码]` | Radix Sand 14 步 + Flexoki 6 预设 + 任意 HEX OKLCH 推导 + WCAG AA/AAA 校验 |
| | 7. 双语排印体系 | `[已落代码]` | Geist Variable + Tone CJK Sans + Geist Mono + `400/500/600` + `15px` + `tabular-nums` + `text-autospace` |
| | 8. 形态与圆角几何（Apple G²） | `[已落代码]` | `superellipse(1.75)` + `getAppleSquirclePath` + 5 阶锁定圆角 + 同心圆角公式 |
| | 9. 材质、边框、阴影与高光 | `[已落代码]` | 实色面板 + 4 阶浮层玻璃 + 亮色 Shadow-Border + 暗色 `1px` 顶部高光 + `solid` 降级 |
| | 10. 间距、布局、断点与信息密度 | `[v13 待补]` | `tokens.css` 有 4px 间距与容器宽，但**缺显式断点/栅格文档**与**三档密度模式（Density）** |
| | 11. 堆叠层级（Z-Index） | `[已落代码·待上文档]` | `tokens.css` 已有 8 阶（`0 → 80`），但未上 Foundations 页，缺多层弹框与 Portal 约束 |
| | 12. 图标体系（Iconography） | `[已落代码·待上文档]` | `icons.tsx` 已有 `1.5px` 等宽描边、5 档尺寸、3 权重、24 动效图标、32 组跨端映射，未上 Foundations 页 |
| | 13. 数据可视化体系 | `[已落代码·待上文档]` | `tokens.css` 已有分类/顺序/发散 3 套色阶 + `charts.tsx`，缺色盲双编码与图表细则文档 |
| **L3 交互动效** | 14. 动效物理与转场编排 | `[已落代码]` | 7 档时长 + 4 组阻尼弹簧 + 进慢出快 + View Transitions，需补充「何时禁动画」矩阵 |
| | 15. 8 态状态机与叠加优先级 | `[已落代码·待上文档]` | 组件已做 8 态 + 锁宽 Loading + 双层焦点环，缺显式状态叠加优先级矩阵 |
| | 16. 键盘、快捷键、IME 与手势 | `[已落代码·待上文档]` | Base UI + `isComposing` + `Kbd` 已实现，缺全局快捷键表与 `44×44px` 触控热区规范文档 |
| | 17. 微声学与跨端触觉 | `[已落代码·待上文档]` | `format.ts` 已内置 6 种 Web Audio 合成微声（默认静音），几乎零文档提及；可补原生 Haptics 映射 |
| **L4 韧性跨端** | 18. 无障碍与 5 重系统偏好降级 | `[已落代码·待上文档]` | `reduced-motion / reduced-transparency / contrast:more / forced-colors / print` 全部已写，未上文档 |
| | 19. 国际化、双语与 RTL 韧性 | `[v13 待补]` | 中英双语极强，但缺 CSS 逻辑属性与 RTL 镜像、超长德/俄语溢出保护约定 |
| **L5 模式治理** | 20. 交互决策树、Do/Don't 与治理 | `[v13 待补]` | 缺反馈/加载/表单/删除 4 套决策树、Do/Don't 视觉卡片、视觉回归/axe CI、SemVer 与文档口径统一 |

---

## 3. Tone UI 完整品牌设计体系规范（5 层架构）

---

### Layer 1 · 品牌识别体系（Brand Identity）

> 决定 Tone UI 是一个「有鲜明气质与立场的品牌母体系统」，而不是一套随波逐流的通用组件库。

#### 1.1 品牌定位、核心主张与白标母体机制 `[已落代码]`

- **核心性格**：**建筑感（Architectural）、克制（Restrained）、精密（Precision-Crafted）、温润（Warm-Neutral）**。
- **一句宪章**：**简约不简单，克制不放肆（Restrained by default, tactile by craft）**。
- **Brand House 白标机制**：通过 `packages/core/src/brand.ts` 的 `TONE_BRAND_HOUSE`（`houseName`、`systemName`、`shortName`、`defaultAccent`）作为单一真源，一套建筑中性母体可以长出不同子产品品牌，而不丧失统一的几何、排印与交互手感。

#### 1.2 品牌表达面 vs 产品工作台面（Brand vs. Product Boundary）`[v13 待补]`

借鉴 GitHub Primer，严格区分两类界面，避免「官网太呆板」或「后台太浮夸」：

| 维度 | 品牌展陈面（Landing / Docs / Showcase） | 产品工作台面（Workspace / Admin / AI Studio） |
| :--- | :--- | :--- |
| **核心目标** | 建立第一眼品牌识别与工艺信任 | 降低长时使用视觉疲劳，提升任务吞吐效率 |
| **展示字阶** | `MAY` 使用流体展示字阶 `--tone-text-display-sm/md/lg` | `MUST NOT` 使用展示大字阶；页头止步于 `--tone-text-2xl` |
| **装饰纹理** | `MAY` 克制使用 `.tone-optical-grid` / 角标准星作画布烘托 | `MUST NOT` 在表单、列表、对话主内容区铺设网格背景 |
| **浮层玻璃** | 顶栏、悬浮 Dock、焦点展示卡可使用 `ToneGlass` | **仅限** Sticky 顶栏、⌘K 命令面板、Popover、Dialog、Toast |
| **信息密度** | 宽松（`spacious` / `default`），留白占主导 | 默认 `default`，密集数据表/问题列表可切 `compact` |

#### 1.3 品牌标志与 Brand Kit 规范（Logo & Visual Identity）`[已落代码]`

官方标志采用 **无字母依赖的 Apple G² 连续曲率建筑印章**（`apps/web/public/logo.svg`、`favicon.svg`、`ToneNoteMark`、`ToneMark` 100% 同源）：`30×30` Apple G² 连续超椭圆外框（`cornerRadius = 7.2`，`cornerSmoothing = 0.6`，置于 `32×32` 画板中央留 `1px` 描边余量）内嵌**双单色建筑立柱**（主立柱 `100%` 墨色 + 次立柱 `24%` 弱化层次）与**单枚 1% 品牌点睛圆点**（默认 Flexoki Orange `#bc5215` / `#da702c`）。无特定字母绑定，方便 Brand House 白标改名时零冲突。

- **安全留白（Clearspace）**：`MUST` 在标识四周保留不少于 **0.25× 标识边长** 的净空区（即 `32px` 图标四周至少留 `8px`），不得侵入其他文字或边框。
- **最小尺寸**：数字端最小 `16×16px`（Favicon）；常规导航推荐 `24×24px` 或 `28×28px`；印刷端不小于 `6mm × 6mm`。
- **组合锁定（Lockup）**：`[G² 建筑印章] + gap (0.375 × 印章边长) + [Tone UI 字标（Geist 600, tracking -0.025em）]`，视觉基线与印章中线对齐。
- **三套官方色彩版本（均由 `pnpm run generate:assets` 同源生成并开放下载）**：
  1. **亮色标准版（`logo.svg`）**：Radix Sand `#fdfdfc` 印底 + `#e3e3e0` 描边 + `#1a1a17` 建筑立柱 + `#bc5215` 点睛圆点；
  2. **暗色标准版（`logo-dark.svg`）**：Radix Sand Dark `#181817` 印底 + `#2e2d2a` 描边 + `#f0f0ec` 建筑立柱 + `#da702c` 点睛圆点；`favicon.svg` 通过 `prefers-color-scheme` 自动在两版间切换；
  3. **纯单色反白版（`logo-mono.svg`）**：`#111110` 墨黑印底 + `#fdfdfc` 单色图形，适用于单色印刷、合作伙伴角标或压印场景；iOS 主屏图标（`apple-touch-icon.png`）采用无圆角满出血 `#111110` 底板交由系统裁切。
- **禁用红线（MUST NOT）**：禁止拉伸变形、禁止给 Logo 施加彩虹渐变或外发光、禁止旋转倾斜、禁止改变立柱与圆点比例或随意添加多色点缀、禁止在低对比度杂乱图片上直接叠放。

#### 1.4 辅助图形、插画与影像规范 `[v13 待补]`

- **建筑辅助图形（已具备基础，正式收编）**：
  - `.tone-optical-grid`（`40px` 步进，`9%` 暖灰细线）与 `.tone-precision-grid`（`24px` 步进，`4.5%–5.5%` 极细线）用于组件舞台与品牌展陈背景；
  - 舞台四角定位准星（`--tone-stage-frame-mark`）用于展示核心标本与实机画框。
- **插画调性（克制路线）**：
  - `MUST NOT` 使用高饱和扁平大头人（Corporate Memphis / Alegria）或 3D 廉价塑料盲盒插画；
  - 空状态与引导图 `SHOULD` 采用 **单色细线建筑几何图标（`1.5px` 描边，继承 `ToneIcon` 线条语言）**，辅以不超过 `10%` 面积的 `--tone-accent-soft` 局部微染。
- **影像与产品截图**：
  - 截图/媒体容器 `MUST` 施加 `--tone-shadow-border`（防止白底截图边缘融进白底画布）并遵循同心圆角；
  - 深色模式下对高亮度用户配图 `MAY` 轻微降明度（`brightness(0.94)`）以减少刺眼感。

#### 1.5 品牌声音、微文案与双语内容规范（Voice, Tone & UX Writing）`[v13 待补]`

将 Tone UI 现有的「反废话红线」升级为完整的 **正面写作体系**（借鉴 Shopify Polaris + GitHub Primer + 中文界面排印规范）：

1. **恒定声音（Voice — 永不改变）**：
   - **直接（Direct）**：先说动作与结果，不绕弯子，不堆砌形容词；
   - **精准（Precise）**：用具体名词与真实数字替代模糊夸饰；
   - **平静（Calm）**：即使出错也不制造恐慌，不滥用感叹号，不卖萌拟人。
2. **动态语气（Tone — 随场景微调）**：
   - **操作确认 / 成功**：极简事实陈述（`已保存` / `已复制到剪贴板`，不加 `太棒了！`）；
   - **错误与异常**：客观三段式——**发生了什么 + 为什么 + 怎么修**（例如：`无法导出：当前自定义色与背景对比度仅 2.8:1，请调深主色或点击自动校准`）；
   - **空状态**：一句话说清当前状态 + 一个直接行动按钮，不写说教长段；
   - **AI 生成与审批**：明确区分「确定事实」与「AI 建议」，高风险写入前清晰写明影响范围。
3. **按钮与操作动词词典（MUST 统一）**：
   - **明确动词 + 对象**：优先 `删除项目` / `保存变更` / `撤销邀请`，避免孤立的 `确定` / `提交` / `好的`；
   - **区分语义对**：`删除`（不可逆销毁） vs `移除`（仅脱离当前列表/关系）；`取消`（放弃当前流程） vs `关闭`（退出只读面板）；`保存`（持久化到服务端） vs `应用`（暂存于当前画布/筛选）。
4. **反废话硬红线（Anti-Slop Copy，MUST）**：
   - 标题已自明时，**严禁**强行补一句解释性副标题（如 `设置` 下面写 `在这里管理你的账户设置`）；
   - 禁止 `赋能 / 下一代 / 颠覆性 / 一站式 / 极致丝滑` 等空洞营销词进入产品 UI。
5. **双语混排与数据格式规范（对接 `modules/format.ts`）**：
   - 中文句子使用全角中文标点，英文/代码段落使用半角标点；中西文间距优先由 CSS `text-autospace: normal` + `text-spacing-trim: trim-start` 自动处理，不在源码里强行混插不一致的空格；
   - 负数 `MUST` 输出真正排版减号 `−`（`U+2212`，通过 `formatToneNumber` 自动完成），而非连字符 `-`；
   - 缺失值、空指标 `MUST` 统一显示为全角/长破折号 `—`（而非 `N/A`、`null`、`--` 混用）；
   - 紧凑大数中英文分轨：中文 `万 / 亿 / 万亿`，英文 `K / M / B / T`（`formatToneNumber({ compact: true })`）。

---

### Layer 2 · 视觉基础体系（Visual Foundations）

> 字体、颜色、间距、阴影只是起点；完整的视觉基础共包含 **9 个正交支柱**。

#### 2.1 三层 Token 架构与命名契约 `[已落代码·待上文档]`

对齐 **W3C DTCG 2025.10** 标准，严格执行三层单向引用链：

```text
Tier 1 · Primitive（原始值）        --tone-neutral-50..950 / --tone-space-1..16 / --tone-dur-*
          │  (仅由内部映射，业务组件 MUST NOT 直接消费原始色阶)
          ▼
Tier 2 · Semantic（语义意图）       --tone-bg-* / --tone-ink-* / --tone-accent-* / --tone-border-* / --tone-shadow-*
          │  (85%+ 业务与 L1–L4 组件唯一合法消费层；明暗切换与换肤在此层完成)
          ▼
Tier 3 · Component（组件特例）      --tone-switch-track / --tone-glass-floating-* / --tone-input-trough
             (仅当单个组件存在无法由 Semantic 表达的物理特例时声明)
```

- **命名铁律（MUST）**：语义层与组件层严禁出现外观词（禁止 `--tone-blue`、`--tone-gray-bg`），一律采用 `--tone-<domain>-<role>[-<variant>][-<state>]` 意图命名。
- **双层兼容层**：`tokens.css` 末端提供完整的 shadcn/ui 映射层（`--background`、`--foreground`、`--primary`、`--accent` 等），并严守 `--accent` 映射到中性悬浮底（`--tone-secondary`），绝不与功能强调色 `--tone-accent` 混淆。

#### 2.2 色彩系统：90 / 9 / 1 法则与 OKLCH 引擎 `[已落代码]`

- **面积配比铁律（MUST）**：
  - **90% 暖中性画布基底（Radix Sand 14 步）**：
    - 亮色：画布 `--tone-bg: #fdfdfc`、微弱分区 `--tone-bg-subtle: #f9f9f8`、舞台/凹槽 `--tone-bg-stage: #f3f3f2`、纯白承载面 `--tone-bg-surface: #ffffff`；
    - 暗色：画布 `--tone-bg: #111110`、微弱分区 `--tone-bg-subtle: #181817`、舞台/抬升 `--tone-bg-stage / elevated: #222220`、卡片面 `--tone-bg-surface: #151514`。
  - **9% 单色墨迹与结构层级**：主文本与主按钮坚持纯单色墨迹（亮 `#1a1a17` / 暗 `#f0f0ec`，对比度 `≥ 15:1` AAA 级），确保页面克制耐看。
  - **1% 单一品牌点睛色（Flexoki 600 / 400 + OKLCH 引擎）**：
    - 默认 **赤陶 Terracotta**（Flexoki Orange：`#bc5215` 亮 / `#da702c` 暗），外加 `obsidian / cobalt / forest / indigo / crimson` 共 **6 套人工校准开源预设**，并支持任意 `#RRGGBB` 经 `deriveToneOklchTheme()` 在色度限幅下实时推导明暗双套 11 个派生 Token；
    - 仅用于焦点环、当前激活态、光标 `caret-color`、选区、核心强调按钮（`variant="accent"`）与关键指示点；**同一视口严禁同时散布多种高饱和装饰色**。
- **5 组语义状态色（Flexoki 油墨校准，零荧光刺眼色）**：
  - 每组统一输出 **7 个完整 Token**（基准 / `solid` / `solid-hover` / `ink` / `soft` / `border` / `ink-on-*`），覆盖 `success`（青绿）、`warning`（琥珀）、`danger`（朱红）、`info`（普鲁士蓝）、`ai`（紫靛）。
- **WCAG 2.1 强制对比度门禁（MUST）**：
  - 主文本 & 主 CTA：`≥ 15:1`（AAA）；
  - 正文次级文本（`--tone-ink-secondary`、`--tone-ink-muted`）：`≥ 4.5:1`（AA）；
  - 强调色实心填充 & 强调色文字：`≥ 4.5:1`（AA）；
  - 非文本边界（控件边框、图标、焦点环）：`≥ 3.0:1`（AA Large / UI Components）。

#### 2.3 双语排印体系（Modern Bilingual Sans-Serif）`[已落代码]`

- **四大字体栈**：
  - **UI 与展示体（`--tone-font-sans` / `--tone-font-display`）**：`"Geist Variable", "Geist", "Tone CJK Sans", -apple-system, ...`（`Tone CJK Sans` 映射 `PingFang SC / HarmonyOS Sans SC / MiSans / Noto Sans SC / Microsoft YaHei UI`，`size-adjust: 100%`、`ascent-override: 94%`、`descent-override: 22%`，零巨型中文 Webfont 阻塞）；
  - **等宽与代码体（`--tone-font-mono`）**：`"Geist Mono Variable"`（开启 `ss09` 斜杠零，搭配不缩放的 CJK 回退确保中英等宽 `2ch` 严格对齐）；
  - **快捷键符号栈（`--tone-font-kbd`）**：优先 `SF Pro Text` / `Apple Symbols` / `Segoe UI Symbol`，保证 `⌘ ⌥ ⇧ ⌃` 光学居中。
- **排印硬规矩（MUST）**：
  - 严禁在产品 UI 或中文标题中引入宋体/衬线体或 `Cal Sans`；
  - 全站字重克制锁定 **`400`（正文）/ `500`（标签与按钮）/ `600`（标题与强调）**，避免 `700–900` 粗黑臃肿；
  - 默认 UI 字号 **`15px`**（`--tone-ui-font-size`），所有 UI 字阶围绕它用 `calc()` 相对推导（`2xs 11px` → `3xl 31px`），修改单一基准变量即可全局缩放；
  - 行高面向 CJK 呼吸感校准：标题 `1.22`（`--tone-leading-tight`）、UI 紧凑 `1.38`（`snug`）、正文 `1.65`（`normal`）、长文阅读 `1.75`（`relaxed`）；大字号收紧字距（`-0.028em` / `-0.018em`）；
  - 全站默认启用 OpenType 特性 `"cv02", "cv03", "cv04", "cv11", "ss03"`；表格数字、KPI、时间戳、价格与进度百分比 **`MUST` 应用 `tabular-nums`**（`.tone-tabular`），彻底消除数字跳动。

#### 2.4 形态与几何体系（Apple G² Continuous Corners）`[已落代码]`

- **连续曲率（Squircle）**：所有矩形卡片、输入框、按钮、菜单、弹框默认应用 `--tone-corner-shape: superellipse(1.75)`（`--tone-corner-smoothing: 0.65`），Chromium 139+ 原生零 JS 渲染边框/阴影/模糊，Safari/Firefox 关键焦点图形可由 `packages/core/src/squircle.ts` 的 `getAppleSquirclePath` 提供精确 Bézier 兜底。
- **锁定 5 阶圆角阶梯（唯一真源，不再暴露多余全局旋钮）**：
  - `sm: 6px`（标签、快捷键、复选框、微控件）
  - `md: 10px`（按钮、输入框、下拉项、提示条）
  - `lg: 16px`（标准卡片、侧栏面板、弹出菜单）
  - `xl: 22px`（Dialog、Sheet、大舞台容器）
  - `pill: 9999px`（胶囊开关、徽章、头像、圆形按钮——`MUST` 保持 `corner-shape: round`）
- **同心圆角定律（MUST）**：嵌套容器禁止内外同圆角，一律遵守 `R_inner = max(2px, R_outer - padding)`（通过 `--tone-radius-concentric` 自动计算）。

#### 2.5 表面材质、边框、阴影与高光（Materiality & Elevation）`[已落代码]`

采用 **Vercel Geist 的「轮廓阴影（Shadow-Border）」+ Apple 的「浮层玻璃」+ 暗色顶部微高光** 三合一模型：

1. **实色布局法则（MUST）**：默认页面底板、侧栏、卡片、表单、表格、代码块、长文阅读区均为**零模糊纯实色中性面板**（`--tone-bg-surface`）。
2. **浮层专用纯 CSS 精工玻璃（4 阶 Tier）**：
   - `Tier 1 · Substrate`：固定吸顶栏 / 底部栏（`blur 14–18px`，高不透明度 `0.86–0.88` 保证底文不干扰阅读）；
   - `Tier 2 · Vessel`：展陈页焦点媒体容器（`blur 8px`）；
   - `Tier 3 · Lens`：悬浮胶囊控件 / 独立玻璃按钮（`blur 6px`，强内高光边）；
   - `Tier 4 · Floating`：Dialog / Popover / Command Palette / Floating Dock（`blur 16px`，深层投影 + 双层 `1px` 内高光）。
   - **降级铁律**：在 `[data-tone-surface="solid"]`、`prefers-reduced-transparency`、`prefers-contrast: more`、`forced-colors`、`@media print` 下自动零抖动退回纯实色面板。
3. **明暗差异化深度语言**：
   - **亮色模式**：以 `--tone-shadow-border`（`0 0 0 1px rgba(26,26,23,0.075)`）配合克制暖黑微投影（`xs / sm / md / lg` + 语义别名 `card / popover / sheet`）塑造轻盈边界，告别生硬深灰线框；
   - **暗色模式**：弱化外投影、启用 **1px 顶部漫反射高光**（`--tone-specular-top: inset 0 1px 0 0 rgba(255,255,255,0.075)`）区分抬升表面，让 `#151514` 卡片在 `#111110` 画布上清晰呼吸；
   - **凹槽与触感斜边**：输入框内凹槽 `--tone-input-trough`、主按钮微斜边 `--tone-bevel-primary` / `--tone-bevel-pressed`。

#### 2.6 间距、布局容器、断点与三档信息密度 `[部分已落代码 · v13 补齐断点与密度]`

- **4px 基准间距阶梯（已落代码）**：`0.5 (2px)`、`1 (4px)`、`1.5 (6px)`、`2 (8px)`、`3 (12px)`、`4 (16px)`、`5 (20px)`、`6 (24px)`、`8 (32px)`、`10 (40px)`、`12 (48px)`、`16 (64px)`；语义间距：`--tone-gap-inline: 6px`、`--tone-gap-field: 12px`、`--tone-gap-section: 24px`、`--tone-page-px: 20px`。
- **容器与阅读行宽（已落代码）**：`sm 640px` / `md 768px` / `lg 1024px` / `xl 1280px` / `editorial 1440px`；长文最佳阅读行宽 `--tone-measure-prose: 65ch`（中文约 32–36 字/行）。
- **响应式断点与栅格约定（`[v13 待补]`，与 Tailwind v4 默认断点零冲突对齐）**：

| 断点 | 视口宽度 | 栅格栏数 | 栏间距（Gutter） | 页面外边距（Margin） | 典型形态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `xs`（默认） | `< 640px` | 4 栏 | `12px` | `16px` | 手机竖屏、底部 Tab Bar + Sheet |
| `sm` | `≥ 640px` | 8 栏 | `16px` | `20px` | 大屏手机 / 小平板 |
| `md` | `≥ 768px` | 8 栏 | `20px` | `24px` | 平板、可折叠侧栏 |
| `lg` | `≥ 1024px` | 12 栏 | `24px` | `32px` | 笔记本标准工作台 |
| `xl` | `≥ 1280px` | 12 栏 | `24px` | `40px` | 桌面宽屏双/三栏工作台 |
| `2xl` | `≥ 1536px` | 12 栏（内容区限 `1440px`） | `24px` | 居中留白 | 超宽显示器（防止内容过度拉伸） |

- **三档信息密度规范（`[v13 待补]`，借鉴 Primer + Arco + Polaris）**：
  通过容器级属性 `[data-tone-density="compact" | "default" | "spacious"]` 覆盖 4 个核心节律变量，且 **同一页面内部 `SHOULD` 保持单一密度档位**：

| 密度档位 | 适用场景 | `--tone-control-h` | `--tone-row-py` | `--tone-card-p` | `--tone-gap-field` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `compact` | 桌面高密表格、Issue 列表、开发者控制台 | `30px`（sm `26px` / lg `36px`） | `6px` | `14px` | `8px` |
| `default`（默认） | 标准 SaaS 工作台、设置页、AI 对话 | `36px`（sm `32px` / lg `42px`） | `10px` | `20px` | `12px` |
| `spacious` | 触控移动端、引导页、品牌官网展示区 | `44px`（sm `38px` / lg `48px`） | `14px` | `24px` | `16px` |

- **跨端外壳与安全区（已落代码）**：桌面标题栏 `38px`、红绿灯占位 `78px`、移动端顶栏 `52px` / 底栏 `56px`、四向 `safe-area-inset-*` 与 `--tone-keyboard-inset`、底部抽屉抓手 `36×4px`。

#### 2.7 堆叠层级体系（Z-Index & Portal Layering）`[已落代码·待上文档]`

严禁业务代码手写 `z-[999]` 或 `z-[9999]`，所有层级 `MUST` 消费 8 阶 Token（`tokens.css`）：

| Token | 数值 | 职责范围 | 叠放规则 |
| :--- | :--- | :--- | :--- |
| `--tone-z-base` | `0` | 普通文档流与卡片内容 | 默认层 |
| `--tone-z-sticky` | `20` | 表格吸顶表头、分区吸顶标题 | 低于主顶栏 |
| `--tone-z-header` | `30` | 全局 Sticky / Glass 导航栏 | 与侧栏边界对齐 |
| `--tone-z-dock` | `40` | 悬浮 Dock、底部 Tab Bar、批量操作浮条 | 高于页面滚动内容 |
| `--tone-z-modal` | `50` | Dialog、Sheet、Drawer、CommandDialog 及其 Scrim | 遮罩亮色 `rgba(17,17,16,0.24)` / 暗色 `rgba(0,0,0,0.58)` |
| `--tone-z-popover` | `60` | Select、Combobox、DropdownMenu、DatePicker、ContextMenu | **高于 Modal**，保证弹窗内下拉菜单不被裁切 |
| `--tone-z-toast` | `70` | Sonner 风格堆叠 Toast 通知 | 始终可见，不阻塞下层操作 |
| `--tone-z-tooltip` | `80` | Tooltip 最高浮层提示 | 最高瞬态信息层 |

#### 2.8 图标体系（Iconography）`[已落代码·待上文档]`

Tone UI 已在 `modules/icons.tsx` 建立了极精细的图标体系，正式纳入规范：

- **默认图库与包装器**：基于 `lucide-react` 经 `ToneIcon` 统一渲染，默认开启 `absoluteStrokeWidth={true}`，确保无论 `12px` 还是 `24px` 都保持恒定 **`1.5px` 光学描边**（`--tone-icon-stroke: 1.5`），端点与拐角圆润。
- **5 档尺寸阶梯**：`xs: 12px`（徽章/微标签）、`sm: 14px`（紧凑按钮/面包屑）、`md: 16px`（标准按钮/输入框/菜单默认）、`lg: 20px`（顶栏图标/卡片头）、`xl: 24px`（空状态/引导区）。
- **三态视觉权重**：`outline`（常态，继承 `--tone-ink-muted`）、`duotone`（单色 14% 填充，用于导航选中态强调）、`filled`（实心填充，用于收藏/点赞等明确开关态）。
- **24 枚微动效图标 & 32 组跨端语义映射**：导航、确认、复制、刷新、删除等高频图标支持触发式弹簧微动效（尊重 `prefers-reduced-motion`）；`TONE_NATIVE_ICON_MAP` 提供 Web Lucide ↔ iOS SF Symbols ↔ Android Material Symbols 一对一映射。
- **自绘自定义图标规范（`[v13 待补]`）**：`24×24` 画板、`2px` 光学安全留白（图形主框落在 `20×20` 活区内）、`1.5px` 居中描边、`stroke-linecap="round"`、`stroke-linejoin="round"`、纯单色 `currentColor`；纯装饰图标 `MUST` 标记 `aria-hidden="true"`，独立语义图标按钮 `MUST` 提供 `aria-label`。

#### 2.9 数据可视化体系（Data Visualization）`[已落代码·待上文档]`

- **三套语义色板（已在 `tokens.css` 落盘，明暗双校准）**：
  1. **8 阶分类色（Categorical）**：前 3 阶用中性暖灰阶梯（`--tone-chart-1..3`）承载主对比与基准线，后 5 阶按序引入 Flexoki 油墨色（橙/青/琥珀/紫/蓝，`--tone-chart-4..8`），避免把仪表盘画成花哨游乐场；
  2. **5 阶顺序色（Sequential）**：`--tone-chart-seq-1..5`，用于热力图、密度梯度与漏斗转化；
  3. **3 阶发散色（Diverging）**：`--tone-chart-div-neg / mid / pos`（负向朱红 / 中性暖灰 / 正向青绿），用于涨跌幅与净值变化。
- **图表设计硬规矩（`[v13 待补]`）**：
  - **色盲双重编码（MUST）**：关键折线/状态不仅靠红绿区分，须配合实线/虚线、点形、正负号（`+` / `−`）或直接数据标签；
  - **去图表垃圾（Chartjunk）**：网格线退至 `--tone-border-subtle`（`6%–7.5%` 极淡水平线），默认隐去垂直网格线与外围厚框；
  - **数字对齐**：坐标轴刻度、Tooltip 数值与图例汇总 `MUST` 使用 `tabular-nums` + `formatToneNumber`；空缺数据点在折线中断开显示，绝不伪造为 `0`。

---

### Layer 3 · 交互、状态、动效与微感官（Interaction, Motion & Sensory）

> 决定用户上手操作 3 秒内是否感受到「真正打磨过的软件质感」。

#### 3.1 动效物理与「速度优先」克制准则 `[已落代码 · 补充禁动矩阵]`

吸收 Emil Kowalski / Rauno Freiberg / Linear 理念：**高频操作速度永远高于炫技，动效只为解释空间关系与确认触感存在**。

- **7 档时长阶梯（`tokens.css` ↔ `motion-tokens.ts` 1:1 严格同源）**：
  - `instant 75ms`（微瞬态切换）、`micro 110ms`（退出态、hover 色变）、`control 160ms`（按钮/复选/弹层进入）、`surface 220ms`（面板/折叠展开）、`sheet 300ms`（抽屉滑入）、`spring 360ms`（物理胶囊位移动画）、`roll 440ms`（滚动数字滚筒）。
  - **铁律**：常规 UI 交互 **`MUST` ≤ 250ms**；**退场永远快于进场**（如 Enter `160ms` / Exit `110ms`）；严禁 `transition: all`，必须显式声明属性白名单。
- **4 组弹簧物理参数（`motion-tokens.ts`）**：
  - `TONE_SPRING_SNAPPY`（`k=520, c=38, m=0.9, ζ=0.878`）：Segmented Control / Tabs 滑块、按钮微反馈；
  - `TONE_SPRING_FLUID`（`k=420, c=34, m=0.85, ζ=0.900`）：通用流态过渡；
  - `TONE_SPRING_TACTILE`（`k=500, c=30, m=0.8, ζ=0.750`，仅 `2.8%` 轻微过冲）：开关/滑块等物理棘轮手感；
  - `TONE_SPRING_GENTLE`（`k=320, c=34, m=1.0, ζ=0.950`）：大面板沉稳落位，零玩具弹跳。
- **何时禁用动效（`[v13 待补]`，MUST）**：
  - 命令行 / `⌘K` 列表项上下方向键移动高亮：**零过渡（`0ms`）**；
  - 文本光标移动、表格单元格高频筛选重排：**零过渡**；
  - 连续悬停一组 Tooltip 时（Delay Group）：首个延迟弹出，后续切换 **零延迟瞬切**（已在 `tokens.css` 实现）；
  - 主题明暗切换（View Transitions）：必须保证 `ready` 与超时兜底清理过渡类，不阻塞点击。

#### 3.2 8 态完整状态机与叠加优先级矩阵 `[已落代码·待上文档]`

所有交互控件 `MUST` 定义完整 8 态，当多个状态同时成立时按以下优先级从高到低覆盖：

1. **`disabled`（最高，截断交互）**：降低不透明度至 `--tone-opacity-disabled: 0.45`，填充 `--tone-bg-disabled`，指针 `not-allowed`，屏蔽 hover / active / scale；
2. **`loading`（锁宽防抖）**：文字保持占位但 `opacity-0`，居中绝对定位 Spinner，**严格禁止宽度收缩抖动**，同时 `aria-busy="true"` 阻断重复提交；
3. **`error / invalid`**：边框切 `--tone-danger`，焦点环切 `--tone-shadow-danger-focus`，伴随行内文字说明（不单靠红色表达）；
4. **`active / pressed`**：物理微压 `scale(0.98)`（大卡片不超过 `0.99`）+ 压下斜边 `--tone-bevel-pressed`；
5. **`focus-visible`（仅键盘触发）**：双层高对比焦点环 `--tone-shadow-focus`（2px 画布隔断 + 2px 品牌色环 + 柔和外晕），鼠标点击不出现碍眼蓝框；
6. **`selected / checked`**：背景微染 `--tone-bg-selected`，边框或指示器点亮 `--tone-accent`；
7. **`hover`**：浅暖灰叠层 `--tone-bg-hover` 或边框强化 `--tone-border-hover`（仅在 `@media (hover: hover)` 精准指针设备生效，避免移动端粘滞 hover）；
8. **`rest`**：默认静息态。

#### 3.3 键盘导航、快捷键、IME 与触控手势 `[已落代码·待上文档]`

- **全局快捷键惯例**：`⌘K` / `Ctrl+K` 呼出命令面板；`/` 聚焦页面主搜索框；`Esc` 按栈顶顺序逐层关闭（Tooltip → Popover → Dialog → 退出编辑态）；列表/菜单支持 `↑ ↓ Home End` 游标与 `Enter / Space` 确认。
- **中文输入法护栏（MUST）**：所有搜索框、Tag 输入、Mention、AI Prompt 输入框 `MUST` 检测 `e.nativeEvent.isComposing || e.keyCode === 229`，严禁在中文拼音选字按回车时误触发提交或换行。
- **多端指针热区标准**：
  - 桌面精准鼠标：最小控件高 `30–36px`（紧凑模式微图标按钮不小于 `24×24px`）；
  - 触控端（`pointer: coarse` / Mobile）：可点击目标视觉尺寸可保持精致，但可触控热区 **`MUST ≥ 44×44px`**（利用 `.tone-touch-target` 透明外扩伪元素实现，不破坏视觉对齐）。

#### 3.4 微声学与跨端触觉规范（Micro-Acoustics & Haptics）`[已落代码·待上文档]`

Tone UI 已在 `modules/format.ts` 实现零音频文件依赖的 Web Audio 合成微声引擎（8–24ms 低饱和短促脉冲），正式定规如下：

- **默认铁律（MUST）**：**默认绝对静音**（`toneSoundEnabled = false`），仅在用户显式 Opt-in 开启后生效；内置 `25ms` 防连发冷却，且在 `prefers-reduced-motion: reduce` 下自动静默。
- **6 种语义声学 ↔ 原生触觉（Haptics）映射规范**：

| 语义事件 | Web Audio 波形（`modules/format.ts`） | iOS UIKit / SwiftUI 建议映射 | Android Compose 建议映射 | 典型控件 |
| :--- | :--- | :--- | :--- | :--- |
| `tick` | Sine `1200 → 620Hz` · `9ms` | `UISelectionFeedbackGenerator` | `CLOCK_TICK` | Slider 刻度、Picker 拨动、Tab 切换 |
| `toggle-on` | Sine `680 → 1040Hz` · `14ms` | `UIImpactFeedbackGenerator(.light)` | `TOGGLE_ON` | Switch 开启、Checkbox 勾选 |
| `toggle-off` | Sine `880 → 540Hz` · `14ms` | `UIImpactFeedbackGenerator(.soft)` | `TOGGLE_OFF` | Switch 关闭、Checkbox 取消 |
| `confirm` | Triangle `740 → 1110Hz` · `22ms` | `UINotificationFeedbackGenerator(.success)` | `CONFIRM` | 表单提交成功、SlideToConfirm 完成 |
| `error` | Triangle `260 → 165Hz` · `24ms` | `UINotificationFeedbackGenerator(.error)` | `REJECT` | 校验失败、越界拦截 |
| `pop` | Sine `480 → 780Hz` · `12ms` | `UIImpactFeedbackGenerator(.light)` | `CONTEXT_CLICK` | 弹层展开、收藏点亮 |

---

### Layer 4 · 包容性、跨端与 AI 原生体验（Accessibility, Resilience & AI UX）

#### 4.1 无障碍与 5 重系统偏好降级矩阵 `[已落代码·待上文档]`

Tone UI 的 CSS 韧性底座应当成为核心卖点并在文档显性化：

| 系统偏好 / 环境 | Tone UI 自动响应行为（`tokens.css` 已实现） | 补充要求（`[v13 待补]`） |
| :--- | :--- | :--- |
| `prefers-reduced-motion: reduce` | 禁用位移动画与弹簧过冲，退回 `120ms` 平静淡入淡出，微声学自动静音 | 所有 `motion/react` 自定义组件均须读取 `useReducedMotion` |
| `prefers-reduced-transparency: reduce` | 所有 `ToneGlass` 与渐进模糊退回高不透明度纯实色面板 | 保持与 `data-tone-surface="solid"` 视觉 100% 一致 |
| `prefers-contrast: more` | 强化边框、文本对比度、双层焦点环与纯实色表面 | 纳入 CI 对比度回归检测 |
| `forced-colors: active` | 适配 Windows 系统高对比色，保留 `Highlight` / `CanvasText` 焦点与边界 | 图标与自定义开关避免纯背景色依赖，补充 `border` 兜底 |
| `@media print` | 隐藏悬浮玻璃栏/Dock/装饰阴影，切白纸黑字打印排版 | 表格与卡片加 `break-inside: avoid` 防止跨页腰斩 |
| 屏幕阅读器（ARIA） | Base UI 原语提供完整角色与焦点管理 | 明确 Live Region 分级：Toast 普通通知 `aria-live="polite"`，致命报错 `role="alert"` |

#### 4.2 国际化、双语与 RTL 韧性 `[v13 待补]`

- **逻辑属性迁徙（SHOULD）**：新增与重构组件优先使用 CSS 逻辑属性（`ps-* / pe-*`、`ms-* / me-*`、`inset-inline-start`、`text-start`），逐步取代物理左右（`pl / pr / left / right`），为阿拉伯语 / 希伯来语 `dir="rtl"` 镜像铺路。
- **图标镜像规则**：方向性图标（前进/返回箭头、缩进、侧栏收起）在 RTL 下水平翻转；时间/媒体播放/对勾/问号等非方向图标不翻转。
- **超长文本防爆策略（MUST）**：按钮文本允许横向伸展或合理约束最大宽度；导航项、面包屑、卡片标题、表格单元格必须预设 `min-w-0` + `truncate`（单行省略）或 `line-clamp-2` + Tooltip 完整兜底，扛住德语/俄语文本膨胀 `35%+`。

#### 4.3 AI 原生界面专属规范（AI-Native UX Patterns）`[部分已落代码 · 成文规范]`

Tone UI 天然包含 `ai.tsx` / `ai-stream.tsx` 与 `ToneAgentStudioBlock`，借鉴 Adobe Spectrum 2 补齐 AI 交互契约：

- **独立 AI 语义色**：统一使用 `--tone-ai`（亮 `#5e409d` / 暗 `#8b7ec8`）及其 7 个语义变量标识 AI 能力入口、生成标记与思考态，与产品主色 `--tone-accent` 及系统状态色清晰解耦；**严禁使用廉价紫粉霓虹渐变光晕**。
- **流式可读性与零跳动**：流式 Markdown 渲染期间严禁引起外层容器反复回弹；当用户主动向上滚动阅读历史时，**立即暂停自动吸底**，仅在底部呈现轻量「回到底部」玻璃胶囊。
- **透明可控的 Agent 过程**：
  - 推理过程（Reasoning）默认可折叠并带柔和微光（Thinking Shimmer），结束后自动收敛为耗时摘要；
  - 工具调用（Tool Call）清晰展示工具名、关键入参摘要、状态（运行中/成功/失败）与可展开结果；
  - 涉及文件改写、外发消息、支付或删除的 AI 操作，**`MUST` 走结构化 Diff / 审批卡片（Human-in-the-Loop）**，明确列出变更范围后再执行。

#### 4.4 跨端同源交付协议 `[已落代码]`

一条真源（`tokens.css` + `theme-engine.ts`）通过 `@tonenote/core` 确定性衍生 5 类目标，同时**尊重各端原生交互惯例**（共享 Token 灵魂，不硬把 iOS 页面画成网页）：

1. **Web（Tailwind v4 + shadcn v3 Registry）**：`/r/tone/*.json`（82 原子 + 14 切片 + 动态 `/r/tone/theme.json`）；
2. **标准交换层**：W3C DTCG 2025.10（`/packs/tone/tokens.json`）与 Figma Variables 原生 JSON（`figma-variables.json`）；
3. **iOS 26 · SwiftUI**：`/r/tone/native/ToneTokens.swift`（原生连续圆角 `.clipShape(.rect(cornerRadius:, style: .continuous))`）；
4. **Android · Jetpack Compose**：`/r/tone/native/ToneTheme.kt`（Material3 ColorScheme 桥接）；
5. **微信小程序 · WXSS**：`/r/tone/native/tone.wxss`。

---

### Layer 5 · 通用模式决策树、文档架构与治理（Patterns, IA & Governance）

#### 5.1 四大高频交互模式决策树 `[v13 待补]`

让团队与 AI Agent 面对同一场景做出一致选择，不再靠猜：

##### ① 反馈与通知分级（怎么选 Alert / Banner / Toast / Dialog？）

| 场景特征 | 推荐组件 | 行为规范 |
| :--- | :--- | :--- |
| 与**某个具体表单项或卡片局部**强相关，需持续可见直至修正 | `Inline Error` / `Callout` / `Alert` | 紧贴目标区域，不自动消失 |
| 影响**整个页面或全局账户**的系统级状态（如欠费、维护、离线） | `Banner`（页顶） | 保持可见直至条件解除或用户显式关闭 |
| **瞬态操作结果确认**（已保存、已复制、已发送），无需打断流程 | `Toast`（`Toaster`） | 3–5 秒自动消失，支持撤销操作按钮（Undo）；**严禁承载关键报错或长段落** |
| **不可逆风险操作**或必须用户表态后才能继续的阻断决策 | `ConfirmDialog` / `Dialog` | 聚焦主风险说明，按钮写清具体破坏动作（如 `永久删除项目`） |

##### ② 异步加载连续性策略（怎么选 Spinner / Skeleton / Progress / 乐观更新？）

| 预期耗时 / 场景 | 推荐模式 | 核心准则 |
| :--- | :--- | :--- |
| `< 150ms` 或高频开关/收藏/排序 | **乐观更新（Optimistic UI）** | 立即反馈结果，失败时静默回滚并弹 Toast 说明 |
| 按钮触发的短时提交（`150ms–3s`） | **锁宽按钮 Loading** | 按钮保持原宽防抖，禁用重复点击，不遮罩全屏 |
| 页面/列表/卡片首次数据拉取 | **同构骨架屏（`Skeleton`）** | 骨架高度与列宽须匹配真实内容，防止加载完 CLS 跳动；`< 200ms` 内延迟显现避免一闪而过 |
| 文件上传、导出、批量构建（可量化进度） | **`Progress` / `ProgressRing`** | 展示明确百分比（`tabular-nums`）与当前阶段文案，支持取消 |

##### ③ 表单校验时机（Reward Early, Punish Late）

- **首次填写**：输入过程中不提前报红，在失焦（`onBlur`）或提交（`onSubmit`）时校验并展示具体错误；
- **修正过程**：一旦字段已处于 `error` 态，在后续输入（`onChange`）时**实时复检**，一旦合法立刻消除红框给予正向反馈；
- **必填标记**：当表单大多数项都必填时，只标注少数 `（选填）`；仅少数必填时才标注必填星号。

##### ④ 破坏性操作分级确认

- **低风险可撤销**（归档、移除标签、关闭通知）：直接执行 + Toast 提供 `撤销` 按钮，不做烦人弹窗；
- **中风险不可逆**（删除单条草稿、移除成员）：轻量 `ConfirmDialog`，危险操作按钮用 `variant="danger"`，默认焦点放在 `取消`；
- **高风险不可逆**（删除整个工作区、清空密钥、注销账户）：要求输入目标名称二次确认或滑动确认（`ToneSlideToConfirm`）。

#### 5.2 Do / Don't 视觉红线对照清单（10 组核心标本）`[v13 待补]`

计划在官网 Foundations / Guidelines 页以「左右对照活体卡片」呈现，既教育人类设计师，也作为 MCP 审计条目真源：

1. **色彩配比**：Do：90% Radix Sand 中性 + 单一 Flexoki 点睛；Don't：同一卡片塞进 4 种彩虹渐变标签与霓虹发光按钮。
2. **圆角同心**：Do：外框 `16px` + 内边距 `6px` → 内控件 `10px`；Don't：外框 `16px` 里面硬套 `16px` 导致四角挤压露白。
3. **玻璃边界**：Do：仅顶栏、⌘K、Popover 使用 `ToneGlass`；Don't：把正文的每张普通卡片都加 `backdrop-blur`。
4. **字重与字体**：Do：无衬线 `400/500/600` + 清晰字号与墨色阶梯；Don't：混入宋体标题或全屏 `font-bold (700/800)`。
5. **数字对齐**：Do：表格金额与指标用 `tabular-nums` + 真减号 `−` + 右对齐；Don't：比例字体左对齐导致小数点参差抖动。
6. **按钮加载**：Do：宽锁防抖 Loading；Don't：点下后按钮瞬间缩成小圆点带动旁边按钮左移。
7. **文案克制**：Do：清晰标题 + 直接操作按钮；Don't：每个板块底下挂一行毫无信息量的废话副标题。
8. **焦点与无障碍**：Do：仅 `:focus-visible` 显示双层高对比焦点环；Don't：用 `outline-none` 粗暴抹掉键盘焦点。
9. **动效时长**：Do：160ms 进入 / 110ms 退出，高频导航零拖泥带水；Don't：全站 `transition-all duration-500` 配大幅弹性抖动。
10. **暗色层次**：Do：`#111110` 画布 + `#151514` 卡片 + 顶部 `1px` 微高光；Don't：纯黑 `#000000` 上叠生硬白框或糊成一团的脏灰。

#### 5.3 官网「系统」页（`/zh/system`）信息架构升级 `[已升级 · 详见 06 号架构文档]`

原单页 Foundations 方案已进一步演进并对标 Apple HIG 落地为官网 **[系统（`https://tonenote.chendahuang.com/zh/system`）](https://tonenote.chendahuang.com/zh/system)**（`apps/web/src/routes/system-page.tsx`，5 大分组、39 个严格单点特性独立规范页，原 `/foundations` 与 `/showcases` 已彻底移除）；完整设计蓝图见 [docs/06-system-page-architecture.md](./06-system-page-architecture.md)。早期的 12 锚点收敛草案留存参考如下：

```text
Foundations（基础与品牌体系）
├── 一、品牌与内容（Brand & Content）
│   ├── 01. 原则与红线（Charter & Do/Don't）        ← [新增视觉正反例]
│   ├── 02. 标志与资产（Identity & Brand Kit）       ← [新增 G² 建筑印章规范与 SVG/PNG 一键下载]
│   └── 03. 声音与微文案（Voice, Tone & Writing）     ← [新增正面写作规范与格式试玩]
├── 二、视觉底座（Visual Foundations）
│   ├── 04. 色彩与 OKLCH 引擎（Color & Theme）       ← [保留并合并现有 #color + #theme]
│   ├── 05. 双语排印（Typography）                   ← [保留现有 #typography + CJK/数字标本]
│   ├── 06. 几何与圆角（Geometry & Squircle）        ← [保留现有 #radius]
│   ├── 07. 表面与光影（Materials & Elevation）      ← [保留现有 #surfaces + Shadow-Border/暗色高光]
│   ├── 08. 间距、栅格与密度（Layout & Density）      ← [新增：含三档 Density 实时切换器]
│   ├── 09. 图标与数据可视化（Icons & Data Viz）      ← [新增：把 icons.tsx 与 chart 色阶搬上台面]
│   └── 10. 堆叠层级（Layering & Z-Index）           ← [新增：8 阶可视化叠放示意图]
└── 三、交互与韧性（Interaction & Resilience）
    ├── 11. 动效、状态与微声学（Motion, States & Sound）← [扩充现有 #motion，新增 8 态矩阵与微声试听]
    └── 12. 无障碍、跨端与模式决策（A11y & Patterns）   ← [新增：5 重降级模拟 + 4 大决策树]
```

#### 5.4 工程治理、QA 门禁与人机双轨交付 `[部分已落代码 · v13 补齐]`

1. **组件准入定义（Definition of Done，新增组件 MUST 全部通过）**：
   - 仅消费 `--tone-*` 语义 Token，零硬编码色值、零 `transition-all`；
   - 亮/暗双模式 + 6 套预设色通过 WCAG 2.1 AA 对比度门禁；
   - 完整覆盖 8 态、键盘导航、`:focus-visible` 双层焦点环与中文 IME `isComposing` 护栏；
   - 通过 `prefers-reduced-motion`、`prefers-reduced-transparency`、`forced-colors` 降级检查；
   - 同步提供独立 `ui/<name>.json` Registry 切片、`component-catalog` 交互 Demo 与 MCP 索引。
2. **四层自动化质量门禁（CI）**：
   - **静态门禁（已有）**：`validate-registry --strict`（Token 漂移、Schema、WCAG 对比度、禁用模式）；
   - **语义与单测（已有）**：Vitest（`theme-engine`、`core`、`color`、`format`）；
   - **无障碍扫描（`[v13 待补]`）**：Playwright 集成 `@axe-core/playwright` 对核心页面与组件 Demo 跑零严重违规门禁；
   - **视觉回归（`[v13 待补]`）**：关键标本与 4 大场景的桌面（`1440px`）+ 移动（`390px`）+ 亮/暗双模式截图基线比对。
3. **版本演进与废弃策略（`[v13 待补]`）**：
   - 遵循 SemVer：`MAJOR`（Token 改名或破环性 API 变更，须提供迁移对照表）、`MINOR`（新增组件/Token/密度档位）、`PATCH`（视觉微调与 Bug 修复）；
   - Token 或组件废弃前，至少保留 **1 个 Minor 周期的 `@deprecated` 兼容别名**，并在 `CHANGELOG.md` 写明替代路径。
4. **人机双轨同源治理（Tone UI 差异化护城河）**：
   - **人类读**：本总纲 + 官网可交互文档 + Figma Variables / Code Connect（基于已有 `figma-variables.json` 补齐官方 Figma UI Kit）；
   - **AI 读**：紧凑 `SKILL.md` + `DESIGN.md` + `/r/tone/manifest.json`（结构化 JSON 索引省 Token）+ Remote MCP `/mcp`（支持 `search_components` / `get_design_tokens` / `audit_ui_compliance`）；
   - **文档口径清理（`[立即收口]`）**：同步更新根目录 `README.md` 与 `docs/02`–`04` 中的历史旧口径（如旧版 `tint`/`radius` 三档旋钮、`96%` 缩放、旧多品牌图鉴数量描述），确保全仓围绕 Tone UI v12+ 单一真源零矛盾。

---

## 4. 分阶段落地路线图（先定稿文档，再分批进代码与官网）

遵循「先打磨 Markdown 真源，再向下衍生代码与页面」原则，本总纲经确认后建议按 3 个清晰波次推进：

### Phase A · 口径收口与“藏在代码里的宝藏”显性化（最高性价比）
1. 同步更新 `README.md` 与 `registry/systems/brands/tone/DESIGN.md`、`SKILL.md`，消除 v11/v12 历史口径分歧；
2. 上线 [系统（`https://tonenote.chendahuang.com/zh/system`）](https://tonenote.chendahuang.com/zh/system)（`apps/web/src/routes/system-page.tsx`，取代原 Foundations 与 Showcases），把已落代码的 **间距与容器、Z-Index 8 阶、图标体系（含 32 组原生映射）、数据可视化 3 套色阶、8 态交互矩阵、Web Audio 微声试听、5 重无障碍与打印降级** 拆解为 5 大分组、38 个单点交互专题；
3. 新增 **Do / Don't 视觉红线活体对照区**。

### Phase B · 品牌识别与体系硬短板补齐（迈入真正 Brand House）
1. 统一官网、组件库（`ToneMark`）与公共资产脚本（`generate-brand-assets.mjs`）为官方 Apple G² 建筑印章，新增 **Brand Kit / Identity** 区块（安全留白、最小尺寸、Lockup、SVG/PNG 一键下载）；
2. 上线 **Voice, Tone & UX Writing** 正面微文案规范与 **4 大交互模式决策树**（反馈分级 / 加载连续性 / 表单校验 / 破坏性确认）；
3. 在 `tokens.css` 正式引入 **`[data-tone-density="compact" | "default" | "spacious"]`** 三档密度变量与断点栅格约定，并补进 `dtcg.ts` 与原生桥接。

### Phase C · 生态闭环与工业级质量门禁
1. 渐进推进 CSS 逻辑属性与 `dir="rtl"` 镜像验证；
2. 在 Playwright 冒烟脚本上叠加 `@axe-core/playwright` 自动化无障碍门禁与亮/暗视觉回归基线；
3. 升级 Remote MCP 的 `audit_ui_compliance` 工具，使其能直接对照本总纲的 RFC 2119 `MUST` 条目（含 90/9/1、圆角同心、玻璃滥用、文案红线、焦点环与对比度）做自动化体检；
4. 基于 `figma-variables.json` 输出配套 Figma Variables 导入包与 Code Connect 映射模板。
