# ToneNote V2 核心架构、Context Pack 规范与工程实现

> 核心原则：**100% 聚焦品牌设计系统，轻工程化、重高质量上下文（Context-first）。网站预览的真实 React + Tailwind 源码，与交付给 AI Coding Agent 的上下文教材 100% 同源。**

---

## 一、 核心架构：Curated Brand Packs × Progressive AI Delivery

ToneNote V2 砍掉了复杂脆弱的 4D 混搭拼装台与侵入式 `shadcn` 文件覆盖引擎，将全部工程收口为极致简洁的四层闭环：

```text
Layer 0 · registry/brands/<slug>/（单一真源目录）
  ├── brand.json         -> 元数据、字体策略、Clean-room 声明、场景清单
  ├── SKILL.md           -> AI 第一入口：渐进式索引（写什么页面读哪个文件）
  ├── DESIGN.md          -> 深度规范圣经（基于官网实测色阶、字阶、材质、红线）
  ├── tokens.css         -> 完整无框架 CSS 变量与核心材质类（:root + .dark）
  ├── primitives.tsx     -> 自包含基础控件与品牌招牌微交互（含 Liquid Glass 等）
  └── examples/*.tsx     -> 4 套按品牌灵魂独立排布的高完成度多场景页面
            │
            ├──► Layer 1 · scripts/build-registry.ts（编译为 packages/core/src/generated/bundle.ts）
            │
            ├──► Layer 2 · Neutral Museum Gallery UI（apps/web/src）
            │      - 中性美术馆外壳，绝不与品牌样式串台
            │      - [data-tn-brand="<slug>"][data-tn-mode="light|dark"] 严格作用域隔离
            │      - 独立全屏路由 /brands/:slug/preview/:scene
            │
            └──► Layer 3 · Cloudflare Workers + Hono 无状态上下文分发（apps/web/worker）
                   - /packs/:slug/SKILL.md     (?cjk=1 可选注入中文排版护栏)
                   - /packs/:slug/DESIGN.md
                   - /packs/:slug/tokens.css
                   - /packs/:slug/primitives.tsx
                   - /packs/:slug/examples/:scene.tsx
                   - /packs/:slug/bundle.zip   (纯 TS 无依赖 STORE ZIP 实时打包)
                   - /api/brands.json & /llms.txt
```

---

## 二、 关键技术决策说明

1. **中性美术馆外壳 + CSS 作用域隔离（`scopeBrandCss`）**：
   - [pack.ts](file:///Users/chendahuang/code/tonenote/packages/core/src/pack.ts) 在浏览器渲染预览时，自动将品牌 `tokens.css` 中的 `:root` 改写为 `[data-tn-brand="<slug>"]`，将 `.dark` 改写为 `[data-tn-brand="<slug>"][data-tn-mode="dark"]`；
   - 网站自身导航、按钮、弹窗与源码浏览器完全采用中性画廊配色，彻底杜绝品牌样式泄露或冲突；而下载/读取 `/packs/:slug/tokens.css` 给 AI 时仍输出原汁原味的 `:root` 与 `.dark`。
2. **渐进式披露上下文（Progressive Context Disclosure）**：
   - 不强迫 Agent 一次性吞下上千行全量代码；Agent 先读 `/packs/:slug/SKILL.md` 获取系统全貌与文件路由表，明确当前任务（落地页 / 工作台 / 对话或文档 / 登录设置）后再精准按需读取 `DESIGN.md`、`tokens.css` 与对应 `examples/*.tsx`。
3. **零外部依赖边缘 ZIP 打包**：
   - [zip.ts](file:///Users/chendahuang/code/tonenote/packages/core/src/zip.ts) 用纯 TypeScript 实现标准 IEEE CRC32 + STORE ZIP 构建器，可在 Cloudflare Workers 边缘节点 0ms 生成 `<brand>.zip` 供用户一键落盘进 `.tonenote/<brand>/`。
4. **按需 CJK 中英文混排增强（`?cjk=1`）**：
   - 默认输出保持英文原貌；开启 CJK 开关后，在 `SKILL.md`、`DESIGN.md` 与 `tokens.css` 尾部自动追加等宽数字（`tabular-nums`）、舒适行高（`1.65–1.75`）、开源中文字体回退栈与标点断行护栏。
