import { CheckCircle2, Clock, FileText, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  FriButton,
  FriIcon,
  FriMessageStrip,
  FriObjectStatus,
  FriShellBar,
  type FriLocale,
} from "../primitives";

type ObjectTab = "overview" | "items" | "timeline";

interface ApprovalNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
}

const LINE_ITEMS = [
  {
    item: "0010",
    sku: "MAT-SRV-880",
    desc: { zh: "精密伺服减速机总成 (40Nm)", en: "Precision Servo Gearbox Assembly (40Nm)" },
    qty: "120 EA",
    unitPrice: "€2,450",
    total: "€294,000",
  },
  {
    item: "0020",
    sku: "MAT-ENC-412",
    desc: { zh: "绝对值光电编码器模块", en: "Absolute Optical Encoder Module" },
    qty: "120 EA",
    unitPrice: "€680",
    total: "€81,600",
  },
  {
    item: "0030",
    sku: "MAT-HRN-205",
    desc: { zh: "屏蔽工业耐油动力线束", en: "Shielded Oil-Resistant Power Harness" },
    qty: "200 EA",
    unitPrice: "€185",
    total: "€37,000",
  },
];

const INITIAL_NOTES: ApprovalNote[] = [
  {
    id: "n-1",
    author: "Katrin Weber",
    role: { zh: "慕尼黑工厂采购总监", en: "Lead Buyer · DE-MUC-04" },
    time: "2026-11-22 09:40 CET",
    text: {
      zh: "供应商已承诺提前 48 小时发运第一批 60 套减速机，满足 12 月总装排程。",
      en: "Supplier confirmed 48h early dispatch for the initial 60 gearboxes to protect December assembly.",
    },
  },
  {
    id: "n-2",
    author: "Lukas Meyer",
    role: { zh: "成本控制经理", en: "Plant Controller" },
    time: "2026-11-22 14:15 CET",
    text: {
      zh: "预算科目 CC-EU-4200 余额充足，三单容差校验通过，建议批准放行。",
      en: "Cost center CC-EU-4200 budget verified and 3-way tolerance cleared; ready for release.",
    },
  },
];

export default function SapFioriContentExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<ObjectTab>("overview");
  const [released, setReleased] = React.useState(false);
  const [notes, setNotes] = React.useState<ApprovalNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      {
        id: `n-${prev.length + 1}`,
        author: "K. Weber",
        role: { zh: "当前审批人", en: "Active Approver" },
        time: isZh ? "刚刚" : "Just now",
        text: { zh: trimmed, en: trimmed },
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar
        locale={locale}
        title={isZh ? "采购合同对象页" : "Purchase Contract Object Page"}
      />

      {/* Dynamic Object Page Header */}
      <div
        style={{
          backgroundColor: "var(--fri-surface)",
          borderBottom: "1px solid var(--fri-border-subtle)",
        }}
        className="w-full"
      >
        <div className="mx-auto max-w-6xl space-y-4 px-4 pt-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--fri-ink-muted)" }}
                  className="font-mono text-xs font-semibold"
                >
                  PO-2026-88410 · DE-MUC-04
                </span>
                <FriObjectStatus tone={released ? "positive" : "critical"}>
                  {released
                    ? isZh
                      ? "已批准放行"
                      : "Released"
                    : isZh
                      ? "待财务复核"
                      : "Pending Approval"}
                </FriObjectStatus>
              </div>
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.015em] sm:text-2xl"
              >
                {isZh
                  ? "RheinMetall Precision GmbH — Q4 伺服驱动套件"
                  : "RheinMetall Precision GmbH — Q4 Servo Drive Kit"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FriButton
                size="sm"
                variant="emphasized"
                disabled={released}
                onClick={() => setReleased(true)}
              >
                <FriIcon icon={CheckCircle2} size="xs" />
                <span>
                  {released
                    ? isZh
                      ? "已放行"
                      : "Released"
                    : isZh
                      ? "批准放行"
                      : "Approve & Release"}
                </span>
              </FriButton>
              <FriButton size="sm" variant="default">
                {isZh ? "导出 PDF 合同" : "Export PDF"}
              </FriButton>
            </div>
          </div>

          {/* Object Header Micro KPIs */}
          <div className="grid gap-3 pb-2 sm:grid-cols-4">
            {[
              { label: isZh ? "订单净额" : "Net Total", value: "€412,600" },
              { label: isZh ? "贸易条款" : "Incoterms", value: "DDP Munich" },
              { label: isZh ? "付款条件" : "Payment Terms", value: "Net 30 Days" },
              { label: isZh ? "承诺交期" : "Target Delivery", value: "2026-11-28" },
            ].map((meta) => (
              <div
                key={meta.label}
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor: "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="border px-3 py-2"
              >
                <div style={{ color: "var(--fri-ink-muted)" }} className="text-[11px] font-medium">
                  {meta.label}
                </div>
                <div className="fri-tabular mt-0.5 font-mono text-sm font-bold">{meta.value}</div>
              </div>
            ))}
          </div>

          {/* Anchor Section Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "overview", label: isZh ? "概要与批注" : "Overview & Notes" },
                { id: "items", label: isZh ? "物料行项 (3)" : "Line Items (3)" },
                { id: "timeline", label: isZh ? "交付时间轴" : "Delivery Timeline" },
              ] as const
            ).map((anchor) => {
              const active = tab === anchor.id;
              return (
                <button
                  key={anchor.id}
                  type="button"
                  onClick={() => setTab(anchor.id)}
                  style={{
                    color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-secondary)",
                    borderBottomColor: active ? "var(--fri-blue)" : "transparent",
                  }}
                  className="fri-focus border-b-[3px] px-3 py-2.5 text-xs font-bold sm:text-sm"
                >
                  {anchor.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {released ? (
          <FriMessageStrip
            tone="positive"
            title={
              isZh
                ? "采购合同 PO-2026-88410 已正式批准并同步至供应商 EDI 门户。"
                : "Purchase contract PO-2026-88410 has been approved and dispatched via supplier EDI."
            }
          />
        ) : null}

        {tab === "overview" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="fri-card fri-sheet-enter min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="flex items-center gap-2">
                <FriIcon icon={MessageSquare} size="md" />
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "审批批注与协商记录" : "Approval Notes & Audit Thread"}
                </h2>
              </div>

              <form onSubmit={handleAddNote} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入采购审批备注或成本核对意见..."
                      : "Add an approval or cost-control note..."
                  }
                  className="fri-input min-w-0 flex-1 px-3 py-2 text-xs sm:text-sm"
                />
                <FriButton type="submit" variant="emphasized" size="sm">
                  <FriIcon icon={Send} size="xs" />
                  <span>{isZh ? "追加批注" : "Post Note"}</span>
                </FriButton>
              </form>

              <div className="space-y-3">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      backgroundColor: "var(--fri-bg)",
                      borderColor: "var(--fri-border-subtle)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="space-y-1.5 border p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold">
                        {n.author}{" "}
                        <span style={{ color: "var(--fri-ink-muted)" }} className="font-normal">
                          · {isZh ? n.role.zh : n.role.en}
                        </span>
                      </span>
                      <span
                        style={{ color: "var(--fri-ink-muted)" }}
                        className="font-mono text-[11px]"
                      >
                        {n.time}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--fri-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? n.text.zh : n.text.en}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="fri-card min-w-0 space-y-3 p-5 lg:col-span-5">
              <div className="flex items-center gap-2">
                <FriIcon icon={FileText} size="md" />
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "财务与合规元数据" : "Financial & Compliance Summary"}
                </h2>
              </div>
              <dl className="space-y-2.5 text-xs">
                {[
                  [isZh ? "采购组织" : "Purchasing Org", "EU-1000 NordWerk GmbH"],
                  [isZh ? "归属成本中心" : "Cost Center", "CC-EU-4200"],
                  [isZh ? "供应商评级" : "Supplier Rating", "Tier-1 · ISO 9001"],
                  [isZh ? "碳足迹核算" : "Scope-3 Ledger", "14.2 tCO2e Verified"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    style={{ borderColor: "var(--fri-border-subtle)" }}
                    className="flex justify-between gap-2 border-b pb-2"
                  >
                    <dt style={{ color: "var(--fri-ink-muted)" }}>{k}</dt>
                    <dd className="font-mono font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        ) : null}

        {tab === "items" ? (
          <section className="fri-card fri-sheet-enter overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--fri-surface-alt)",
                      borderBottom: "1px solid var(--fri-border)",
                      color: "var(--fri-ink-muted)",
                    }}
                  >
                    <th className="px-4 py-2.5 font-bold">{isZh ? "行号" : "Item"}</th>
                    <th className="px-4 py-2.5 font-bold">SKU</th>
                    <th className="px-4 py-2.5 font-bold">{isZh ? "物料描述" : "Description"}</th>
                    <th className="px-4 py-2.5 text-right font-bold">{isZh ? "数量" : "Qty"}</th>
                    <th className="px-4 py-2.5 text-right font-bold">
                      {isZh ? "单价" : "Unit Price"}
                    </th>
                    <th className="px-4 py-2.5 text-right font-bold">
                      {isZh ? "小计" : "Line Total"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LINE_ITEMS.map((li) => (
                    <tr
                      key={li.item}
                      style={{ borderBottom: "1px solid var(--fri-border-subtle)" }}
                    >
                      <td className="px-4 py-3 font-mono font-semibold">{li.item}</td>
                      <td
                        style={{ color: "var(--fri-blue-ink)" }}
                        className="px-4 py-3 font-mono font-semibold"
                      >
                        {li.sku}
                      </td>
                      <td className="px-4 py-3 font-semibold">{isZh ? li.desc.zh : li.desc.en}</td>
                      <td className="fri-tabular px-4 py-3 text-right font-mono">{li.qty}</td>
                      <td className="fri-tabular px-4 py-3 text-right font-mono">{li.unitPrice}</td>
                      <td className="fri-tabular px-4 py-3 text-right font-mono font-bold">
                        {li.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {tab === "timeline" ? (
          <section className="fri-card fri-sheet-enter space-y-4 p-5">
            <div className="flex items-center gap-2">
              <FriIcon icon={Clock} size="md" />
              <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
                {isZh ? "合同履约里程碑" : "Contract Fulfillment Milestones"}
              </h2>
            </div>
            <ol className="space-y-3">
              {[
                {
                  step: "2026-11-18",
                  title: isZh ? "MRP 需求申请转为正式采购单" : "MRP Requisition Converted to PO",
                  tone: "positive" as const,
                },
                {
                  step: "2026-11-22",
                  title: isZh
                    ? "成本控制中心三单容差核验通过"
                    : "Cost Controller Tolerance Verified",
                  tone: "positive" as const,
                },
                {
                  step: "2026-11-26",
                  title: isZh
                    ? "第一批 60 套伺服总成发运至慕尼黑仓"
                    : "Batch 1 (60 Kits) Dispatched to Munich",
                  tone: "info" as const,
                },
                {
                  step: "2026-11-28",
                  title: isZh
                    ? "全部收货质检入库并触发自动过账"
                    : "Final Goods Receipt & Touchless Posting",
                  tone: "neutral" as const,
                },
              ].map((m) => (
                <li
                  key={m.step}
                  style={{
                    backgroundColor: "var(--fri-bg)",
                    borderColor: "var(--fri-border-subtle)",
                    borderRadius: "var(--fri-radius-control)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border p-3.5 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="fri-tabular font-mono font-bold">{m.step}</span>
                    <span className="font-semibold">{m.title}</span>
                  </div>
                  <FriObjectStatus tone={m.tone} showIcon={false}>
                    {m.tone === "positive"
                      ? isZh
                        ? "已完成"
                        : "Done"
                      : m.tone === "info"
                        ? isZh
                          ? "排程中"
                          : "Scheduled"
                        : isZh
                          ? "待执行"
                          : "Upcoming"}
                  </FriObjectStatus>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>
    </div>
  );
}
