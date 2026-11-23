# Contributing to ToneNote · 氛围手册

欢迎提交新的品牌设计系统（`brand`）或视觉美学流派（`movement`）！ToneNote 采用 **Content-as-Code & Single Source of Truth** 架构：新增一套完整设计系统只需要在 `registry/brands/<slug>/` 下创建一个自包含目录，无需改动主站路由或首页代码。

## 1. 目录结构（每套 10 个文件）

```text
registry/brands/<slug>/
├── brand.json                  # 符合 specs/brand.schema.json（含 shortTag、tags、iconStrategy、motionSignature、attribution）
├── SKILL.md                    # AI 第一阅读入口（Token 速查表、7 态边界规则、Do/Don't 示例与集成检查表）
├── DESIGN.md                   # 深度设计圣经（色阶、字阶、表面语法、WCAG AA 对比度与 Anti-Slop 红线）
├── tokens.css                  # 严格唯一三字母前缀 --<pfx>-*，同时定义 :root 与 .dark，且至少含 1 个 @keyframes <pfx>-*
├── primitives.tsx              # 自包含原语与双语原语实验室（仅允许导入 react 与 lucide-react）
├── cover.tsx                   # 自包含黑胶封套封面（直接写明 hex 颜色，禁止使用未隔离的 var(--*)）
└── examples/
    ├── landing.tsx             # 营销落地页 / 品牌首页
    ├── workspace.tsx           # 应用主工作台（含筛选与空状态恢复）
    ├── content-or-chat.tsx     # 该风格的招牌核心交互场景
    └── auth-and-settings.tsx   # 登录认证与设置（含表单校验、aria-invalid 与 role="alert"）
```

## 2. Clean-room 与合规红线

- **零原厂商标与字体二进制**：严禁提交原厂 SVG Logo、版权插画或 `.woff2` / `.ttf` / `.otf` 文件；所有字体必须使用 Google Fonts 等开源 Web 字体或系统回退栈，并在 `brand.json` 的 `attribution.fontStrategy` 中如实声明。
- **独立骨架，拒绝换皮**：4 个场景页必须按该品牌或流派的真实信息密度与结构独立编写，支持 `locale?: "zh" | "en"` 双语，且在 `390px` 移动端视口下零横向溢出（`min-w-0`、`overflow-x-hidden`）。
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
