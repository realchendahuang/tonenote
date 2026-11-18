# ToneNote Registry 收录与共建规范

`registry/` 目录采用 **Content-as-Code** 模式管理全站所有设计风格（`styles/`）与设计手记条目（`items/`）。

## 目录结构约定

```text
registry/
├── README.md
├── styles/                    # 风格预设（映射 specs/token-schema.draft.json）
└── items/
    ├── _template/             # 新增手记条目的标准模板（请复制此目录）
    └── 001-tactile-button/    # 具体手记条目（命名：<三位编号>-<slug>）
        ├── meta.json          # 元数据与版权溯源
        ├── component.tsx      # 干净、只用 --tn-* 语义变量的最终实现
        ├── demo.tsx           # 官网沙盒演示（推荐含 Before / After 对比）
        ├── spec.zh.md         # 中文设计拆解与参数表
        ├── spec.en.md         # 英文设计拆解与参数表
        └── prompt.md          # 给 AI Coding Agent 的防破版改造 Prompt
```

## 收录硬性原则

1. **禁止硬编码颜色与固定阴影**：所有 `component.tsx` 必须通过 `var(--tn-*)` 语义 Token 消费主题，确保在任意 ToneNote 风格预设下切换自如。
2. **版权零模糊**：
   - 如代码改编自第三方开源库，仅限 `MIT` / `Apache-2.0` / `BSD-3-Clause` / `ISC`，且必须在 `meta.json` 的 `attribution.sourceRepo` 填全原作者、链接与原协议；
   - 如灵感来自商业网站、闭源产品或设计文章，必须使用纯原创代码进行 Clean-room 重写，并在 `attribution.inspiredBy` 注明出处。
3. **双语与工程约束并重**：每篇手记不仅展示“好看”，还要在 `spec.*.md` 中写清“适用场景 / 反模式 / 参数表”，并在 `prompt.md` 中约束 AI 先检查宿主项目的现有设计系统与无障碍属性。
