# 贡献指南 — Tone UI (`tonenote`)

[English](./CONTRIBUTING.md) · **简体中文**

欢迎参与完善 **Tone UI (`TN-BRAND-111`, v12.0)** —— 基于 `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`（零 Radix UI、零 WebGL2 DOM 快照）的 MIT 开源单一真源品牌设计系统。

---

## 1. 仓库结构与单一真源边界

Tone UI 采用 **模块化源码真源 + 确定性 Registry 生成** 架构：

```text
registry/systems/brands/tone/
├── modules/                    # ✅ 组件、Token、动效、玻璃与垂直套件唯一源码真源
│   ├── ui/*.tsx                #    L1 原子原语（button、dialog、select、page-transition 等）
│   ├── glass.tsx               #    L2 纯 CSS 精工浮层玻璃
│   ├── fluid.tsx / shells.tsx  #    L2 流体交互与响应式工作台壳层
│   ├── mobile.tsx              #    L2 移动端触控导航与手势
│   ├── ai.tsx / ai-stream.tsx  #    L3 AI 工作台与流式输出组件
│   ├── charts.tsx / data-grid.tsx / editorial.tsx / patterns.tsx
│   ├── blocks.tsx              #    L4 生产级页面区块模板
│   ├── portal.tsx / format.ts / icons.tsx / motion-tokens.ts
├── tokens.css                  # ✅ 三层 --tone-* 语义令牌、三档密度、断点与空间转场规则
├── SKILL.md & DESIGN.md        # ✅ 不变设计宪法与 RFC 2119 红线规范
├── pack.json                   # ✅ 品牌设计系统清单元数据
├── primitives.tsx              # ⚠️ 由 `pnpm run build:registry` 自动生成（严禁手改）
└── extensions.tsx              # ⚠️ 由 `pnpm run build:registry` 自动生成（严禁手改）

apps/web/
├── src/components/docs/        # 交互式组件目录、轻量元数据索引与实时预览
├── src/components/system/      # 5 大分组、39 项单主题设计系统交互规范（/system/$topic）
├── worker/routes/              # Cloudflare Worker API、shadcn v3 Registry、MCP 与 SEO/Sitemap
└── public/_r/ & _packs/        # ⚠️ 自动生成的 Registry 与交付包产物（严禁手改）
```

> 严禁直接手改 `primitives.tsx`、`extensions.tsx`、`apps/web/public/_r/tone/*` 或 `apps/web/public/_packs/*`。请始终在 `registry/systems/brands/tone/modules/` 中修改源码，再执行 `pnpm run build:registry` 确定性重新生成。

---

## 2. 同步修改检查清单

### 新增或修改 Tone UI 组件

1. 在 `registry/systems/brands/tone/modules/ui/<name>.tsx`（或对应 L2–L4 分片模块）中实现或修改组件，并在 `scripts/tone-bundler.ts` 注册。
2. 在 `apps/web/src/components/docs/catalog/*-entries.tsx` 同步补充中英文双语交互演示、缩略图、示例代码与 Props 说明，并保持 `apps/web/src/components/docs/catalog-index.ts` 同步。
3. 在 `apps/web/src/__tests__/tone-components.test.tsx` 补充渲染、无障碍与交互断言。
4. 运行 `pnpm run build:registry && pnpm run validate:registry -- --strict`，确保 `/r/tone/<name>.json`、`/r/tone/docs/<name>.md`、`/r/tone/llms.txt` 与 `manifest.json` 100% 同步通过校验。
5. 仅在核心架构规则或红线变化时才更新 `registry/systems/brands/tone/SKILL.md` 与 `DESIGN.md`（切勿在 `SKILL.md` 中手工罗列组件清单）。

### 新增或修改 `/system/$topic` 设计系统规范页

以下四处必须同步更新，遗漏 `seo.ts` 会导致线上 Cloudflare Worker 返回 **HTTP 404**：

1. `apps/web/src/components/system/system-topics.ts`（主题元数据与排序）及 `system-shell.tsx`（如需新增图标映射）。
2. `apps/web/src/components/system/group-*.tsx`（双语交互式规范演示舞台）。
3. `apps/web/worker/routes/seo.ts`（`SYSTEM_TOPIC_SEO` 白名单与描述计数）及 `apps/web/worker/index.test.ts`。
4. 若新增规范级红线，同步更新 `registry/systems/brands/tone/SKILL.md` 与 `DESIGN.md`。

---

## 3. 不可妥协的设计与工程红线

- **仅使用语义 `--tone-*` Token**：业务 UI 中严禁硬编码 `#hex` / `rgb()`，亦不得直接消费原始 `--tone-neutral-*` 色阶。
- **严禁 `transition-all` 与抖动布局**：仅过渡显式 CSS 属性，按钮 Loading 必须锁宽防抖，并严格响应 `prefers-reduced-motion: reduce` 与 `data-tone-motion="instant"`。
- **纯 CSS 玻璃仅用于浮层**：普通布局面板保持实色暖中性画布，`ToneGlass` 严格限定于顶栏、弹层、命令面板等悬浮层。
- **空间页面转场**：锚定持久导航栏（`.tone-vt-persist-header`、`.tone-vt-persist-sidebar`），仅转场主内容区（`.tone-vt-main`）；同级切换 `180ms / 0px`，下钻与返回 `180ms / 120ms / 14px`，同路由筛选与排序保持 `0ms`。
- **双语与无障碍齐备**：通过 `useToneLocale` / `ToneLocaleProvider` 完整支持中英文；输入框回车必须守卫中文输入法 `isComposing`；保留双层 `:focus-visible` 焦点环；移动端触控热区满足 `>= 44×44px` 且在 `390px` 视口下零横向溢出。
- **Clean-room 资产合规**：严禁提交第三方版权商标、受版权保护插画或未经授权的字体二进制文件。

---

## 4. 提交 PR 前的本地校验

```bash
pnpm install
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm fmt && pnpm typecheck && pnpm lint
pnpm vitest run apps/web/src/__tests__/tone-components.test.tsx apps/web/worker/index.test.ts
pnpm run build
```

可选：执行桌面（`1440px`）与移动端（`390px`）渲染冒烟验证：

```bash
node scripts/smoke-preview.mjs
```

确保所有校验 0 错误、0 警告即可发起 PR。
