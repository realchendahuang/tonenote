# Contributing to ToneNote · 氛围手册

欢迎提交新的**品牌参考（`brand`）**或**风格主题（`theme`）**！ToneNote 采用 **Content-as-Code & Single Source of Truth** 架构：新增一套完整设计系统只需要在对应目录下创建一个自包含包目录，无需改动主站路由代码。

## 1. 目录位置与结构（每套 10 个文件）

- **品牌参考**（真实产品或开源设计系统）：放置于 `registry/systems/brands/<slug>/`，`id` 为 `TN-BRAND-XXX`，`kind: "brand"`，使用对应行业领域 `category`。
- **风格主题**（艺术流派、材质工艺、复古计算等非品牌风格）：放置于 `registry/systems/themes/<slug>/`，`id` 为 `TN-THEME-XXX`，`kind: "theme"`，`category: "style-theme"`，并加入 `apps/web/src/lib/style-discovery.ts` 的 `THEME_CLUSTER_GROUPS`。

```text
registry/systems/{brands|themes}/<slug>/
├── pack.json                   # 符合 specs/system-pack.schema.json（含 shortTag、tags、iconStrategy、motionSignature、attribution）
├── SKILL.md                    # AI 第一阅读入口（Token 速查表、7 态边界规则、Do/Don't 示例与集成检查表）
├── DESIGN.md                   # 深度设计圣经（色阶、字阶、表面语法、WCAG AA 对比度与 Anti-Slop 红线）
├── tokens.css                  # 严格唯一前缀 --<pfx>-*，同时定义 :root 与 .dark，且至少含 1 个 @keyframes <pfx>-*
├── primitives.tsx              # 自包含原语与双语原语实验室（仅允许导入 react 与 lucide-react）
├── cover.tsx                   # 自包含黑胶封套封面（直接写明 hex 颜色，禁止使用未隔离的 var(--*)）
└── examples/
    ├── landing.tsx             # 营销落地页 / 首页
    ├── workspace.tsx           # 应用主工作台（含筛选与空状态恢复）
    ├── content-or-chat.tsx     # 该风格的招牌核心交互场景
    └── auth-and-settings.tsx   # 登录认证与设置（含表单校验、aria-invalid 与 role="alert"）
```

## 2. Clean-room 与合规红线

- **零原厂商标与字体二进制**：严禁提交原厂 SVG Logo、版权插画或 `.woff2` / `.ttf` / `.otf` 文件；所有字体必须使用 Google Fonts 等开源 Web 字体或系统回退栈，并在 `pack.json` 的 `attribution.fontStrategy` 中如实声明。
- **独立骨架，拒绝换皮**：4 个场景页必须按该品牌或风格的真实信息密度与结构独立编写，支持 `locale?: "zh" | "en"` 双语，且在 `390px` 移动端视口下零横向溢出（`min-w-0`、`overflow-x-hidden`）。
- **零变量漂移**：`SKILL.md` 与 `DESIGN.md` 中用反引号引用的每一个 `--<var>` 必须在 `tokens.css` 中有定义。

## 3. 提交前必须通过的全量检查

```bash
pnpm install
pnpm run validate:registry -- --strict
pnpm run check
pnpm run typecheck:tsc
pnpm run build
```

全部 0 错误、0 警告即可发起 PR。
