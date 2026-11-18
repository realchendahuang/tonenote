# ToneNote ｜ 《格调手记》

> **先定调，再编码。** 面向人类设计师与 AI Coding Agent 的全免费开源设计系统、美学风格与 UI/UX 交互手记。  
> **Set the tone before you code.** An open-source collection of design systems, visual styles, and interaction craft built for both humans and AI coding agents.

---

## 为什么做 ToneNote？

在 Vibe Coding 时代（Cursor、Claude Code、v0、Lovable、Bolt、Google Stitch 等），写出一个“能跑的界面”成本几乎为零，但模型默认产出的界面往往存在两大顽疾：

1. **“AI Slop（AI 廉价感）”**：千篇一律的紫蓝渐变、生硬圆角、缺少物理阻尼的机械交互、忽略无障碍与边界状态；
2. **“缝合怪问题”**：市面上的组件库与灵感站各自割裂——`DESIGN.md` 仓库只有规范没有可玩组件，大型组件市场里成千上万的组件风格互相打架，细节灵感站往往只有录屏缺乏防破版代码与系统约束。

**ToneNote（《格调手记》）** 的目标，就是把**设计风格（Styles）+ 设计系统（Design System）+ 组件与 UI/UX 交互（Components & Craft）**放进同一套完全免费、开源、正交解耦的工程架构里：

- **对人类浏览者**：在网页端一键切换全局风格，实时试玩所有组件与微交互（支持 **Before AI 默认态 / After 精修态** 对比与参数调节）；
- **对 AI Coding Agent**：所有组件严格消费统一的语义 Token，可直接导出项目级 `DESIGN.md` / `SKILL.md` / `tokens.css`，并通过 `shadcn` 兼容 Registry 与轻量 MCP Server 一次落进现有代码库。

---

## 核心三层架构（预览）

```text
Style（设计风格预设）  ×  System（语义 Token + AI 规范）  ×  Craft（组件 + UI/UX 交互）
```

1. **Styles（风格预设馆）**：色彩、字体排印、表面材质、圆角阶梯、动效物理性格与反模式清单；
2. **Design System（设计系统底座）**：统一的语义 CSS Variables 与可编译导出的 `DESIGN.md` / `SKILL.md`；
3. **Components & Craft（组件与微交互库）**：只消费语义 Token 的可安装源码、设计决策拆解（何时用 / 何时不用 / 参数表）及防破版改造 Prompt。

---

## 当前仓库结构（规划与资料期）

```text
tonenote/
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   ├── 01-market-research.md          # 市场调研与 20+ 竞品全景拆解
│   ├── 02-brand-and-naming.md         # 品牌定位、中英文命名与账号占坑清单
│   ├── 03-architecture-and-spec.md    # 三层正交架构、交付标准、合规红线与技术栈
│   └── 04-roadmap-and-curation-list.md# MVP 推进路线图与首批 20 个精选条目池
├── specs/
│   ├── token-schema.draft.json        # 统一语义 Token 接口草案
│   └── entry-meta.schema.json         # 单篇手记元数据 Schema 草案
└── registry/
    ├── README.md                      # 收录规范与开源共建指南
    └── items/_template/               # 标准手记条目模板（Content-as-Code）
```

---

## 关联 GitHub 私有仓库（后续推送指引）

本仓库已在本地初始化为 `main` 分支并完成首次资料归档。当你在 GitHub 上新建好私有仓库 `tonenote` 后，在本地执行以下命令即可完成关联与推送：

```bash
git remote add origin https://github.com/<你的用户名或组织>/tonenote.git
git push -u origin main
```

如果本地已安装且登录了 GitHub CLI（`gh`），也可以在仓库目录下直接一条命令建私有库并推送：

```bash
gh repo create tonenote --private --source=. --remote=origin --push
```

---

## License

计划采用 **MIT License** 开源（对外收录他人开源代码时，遵循并在条目元数据中完整保留原仓库作者、链接与原始协议）。
