import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Globe2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Table2,
  Users,
} from "lucide-react";
import * as React from "react";
import { FeishuWingMark, FsAvatar, FsButton, FsIcon, FsTag } from "../primitives";

type ProductPillar = "docs" | "bitable" | "ai";

export default function FeishuLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activePillar, setActivePillar] = React.useState<ProductPillar>("bitable");
  const [trialEmail, setTrialEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const pillars: Array<{
    id: ProductPillar;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    zh: string;
    en: string;
    descZh: string;
    descEn: string;
  }> = [
    {
      id: "bitable",
      icon: Table2,
      zh: "多维表格",
      en: "Bitable",
      descZh: "一份数据即时切换表格、看板与甘特视图，串联跨部门业务系统",
      descEn: "Switch seamlessly across Grid, Kanban, and Gantt on one live operational dataset",
    },
    {
      id: "docs",
      icon: FileText,
      zh: "云文档",
      en: "Docs",
      descZh: "支持斜杠命令插入业务块、实时多人协作与精准行内划词批注",
      descEn: "Slash-command structured blocks, real-time co-authoring, and anchored inline comments",
    },
    {
      id: "ai",
      icon: Sparkles,
      zh: "飞书智能伙伴",
      en: "Feishu AI",
      descZh: "深嵌聊天、文档与会议妙记，自动提炼纪要结论并一键回写任务表",
      descEn: "Embedded inside chats, docs, and minutes to extract decisions and update tracking rows",
    },
  ];

  const handleTrial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fs-hero-backdrop min-h-full pb-24"
      style={{
        color: "var(--fs-ink)",
        fontFamily: "var(--fs-font-sans)",
      }}
    >
      {/* Top Enterprise Navigation Bar */}
      <header
        className="border-b"
        style={{
          borderColor: "var(--fs-border)",
          backgroundColor: "var(--fs-bg-elevated)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FeishuWingMark className="h-6 w-6" />
              <span className="text-[16px] font-semibold tracking-[-0.02em]">
                {isZh ? "飞书" : "Lark"}
              </span>
            </div>
            <nav className="hidden items-center gap-5 text-[13.5px] font-medium md:flex">
              {[
                { zh: "产品功能", en: "Product" },
                { zh: "多维表格", en: "Bitable" },
                { zh: "飞书 AI", en: "Feishu AI" },
                { zh: "客户案例", en: "Customers" },
                { zh: "价格方案", en: "Pricing" },
              ].map((nav) => (
                <span
                  key={nav.en}
                  className="cursor-pointer transition-opacity hover:opacity-75"
                  style={{ color: "var(--fs-ink-secondary)" }}
                >
                  {isZh ? nav.zh : nav.en}
                </span>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <FsButton variant="ghost" size="sm">
              {isZh ? "登录" : "Sign In"}
            </FsButton>
            <FsButton variant="outline" size="sm">
              {isZh ? "预约演示" : "Book Demo"}
            </FsButton>
            <FsButton variant="primary" size="sm">
              {isZh ? "免费试用" : "Get Started"}
            </FsButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-12 sm:px-6 sm:pt-16">
        <section className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="inline-flex items-center gap-2">
            <FsTag tone="blue" dot>
              {isZh ? "飞书智能伙伴全面升级" : "Feishu AI Workspace Suite"}
            </FsTag>
            <FsTag tone="mint">
              {isZh ? "一站式协作与业务平台" : "All-in-One Collaboration"}
            </FsTag>
          </div>

          <h1
            className="text-[34px] leading-[1.18] font-bold tracking-[-0.025em] sm:text-[46px]"
            style={{ fontFamily: "var(--fs-font-display)", color: "var(--fs-ink)" }}
          >
            {isZh ? (
              <>
                先进团队，
                <span style={{ color: "var(--fs-primary-text)" }}>先用飞书</span>
              </>
            ) : (
              <>
                One unified workspace for{" "}
                <span style={{ color: "var(--fs-primary-text)" }}>high-velocity teams</span>
              </>
            )}
          </h1>

          <p
            className="mx-auto max-w-2xl text-[15px] leading-[1.7] sm:text-[16px]"
            style={{ color: "var(--fs-ink-secondary)" }}
          >
            {isZh
              ? "将即时消息、云文档、多维表格、视频会议与飞书智能伙伴深度融合，让每一次讨论直达决策，让每一条业务数据自动流转。"
              : "Unite Messenger, Docs, Multidimensional Bitable, Meetings, and Feishu AI in a crisp workspace engineered for structured execution."}
          </p>

          {/* Clean Enterprise Email Trial Bar */}
          <form
            onSubmit={handleTrial}
            className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              value={trialEmail}
              onChange={(e) => {
                setTrialEmail(e.target.value);
                setSubmitted(false);
              }}
              placeholder={isZh ? "输入企业邮箱，立即开启组织体验" : "Enter work email to start free"}
              className="fs-field-ring h-10 min-w-0 flex-1 px-3.5 text-[13.5px] focus:outline-none"
              style={{
                borderRadius: "var(--fs-radius-sm)",
                backgroundColor: "var(--fs-bg-elevated)",
                border: "1px solid var(--fs-border)",
                color: "var(--fs-ink)",
              }}
            />
            <FsButton type="submit" variant="primary" size="lg" className="shrink-0">
              <span>{isZh ? "免费体验" : "Start Free"}</span>
              <FsIcon icon={ArrowRight} size="sm" />
            </FsButton>
          </form>

          {submitted ? (
            <div
              className="fs-panel-in mx-auto inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] font-medium"
              style={{
                borderRadius: "var(--fs-radius-sm)",
                backgroundColor: "var(--fs-success-soft)",
                color: "var(--fs-success-ink)",
              }}
            >
              <FsIcon icon={CheckCircle2} size="xs" />
              <span>
                {isZh
                  ? `体验邀请已发送至 ${trialEmail}，可直接通过飞书扫码加入演示空间`
                  : `Workspace invite sent to ${trialEmail}. Scan with Lark to enter demo org.`}
              </span>
            </div>
          ) : null}
        </section>

        {/* Interactive Workspace Preview Canvas */}
        <section className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            {pillars.map((item) => {
              const active = item.id === activePillar;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePillar(item.id)}
                  className="fs-control cursor-pointer p-4 text-left focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--fs-radius-md)",
                    backgroundColor: active ? "var(--fs-bg-elevated)" : "var(--fs-bg-surface)",
                    border: `1px solid ${active ? "var(--fs-primary)" : "var(--fs-border)"}`,
                    boxShadow: active ? "var(--fs-shadow-card)" : "none",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center"
                      style={{
                        borderRadius: "var(--fs-radius-sm)",
                        backgroundColor: active ? "var(--fs-primary-soft)" : "var(--fs-bg-subtle)",
                        color: active ? "var(--fs-primary-text)" : "var(--fs-ink-secondary)",
                      }}
                    >
                      <FsIcon icon={item.icon} size="sm" />
                    </span>
                    <span className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
                      {isZh ? item.zh : item.en}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[12.5px] leading-[1.55]"
                    style={{ color: "var(--fs-ink-muted)" }}
                  >
                    {isZh ? item.descZh : item.descEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Crisp Framed Live Product Stage */}
          <div
            className="overflow-hidden border"
            style={{
              borderRadius: "var(--fs-radius-lg)",
              borderColor: "var(--fs-border)",
              backgroundColor: "var(--fs-bg-elevated)",
              boxShadow: "var(--fs-shadow-card)",
            }}
          >
            {/* Window Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5"
              style={{
                borderColor: "var(--fs-border)",
                backgroundColor: "var(--fs-bg-sidebar)",
              }}
            >
              <div className="flex items-center gap-2 text-[12.5px] font-medium">
                <FeishuWingMark className="h-4 w-4" />
                <span>
                  {activePillar === "bitable"
                    ? isZh
                      ? "Q4 全球化发布排期 · 多维表格"
                      : "Q4 Global Release Tracker · Bitable"
                    : activePillar === "docs"
                      ? isZh
                        ? "跨境支付架构评审文档 · 云文档"
                        : "Cross-Border Architecture RFC · Docs"
                      : isZh
                        ? "项目协同群 · 飞书智能伙伴总结"
                        : "Launch Channel · Feishu AI Digest"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  <FsAvatar initials="林" tone="blue" size="sm" online />
                  <FsAvatar initials="陈" tone="mint" size="sm" online />
                  <FsAvatar initials="苏" tone="purple" size="sm" />
                </div>
                <FsTag tone="success">{isZh ? "实时云端同步" : "Synced"}</FsTag>
              </div>
            </div>

            {/* Stage Body */}
            <div className="fs-panel-in p-5" key={activePillar}>
              {activePillar === "bitable" ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr
                        className="border-b text-[12px]"
                        style={{
                          borderColor: "var(--fs-border)",
                          backgroundColor: "var(--fs-bg-surface)",
                          color: "var(--fs-ink-muted)",
                        }}
                      >
                        <th className="px-3 py-2 font-medium">{isZh ? "交付事项" : "Deliverable"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "负责人" : "Owner"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "当前阶段" : "Stage"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "目标上线" : "Target Date"}</th>
                        <th className="px-3 py-2 font-medium">{isZh ? "自动化通知" : "Workflow"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: "var(--fs-border-subtle)" }}>
                      {[
                        {
                          titleZh: "多区域单点登录目录同步",
                          titleEn: "Multi-Region SSO Directory Sync",
                          owner: "林知行",
                          initials: "林",
                          tone: "blue" as const,
                          statusTone: "success" as const,
                          statusZh: "已上线",
                          statusEn: "Shipped",
                          date: "2026-11-18",
                          autoZh: "已通知研发大群",
                          autoEn: "Notified Eng",
                        },
                        {
                          titleZh: "多维表格 AI 字段自动归类",
                          titleEn: "Bitable AI Auto-Classification Field",
                          owner: "陈书瑶",
                          initials: "陈",
                          tone: "mint" as const,
                          statusTone: "blue" as const,
                          statusZh: "灰度验证",
                          statusEn: "Canary",
                          date: "2026-11-26",
                          autoZh: "每日 18:00 汇总",
                          autoEn: "Daily 18:00 digest",
                        },
                        {
                          titleZh: "外部协作空间细粒度水印",
                          titleEn: "External Space Granular Watermark",
                          owner: "苏远",
                          initials: "苏",
                          tone: "purple" as const,
                          statusTone: "warning" as const,
                          statusZh: "安全评审",
                          statusEn: "Sec Review",
                          date: "2026-12-03",
                          autoZh: "超期自动 @ 审批人",
                          autoEn: "Auto-ping reviewer",
                        },
                      ].map((row) => (
                        <tr key={row.titleEn}>
                          <td className="px-3 py-2.5 font-medium" style={{ color: "var(--fs-ink)" }}>
                            {isZh ? row.titleZh : row.titleEn}
                          </td>
                          <td className="px-3 py-2.5">
                            <span className="inline-flex items-center gap-1.5">
                              <FsAvatar initials={row.initials} tone={row.tone} size="sm" />
                              <span style={{ color: "var(--fs-ink-secondary)" }}>{row.owner}</span>
                            </span>
                          </td>
                          <td className="px-3 py-2.5">
                            <FsTag tone={row.statusTone} dot>
                              {isZh ? row.statusZh : row.statusEn}
                            </FsTag>
                          </td>
                          <td
                            className="fs-tabular px-3 py-2.5 font-mono text-[12px]"
                            style={{ color: "var(--fs-ink-muted)" }}
                          >
                            {row.date}
                          </td>
                          <td className="px-3 py-2.5">
                            <FsTag tone="purple">{isZh ? row.autoZh : row.autoEn}</FsTag>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : activePillar === "docs" ? (
                <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
                  <div className="space-y-3">
                    <h3 className="text-[18px] font-semibold" style={{ color: "var(--fs-ink)" }}>
                      {isZh ? "Q4 核心业务网关灰度方案" : "Q4 Core Gateway Canary Rollout"}
                    </h3>
                    <p
                      className="text-[14px] leading-[1.75]"
                      style={{ color: "var(--fs-ink-secondary)" }}
                    >
                      {isZh ? "本次网关改造采用按租户分片放量，首日仅切入 5% 内部测试租户，确认 " : "Gateway rollout shards traffic by tenant, starting at 5% internal tenants and verifying "}
                      <span
                        className="px-1 py-0.5 font-medium"
                        style={{
                          backgroundColor: "var(--fs-comment-highlight)",
                          borderBottom: "2px solid var(--fs-comment-border)",
                          borderRadius: "var(--fs-radius-xs)",
                          color: "var(--fs-ink)",
                        }}
                      >
                        {isZh ? "P99 回源延迟稳定低于 85ms 且错误率低于 0.01%" : "P99 upstream latency below 85ms and error rate < 0.01%"}
                      </span>
                      {isZh ? " 后，自动触发飞书审批流推进下一批次。" : " before automatically advancing the next batch."}
                    </p>
                    <div
                      className="flex flex-wrap items-center gap-2 p-2.5 text-[12px]"
                      style={{
                        backgroundColor: "var(--fs-bg-surface)",
                        border: "1px solid var(--fs-border)",
                        borderRadius: "var(--fs-radius-sm)",
                        color: "var(--fs-ink-muted)",
                      }}
                    >
                      <span className="font-mono">/</span>
                      <span>
                        {isZh
                          ? "输入斜杠插入多维表格、流程图、代码块或关联审批单"
                          : "Type slash to insert Bitable views, diagrams, code blocks, or approval cards"}
                      </span>
                    </div>
                  </div>
                  <div
                    className="space-y-2.5 p-3.5"
                    style={{
                      backgroundColor: "var(--fs-bg-surface)",
                      border: "1px solid var(--fs-border)",
                      borderRadius: "var(--fs-radius-md)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium" style={{ color: "var(--fs-ink)" }}>
                        {isZh ? "行内批注 · 2 条回复" : "Inline Comment · 2 replies"}
                      </span>
                      <FsTag tone="warning">{isZh ? "待确认" : "Open"}</FsTag>
                    </div>
                    <p className="text-[12.5px] leading-[1.55]" style={{ color: "var(--fs-ink-secondary)" }}>
                      {isZh
                        ? "陈书瑶：建议同步把告警阈值写入多维表格发布检查清单，避免人工漏看。"
                        : "Shuyao: Link the alert threshold directly to the Bitable release checklist."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className="space-y-3 p-4"
                    style={{
                      backgroundColor: "var(--fs-ai-soft)",
                      border: "1px solid var(--fs-ai-border)",
                      borderRadius: "var(--fs-radius-md)",
                    }}
                  >
                    <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: "var(--fs-primary-text)" }}>
                      <FsIcon icon={Sparkles} size="sm" />
                      <span>{isZh ? "飞书智能伙伴 · 群聊核心结论" : "Feishu AI · Thread Decisions"}</span>
                    </div>
                    <ul className="space-y-2 text-[13px] leading-[1.6]" style={{ color: "var(--fs-ink)" }}>
                      <li>
                        {isZh
                          ? "1. 确定周五 14:00 启动欧洲区多维表格模板上线，法务已完成合规复核。"
                          : "1. EU Bitable templates launch Friday 14:00; Legal sign-off complete."}
                      </li>
                      <li>
                        {isZh
                          ? "2. 客户端增量包体积已压缩 24%，iOS 与 macOS 同步推送。"
                          : "2. Client delta update reduced by 24% across iOS and macOS."}
                      </li>
                    </ul>
                  </div>
                  <div
                    className="space-y-2.5 p-4"
                    style={{
                      backgroundColor: "var(--fs-bg-surface)",
                      border: "1px solid var(--fs-border)",
                      borderRadius: "var(--fs-radius-md)",
                    }}
                  >
                    <div className="text-[12.5px] font-medium" style={{ color: "var(--fs-ink-muted)" }}>
                      {isZh ? "已自动关联的下一步行动" : "Auto-Linked Next Actions"}
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span>{isZh ? "更新对外帮助中心双语截图" : "Update bilingual Help Center shots"}</span>
                      <FsTag tone="blue">@苏远</FsTag>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span>{isZh ? "开启企管后台 SSO 灰度白名单" : "Enable Admin SSO allowlist"}</span>
                      <FsTag tone="mint">@林知行</FsTag>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Enterprise Capabilities Strip */}
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: MessageSquare,
              metric: "3.2x",
              zh: "跨部门异步协同提速",
              en: "Faster cross-team decisions",
              subZh: "文档即会议、话题可沉淀，减少无效拉齐会",
              subEn: "Docs replace status meetings with searchable context",
            },
            {
              icon: ShieldCheck,
              metric: "ISO 27001",
              zh: "金融级安全与权限隔离",
              en: "Enterprise security & governance",
              subZh: "支持细粒度文档水印、DLP 审计与 SAML 2.0 SSO",
              subEn: "Granular watermarks, DLP audit trails, and SAML 2.0 SSO",
            },
            {
              icon: Globe2,
              metric: "100+",
              zh: "多语言实时翻译无障碍协作",
              en: "Real-time multilingual translation",
              subZh: "消息、文档与会议字幕自动互译，助力全球化团队",
              subEn: "Live translation across Messenger, Docs, and captions",
            },
          ].map((stat) => (
            <div
              key={stat.metric}
              className="space-y-2 p-4.5"
              style={{
                borderRadius: "var(--fs-radius-md)",
                backgroundColor: "var(--fs-bg-elevated)",
                border: "1px solid var(--fs-border)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="fs-tabular font-mono text-[20px] font-semibold"
                  style={{ color: "var(--fs-primary-text)" }}
                >
                  {stat.metric}
                </span>
                <span
                  className="inline-flex h-7 w-7 items-center justify-center"
                  style={{
                    borderRadius: "var(--fs-radius-sm)",
                    backgroundColor: "var(--fs-bg-surface)",
                    color: "var(--fs-ink-secondary)",
                  }}
                >
                  <FsIcon icon={stat.icon} size="sm" />
                </span>
              </div>
              <div className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
                {isZh ? stat.zh : stat.en}
              </div>
              <p className="text-[12.5px] leading-[1.55]" style={{ color: "var(--fs-ink-muted)" }}>
                {isZh ? stat.subZh : stat.subEn}
              </p>
            </div>
          ))}
        </section>

        {/* Quiet Footer Strip */}
        <footer
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-[12.5px]"
          style={{ borderColor: "var(--fs-border)", color: "var(--fs-ink-muted)" }}
        >
          <div className="flex items-center gap-2">
            <FsIcon icon={Users} size="xs" />
            <span>
              {isZh
                ? "新能源、消费电子、互联网与生物医药先进组织的共同选择"
                : "Trusted by high-velocity engineering, hardware, and global product organizations"}
            </span>
          </div>
          <span className="font-mono text-[11.5px]">Feishu / Lark · Universe Design</span>
        </footer>
      </main>
    </div>
  );
}
