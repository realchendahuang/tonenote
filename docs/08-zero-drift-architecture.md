# 08 · Tone UI 零漂移架构与真浏览器视觉门禁方案（Zero-Drift Architecture）

> [!NOTE]
> **基线档案说明**：本文为早期 v1.0 零漂移架构与真浏览器视觉门禁基线档案；v1.1 GenUI 2.0 完整架构请参阅 [docs/09-generative-ui-architecture.md](./09-generative-ui-architecture.md)。

> **文档状态**：正式架构方案（实施基线 v1.0）
> **适用范围**：`ToneNote` / `Tone UI (TN-BRAND-111 v12.0)` 全仓（Tokens · Pure CSS · React 19 · Vue 3 · Vanilla JS · Native SwiftUI / Compose / MiniProgram · 官方站点）
> **前置架构**：[07-framework-agnostic-architecture.md](./07-framework-agnostic-architecture.md)

---

## 1. 背景与故障根因复盘

在多轮深色模式、表单控件与跨框架迭代中，仓库曾反复出现同一类视觉与几何缺陷：

| 曾发生的真实线上缺陷 | 表面现象 | 结构性根因 |
|---|---|---|
| 深色吸顶栏顶部泛白光带 | `.tone-glass-bar` 在 `#111110` 顶边拉出 `rgb(40,40,39)` 亮带 | 巨石 `tokens.css` 5,200+ 行分散覆盖；Tier 1 已去掉白雾渐变，历史 `.tone-glass-bar` 残留 `var(--tone-glass-fill)` + `brightness(1.04)` |
| 深色红按钮与勾选框 92% 白霓虹顶边 | `Destructive` / `Publish` / `Checkbox` 顶部出现刺眼白线 | 反相极性 token（`--tone-bevel-primary`）与恒色饱和按钮（`--tone-accent-solid` / `--tone-danger-solid`）混用 |
| 深色单选框选中圆点变黑 | 红圆底上出现 `#111110` 黑色圆点 | `RadioGroup` 在 `--tone-accent` 背景上误用反相 token `--tone-ink-on-primary` |
| 深色激活态与数字键盘凹陷成黑洞 | `NumberKeyboard`、切换条、`filled` Input、`Vue Tabs` 反向塌陷 | 4 套画布预设在 `tokens.css`、`theme-engine.ts`、`shared.ts` 多处复制，且 `--tone-bg-surface < --tone-bg-subtle` |
| 开关/复选/单选/Callout/Alert 垂直错位 | 单行文案与控件中心线偏差 2–4px | 无共享布局原语，6+ 个组件各自手写 `items-start` + `mt-0.5` / `pt-[3px]` |
| `DatePicker` / `TimePicker` 箭头跑偏 & 清除按钮重叠 | 清除 `×` 吃掉箭头一半；`justify-[inherit]` 在 Tailwind v4 中静默不编译 | 依赖脆弱的 `absolute right-8` + `pr-11`；`happy-dom` 单测不跑真实 CSS 级联与 Tailwind 编译校验 |
| React vs Vue / Pure CSS 几何漂移 | Switch 暗色黑滑块、Spinner 2px 外环冲突、Input `lg` 破坏 iOS 16px 底线、按钮/卡片尺寸差 2–6px | React 手写 Tailwind 字面量，Pure CSS / Vue 手写另一份 CSS，且 `tokens.css` 未分层压过 `@layer tone.components` |

**核心结论**：这些问题不是“偶尔粗心”，而是四大结构性债导致的必然结果：
1. **真源分裂**：同一色值/尺寸在 3–4 个文件手工复制。
2. **巨石 CSS 失控**：5,200+ 行单文件、十余处 `.dark` 跨越数千行、缺少 `@layer` 约束。
3. **语义极性混用 + 缺失布局原语**：反相 token 与恒色 token 混用；对齐和尾槽定位靠散落魔法数字。
4. **缺少真浏览器物理渲染门禁**：`happy-dom` 单测给出“150/150 全绿”的假安全感，对真实布局、像素对比度、泛光与死类名完全失明。

---

## 2. 零漂移总架构蓝图

设计总原则：**让错误从结构上写不出来；即使写出来，在构建或部署前被物理门禁 100% 拦截。**

```mermaid
flowchart TD
    S["packages/tokens/src/schema/<br/>palettes · elevation · glass · geometry<br/>(唯一声明式真源 + 编译期数学/WCAG校验)"]
    B["scripts/build-tokens.ts<br/>(接入 build:registry 自动编译)"]
    M["registry/systems/brands/tone/styles/<br/>00-layers .. 07-a11y-print<br/>(8 模块源码 · Light/Dark 紧邻配对)"]

    S --> B
    B -->|"自动生成 01-tokens.generated.css"| M
    B -->|"自动生成 theme-presets.generated.ts"| TE["packages/core/src/theme-engine.ts"]
    B -->|"自动生成 native-fallbacks.generated.ts"| NF["packages/core/src/export-native/*"]

    M -->|"拼装输出"| TC["registry/systems/brands/tone/tokens.css<br/>(单一分发入口 · 100% 向后兼容)"]
    TC --> FC["scripts/build-framework-core.ts<br/>(@tone-ui/tokens · @tone-ui/css · @tone-ui/vanilla · @tone-ui/vue)"]
    P["共享布局原语<br/>.tone-control-row · .tone-field-trigger"] --> TC
    P --> FC

    TC --> R["React 19 Components<br/>(消费语义极性 + 布局原语)"]
    FC --> V["Vue 3 / Vanilla / HTML"]

    R --> G1["静态门禁<br/>validate:registry · auditBrandComplianceRules · vitest"]
    V --> G1
    G1 --> G2["真浏览器 7 项物理门禁<br/>pnpm verify:visual (Playwright Chromium · Light+Dark · Desktop+Mobile)"]
    G2 --> G3["黄金截图基线回归<br/>pnpm verify:snapshots"]
    G3 --> D["Cloudflare 生产部署<br/>pnpm deploy"]
```

### 五大核心支柱与硬不变量

| 支柱 | 解决的根因 | 硬不变量（机械强制） |
|---|---|---|
| **P1 · 编译期单真源** | 色值/海拔/尺寸多处手抄漂移 | 全仓仅 `packages/tokens/src/schema/` 声明基准色值、海拔、玻璃与几何；构建时自动生成 CSS、Theme Engine、原生导出，并校验深色海拔单调递增 |
| **P2 · 模块化分层 CSS** | 5,200 行巨石 `tokens.css` 跨越数千行覆盖、未分层压过配方 | 拆为 `styles/00..07` 8 个模块文件，明暗紧邻配对；统一 `@layer` 契约，拼装输出兼容的 `tokens.css` |
| **P3 · 布局原语与极性隔离** | 各组件手写 `mt-0.5` / `absolute right-8`；反相与恒色 token 混用 | `.tone-control-row` 管控件/文本对齐；`.tone-field-trigger` 用 flex 尾槽消灭清除按钮与箭头重叠；`--tone-bevel-solid` 与 `--tone-bevel-primary` 物理分离；静态规则封杀彩色底配 `--tone-ink-on-primary` |
| **P4 · 真浏览器 7 项物理门禁** | `happy-dom` 不算排版/对比度/Tailwind 死类名 | Playwright 无头 Chromium 实测：单行对齐 ≤ 1.5px、尾槽零重叠、真实像素 WCAG 对比度、深色零泛光与单调海拔、Tailwind 死类名 = 0、聚焦环无裁切 & 折叠零 Tab 泄漏 |
| **P5 · 黄金截图基线与发布红线** | 细微视觉退化漏网 | 明暗双模式黄金截图回归 + `pnpm verify:visual` 写入 `package.json` 与 `AGENTS.md` 硬发布门禁 |

---

## 3. 分阶段实施方案（Phase 1 → Phase 4）

### Phase 1：真浏览器 7 项物理门禁与发布红线（立刻止血）

**目标**：建立不可绕过的真浏览器物理断言，覆盖 Light + Dark × Desktop (1440×900) + Mobile (390×844)。

**落地产物**：
1. **`apps/web/e2e/visual-audit.spec.ts`**：针对 `vite preview` 生产构建产物运行 7 项硬物理检查：
   - **Check 1（单行垂直对齐）**：遍历所有单行 `Switch` / `Checkbox` / `Radio` / `Alert` / `Callout` / `Button` / `Tabs`，断言所有可见子元素中心线 Y 坐标极差 `<= 2.0px`（核心表单控件 `<= 1.5px`）。
   - **Check 2（零重叠 & 触发器右锚定）**：检查 `DatePicker` / `TimePicker` / `Select` / `Input` 内的文本容器、清除按钮与尾部 chevron，断言任意两元素 `DOMRect` 交集面积为 `0`，且全宽触发器的尾箭头距离右侧内边距 `<= 24px`。
   - **Check 3（真实合成对比度）**：向上递归合成真实 `rgba()` 背景色，校验选中 Radio 圆点、Checkbox 图标、Switch 滑块、Slider 拇指、按钮文本在明暗双模式下均满足 WCAG 对比度（非文本 UI ≥ 3.0:1，常规文本 ≥ 4.5:1）。
   - **Check 4（深色零泛光 & 真实海拔单调性）**：深色模式下校验：
     - 吸顶导航栏 `backgroundImage === "none"` 且 `backdropFilter` 不含 `brightness(>1)`；
     - 全页可见元素在深色下无 `brightness(>1)`；
     - 深色低亮度按钮/控件无 `rgba(255, 255, 255, >=0.35)` 顶边 inset 霓虹线；
     - 解析后的 `--tone-bg < --tone-bg-recessed <= --tone-bg-subtle < --tone-bg-surface < --tone-bg-popover <= --tone-bg-elevated`。
   - **Check 5（Tailwind v4 死类名扫描）**：采集页面 DOM 中所有含 `[...]` 的 Tailwind 任意值类，对照实际加载的 `document.styleSheets` 全部 CSSRule 选择器，只要存在未编译生效的死任意值类（如 `justify-[inherit]`）即刻报错。
   - **Check 6（聚焦环无裁切 & 折叠态零键盘泄漏）**：校验 `NumberField` / `InputGroup` 内部可聚焦按钮焦点可见且不被裁切；验证折叠态 `.tone-collapse[data-open="false"]` 具有 `visibility: hidden` 且无 Tab 可达节点。
   - **Check 7（零水平溢出 & 零控制台/网络错误）**：Desktop 1440px 与 Mobile 390px 双视口零 `scrollWidth > innerWidth + 1`、零 `console.error` / `pageerror` / HTTP ≥ 400。
2. **`playwright.visual.config.ts` & `package.json` 脚本**：
   - 新增 `pnpm verify:visual`（自动针对已构建的 `apps/web/dist` 启动轻量静态预览或 `wrangler`/vite preview，运行 `visual-audit.spec.ts`）。
   - 新增 `pnpm verify:snapshots` 与 `pnpm verify:snapshots:update`（Phase 4 黄金截图基线）。
   - 在 `AGENTS.md` 中写入硬性发布前检查链，并将 `deploy:verified` / `check:full` 接入工作流。

---

### Phase 2：Token 编译期单真源与 `tokens.css` 模块化分层

**目标**：彻底消灭 4 处手工复制的色值/海拔/高光，并将 5,200+ 行巨石 `tokens.css` 拆分为 8 个职责单一、明暗紧邻配对的模块源码。

**落地产物**：
1. **`packages/tokens/src/schema/`**（唯一声明式真源）：
   - `palettes.ts`：4 套画布（`sand` / `neutral` / `slate` / `paper`）的 Light & Dark 全量表面、边框、文字、主按钮 token，以及默认 Accent（Radix Tomato AA）真源。
   - `elevation.ts`：明暗两套阴影阶梯（含 1px shadow-border 环），并正式拆分：
     - `--tone-bevel-primary`（反相主 CTA 专用）
     - `--tone-bevel-solid`（恒色实心按钮、Danger 按钮、勾选框专用，明暗均为克制的 `rgba(255,255,255,0.22)` 顶边微光）
   - `glass.ts`：明暗两套 4-Tier 玻璃参数 + `clear` / `frosted` / `tinted` 清晰度预设（深色强制 `brightness: 1`、`saturate <= 145%`）。
   - `geometry.ts`：全框架统一几何常量（`--tone-control-h-*`、`--tone-btn-px-*`、`--tone-input-px-*`、`--tone-control-gap: 10px`、`--tone-switch-w: 44px`、`--tone-switch-h: 26px`、`--tone-switch-thumb: 20px`、`--tone-switch-travel: 18px`、`--tone-checkbox-size: 18px`、`--tone-radio-size: 16px`）。
   - `validate.ts`：编译期数学断言（4 套画布暗色海拔严格单调递增、WCAG AA 对比度校验、暗色玻璃无 `brightness > 1`、暗色 `--tone-bevel-solid` 顶边 alpha `<= 0.25`）。
2. **`scripts/build-tokens.ts`**（接入 `pnpm run build:registry` 首步）：
   - 先运行 `validate.ts`，不合规直接失败。
   - 自动生成：
     - `registry/systems/brands/tone/styles/01-tokens.generated.css`
     - `packages/core/src/generated/theme-presets.generated.ts`（`theme-engine.ts` 直接 import，彻底删除手写 4 画布表）
     - `packages/core/src/generated/native-fallbacks.generated.ts`（`export-native/shared.ts` 与 `miniprogram.ts` 直接消费，彻底删除手写 hex/bevel 兜底）
   - 将 `registry/systems/brands/tone/styles/00..07` 8 个模块拼装输出为 `registry/systems/brands/tone/tokens.css`（并在头部标注 `AUTO-GENERATED FROM styles/* — DO NOT HAND-EDIT`）。
3. **`registry/systems/brands/tone/styles/` 8 模块拆分**：
   - `00-layers.css`：`@layer tone.tokens, tone.base, tone.components, tone.utilities;`（与 `@tone-ui/css` 100% 共享同一级联声明）
   - `01-tokens.generated.css`（自动生成）
   - `02-base-typography.css`（字体栈、密度、字号阶梯、排版、选中态、滚动条、触摸热区、CJK 标点）
   - `03-surfaces-glass.css`（全部 4-Tier 玻璃、吸顶栏、渐进模糊、clarity 预设、嵌套去重，Light 与 Dark 紧邻编写）
   - `04-controls-tactile.css`（Button optical/bevel、Card、Kbd、Switch、Slider、Drag Droplet、`.tone-control-row`、`.tone-field-trigger`，Light 与 Dark 紧邻编写）
   - `05-motion-transitions.css`（微交互、Collapse、Popup Motion、Spatial View Transitions）
   - `06-prose-code.css`（Prose、Code Surface、Telemetry、Shimmer）
   - `07-a11y-print.css`（Reduced Motion / Reduced Transparency / Corner-Shape / High Contrast / Forced Colors / Print）
4. **`scripts/validate-registry.ts` 同步升级**：
   - 校验 `tokens.css` 与 `styles/*` + `packages/tokens/src/schema/*` 100% 同步（防手工直接改 `tokens.css` 产生漂移）。

---

### Phase 3：共享布局原语、极性隔离与跨框架配方收口

**目标**：把反复出错的对齐逻辑、尾槽定位、极性配色收敛为全仓共享原语与静态红线。

**落地产物**：
1. **`.tone-control-row` 布局原语**（定义于 `04-controls-tactile.css` 与 `packages/css/src/components/interactive.css`）：
   - 单行默认 `align-items: center; gap: var(--tone-control-gap, 10px);`。
   - 多行（`[data-multiline="true"]`）自动 `align-items: flex-start`，并用 `--tone-control-size` 通过 CSS 公式 `margin-block-start: max(0px, calc((1.375em - var(--tone-control-size, 18px)) / 2))` 自动计算首行光学对齐，支持所有 15px/16px/18px/22px/26px 控件零误差居中。
   - 迁移 `Switch`、`Checkbox`、`CheckboxGroup`、`RadioGroup`、`Alert`、`Callout`、`SplitButton` 统一接入，彻底消除各组件各自维护的 `mt-0.5` / `pt-[3px]` 魔法值。
2. **`.tone-field-trigger` 尾槽原语**（彻底根治 `DatePicker` / `TimePicker` 重叠）：
   - 把 `DatePicker`、`TimePicker`、`DateTimePicker` 的触发器改造为标准 flex 尾槽结构：左侧 `[图标 + truncate 文本]`、右侧 `[可选清除按钮 + 下拉箭头]` 同属一个 `flex shrink-0 items-center gap-1` 尾部容器，彻底删除 `absolute top-1/2 right-9` 浮动遮罩，物理上杜绝清除按钮遮挡文字或撞击箭头。
3. **极性隔离改造与静态规则封杀**：
   - 将 `Button`（`accent`/`destructive`）、`Checkbox`、`CheckboxGroup`、`Dialog`（确认按钮）、`SplitButton`（`destructive`）切换为消费 `--tone-bevel-solid`，`Primary` 反相按钮独占 `--tone-bevel-primary`。
   - 在 `packages/core/src/audit.ts`（`auditBrandComplianceRules`）新增规则 `[TONE-016/MUST] polarity-token-mismatch`：一旦在源码中检测到彩色恒色背景（`--tone-accent` / `--tone-danger` / `--tone-success` / `--tone-warning` / `--tone-info` / `--tone-ai`）搭配反相 token（`--tone-ink-on-primary` 或 `--tone-bevel-primary`），静态审计立即拦截！
4. **跨框架几何变量同源化**：
   - `packages/css/src/components/{button,input,badge,interactive,alert,card}.css` 与对应 React 组件全部引用 `geometry.ts` 生成的共享 `--tone-btn-px-*` / `--tone-input-px-*` / `--tone-control-gap` / `--tone-control-h-*` 变量，消除双源像素漂移。

---

### Phase 4：明暗双模式黄金截图基线与视觉回归验证

**目标**：将核心页面与高频组件的明暗双模式渲染固化为可复现的像素基线。

**落地产物**：
1. **`apps/web/e2e/visual-snapshots.spec.ts`**：
   - 强制固定视口（1440×900）、锁定 `data-tone-motion="instant"` + 禁用闪烁光标动画，确保跨运行 0 抖动。
   - 覆盖核心路由与高风险组件（Light + Dark 双模式）：
     - `/en/components`（顶栏 + 侧边栏 + 卡片矩阵）
     - `/en/components/button`（Primary / Accent / Destructive / Outline）
     - `/en/components/radio-group`（单选圆点对比度 + 卡片垂直居中）
     - `/en/components/checkbox` & `/en/components/switch`（对齐 + 恒色高光）
     - `/en/components/number-keyboard`（深色海拔与 1px 描边环）
     - `/en/components/date-picker` & `/en/components/time-picker`（尾槽右对齐 + 清除按钮间距）
     - `/en/components/callout` & `/en/components/tabs` & `/en/components/glass`
   - 首次生成基线快照提交入库，后续运行 `pnpm verify:snapshots` 自动对比像素差异（阈值 `maxDiffPixelRatio: 0.01`）。

---

### Phase 5（v1.2.0）：单源动效物理 Schema、52 条三层正交门禁与零 Playwright CDP 引擎

在 Phase 1–4 奠定的视觉零漂移基础上，`v1.2.0` 进一步借鉴 [Oil UI](https://github.com/oil-oil/oil-ui)（MIT）的真机验收与动效事故安检工程思路，补齐动效物理真源与下游离线真机门禁：

1. **单源动效物理真源（`packages/tokens/src/schema/motion.ts`）**：
   - 将 5 档阻尼弹簧（`snappy`/`tactile`/`fluid`/`gentle`/`pressRelease`）与加速退场曲线（`--tone-ease-exit` / `--tone-ease-exit-spatial`）收口到单一解析二阶微分方程求解器，同步编译 CSS `linear()`、Web/React、SwiftUI `.spring(response:dampingFraction:)`、Jetpack Compose `spring(dampingRatio:stiffness:)` 以及 CLI `tone.mjs spring`，并通过 `validate.ts` 编译期断言超调 `<= 3.0%`。
2. **52 条三层正交门禁体系（`/r/tone/audit-rules.json`）**：
   - **静态层（24 条 `TONE-001`–`TONE-024`）**：源码静态规范 + HTML 内联 `<script>` 零执行语法校验；
   - **运行时视觉层（16 条 `TONE-VIS-*`）**：`packages/vanilla/src/inspector.ts` 升级 `oklch()`/`color-mix()` 解析与 `Range + elementsFromPoint` 命中栈对比度，同时以无 HUD IIFE 零漂移内联进 `tone.mjs verify` 并融合进 `apps/web/e2e/visual-audit.spec.ts`；
   - **运行时动效层（12 条 `TONE-MOT-001`–`TONE-MOT-012`）**：`scripts/motion-audit-core/` 统一驱动 `tone.mjs verify --motion` 与仓库 CI `pnpm run verify:motion`（已串联进 `pnpm run check:full` 与 `pnpm deploy`），覆盖 `normal` / `prefers-reduced-motion: reduce` / `data-tone-motion="instant"` 三态。
3. **零 Playwright Node 22+ 原生 CDP & 根目录 `skills/tone-ui/` 零漂移镜像**：
   - `scripts/skill-cli/{chrome,cdp-client,static-server,verify,compare-builder,update-check,spring-cmd}.ts` 打包为单文件离线 `tone.mjs`，并同步镜像到仓库根目录 `skills/tone-ui/` 与 `/.well-known/skills/tone-ui/`，由 `scripts/validate-registry.ts` 强制字节级 SHA-256 与宿主清单（`packages/core/src/hosts.ts`）1:1 一致。

---

## 4. 长期维护红线（写入 `AGENTS.md`）

1. **Token 与动效物理变更唯一入口**：任何颜色、海拔、玻璃、几何、弹簧参数修改只允许改 `packages/tokens/src/schema/*`，禁止手改 `tokens.css`、`theme-presets.generated.ts`、`native-fallbacks.generated.ts`。
2. **CSS 模块化维护**：非 Token 样式只允许改 `registry/systems/brands/tone/styles/02..07`，且同一组件的 Light 与 Dark 覆盖必须紧邻成对编写。
3. **极性铁律**：反相 token（`--tone-primary` / `--tone-ink-on-primary` / `--tone-bevel-primary`）严禁与恒色饱和语义色混用。
4. **上线前必过真浏览器双门禁**：凡涉及样式、Token、布局、动效或组件改动，部署前必须通过 `pnpm check && pnpm run validate:registry -- --strict && pnpm run verify:visual && pnpm run verify:motion`，严禁仅凭 `vitest` 绿灯部署上线。
