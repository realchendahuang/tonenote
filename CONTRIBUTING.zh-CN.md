# 贡献指南 — Tone UI (`tonenote`)

[English](./CONTRIBUTING.md) · **简体中文**

欢迎参与完善 **Tone UI (`TN-BRAND-111`, v12.0)** —— 基于 `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`（零 Radix UI、零 WebGL2、零 Cloudflare Worker 运行时）的 MIT 开源、100% 纯静态零漂移品牌设计系统。

---

## 1. 仓库结构与单一真源边界（零漂移架构）

Tone UI 严格区分 **手工维护的单一真源** 与 **构建期确定性生成产物**：

```text
packages/tokens/src/schema/     # ✅ 唯一 Design Token Schema（palettes、elevation、glass、geometry、validate）
packages/core/src/              # ✅ 零框架 TS 内核（OKLCH 换肤引擎、24 规则审计器、对齐分析、DOM 契约）
packages/css/src/components/    # ✅ 框架无关纯 CSS 配方（@layer tone.components + auto-floor）
packages/vue/src/               # ✅ Vue 3 核心层（37 SFC + Composables）
packages/sdk/src/               # ✅ 框架无关无头 SDK（14 行为、3 组合原语、React/Vue/Vanilla 适配层）
packages/json-render/src/       # ✅ 受约束 26 组件生成式 UI 目录、流式引擎与渲染器

registry/systems/brands/tone/
├── styles/00-layers.css..07-a11y-print.css  # ✅ 模块化 CSS 真源（每个模块内浅/深色并排维护）
├── modules/                                 # ✅ React 组件唯一源码真源（L0–L4）
│   ├── ui/*.tsx                             #    110 个 L1 原子原语
│   ├── glass.tsx / fluid.tsx / shells.tsx / mobile.tsx
│   ├── ai.tsx / ai-stream.tsx / charts.tsx / data-grid.tsx / editorial.tsx / patterns.tsx
│   ├── blocks.tsx                           #    L4 生产级页面区块模板
│   └── portal.tsx / format.ts / icons.tsx / motion-tokens.ts
├── SKILL.md & DESIGN.md                     # ✅ 不变设计宪法与 RFC 2119 红线规范
├── pack.json                                # ✅ 品牌设计系统清单元数据
├── tokens.css                               # ⚠️ 由 `pnpm run build:registry` 自动装配（严禁手改）
├── styles/01-tokens.generated.css           # ⚠️ 由 `scripts/build-tokens.ts` 自动生成（严禁手改）
├── primitives.tsx & extensions.tsx          # ⚠️ 由 `pnpm run build:registry` 自动生成（严禁手改）

apps/web/
├── src/components/docs/        # 交互式组件目录（188 演示）、轻量元数据索引与实时预览
├── src/components/system/      # 5 大分组、40 项单主题设计系统交互规范（/system/$topic）
└── public/r/ & packs/ & .well-known/ & skill/  # ⚠️ 自动生成的纯静态 Registry、Skill CLI 与 SEO 产物
```

> 严禁直接手改 `tokens.css`、`01-tokens.generated.css`、`packages/core/src/generated/*`、`primitives.tsx`、`extensions.tsx`、`apps/web/public/r/*`、`apps/web/public/packs/*`、`apps/web/public/.well-known/*`、`apps/web/public/skill/*`、`apps/web/public/llms*.txt`、`apps/web/public/sitemap.xml`、`apps/web/public/_redirects` 或 `apps/web/dist/client/*`。请始终在真源目录修改，再通过 `pnpm run build:registry` / `pnpm run build` 确定性重新生成。

---

## 2. 同步修改检查清单

### 新增或修改 Tone UI 组件

1. 在 `registry/systems/brands/tone/modules/ui/<name>.tsx`（或对应 L2–L4 分片模块）中实现或修改组件，并在 `scripts/tone-bundler.ts` 注册。
2. 在 `apps/web/src/components/docs/catalog/*-entries.tsx` 同步补充中英文双语交互演示、缩略图、示例代码与 Props 说明，并保持 `apps/web/src/components/docs/catalog-index.ts` 同步。
3. 在 `apps/web/src/__tests__/tone-components.test.tsx` 补充渲染、无障碍与交互断言。
4. 运行 `pnpm run build:registry && pnpm run validate:registry -- --strict`，确保 `/r/tone/<name>.json`、`/r/tone/api/<name>.md`、`/r/tone/docs/<name>.md`、`/r/tone/slug-index.json`、`/r/tone/llms.txt` 与 `manifest.json` 100% 同步通过校验。
5. 仅在核心架构规则或红线变化时才更新 `registry/systems/brands/tone/SKILL.md` 与 `DESIGN.md`（切勿在 `SKILL.md` 中手工罗列组件清单）。

### 新增或修改 `/system/$topic` 设计系统规范页

以下四处必须同步更新，遗漏 `scripts/site-meta.ts` 会跳过编译期 SSG 预渲染并导致线上返回 **HTTP 404**：

1. `apps/web/src/components/system/system-topics.ts`（主题元数据与排序）及 `system-shell.tsx`（如需新增图标映射）。
2. `apps/web/src/components/system/group-*.tsx`（双语交互式规范演示舞台）。
3. `scripts/site-meta.ts`（`SYSTEM_TOPIC_SEO` 白名单与描述计数）及 `scripts/__tests__/static-site.test.ts`。
4. 若新增规范级红线，同步更新 `registry/systems/brands/tone/SKILL.md` 与 `DESIGN.md`。

---

## 3. 不可妥协的设计与工程红线

- **语义 `--tone-*` Token 与极性纪律**：业务 UI 中严禁硬编码 `#hex` / `rgb()`，亦不得直接消费原始 `--tone-neutral-*` 色阶。严禁将反色变量 `--tone-ink-on-primary` / `--tone-bevel-primary` 用于非反色彩色背景（`--tone-accent*`、`--tone-danger*`、`--tone-success*`、`--tone-warning*`、`--tone-info*`、`--tone-ai*`），必须配对 `--tone-ink-on-accent` / `--tone-bevel-solid`。
- **严禁 `transition-all` 与抖动布局**：仅过渡显式 CSS 属性且控制在 `<= 250ms`，按钮 Loading 必须锁宽防抖，并严格响应 `prefers-reduced-motion: reduce` 与 `data-tone-motion="instant"`。
- **纯 CSS 玻璃仅用于浮层（仅 3 种原语）**：普通布局面板保持实色暖中性画布，玻璃效果严格限定于 `.tone-glass-bar`、`.tone-glass-floating` 与 `.tone-glass-pill-active`（`.tone-glass-vessel` 已永久退役）。
- **空间页面转场**：锚定持久导航栏（`.tone-vt-persist-header`、`.tone-vt-persist-sidebar`），仅转场主内容区（`.tone-vt-main`）；同级切换 `180ms / 0px`，下钻与返回 `180ms / 120ms / 14px`，同路由筛选与排序保持 `0ms`。
- **双语与无障碍齐备**：通过 `useToneLocale` / `ToneLocaleProvider` 完整支持中英文；输入框回车必须守卫中文输入法 `isComposing`；保留双层 `:focus-visible` 焦点环；移动端触控热区满足 `>= 44×44px` 且在 `390px` 视口下零横向溢出。
- **Clean-room 资产合规**：严禁提交第三方版权商标、受版权保护插画或未经授权的字体二进制文件。

---

## 4. 提交 PR 前的本地校验

```bash
pnpm install
pnpm fmt && pnpm typecheck && pnpm lint
pnpm test
pnpm run build
pnpm run validate:registry -- --strict
pnpm run verify:visual
pnpm run verify:snapshots
```

也可一条命令运行完整本地验收链路（含 Playwright E2E、浅/深色 × 桌面/移动端真浏览器物理渲染门禁与黄金截图回归）：

```bash
pnpm run check:full
```

若属于预期内的视觉改动，请执行 `pnpm run verify:snapshots:update` 更新基线截图并审阅 diff。确保全部校验 0 错误后再提交 PR。
