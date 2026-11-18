# ToneNote MVP 推进路线图与首批精选条目池

## 一、 分阶段实施路线图

### Phase 0 · 仓库与规范立项（当前阶段）
- [x] 完成市场调研、20+ 竞品矩阵梳理与差异化定位
- [x] 敲定品牌名 **`ToneNote ｜ 《格调手记》`**
- [x] 初始化仓库、文档体系、Token 草案与条目模板
- [ ] 注册并绑定 GitHub 私有仓库（`tonenote`）与相关域名/npm 占位

### Phase 1 · 跑通三层正交 MVP 骨架
1. 搭建 Next.js + Tailwind CSS v4 官网骨架（极简设计刊物视觉、中英切换、全局 **Style Switcher**）。
2. 完成 **3 套差异明显的首发风格预设（Styles）**：
   - `TN-S01 · Swiss Editorial（瑞士编辑风）`：高对比黑白、锐利 1px 边框、克制字距与无阴影扁平层级；
   - `TN-S02 · Precision Dark（精密暗黑工具风）`：高信息密度、深炭灰表面阶梯、微弱顶边高光与等宽数字；
   - `TN-S03 · Tactile Soft（轻拟物/触感柔光风）`：柔和物理阴影、按压下沉反馈、玻璃半透明层叠。
3. 编写构建脚本：把 `registry/` 自动编译为 `/public/r/*.json`（兼容 `shadcn` CLI）及 `/public/index.json`（供搜索与 MCP 消费），同时支持一键导出选定风格的 **`DESIGN.md` + `tokens.css` + `SKILL.md`**。

### Phase 2 · 打磨首发 15–20 个高辨识度标杆条目
每个条目都做到“可交互试玩 + Before/After 对比 + 量化规则 + 源码 + AI 改造 Prompt”，覆盖组件、微交互与体验模式。

### Phase 3 · 开源发布与 MCP / 社区共建生态
1. 推出轻量级 `tonenote-mcp`（支持 Cursor / Claude Code / Windsurf / Antigravity 直连检索风格与组件）。
2. 为高频条目制作 10–15 秒 Before/After 对比演示动图/短视频，在 GitHub 公开仓库（MIT）并在 X、即刻、小红书、V2EX、Reddit、Hacker News 发布。
3. 开启 **Design Wishlist（设计悬赏单）** GitHub Issues，吸引设计工程师通过 PR 共建。

---

## 二、 首批精选 20 个条目规划池（高信噪比、反 AI Slop 优先）

> 说明：以下条目聚焦“AI 默认写法最容易翻车、改完立刻拉开质感差距”的高频场景。所有非自有开源代码均采用**原创 Clean-room 实现 + 明确致敬溯源**。

### A. 物理质感与基础控件（Components）
1. `TN-001` **Tactile Button（有按压回弹的触感按钮）** —— 五层材质结构、按压下沉 1px、按 label 字号等比缩放（参考传统键帽与工具类产品触感规律）
2. `TN-002` **Unified Auth Input（二合一无感登录框）** —— 合并魔法链接与密码登录的渐进显隐交互（致敬 `detail.design` 收录思路）
3. `TN-003` **Adaptive Surface Glass（自适应背景玻璃材质）** —— 基于底层明暗采样动态切换文字极性与边缘折射层次
4. `TN-004` **Segmented Switch & Spring Tab（带共享布局滑块的切换器）** —— `layoutId` 弹性滑块与焦点态边界
5. `TN-005` **Smart Command Palette（带快捷键浮现的 `⌘K` 面板）** —— 键盘优先导航、分组权重与长按 `⌘` 提示机制

### B. 导航、浮层与空间层级（Overlays & Navigation）
6. `TN-006` **Safe-Triangle Cascade Menu（级联菜单安全三角区与延迟）** —— 防止斜向移动鼠标划出子菜单立刻消失的经典交互几何解法
7. `TN-007` **Overlay Selection Matrix（浮层组件选型矩阵）** —— Dialog / Drawer / Popover / Sheet 的响应式切换与焦点锁定规范
8. `TN-008` **Restrained Toast & Inline Banner（通知与 Toast 的克制层级）** —— 何时用悬浮 Toast、何时用内联状态，及堆叠收起动效
9. `TN-009` **Responsive Wiki / Docs Layout（桌面与移动端双适应文档骨架）** —— 左侧目录、正文阅读宽度控制（`65ch`）与移动端底部抽屉切换

### C. 微交互与动效物理（Micro-Interactions）
10. `TN-010` **Drag-to-Reorder Ripple（拖拽排序自动避让动效）** —— 拖拽时的层级抬升、占位投影与相邻元素自然避让曲线
11. `TN-011` **Card Dismissal Four Ways（卡片删除的四类质感退场）** —— 折叠塌陷、滑出撤回、局部消融与空间连续补位
12. `TN-012` **Scroll-Driven Card Mechanics（滚动驱动卡片交互）** —— 基于滚动进度的粘性叠层、视差与读条反馈
13. `TN-013` **Dead-End Shake & Tactile Error（死胡同微震与内联纠错）** —— 比冷冰冰红字更直觉的物理阻尼拒绝反馈
14. `TN-014` **Easing Curve Decision Lab（按场景选择缓动曲线实验室）** —— 出场、退场、状态切换与弹簧参数对比沙盒

### D. AI 时代高频专用组件 & 排版细节（AI UX & Typography）
15. `TN-015` **Streaming Message & Thinking State（AI 流式输出与思考态气泡）** —— 消除闪烁、平滑滚动锚定（Scroll Anchor）与代码/引用块渲染稳定性
16. `TN-016` **Skeleton-to-Content Continuity（加载态到实体的空间连续性诊断）** —— 骨架屏尺寸防抖与内容就绪后的渐变交接
17. `TN-017` **Table Top Scrollbar & Edge Fade（长表格顶部同步滚动条与边缘渐变）** —— 解决宽表格必须拉到底才能横向拖拽的经典痛点
18. `TN-018` **CJK + Latin Typography Rules（中英文混排间距、字重与智能断行）** —— 兼顾英文等宽数字对齐、中文标点挤压与自动换行不断词的 CSS 规范
19. `TN-019` **Nested & Continuous Corners（嵌套圆角同心公式与连续曲率）** —— 外圆角 = 内圆角 + 内边距（`R_outer = R_inner + padding`）的可视化标尺
20. `TN-020` **Name-Derived & Inline Regex Input（语义化动态占位符与行内正则校验）** —— 根据前序输入推演示例占位符，以及零跳动的行内实时反馈
