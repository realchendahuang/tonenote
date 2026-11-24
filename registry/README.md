# ToneNote Registry 收录与交付规范

`registry/` 采用 **Content-as-Code & Single Source of Truth（单一真源）** 架构，按顶级板块分层组织，当前核心板块为 `registry/systems/`（未来同级可扩展 `components/`、`motion/` 等专栏板块）。

每个包目录既是 ToneNote 展馆实时运行的渲染源码，也是直接打包交付给 AI Coding Agent 的渐进式上下文包（Context Pack）。

## 目录结构约定

```text
registry/
└── systems/
    ├── brands/<slug>/              # 品牌参考（kind="brand", id="TN-BRAND-XXX"）
    └── themes/<slug>/              # 风格主题（kind="theme", id="TN-THEME-XXX", category="style-theme"）
        ├── pack.json               # 元信息、字体策略、溯源/灵感参考与场景清单（符合 specs/system-pack.schema.json）
        ├── SKILL.md                # AI 第一阅读入口：按任务渐进式检索索引 + 防 AI Slop 工作流
        ├── DESIGN.md               # 深度设计圣经：美学哲学、完整色阶、字体层级、材质语法、间距与禁忌清单
        ├── tokens.css              # 无框架依赖完整 CSS 变量、基础材质类与动效定义（含 :root 与 .dark）
        ├── primitives.tsx          # 标志性基础组件与微交互参考实现（自包含 TSX）
        ├── cover.tsx               # 自包含展馆封面组件（不使用未隔离 CSS 变量）
        └── examples/               # 针对该系统独立精写的多场景完整页面（自包含 TSX）
            ├── landing.tsx         # 营销落地页 / 叙事首页
            ├── workspace.tsx       # 应用主工作台 / 列表 / 侧边栏
            ├── content-or-chat.tsx # 招牌核心体验
            └── auth-and-settings.tsx # 登录认证与偏好设置界面
```

## 硬性制作与合规标准

1. **目录 ↔ 类型 ↔ 编号严格一致**：
   - 品牌参考必须位于 `registry/systems/brands/<slug>/`，声明 `kind: "brand"`、`id: "TN-BRAND-XXX"` 及行业领域 `category`；
   - 风格主题必须位于 `registry/systems/themes/<slug>/`，声明 `kind: "theme"`、`id: "TN-THEME-XXX"` 及 `category: "style-theme"`，且在 `THEME_CLUSTER_GROUPS` 中归属明确谱系。
2. **自包含 TSX（Self-contained Examples & Primitives）**：
   - `primitives.tsx` 与 `examples/*.tsx` 严禁引入 ToneNote 宿主应用的内部路径（如 `@/`、`@tonenote/core` 等）；
   - 仅允许依赖 `react`、`lucide-react`、可选 `motion/react` 或同目录 `./primitives`，确保任何 AI Agent 都能直接阅读并改写进任意前端项目；
   - 所有组件通过 CSS 自定义属性与 `.dark` / `[data-tn-mode="dark"]` 响应明暗切换。
3. **非换皮、独立排布布局骨架**：
   - 每个系统的 `examples/*.tsx` 必须根据真实信息密度、导航形态与留白节奏独立构建骨架，禁止不同系统共用同一套 DOM 结构换色。
4. **Clean-room 零商标与字体策略**：
   - 严禁搬运原厂商标 SVG、品牌版权插画或 `.woff2` / `.ttf` / `.otf` 闭源字体文件；
   - `pack.json` 必须完整声明 `attribution.fontStrategy`：开源字体直接使用原版，系统字体允许优先系统栈并配置开源 Web 字体回退，专有字体映射最接近的开源替代字体。
5. **双轨文本严谨**：
   - 面向 AI 的 `SKILL.md` 与 `DESIGN.md` 采用精确英文撰写，附带具体像素/色值/Bezier 参数与可执行的反模式清单；
   - 站内 `pack.json` 元信息与简介提供地道的中英双语。
