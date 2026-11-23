import { CheckCircle2, Code2, MessageSquare, Send, ShieldCheck } from "lucide-react";
import * as React from "react";
import { NaiveButton, NaiveCard, NaiveTag, QingLianMark } from "../primitives";

type OverrideGroup = "primary" | "surfaces" | "semantic";

interface SreNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  body: { zh: string; en: string };
  signedOff?: boolean;
}

const INITIAL_NOTES: SreNote[] = [
  {
    id: "sre-1",
    author: "Shen Wei",
    role: { zh: "平台架构师", en: "Platform Architect" },
    time: "15:10",
    body: {
      zh: "暗色 ConfigProvider 基底锁定 #101014、卡片 #18181C，主薄荷绿 #63E2B7 配 #081C14 深林墨实现 11.03:1 AAA 对比度。",
      en: "Locked Dark ConfigProvider base to #101014 and cards to #18181C; #63E2B7 mint over #081C14 deep ink yields 11.03:1 AAA.",
    },
    signedOff: true,
  },
  {
    id: "sre-2",
    author: "Aoi Sato",
    role: { zh: "亚太 SRE 负责人", en: "APAC SRE Lead" },
    time: "15:28",
    body: {
      zh: "已核验东京与上海集群 NDataTable 在 390px 视口下的细丝边界与横向滚动安全，零内容截断。",
      en: "Verified Tokyo & Shanghai NDataTable hairlines and overflow-x-auto wrappers at 390px with zero clipping.",
    },
    signedOff: true,
  },
];

const OVERRIDE_GROUPS: Record<
  OverrideGroup,
  Array<{ token: string; light: string; dark: string; ratio: string }>
> = {
  primary: [
    { token: "--nve-emerald-bright", light: "#18A058", dark: "#63E2B7", ratio: "Graphic" },
    { token: "--nve-primary", light: "#117D44", dark: "#63E2B7", ratio: "5.20 / 11.03" },
    { token: "--nve-primary-soft", light: "#E8F7EF", dark: "#112720", ratio: "5.97 / 10.58" },
    { token: "--nve-ink-on-primary", light: "#FFFFFF", dark: "#081C14", ratio: "AA / AAA" },
  ],
  surfaces: [
    { token: "--nve-bg-canvas", light: "#F7F8FA", dark: "#101014", ratio: "15.04 / 16.99" },
    { token: "--nve-bg-surface", light: "#FFFFFF", dark: "#18181C", ratio: "15.98 / 15.84" },
    { token: "--nve-bg-elevated", light: "#FFFFFF", dark: "#222227", ratio: "15.98 / 14.17" },
    { token: "--nve-border", light: "#E0E0E6", dark: "#2D2D33", ratio: "1px Hairline" },
  ],
  semantic: [
    { token: "--nve-info-ink", light: "#115CC4", dark: "#70C0E8", ratio: "5.63 / 7.68" },
    { token: "--nve-warning-ink", light: "#945200", dark: "#F2C97D", ratio: "5.64 / 9.69" },
    { token: "--nve-danger-ink", light: "#B51F3E", dark: "#F28B9F", ratio: "5.66 / 6.97" },
    { token: "--nve-radius-sm", light: "3px", dark: "3px", ratio: "Micro-Radius" },
  ],
};

export default function NaiveContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [group, setGroup] = React.useState<OverrideGroup>("primary");
  const [notes, setNotes] = React.useState<SreNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `sre-${Date.now()}`,
        author: isZh ? "当前值守工程师" : "On-Call Engineer",
        role: { zh: "集群运维", en: "Cluster Ops" },
        time: "15:42",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--nve-bg-surface)",
          borderColor: "var(--nve-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QingLianMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-semibold sm:text-base">
                {isZh
                  ? "GlobalThemeOverrides 核验与 SRE 值守日志"
                  : "GlobalThemeOverrides & SRE Log Hub"}
              </h1>
              <p className="text-xs text-[var(--nve-ink-muted)]">
                {isZh
                  ? "实时对照亮暗双极变量、对比度比值与集群变更签发记录"
                  : "Audit Light/Dark theme override tokens alongside bilingual SRE sign-off logs"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NaiveTag tone="success">
              <ShieldCheck size={11} />
              <span>WCAG AA Verified</span>
            </NaiveTag>
            <NaiveTag tone="primary">3px Spec</NaiveTag>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: GlobalThemeOverrides Token Matrix */}
          <NaiveCard className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nve-divider)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Code2 size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <span>
                  {isZh ? "n-config-provider 令牌契约" : "n-config-provider Token Contract"}
                </span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "primary", zh: "翡翠主色", en: "Emerald" },
                    { id: "surfaces", zh: "中性表面", en: "Surfaces" },
                    { id: "semantic", zh: "语义与圆角", en: "Semantic" },
                  ] as const
                ).map((tab) => (
                  <NaiveButton
                    key={tab.id}
                    size="sm"
                    variant={group === tab.id ? "secondary" : "tertiary"}
                    onClick={() => setGroup(tab.id)}
                  >
                    {isZh ? tab.zh : tab.en}
                  </NaiveButton>
                ))}
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--nve-border)",
                borderRadius: "var(--nve-radius-sm)",
              }}
              className="overflow-x-auto border"
            >
              <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--nve-bg-table-head)",
                      borderColor: "var(--nve-border)",
                      color: "var(--nve-ink-muted)",
                    }}
                    className="border-b font-medium"
                  >
                    <th className="px-3 py-2">Token</th>
                    <th className="px-3 py-2">Light</th>
                    <th className="px-3 py-2">Dark</th>
                    <th className="px-3 py-2">{isZh ? "对比度 / 规则" : "Ratio / Spec"}</th>
                  </tr>
                </thead>
                <tbody
                  style={{ fontFamily: "var(--nve-font-mono)" }}
                  className="nve-tabular divide-y divide-[var(--nve-divider)]"
                >
                  {OVERRIDE_GROUPS[group].map((row) => (
                    <tr key={row.token} className="nve-fade-in">
                      <td className="px-3 py-2.5 font-medium text-[var(--nve-primary-ink)]">
                        {row.token}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--nve-ink)]">{row.light}</td>
                      <td className="px-3 py-2.5 text-[var(--nve-ink-secondary)]">{row.dark}</td>
                      <td className="px-3 py-2.5">
                        <NaiveTag tone="primary">{row.ratio}</NaiveTag>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              style={{
                backgroundColor: "var(--nve-bg-subtle)",
                borderColor: "var(--nve-divider)",
                borderRadius: "var(--nve-radius-sm)",
                fontFamily: "var(--nve-font-mono)",
              }}
              className="overflow-x-auto border p-3 text-[11px] leading-relaxed text-[var(--nve-ink-secondary)]"
            >
              <pre>{`const themeOverrides = {\n  common: {\n    primaryColor: "#117d44", // Dark: #63e2b7\n    borderRadius: "3px",\n    cardColor: "#ffffff",    // Dark: #18181c\n  },\n};`}</pre>
            </div>
          </NaiveCard>

          {/* Right: Bilingual SRE Release Log Stream */}
          <NaiveCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--nve-primary-ink)" }} />
                  <span>{isZh ? "变更签发与值守流" : "SRE Release Log"}</span>
                </span>
                <span className="nve-tabular text-xs text-[var(--nve-ink-muted)]">
                  {notes.length} {isZh ? "条日志" : "entries"}
                </span>
              </div>

              <div className="space-y-3">
                {notes.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--nve-bg-subtle)",
                      borderColor: "var(--nve-divider)",
                      borderRadius: "var(--nve-radius-sm)",
                    }}
                    className="nve-fade-in space-y-1.5 border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-[var(--nve-ink)]">
                          {item.author}
                        </span>
                        <span className="text-[11px] text-[var(--nve-ink-muted)]">
                          · {isZh ? item.role.zh : item.role.en}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {item.signedOff ? (
                          <span
                            style={{ color: "var(--nve-success-ink)" }}
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium"
                          >
                            <CheckCircle2 size={11} />
                            <span>{isZh ? "已签发" : "Signed"}</span>
                          </span>
                        ) : null}
                        <span
                          style={{ fontFamily: "var(--nve-font-mono)" }}
                          className="nve-tabular text-[10px] text-[var(--nve-ink-muted)]"
                        >
                          {item.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--nve-ink-secondary)]">
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePost}
              className="space-y-2 border-t border-[var(--nve-divider)] pt-3"
            >
              <label htmlFor="nve-sre-input" className="block text-xs font-medium">
                {isZh ? "登记变更备注" : "Append SRE Entry"}
              </label>
              <div className="flex gap-2">
                <input
                  id="nve-sre-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh ? "输入节点核验或发布说明..." : "Record node check or release sign-off..."
                  }
                  style={{
                    backgroundColor: "var(--nve-bg-surface)",
                    borderColor: "var(--nve-border)",
                    color: "var(--nve-ink)",
                    borderRadius: "var(--nve-radius-sm)",
                  }}
                  className="nve-ctrl nve-focus h-8 min-w-0 flex-1 border px-2.5 text-xs hover:border-[var(--nve-border-focus)]"
                />
                <NaiveButton type="submit" variant="primary" size="md">
                  <Send size={13} />
                  <span>{isZh ? "发布" : "Post"}</span>
                </NaiveButton>
              </div>
            </form>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
