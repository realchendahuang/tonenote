import { CheckCircle2, FileText, MessageSquare, Send, ShieldCheck, XCircle } from "lucide-react";
import * as React from "react";
import { ElpAlert, ElpButton, ElpCard, ElpTag, QingzhouMark, type ElpTone } from "../primitives";

type ApprovalStage = "reviewing" | "approved" | "returned";

interface AuditEntry {
  id: string;
  actor: string;
  role: { zh: string; en: string };
  time: string;
  verdict: { zh: string; en: string };
  tone: ElpTone;
  note: { zh: string; en: string };
}

const INITIAL_LOGS: AuditEntry[] = [
  {
    id: "LOG-01",
    actor: "Lin Zhou",
    role: { zh: "供应链采购经理", en: "Procurement Lead" },
    time: "2026-11-22 09:15",
    verdict: { zh: "提交申请", en: "Submitted" },
    tone: "primary",
    note: {
      zh: "华东保税仓自动化分拣备件已附三家比价清单，交期 7 个工作日。",
      en: "Attached 3-vendor bid comparison for East Hub sorter spares; 7-day lead time.",
    },
  },
  {
    id: "LOG-02",
    actor: "Sun Yan",
    role: { zh: "财务预算复核", en: "Budget Controller" },
    time: "2026-11-22 10:40",
    verdict: { zh: "预算通过", en: "Budget Verified" },
    tone: "success",
    note: {
      zh: "已核对 Q4 设备维护预算科目 (CC-304)，余额充足，可进入终审。",
      en: "Verified against Q4 CapEx cost center CC-304; cleared for final sign-off.",
    },
  },
];

export default function ElementPlusContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stage, setStage] = React.useState<ApprovalStage>("reviewing");
  const [comment, setComment] = React.useState("");
  const [logs, setLogs] = React.useState<AuditEntry[]>(INITIAL_LOGS);

  const handleDecision = (next: Exclude<ApprovalStage, "reviewing">) => {
    setStage(next);
    const trimmed = comment.trim();
    setLogs((prev) => [
      ...prev,
      {
        id: `LOG-0${prev.length + 1}`,
        actor: isZh ? "当前审批人 (VP)" : "Current Approver (VP)",
        role: { zh: "运营副总裁", en: "VP Operations" },
        time: "2026-11-22 14:36",
        verdict:
          next === "approved"
            ? { zh: "终审通过", en: "Approved" }
            : { zh: "退回补充", en: "Returned" },
        tone: next === "approved" ? "success" : "danger",
        note: trimmed
          ? { zh: trimmed, en: trimmed }
          : next === "approved"
            ? {
                zh: "同意按预算执行，请供应链立即下达正式采购合同。",
                en: "Approved within budget; proceed with supplier PO issuance.",
              }
            : {
                zh: "请补充质保条款附件后重新发起审批。",
                en: "Please attach warranty SLA addendum and resubmit.",
              },
      },
    ]);
    setComment("");
  };

  const steps = [
    {
      idx: 1,
      title: { zh: "提交采购单", en: "PO Submitted" },
      desc: "Lin Zhou · 09:15",
      done: true,
      error: false,
    },
    {
      idx: 2,
      title: { zh: "财务预算核验", en: "Budget Audit" },
      desc: "Sun Yan · 10:40",
      done: true,
      error: false,
    },
    {
      idx: 3,
      title: { zh: "运营总监终审", en: "VP Sign-Off" },
      desc:
        stage === "reviewing"
          ? isZh
            ? "待处理"
            : "Awaiting action"
          : stage === "approved"
            ? isZh
              ? "已通过"
              : "Approved"
            : isZh
              ? "已退回"
              : "Returned",
      done: stage === "approved",
      error: stage === "returned",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--elp-bg-page)",
        color: "var(--elp-ink)",
        fontFamily: "var(--elp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--elp-bg)",
          borderColor: "var(--elp-border-light)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <QingzhouMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-bold sm:text-base">
                  {isZh ? "采购审批详情 · PO-8841" : "Purchase Approval Detail · PO-8841"}
                </h1>
                <ElpTag
                  tone={
                    stage === "approved" ? "success" : stage === "returned" ? "danger" : "warning"
                  }
                  effect="light"
                >
                  {stage === "approved"
                    ? isZh
                      ? "终审通过"
                      : "Approved"
                    : stage === "returned"
                      ? isZh
                        ? "已退回修改"
                        : "Returned"
                      : isZh
                        ? "待终审"
                        : "Awaiting Sign-Off"}
                </ElpTag>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ElpButton
              variant="danger"
              size="sm"
              disabled={stage === "returned"}
              onClick={() => handleDecision("returned")}
            >
              <XCircle size={13} />
              <span>{isZh ? "退回补充" : "Return"}</span>
            </ElpButton>
            <ElpButton
              variant="primary"
              size="sm"
              disabled={stage === "approved"}
              onClick={() => handleDecision("approved")}
            >
              <CheckCircle2 size={13} />
              <span>{isZh ? "同意通过" : "Approve"}</span>
            </ElpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Classic Element Plus Stepper Header */}
        <ElpCard
          header={
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={15} style={{ color: "var(--elp-primary-ink)" }} />
              <span>{isZh ? "多级审批流进度 (Steps)" : "Multi-Stage Approval Stepper"}</span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.idx}
                style={{
                  backgroundColor: step.error
                    ? "var(--elp-danger-soft)"
                    : step.done
                      ? "var(--elp-success-soft)"
                      : "var(--elp-primary-soft)",
                  borderColor: step.error
                    ? "var(--elp-danger-border)"
                    : step.done
                      ? "var(--elp-success-border)"
                      : "var(--elp-primary-border)",
                  borderRadius: "var(--elp-radius-sm)",
                }}
                className="flex items-start gap-3 border p-3.5"
              >
                <span
                  style={{
                    backgroundColor: step.error
                      ? "var(--elp-danger)"
                      : step.done
                        ? "var(--elp-success)"
                        : "var(--elp-primary)",
                    color: step.error
                      ? "var(--elp-on-danger)"
                      : step.done
                        ? "var(--elp-on-success)"
                        : "var(--elp-on-primary)",
                    fontFamily: "var(--elp-font-mono)",
                  }}
                  className="elp-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                >
                  {step.idx}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--elp-ink)] sm:text-sm">
                    {isZh ? step.title.zh : step.title.en}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--elp-ink-regular)]">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </ElpCard>

        {/* Classic Bordered Element Plus Descriptions Table */}
        <ElpCard
          header={
            <span className="inline-flex items-center gap-2">
              <FileText size={15} style={{ color: "var(--elp-primary-ink)" }} />
              <span>{isZh ? "单据基础信息 (Descriptions)" : "Structured Order Metadata"}</span>
            </span>
          }
        >
          <div
            style={{
              borderColor: "var(--elp-border-light)",
              borderRadius: "var(--elp-radius-sm)",
            }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[540px] border-collapse text-xs sm:text-sm">
              <tbody>
                {[
                  [
                    { k: isZh ? "采购单号" : "Order ID", v: "PO-8841", mono: true },
                    { k: isZh ? "成本中心" : "Cost Center", v: "CC-304 · East Hub", mono: true },
                  ],
                  [
                    {
                      k: isZh ? "申报部门" : "Department",
                      v: isZh ? "华东大区 · 供应链中心" : "East Region · Supply Chain",
                      mono: false,
                    },
                    { k: isZh ? "含税总额" : "Gross Amount", v: "¥148,600.00", mono: true },
                  ],
                  [
                    {
                      k: isZh ? "首选供应商" : "Preferred Vendor",
                      v: isZh ? "申港精密自动化有限公司" : "Shengang Precision Automation Ltd.",
                      mono: false,
                    },
                    {
                      k: isZh ? "结算方式" : "Settlement",
                      v: isZh ? "验收后 30 天对公转账" : "Net-30 Wire Transfer",
                      mono: false,
                    },
                  ],
                ].map((pair, idx) => (
                  <tr
                    key={idx}
                    style={{ borderColor: "var(--elp-border-lighter)" }}
                    className="border-b last:border-b-0"
                  >
                    {pair.map((cell) => (
                      <React.Fragment key={cell.k}>
                        <th
                          style={{
                            backgroundColor: "var(--elp-bg-fill)",
                            borderColor: "var(--elp-border-lighter)",
                          }}
                          className="w-32 border-r px-3 py-2.5 text-left text-xs font-semibold whitespace-nowrap text-[var(--elp-ink-muted)]"
                        >
                          {cell.k}
                        </th>
                        <td
                          style={{
                            borderColor: "var(--elp-border-lighter)",
                            fontFamily: cell.mono ? "var(--elp-font-mono)" : undefined,
                          }}
                          className={`border-r px-3 py-2.5 text-[var(--elp-ink)] last:border-r-0 ${
                            cell.mono ? "elp-tabular font-medium" : ""
                          }`}
                        >
                          {cell.v}
                        </td>
                      </React.Fragment>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ElpCard>

        {/* Audit Thread & Decision Composer */}
        <ElpCard
          header={
            <span className="inline-flex items-center gap-2">
              <MessageSquare size={15} style={{ color: "var(--elp-primary-ink)" }} />
              <span>{isZh ? "审批轨迹与意见记录" : "Approval Audit Thread"}</span>
            </span>
          }
        >
          <div className="space-y-4">
            {stage !== "reviewing" ? (
              <ElpAlert
                tone={stage === "approved" ? "success" : "danger"}
                title={
                  stage === "approved"
                    ? isZh
                      ? "该采购单已完成终审并推送至 ERP 合同模块"
                      : "Order approved and dispatched to ERP contract module"
                    : isZh
                      ? "该采购单已退回至发起人补充质保附件"
                      : "Order returned to submitter for warranty documentation"
                }
              />
            ) : null}

            <div className="space-y-3">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    backgroundColor: "var(--elp-bg-fill-light)",
                    borderColor: "var(--elp-border-lighter)",
                    borderRadius: "var(--elp-radius-sm)",
                  }}
                  className="space-y-1.5 border p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--elp-ink)] sm:text-sm">
                        {entry.actor}
                      </span>
                      <span className="text-xs text-[var(--elp-ink-muted)]">
                        {isZh ? entry.role.zh : entry.role.en}
                      </span>
                      <ElpTag tone={entry.tone} effect="light">
                        {isZh ? entry.verdict.zh : entry.verdict.en}
                      </ElpTag>
                    </div>
                    <span
                      style={{ fontFamily: "var(--elp-font-mono)" }}
                      className="elp-tabular text-xs text-[var(--elp-ink-muted)]"
                    >
                      {entry.time}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--elp-ink-regular)] sm:text-sm">
                    {isZh ? entry.note.zh : entry.note.en}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  isZh
                    ? "填写审批意见（选填），随后点击通过或退回..."
                    : "Add an optional approval note before deciding..."
                }
                style={{
                  height: "var(--elp-control-md)",
                  backgroundColor: "var(--elp-bg)",
                  borderColor: "var(--elp-border)",
                  borderRadius: "var(--elp-radius-sm)",
                }}
                className="elp-focus min-w-0 flex-1 border px-3 text-xs text-[var(--elp-ink)] outline-none placeholder:text-[var(--elp-ink-muted)] sm:text-sm"
              />
              <ElpButton variant="primary" size="md" onClick={() => handleDecision("approved")}>
                <Send size={13} />
                <span>{isZh ? "附意见并通过" : "Approve with Note"}</span>
              </ElpButton>
            </div>
          </div>
        </ElpCard>
      </main>
    </div>
  );
}
