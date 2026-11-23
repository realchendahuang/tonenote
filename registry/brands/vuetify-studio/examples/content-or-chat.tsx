import { Bell, BookOpen, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  VeloDeckMark,
  VuetifyButton,
  VuetifyCard,
  VuetifyChip,
  VuetifySnackbar,
  VuetifyTabs,
} from "../primitives";

type ApiTarget = "drawer" | "iterator" | "snackbar";

interface TeamNote {
  id: string;
  author: string;
  role: string;
  time: string;
  body: string;
}

export default function VuetifyContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [apiTab, setApiTab] = React.useState<ApiTarget>("iterator");
  const [snackOpen, setSnackOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [notes, setNotes] = React.useState<TeamNote[]>([
    {
      id: "t1",
      author: "Marcus Lin",
      role: isZh ? "Vue 框架负责人" : "Vue Platform Lead",
      time: "14:05",
      body: isZh
        ? "DataIterator 将卡片网格与表格切换逻辑解耦到同一分页数据源，在桌面与 390px 移动端均无布局溢出。"
        : "DataIterator decouples grid/table rendering over a shared paginated dataset while keeping 390px viewports clean.",
    },
    {
      id: "t2",
      author: "Sora Takahashi",
      role: isZh ? "无障碍工程评审" : "Accessibility Reviewer",
      time: "14:28",
      body: isZh
        ? "反相 Snackbar 在亮暗双模式下均超过 14.5:1 正文对比度，撤销动作键对比度达 8.58:1（亮）/ 6.56:1（暗）。"
        : "Inverted Snackbar exceeds 14.5:1 body contrast in both modes with Undo action contrast at 8.58:1 (L) / 6.56:1 (D).",
    },
  ]);

  const apiDocs: Record<
    ApiTarget,
    {
      tag: string;
      desc: string;
      props: Array<{ name: string; type: string; def: string; note: string }>;
    }
  > = {
    drawer: {
      tag: "v-navigation-drawer",
      desc: isZh
        ? "支持 rail 图标窄轨模式与响应式断点折叠的主应用侧边栏。"
        : "Collapsible primary application navigation sidebar supporting rail mode and responsive breakpoints.",
      props: [
        {
          name: "rail",
          type: "boolean",
          def: "false",
          note: isZh ? "收拢为 60px 图标窄轨" : "Collapses width to 60px icon rail",
        },
        {
          name: "elevation",
          type: "0 | 1 | 2 | 4",
          def: "1",
          note: isZh ? "侧边栏海拔阴影层级" : "Sidebar surface shadow depth",
        },
        {
          name: "color",
          type: "string",
          def: "surface",
          note: isZh ? "应用主题表面令牌" : "Theme surface token binding",
        },
      ],
    },
    iterator: {
      tag: "v-data-iterator",
      desc: isZh
        ? "面向网格卡片与紧凑表格双视图的数据集合迭代器，内置搜索、排序与分页状态。"
        : "Flexible collection presenter supporting Card Grid and Table templates with unified search & pagination.",
      props: [
        {
          name: "items",
          type: "T[]",
          def: "[]",
          note: isZh ? "要渲染的数据集合数组" : "Dataset array bound to iterator",
        },
        {
          name: "items-per-page",
          type: "number",
          def: "6",
          note: isZh ? "单页呈现条目数量" : "Maximum entries rendered per page",
        },
        {
          name: "search",
          type: "string",
          def: "''",
          note: isZh ? "实时过滤关键字" : "Live client-side filter query",
        },
      ],
    },
    snackbar: {
      tag: "v-snackbar",
      desc: isZh
        ? "底部高对比反相瞬时通知条，承载关键变更提示与一键撤销操作。"
        : "Inverted high-contrast bottom toast bar delivering concise mutation confirmations with inline Undo.",
      props: [
        {
          name: "timeout",
          type: "number",
          def: "4000",
          note: isZh ? "自动关闭毫秒数" : "Auto-dismiss interval in ms",
        },
        {
          name: "elevation",
          type: "4 | 8",
          def: "8",
          note: isZh ? "浮层最高海拔层级" : "Floating overlay shadow depth",
        },
        {
          name: "multi-line",
          type: "boolean",
          def: "false",
          note: isZh ? "窄屏多行紧凑排版" : "Multi-line mobile stacking",
        },
      ],
    },
  };

  const doc = apiDocs[apiTab];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `t${prev.length + 1}`,
        author: isZh ? "当前开发者" : "You",
        role: isZh ? "蓝图维护组" : "Blueprint Maintainer",
        time: isZh ? "刚刚" : "Just now",
        body: text,
      },
    ]);
    setDraft("");
    setSnackOpen(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div
          style={{
            backgroundColor: "var(--vtf-bg-card)",
            borderColor: "var(--vtf-border)",
            borderRadius: "var(--vtf-radius-lg)",
            boxShadow: "var(--vtf-elevation-2)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <VeloDeckMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vtf-font-mono)", color: "var(--vtf-primary-ink)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                BLUEPRINT API REFERENCE & TEAM REVIEW
              </div>
              <h1 className="truncate text-lg font-bold tracking-[-0.02em]">
                {isZh ? "Blueprint 组件 API 文档与工程评审流" : "Blueprint API Docs & Team Thread"}
              </h1>
            </div>
          </div>

          <VuetifyTabs
            ariaLabel={isZh ? "API 组件选择" : "Select API component"}
            value={apiTab}
            onChange={setApiTab}
            options={[
              { value: "drawer", label: "Drawer" },
              { value: "iterator", label: "DataIterator" },
              { value: "snackbar", label: "Snackbar" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: API Props Reference */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <VuetifyCard
              elevation={2}
              title={`<${doc.tag} />`}
              subtitle={doc.desc}
              action={
                <VuetifyChip tone="primary">
                  <BookOpen size={11} />
                  <span>API v3.7</span>
                </VuetifyChip>
              }
            >
              <div className="space-y-4 p-4">
                <div
                  style={{
                    borderColor: "var(--vtf-border)",
                    borderRadius: "var(--vtf-radius-md)",
                  }}
                  className="overflow-x-auto border"
                >
                  <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--vtf-bg-muted)",
                          borderColor: "var(--vtf-border)",
                          color: "var(--vtf-ink-muted)",
                          fontFamily: "var(--vtf-font-mono)",
                        }}
                        className="border-b text-[11px] uppercase"
                      >
                        <th className="px-3 py-2 font-semibold">PROP</th>
                        <th className="px-3 py-2 font-semibold">TYPE</th>
                        <th className="px-3 py-2 font-semibold">DEFAULT</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "说明" : "DESCRIPTION"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.props.map((p) => (
                        <tr
                          key={p.name}
                          style={{ borderColor: "var(--vtf-border)" }}
                          className="border-b last:border-b-0"
                        >
                          <td
                            style={{
                              fontFamily: "var(--vtf-font-mono)",
                              color: "var(--vtf-primary-ink)",
                            }}
                            className="px-3 py-2.5 font-bold whitespace-nowrap"
                          >
                            {p.name}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--vtf-font-mono)",
                              color: "var(--vtf-secondary-ink)",
                            }}
                            className="px-3 py-2.5 whitespace-nowrap"
                          >
                            {p.type}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--vtf-font-mono)",
                              color: "var(--vtf-ink-muted)",
                            }}
                            className="px-3 py-2.5 whitespace-nowrap"
                          >
                            {p.def}
                          </td>
                          <td style={{ color: "var(--vtf-ink-secondary)" }} className="px-3 py-2.5">
                            {p.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span style={{ color: "var(--vtf-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "点击右侧按钮立即预览 elevation-8 反相 Snackbar 通知"
                      : "Trigger a live elevation-8 inverted Snackbar toast"}
                  </span>
                  <VuetifyButton variant="secondary" size="sm" onClick={() => setSnackOpen(true)}>
                    <Bell size={13} />
                    <span>{isZh ? "模拟 Snackbar" : "Simulate Snackbar"}</span>
                  </VuetifyButton>
                </div>
              </div>
            </VuetifyCard>

            <VuetifySnackbar
              open={snackOpen}
              message={
                isZh
                  ? `已预览 <${doc.tag} /> 交互反馈（timeout: 4000ms · elevation-8）`
                  : `Simulated <${doc.tag} /> notification (timeout: 4000ms · elevation-8)`
              }
              actionLabel={isZh ? "关闭" : "DISMISS"}
              onAction={() => setSnackOpen(false)}
              onClose={() => setSnackOpen(false)}
            />
          </div>

          {/* Right: Engineering Review Stream */}
          <div className="min-w-0 lg:col-span-5">
            <VuetifyCard
              elevation={2}
              title={isZh ? "框架设计评审动态" : "Framework Design Review"}
              action={
                <VuetifyChip tone="neutral">
                  <MessageSquare size={11} />
                  <span>{notes.length}</span>
                </VuetifyChip>
              }
            >
              <div className="space-y-3 p-4">
                <div className="space-y-2.5">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        backgroundColor: "var(--vtf-bg-subtle)",
                        borderColor: "var(--vtf-border)",
                        borderRadius: "var(--vtf-radius-md)",
                      }}
                      className="space-y-1 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span style={{ color: "var(--vtf-ink)" }} className="text-xs font-bold">
                            {n.author}
                          </span>
                          <span
                            style={{ color: "var(--vtf-ink-muted)" }}
                            className="ml-1.5 text-[11px]"
                          >
                            {n.role}
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--vtf-font-mono)",
                            color: "var(--vtf-ink-muted)",
                          }}
                          className="vtf-tabular text-[10.5px]"
                        >
                          {n.time}
                        </span>
                      </div>
                      <p
                        style={{ color: "var(--vtf-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {n.body}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-2 pt-1">
                  <label
                    htmlFor="vtf-review-note"
                    style={{ color: "var(--vtf-ink)" }}
                    className="block text-xs font-semibold"
                  >
                    {isZh ? "追加框架评审备注" : "Add Framework Review Note"}
                  </label>
                  <textarea
                    id="vtf-review-note"
                    rows={3}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "记录 Blueprint 海拔阴影或 DataIterator 分页优化建议..."
                        : "Note Blueprint elevation or DataIterator feedback..."
                    }
                    style={{
                      backgroundColor: "var(--vtf-bg-card)",
                      borderColor: "var(--vtf-input)",
                      color: "var(--vtf-ink)",
                      borderRadius: "var(--vtf-radius-sm)",
                    }}
                    className="vtf-ctrl vtf-focus w-full resize-none border p-2.5 text-xs"
                  />
                  <div className="flex justify-end">
                    <VuetifyButton
                      type="submit"
                      variant="elevated"
                      size="sm"
                      disabled={!draft.trim()}
                    >
                      <Send size={13} />
                      <span>{isZh ? "发布并提示" : "Post & Notify"}</span>
                    </VuetifyButton>
                  </div>
                </form>
              </div>
            </VuetifyCard>
          </div>
        </div>
      </div>
    </div>
  );
}
