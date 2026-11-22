# ToneNote V2 推进路线图与品牌规划池

## 一、 分阶段实施路线图

### Phase 1 · V2 极简重构与首发 3 大标杆品牌上线（当前）
- [x] 收敛产品定位：100% 聚焦品牌设计系统（Brand Design Systems）、砍掉 4D 拼装台与独立 `/craft`、采用「中性美术馆外壳 + 隔离全屏预览 + 渐进式 AI Context Pack」架构
- [x] 通过真实浏览器（`ego-browser`）对 **Apple（官网 + macOS 27 + Apple HIG Materials/Color/Typography）**、**Claude（`claude.com` + `claude.ai/login` + `anthropic.com`）** 与 **Notion（`notion.com` + `notion.com/product/docs` Tatami tokens）** 完成官网实测取样
- [ ] 完成骨架瘦身、`@tonenote/core`（类型、ZIP 打包、CSS 作用域隔离、CJK 注入）与 `scripts/build-registry.ts` / `validate-registry.ts`
- [ ] 打磨首发 3 个顶级品牌完整上下文包（`claude`、`notion`、`apple`）——含深度 `SKILL.md`、`DESIGN.md`、`tokens.css`、`primitives.tsx` 及各自独立精写的 4 套 `examples/*.tsx`
- [ ] 上线全新中性美术馆前端、`/brands/$slug/preview/$scene` 全屏模式、Hono `/packs/*` 路由并通过测试 + `ego-browser` 逐页视觉验收

### Phase 2 · 持续上新经典品牌与完善 Agent 工具链
- 按同一高审美流水线陆续扩充高共识品牌：**Linear**、**Stripe**、**Vercel (Geist)**、**OpenAI**、**DeepSeek**、**Raycast**、**Figma**
- 提供极简单行 CLI（`npx tonenote pull <brand>`）同步至项目 `.tonenote/`
- 视社区需求发布轻量只读 MCP Server（`list_brands` / `get_skill` / `get_design_spec` / `get_example`）

---

## 二、 首发 3 大品牌实测要点总览

| 编号 | Brand Slug | 品牌研究对象 | 核心风格维度与官网实测基准 |
| :--- | :--- | :--- | :--- |
| `TN-BRAND-001` | `claude` | **Claude / Anthropic** | 21 阶暖米灰（`#faf9f5` 纸面 / `#141413` 深炭黑），400 字重 `Newsreader` 人文衬线标题，高反差墨黑主按钮与克制 `#d97757` 陶土点缀，物理弹簧按压（`--btn-spring`） |
| `TN-BRAND-002` | `notion` | **Notion (Tatami System)** | 极净 `#ffffff` + `#f9f9f8` / `#f6f5f4` 暖石分层（暗色 `#191919` / `#202020`），500 字重紧凑无衬线展示，营销 Pill 按钮与工作台 `6px` 微悬停控件（`rgba(55,53,47,0.05)`），8 色柔和高对比 Callout/Tag 谱系 |
| `TN-BRAND-003` | `apple` | **Apple (Liquid Glass HIG)** | 严格复现 Apple HIG `Regular` 与 `Clear` Liquid Glass：双弧光学镜面高光边框、实时指针光泽追踪、SVG 凸透镜折射边缘、Scroll Edge 渐隐遮罩、35% 亮底护目压暗层、按压态瞬变液态玻璃滑块/开关，以及“功能浮层用玻璃 × 内容底层绝不用玻璃”的严格层级律令 |
