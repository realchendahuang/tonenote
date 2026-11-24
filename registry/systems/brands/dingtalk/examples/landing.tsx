import {
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  FileCheck2,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  DingSparkMark,
  DtApprovalStatus,
  DtButton,
  DtCard,
  DtIcon,
  DtReadReceiptBadge,
  type DtApprovalState,
} from "../primitives";

type PreviewTab = "ai" | "oa" | "ding" | "lowcode";

export default function DingTalkLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const [viewLang, setViewLang] = React.useState<"zh" | "en">(locale);
  const [activeTab, setActiveTab] = React.useState<PreviewTab>("ai");
  const [aiGenerated, setAiGenerated] = React.useState(false);
  const [previewOaState, setPreviewOaState] = React.useState<DtApprovalState>("pending");
  const [previewReadCount, setPreviewReadCount] = React.useState(18);
  const [previewDinged, setPreviewDinged] = React.useState(false);
  const [lowcodeView, setLowcodeView] = React.useState<"procurement" | "inspection">("procurement");

  React.useEffect(() => {
    setViewLang(locale);
  }, [locale]);

  const isZh = viewLang === "zh";

  const tabs: Array<{
    id: PreviewTab;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    zh: string;
    en: string;
  }> = [
    { id: "ai", icon: Sparkles, zh: "AI 助理 · 群聊纪要", en: "AI Assistant · Summary" },
    { id: "oa", icon: FileCheck2, zh: "OA 审批 · 智能核验", en: "OA Approval · Flow" },
    { id: "ding", icon: BellRing, zh: "DING · 必达回执", en: "DING · Read Receipts" },
    { id: "lowcode", icon: Layers, zh: "宜搭 · 低代码搭建", en: "Low-Code · Ops App" },
  ];

  return (
    <div
      className="min-h-full pb-24"
      style={{
        backgroundColor: "var(--dt-bg-canvas)",
        color: "var(--dt-ink)",
        fontFamily: "var(--dt-font-sans)",
      }}
    >
      {/* Top Enterprise Navigation Bar */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--dt-bg-canvas)",
          borderColor: "var(--dt-border)",
        }}
      >
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <DingSparkMark className="h-7 w-7" />
              <span
                className="text-[16px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--dt-font-display)", color: "var(--dt-ink-display)" }}
              >
                {isZh ? "钉钉 DingTalk" : "DingTalk"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-5 text-[13.5px] font-medium md:flex"
              style={{ color: "var(--dt-ink-secondary)" }}
            >
              {[
                { zh: "产品能力", en: "Products" },
                { zh: "AI 助理", en: "AI Assistant" },
                { zh: "行业方案", en: "Solutions" },
                { zh: "安全合规", en: "Security" },
              ].map((item) => (
                <span key={item.en} className="cursor-default">
                  {isZh ? item.zh : item.en}
                </span>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="inline-flex items-center p-0.5 text-[12px]"
              style={{
                borderRadius: "var(--dt-radius-pill)",
                border: "1px solid var(--dt-border)",
                backgroundColor: "var(--dt-bg-surface)",
              }}
            >
              {(["zh", "en"] as const).map((lang) => {
                const selected = viewLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setViewLang(lang)}
                    className="dt-control cursor-pointer px-2.5 py-1 font-medium"
                    style={{
                      borderRadius: "var(--dt-radius-pill)",
                      backgroundColor: selected ? "var(--dt-bg-elevated)" : "transparent",
                      color: selected ? "var(--dt-ink)" : "var(--dt-ink-muted)",
                      boxShadow: selected ? "var(--dt-shadow-card)" : "none",
                    }}
                  >
                    {lang === "zh" ? "中文" : "EN"}
                  </button>
                );
              })}
            </div>

            <DtButton variant="outline" size="sm" pill className="hidden sm:inline-flex">
              {isZh ? "下载客户端" : "Download"}
            </DtButton>
            <DtButton variant="cta" size="sm">
              {isZh ? "免费使用" : "Start Free"}
            </DtButton>
          </div>
        </div>
      </header>

      {/* Hero Section: Bold 600-Weight Pure Black Display + Stark Black Hero Pill CTA */}
      <section className="dt-hero-surface border-b px-4 pt-12 pb-14 sm:px-8 sm:pt-16" style={{ borderColor: "var(--dt-border)" }}>
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-5 inline-flex items-center gap-2 px-3.5 py-1 text-[12.5px] font-medium"
              style={{
                borderRadius: "var(--dt-radius-pill)",
                backgroundColor: "var(--dt-primary-soft)",
                border: "1px solid var(--dt-primary-border)",
                color: "var(--dt-primary-text)",
              }}
            >
              <DtIcon icon={Sparkles} size="xs" />
              <span>
                {isZh
                  ? "钉钉组织级 AI 助理 · 现已原生接入群聊、审批与低代码工作台"
                  : "DingTalk Enterprise AI Assistant · Native to IM, OA Approvals, and Workbench"}
              </span>
            </div>

            <h1
              className="text-[34px] leading-[1.15] font-semibold tracking-[-0.03em] sm:text-[50px]"
              style={{
                fontFamily: "var(--dt-font-display)",
                color: "var(--dt-ink-display)",
              }}
            >
              {isZh
                ? "每一项工作，都配一个会干活的 AI"
                : "An AI teammate built into every workflow"}
            </h1>

            <p
              className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.7] sm:text-[16.5px]"
              style={{ color: "var(--dt-ink-secondary)" }}
            >
              {isZh
                ? "把组织通讯录、DING 必达回执、OA 审批流、考勤人事与低代码应用融在一个清爽高效的工作台里，让决策与执行真正闭环。"
                : "Bring verified org charts, DING read receipts, OA approval timelines, attendance, and low-code apps into one crisp AI-ready workspace."}
            </p>

            {/* Signature Stark Black Pill CTA + DingTalk Blue Soft Pill */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <DtButton variant="cta" size="lg" onClick={() => setActiveTab("ai")}>
                <span>{isZh ? "免费使用钉钉" : "Get DingTalk Free"}</span>
                <DtIcon icon={ArrowRight} size="sm" />
              </DtButton>
              <DtButton variant="soft" size="lg" pill onClick={() => setActiveTab("oa")}>
                <span>{isZh ? "体验 AI 工作台" : "Explore AI Workbench"}</span>
              </DtButton>
            </div>
          </div>

          {/* Interactive DingTalk Blue Workspace Preview Chrome */}
          <div
            className="mt-11 overflow-hidden border"
            style={{
              borderRadius: "var(--dt-radius-xl)",
              backgroundColor: "var(--dt-bg-elevated)",
              borderColor: "var(--dt-border)",
              boxShadow: "var(--dt-shadow-popover)",
            }}
          >
            {/* Workspace Chrome Header Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
              style={{
                backgroundColor: "var(--dt-bg-sidebar)",
                borderColor: "var(--dt-border)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <DingSparkMark className="h-5 w-5" />
                <span className="text-[13px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                  {isZh ? "星海数科 · 企业工作台" : "Xinghai Tech · Enterprise Workbench"}
                </span>
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    borderRadius: "var(--dt-radius-pill)",
                    backgroundColor: "var(--dt-success-soft)",
                    color: "var(--dt-success-ink)",
                  }}
                >
                  <DtIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "已认证组织" : "Verified"}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="dt-control inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium"
                      style={{
                        borderRadius: "var(--dt-radius-pill)",
                        backgroundColor: active ? "var(--dt-primary)" : "var(--dt-bg-elevated)",
                        color: active ? "var(--dt-primary-fg)" : "var(--dt-ink-secondary)",
                        border: `1px solid ${active ? "transparent" : "var(--dt-border)"}`,
                      }}
                    >
                      <DtIcon icon={tab.icon} size="xs" />
                      <span>{isZh ? tab.zh : tab.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Preview Stage */}
            <div className="p-5 sm:p-7">
              {activeTab === "ai" ? (
                <div className="dt-slide-up grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span style={{ color: "var(--dt-primary-text)" }}>
                          <DtIcon icon={MessageSquareText} size="sm" />
                        </span>
                        <span className="text-[14px] font-semibold">
                          {isZh ? "Q4 华东交付作战群（28人）" : "Q4 East Delivery War Room (28)"}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[11.5px]"
                        style={{ color: "var(--dt-ink-muted)" }}
                      >
                        10:24
                      </span>
                    </div>

                    <div
                      className="space-y-2.5 p-4 text-[13.5px] leading-[1.6]"
                      style={{
                        borderRadius: "var(--dt-radius-md)",
                        backgroundColor: "var(--dt-bg-surface)",
                        border: "1px solid var(--dt-border)",
                      }}
                    >
                      <div>
                        <span className="font-semibold" style={{ color: "var(--dt-ink)" }}>
                          {isZh ? "林致远（交付总监）" : "Zhiyuan Lin (Delivery Lead)"}
                        </span>
                        <p className="mt-0.5" style={{ color: "var(--dt-ink-secondary)" }}>
                          {isZh
                            ? "苏州基地 MES 网关周五前必须完成压测验收，陈明远负责接口联调，周宁同步财务采购单。"
                            : "Suzhou MES gateway load test must sign off before Friday. Mingyuan owns API integration; Ning syncs procurement."}
                        </p>
                      </div>
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
                        style={{ borderColor: "var(--dt-border)" }}
                      >
                        <code
                          className="px-2 py-0.5 font-mono text-[12px]"
                          style={{
                            borderRadius: "var(--dt-radius-xs)",
                            backgroundColor: "var(--dt-primary-soft)",
                            color: "var(--dt-primary-text)",
                          }}
                        >
                          {isZh ? "/总结纪要 并拆解待办" : "/summarize and extract tasks"}
                        </code>
                        <DtButton
                          variant="primary"
                          size="sm"
                          onClick={() => setAiGenerated((v) => !v)}
                        >
                          <DtIcon icon={Sparkles} size="xs" />
                          <span>
                            {aiGenerated
                              ? isZh
                                ? "已生成结构化待办"
                                : "Action Items Created"
                              : isZh
                                ? "一键运行 AI 助理"
                                : "Run AI Assistant"}
                          </span>
                        </DtButton>
                      </div>
                    </div>
                  </div>

                  <div
                    className="space-y-3 p-4"
                    style={{
                      borderRadius: "var(--dt-radius-md)",
                      backgroundColor: "var(--dt-bg-ai)",
                      border: "1px solid var(--dt-primary-border)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold"
                        style={{ color: "var(--dt-primary-text)" }}
                      >
                        <DtIcon icon={Sparkles} size="xs" />
                        <span>{isZh ? "AI 助理 · 纪要与待办" : "AI Assistant · Action Plan"}</span>
                      </span>
                      <span
                        className="dt-tabular font-mono text-[11px]"
                        style={{ color: "var(--dt-ink-muted)" }}
                      >
                        {aiGenerated ? (isZh ? "已同步日程" : "Synced") : isZh ? "实时预览" : "Preview"}
                      </span>
                    </div>

                    <ul className="space-y-2 text-[13px]">
                      {[
                        {
                          task: isZh ? "完成苏州基地 MES 网关压测联调" : "Finish Suzhou MES gateway stress test",
                          owner: isZh ? "陈明远" : "Mingyuan Chen",
                          due: isZh ? "周四 18:00" : "Thu 18:00",
                        },
                        {
                          task: isZh ? "提交 Q4 硬件备件采购 OA 审批单" : "Submit Q4 hardware spares OA ticket",
                          owner: isZh ? "周宁" : "Ning Zhou",
                          due: isZh ? "今日 17:30" : "Today 17:30",
                        },
                      ].map((row) => (
                        <li
                          key={row.owner}
                          className="flex items-start justify-between gap-2 p-2.5"
                          style={{
                            borderRadius: "var(--dt-radius-sm)",
                            backgroundColor: "var(--dt-bg-elevated)",
                            border: "1px solid var(--dt-border)",
                          }}
                        >
                          <div className="min-w-0">
                            <div className="font-medium" style={{ color: "var(--dt-ink)" }}>
                              {row.task}
                            </div>
                            <div className="text-[11.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                              {row.owner} · {row.due}
                            </div>
                          </div>
                          <span style={{ color: aiGenerated ? "var(--dt-success-ink)" : "var(--dt-primary-text)" }}>
                            <DtIcon icon={CheckCircle2} size="sm" />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : activeTab === "oa" ? (
                <div className="dt-slide-up flex flex-wrap items-center justify-between gap-5">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[15px] font-semibold">
                        {isZh ? "Q4 华东区云算力扩容采购申请" : "Q4 East Region Compute Procurement"}
                      </span>
                      <DtApprovalStatus status={previewOaState} locale={viewLang} />
                    </div>
                    <p className="text-[13.5px]" style={{ color: "var(--dt-ink-secondary)" }}>
                      {isZh
                        ? "单号 OA-2026-0842 · 预算金额 ¥128,000 · AI 已自动核验预算余额与合同条款，无异常项。"
                        : "Ticket OA-2026-0842 · Amount ¥128,000 · AI verified budget headroom and vendor compliance."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <DtButton
                      variant="primary"
                      size="sm"
                      onClick={() => setPreviewOaState("approved")}
                    >
                      {isZh ? "同意审批" : "Approve"}
                    </DtButton>
                    <DtButton
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewOaState("pending")}
                    >
                      {isZh ? "重置状态" : "Reset"}
                    </DtButton>
                  </div>
                </div>
              ) : activeTab === "ding" ? (
                <div className="dt-slide-up flex flex-wrap items-center justify-between gap-5">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[15px] font-semibold">
                        {isZh
                          ? "【重要】双十一大促核心链路值班表确认"
                          : "[Action] Peak-Traffic On-Call Roster Confirmation"}
                      </span>
                      <DtReadReceiptBadge
                        readCount={previewReadCount}
                        totalCount={20}
                        dinged={previewDinged}
                        locale={viewLang}
                      />
                    </div>
                    <p className="text-[13.5px]" style={{ color: "var(--dt-ink-secondary)" }}>
                      {previewReadCount >= 20
                        ? isZh
                          ? "全员 20 位负责人已完成已读确认，值班清单自动归档。"
                          : "All 20 on-call leads have confirmed receipt."
                        : isZh
                          ? "当前尚有未读成员（张伟、许嘉怡），可一键发起应用内或电话 DING 必达提醒。"
                          : "2 unread recipients remaining — trigger a one-click DING nudge to guarantee visibility."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <DtButton
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setPreviewDinged(true);
                        setPreviewReadCount((c) => (c >= 20 ? 18 : 20));
                      }}
                    >
                      <DtIcon icon={BellRing} size="xs" />
                      <span>
                        {previewReadCount >= 20
                          ? isZh
                            ? "重新演示未读"
                            : "Replay Unread"
                          : isZh
                            ? "一键 DING 未读"
                            : "DING Unread"}
                      </span>
                    </DtButton>
                  </div>
                </div>
              ) : (
                <div className="dt-slide-up space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[15px] font-semibold">
                        {isZh ? "宜搭低代码 · 业务表单秒级生成" : "Low-Code · Instant Ops Applications"}
                      </div>
                      <p className="text-[13px]" style={{ color: "var(--dt-ink-muted)" }}>
                        {isZh
                          ? "拖拽字段并直连组织通讯录与 OA 审批流，业务部门即可自建台账。"
                          : "Bind form schemas straight to org directories and OA workflows with zero boilerplate."}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <DtButton
                        variant={lowcodeView === "procurement" ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setLowcodeView("procurement")}
                      >
                        {isZh ? "采购台账" : "Procurement"}
                      </DtButton>
                      <DtButton
                        variant={lowcodeView === "inspection" ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setLowcodeView("inspection")}
                      >
                        {isZh ? "设备巡检" : "Equipment Check"}
                      </DtButton>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(lowcodeView === "procurement"
                      ? [
                          { k: isZh ? "本月采购单" : "Monthly POs", v: "146" },
                          { k: isZh ? "平均审批耗时" : "Avg Approval", v: "18 min" },
                          { k: isZh ? "供应商合规率" : "Compliance", v: "99.4%" },
                        ]
                      : [
                          { k: isZh ? "今日巡检点位" : "Sites Checked", v: "312 / 320" },
                          { k: isZh ? "异常自动派单" : "Auto Dispatched", v: "4" },
                          { k: isZh ? "闭环修复率" : "Resolution", v: "98.8%" },
                        ]
                    ).map((stat) => (
                      <div
                        key={stat.k}
                        className="p-3.5"
                        style={{
                          borderRadius: "var(--dt-radius-md)",
                          backgroundColor: "var(--dt-bg-surface)",
                          border: "1px solid var(--dt-border)",
                        }}
                      >
                        <div className="text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                          {stat.k}
                        </div>
                        <div
                          className="dt-tabular mt-1 font-mono text-[20px] font-semibold"
                          style={{ color: "var(--dt-ink)" }}
                        >
                          {stat.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Trust Strip & Capability Pillars */}
      <section className="mx-auto max-w-6xl space-y-10 px-4 pt-12 sm:px-8">
        {/* Trust Metrics Strip */}
        <div
          className="dt-tabular grid grid-cols-2 gap-4 p-6 sm:grid-cols-4"
          style={{
            borderRadius: "var(--dt-radius-lg)",
            backgroundColor: "var(--dt-bg-surface)",
            border: "1px solid var(--dt-border)",
          }}
        >
          {[
            { num: "2,500万+", zh: "企业与组织信赖", en: "Organizations" },
            { num: "7亿+", zh: "平台注册用户", en: "Registered Users" },
            { num: "99.99%", zh: "核心消息高可用", en: "Service Uptime" },
            { num: "ISO 27001", zh: "企业级安全合规", en: "Enterprise Security" },
          ].map((m) => (
            <div key={m.num} className="space-y-1">
              <div
                className="font-mono text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]"
                style={{ color: "var(--dt-ink-display)" }}
              >
                {m.num}
              </div>
              <div className="text-[12.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                {isZh ? m.zh : m.en}
              </div>
            </div>
          ))}
        </div>

        {/* Three Enterprise Pillars */}
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Building2,
              zhTitle: "清晰透明的组织架构",
              enTitle: "Verified Org Hierarchy",
              zhBody: "跨分公司、多租户通讯录实时同步，找人无需加好友，部门汇报与权限边界一目了然。",
              enBody: "Multi-tenant enterprise directory synced in real time with crystal-clear reporting lines and permissions.",
            },
            {
              icon: BellRing,
              zhTitle: "DING 必达与 OA 闭环",
              enTitle: "DING & OA Accountability",
              zhBody: "消息已读未读实时统计，审批流嵌入群聊卡片，关键任务从通知到签字全程可追踪。",
              enBody: "Real-time read counters and in-chat OA approvals keep critical decisions moving with zero drop-offs.",
            },
            {
              icon: Users,
              zhTitle: "全员可用的斜杠 AI 助理",
              enTitle: "AI Assistant Everywhere",
              zhBody: "在群聊、文档与审批中输入斜杠指令即可提炼纪要、查制度、建待办，贴合真实业务流。",
              enBody: "Invoke slash commands across chats, docs, and forms to summarize threads, query policy, and launch tasks.",
            },
          ].map((pillar) => (
            <DtCard key={pillar.enTitle} elevated className="space-y-3">
              <div
                className="flex h-10 w-10 items-center justify-center"
                style={{
                  borderRadius: "var(--dt-radius-md)",
                  backgroundColor: "var(--dt-primary-soft)",
                  color: "var(--dt-primary-text)",
                }}
              >
                <DtIcon icon={pillar.icon} size="md" />
              </div>
              <h2 className="text-[15.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                {isZh ? pillar.zhTitle : pillar.enTitle}
              </h2>
              <p className="text-[13.5px] leading-[1.65]" style={{ color: "var(--dt-ink-secondary)" }}>
                {isZh ? pillar.zhBody : pillar.enBody}
              </p>
            </DtCard>
          ))}
        </div>
      </section>
    </div>
  );
}
