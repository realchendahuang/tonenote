import { CheckSquare, Mail, PhoneCall, Send } from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsObjectBadge,
  SummitLineMark,
} from "../primitives";

type ActivityType = "call" | "email" | "task";

interface ActivityEntry {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  time: string;
  done: boolean;
}

export default function LightningContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<ActivityType>("call");
  const [subject, setSubject] = React.useState("");
  const [entries, setEntries] = React.useState<ActivityEntry[]>([
    {
      id: "a1",
      type: "call",
      title: isZh ? "安全合规架构复核通话" : "Security Compliance Architecture Call",
      detail: isZh
        ? "与 Northstar IT Security Lead 确认 SOC2 审计附件与单点登录要求。"
        : "Reviewed SOC2 attestation packet and SAML SSO scope with IT Security Lead.",
      time: "14:20",
      done: true,
    },
    {
      id: "a2",
      type: "email",
      title: isZh ? "发送 FY27 多区域报价单 v3" : "Sent FY27 Multi-Region Quote v3",
      detail: isZh
        ? "附带 3 年期席位阶梯折扣与分阶段上线里程碑。"
        : "Included 3-year tiered seat discount and phased rollout milestones.",
      time: "11:05",
      done: true,
    },
    {
      id: "a3",
      type: "task",
      title: isZh ? "法务主服务协议 (MSA) 红线终审" : "Legal MSA Redline Sign-Off",
      detail: isZh
        ? "等待法务团队反馈第 8.2 条数据驻留补充条款。"
        : "Awaiting legal sign-off on Clause 8.2 regional data residency addendum.",
      time: isZh ? "明日截止" : "Due Tomorrow",
      done: false,
    },
  ]);

  const addActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setEntries((prev) => [
      {
        id: `a-${Date.now()}`,
        type: tab,
        title: subject.trim(),
        detail: isZh
          ? "由销售代表通过客户活动时间线实时记录。"
          : "Logged live via Account Activity Timeline.",
        time: isZh ? "刚刚" : "Just now",
        done: tab !== "task",
      },
      ...prev,
    ]);
    setSubject("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      <header
        style={{
          backgroundColor: "var(--lds-bg-sky)",
          borderBottom: "1px solid var(--lds-border)",
          color: "var(--lds-brand-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-bold sm:px-6"
      >
        <div className="flex items-center gap-2">
          <SummitLineMark className="h-6 w-6" />
          <span>
            {isZh
              ? "客户活动时间线 · Northstar Global Freight"
              : "Account Activity Timeline · Northstar"}
          </span>
        </div>
        <LdsBadge tone="brand">
          {entries.length} {isZh ? "条活动" : "Activities"}
        </LdsBadge>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Composer + Vertical Activity Timeline */}
        <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--lds-border-subtle)] pb-3">
            {(
              [
                { id: "call", icon: PhoneCall, label: isZh ? "记录通话" : "Log a Call" },
                { id: "email", icon: Mail, label: isZh ? "发送邮件" : "Email" },
                { id: "task", icon: CheckSquare, label: isZh ? "新建任务" : "New Task" },
              ] as const
            ).map((t) => (
              <LdsButton
                key={t.id}
                variant={tab === t.id ? "brand" : "neutral"}
                size="sm"
                onClick={() => setTab(t.id)}
              >
                <LdsIcon icon={t.icon} size="xs" />
                <span>{t.label}</span>
              </LdsButton>
            ))}
          </div>

          <form onSubmit={addActivity} className="flex flex-wrap items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--lds-surface)",
                border: "1px solid var(--lds-border)",
                borderRadius: "var(--lds-radius-xs)",
              }}
              className="lds-input-shell min-w-0 flex-1 px-3 py-1.5"
            >
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  isZh
                    ? "输入活动主题（如：确认 Q4 续约合同签署日）…"
                    : "Enter activity subject (e.g. Confirm Q4 contract signing)…"
                }
                style={{ color: "var(--lds-ink)" }}
                className="w-full bg-transparent text-xs outline-none"
              />
            </div>
            <LdsButton type="submit" variant="brand">
              <LdsIcon icon={Send} size="xs" />
              <span>{isZh ? "写入时间线" : "Log Activity"}</span>
            </LdsButton>
          </form>

          <div className="space-y-3 pt-1">
            {entries.map((entry) => {
              const Icon =
                entry.type === "call" ? PhoneCall : entry.type === "email" ? Mail : CheckSquare;
              return (
                <div
                  key={entry.id}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="lds-panel-in flex items-start justify-between gap-3 p-3.5"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span
                      style={{
                        backgroundColor:
                          entry.type === "call"
                            ? "var(--lds-obj-contact)"
                            : entry.type === "email"
                              ? "var(--lds-brand)"
                              : "var(--lds-obj-opportunity)",
                        color: "var(--lds-ink-on-brand)",
                        borderRadius: "var(--lds-radius-sm)",
                      }}
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center"
                    >
                      <LdsIcon icon={Icon} size="xs" />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-bold">{entry.title}</div>
                      <p
                        style={{ color: "var(--lds-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {entry.detail}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                      className="text-[10px]"
                    >
                      {entry.time}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEntries((prev) =>
                          prev.map((item) =>
                            item.id === entry.id ? { ...item, done: !item.done } : item
                          )
                        )
                      }
                      className="lds-focus-ring cursor-pointer rounded-full"
                    >
                      <LdsBadge tone={entry.done ? "green" : "amber"}>
                        {entry.done ? (isZh ? "已完成" : "Done") : isZh ? "待跟进" : "Open"}
                      </LdsBadge>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </LdsCard>

        {/* Right: Multi-Object Account Summary */}
        <LdsCard className="min-w-0 space-y-3 p-4 sm:p-5 lg:col-span-4">
          <div className="flex items-center gap-2.5 border-b border-[var(--lds-border-subtle)] pb-3">
            <LdsObjectBadge object="account" size="md" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--lds-ink-muted)" }}
                className="text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "企业客户摘要" : "ACCOUNT SUMMARY"}
              </div>
              <div className="truncate text-sm font-bold">Northstar Global Freight</div>
            </div>
          </div>
          <div className="lds-tabular space-y-2 text-xs">
            {[
              { k: isZh ? "年合同额 (ARR)" : "Annual Revenue", v: "$480,000" },
              { k: isZh ? "活跃工单" : "Open Cases", v: "1 (Priority 2)" },
              { k: isZh ? "客户健康分" : "Health Score", v: "92 / 100" },
            ].map((row) => (
              <div
                key={row.k}
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  borderRadius: "var(--lds-radius-xs)",
                }}
                className="flex items-center justify-between px-3 py-2"
              >
                <span style={{ color: "var(--lds-ink-muted)" }}>{row.k}</span>
                <span style={{ fontFamily: "var(--lds-font-mono)" }} className="font-bold">
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </LdsCard>
      </div>
    </div>
  );
}
