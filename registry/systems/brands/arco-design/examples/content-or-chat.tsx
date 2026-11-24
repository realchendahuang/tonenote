import { CheckCircle2, ClipboardCheck, Globe, MessageSquare, Send, Sparkles } from "lucide-react";
import * as React from "react";
import { ArcoAlert, ArcoButton, ArcoCard, ArcoProHeader, ArcoSteps, ArcoTag } from "../primitives";

interface CampaignSpec {
  id: string;
  code: string;
  title: { zh: string; en: string };
  owner: string;
  window: string;
  step: number;
  summary: { zh: string; en: string };
  allocations: Array<{ region: string; channel: string; budget: string; target: string }>;
  checklist: Array<{ id: string; label: { zh: string; en: string }; ok: boolean }>;
}

const CAMPAIGNS: CampaignSpec[] = [
  {
    id: "cmp-1111",
    code: "CMP-2026-11",
    title: { zh: "双十一创作者内容激励专题", en: "11.11 Creator Incentive Campaign" },
    owner: "Lin Yue · Creator Ops",
    window: "2026-10-25 → 2026-11-12",
    step: 2,
    summary: {
      zh: "面向华东、华南与东南亚优质短视频创作者的专项流量加权活动，含 3 档阶梯现金补贴与实时热度榜。",
      en: "Regional traffic-boost campaign for verified video creators with 3-tier cash incentives and live leaderboard.",
    },
    allocations: [
      { region: "APAC · CN", channel: "Short Video", budget: "¥480,000", target: "120M Views" },
      { region: "SEA · SG/MY", channel: "Livestream", budget: "¥220,000", target: "45M Views" },
      { region: "APAC · JP", channel: "Editorial", budget: "¥150,000", target: "18M Views" },
    ],
    checklist: [
      {
        id: "chk-1",
        label: {
          zh: "确认创作者分层激励梯度与财务预算科目",
          en: "Confirm creator payout tiers with FinOps",
        },
        ok: true,
      },
      {
        id: "chk-2",
        label: {
          zh: "完成全站开屏素材与版权音乐授权核验",
          en: "Verify splash banners & music licensing",
        },
        ok: true,
      },
      {
        id: "chk-3",
        label: {
          zh: "演练峰值 50k QPS 活动页降级与缓存预热",
          en: "Load-test 50k QPS cache warm-up & fallback",
        },
        ok: false,
      },
    ],
  },
  {
    id: "cmp-sea",
    code: "CMP-2026-14",
    title: { zh: "东南亚多语种直播带货季", en: "SEA Multilingual Commerce Season" },
    owner: "Hanna V. · Global Growth",
    window: "2026-11-01 → 2026-11-30",
    step: 1,
    summary: {
      zh: "联动马来语、泰语与印尼语实时字幕服务，为主播提供多币种商品橱窗和一键跨境结算卡片。",
      en: "Combines live Malay/Thai/Indonesian captions with multi-currency product cards and cross-border checkout.",
    },
    allocations: [
      { region: "SEA · ID", channel: "Livestream", budget: "$92,000", target: "38M Views" },
      { region: "SEA · TH", channel: "Short Video", budget: "$58,000", target: "24M Views" },
    ],
    checklist: [
      {
        id: "chk-4",
        label: { zh: "核对跨境结算汇率锁定窗口", en: "Verify cross-border FX lock window" },
        ok: true,
      },
      {
        id: "chk-5",
        label: {
          zh: "完成 3 语种隐私与退换货条款审核",
          en: "Approve 3-language return & privacy clauses",
        },
        ok: false,
      },
    ],
  },
];

interface ReviewNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
  approved?: boolean;
}

const INITIAL_NOTES: ReviewNote[] = [
  {
    id: "rn-1",
    author: "Lin Yue",
    role: { zh: "内容运营负责人", en: "Creator Ops Lead" },
    time: "14:12",
    text: {
      zh: "华东与新加坡 CDN 预热脚本已经就绪，阶梯激励规则已与法务确认无歧义。",
      en: "CDN warm-up scripts for East China and Singapore are ready; legal signed off on payout terms.",
    },
    approved: true,
  },
  {
    id: "rn-2",
    author: "Chen Ming",
    role: { zh: "稳定性保障 SRE", en: "Reliability Lead" },
    time: "14:24",
    text: {
      zh: "压测峰值 QPS 达到 62,000/s，响应中位数 24ms，建议今晚 20:00 开启 15% 灰度放量。",
      en: "Stress test hit 62k QPS at 24ms median latency. Green-lit for 15% canary at 20:00.",
    },
    approved: true,
  },
];

export default function ArcoContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<string>("cmp-1111");
  const [stepMap, setStepMap] = React.useState<Record<string, number>>({
    "cmp-1111": 2,
    "cmp-sea": 1,
  });
  const [checks, setChecks] = React.useState<Record<string, boolean>>({
    "chk-1": true,
    "chk-2": true,
    "chk-3": false,
    "chk-4": true,
    "chk-5": false,
  });
  const [notes, setNotes] = React.useState<ReviewNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");
  const [statusBanner, setStatusBanner] = React.useState<string | null>(null);

  const campaign = CAMPAIGNS.find((c) => c.id === selectedId) ?? CAMPAIGNS[0];
  const currentStep = stepMap[campaign.id] ?? campaign.step;

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `rn-${Date.now()}`,
        author: "Chen Ming",
        role: { zh: "审核复核人", en: "Reviewer" },
        time: isZh ? "刚刚" : "Now",
        text: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <ArcoProHeader
        locale={locale}
        activeNav="review"
        rightSlot={
          <div className="flex items-center gap-1.5">
            {CAMPAIGNS.map((c) => (
              <ArcoButton
                key={c.id}
                variant={c.id === campaign.id ? "primary" : "secondary"}
                size="sm"
                onClick={() => setSelectedId(c.id)}
              >
                {c.code}
              </ArcoButton>
            ))}
          </div>
        }
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        {statusBanner ? (
          <ArcoAlert
            tone="success"
            title={isZh ? "审批状态已更新" : "Approval Updated"}
            message={statusBanner}
          />
        ) : null}

        {/* Top Arco Steps Progress Card */}
        <ArcoCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <ArcoTag tone="primary">{campaign.code}</ArcoTag>
                <ArcoTag tone={currentStep >= 3 ? "success" : "warning"}>
                  {currentStep >= 3
                    ? isZh
                      ? "全量已放行"
                      : "Approved"
                    : isZh
                      ? "运营复核中"
                      : "In Review"}
                </ArcoTag>
              </div>
              <h1 className="mt-1.5 text-base font-bold sm:text-lg">{campaign.title[locale]}</h1>
            </div>
            <div className="flex items-center gap-2">
              <ArcoButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setStepMap((prev) => ({ ...prev, [campaign.id]: 1 }));
                  setStatusBanner(
                    isZh
                      ? `已将 ${campaign.code} 退回至初审阶段`
                      : `Returned ${campaign.code} to compliance step`
                  );
                }}
              >
                {isZh ? "退回修改" : "Request Changes"}
              </ArcoButton>
              <ArcoButton
                variant="primary"
                size="sm"
                onClick={() => {
                  const next = Math.min(3, currentStep + 1);
                  setStepMap((prev) => ({ ...prev, [campaign.id]: next }));
                  setStatusBanner(
                    isZh
                      ? `${campaign.code} 已推进至第 ${next + 1} 阶段`
                      : `Advanced ${campaign.code} to stage ${next + 1}`
                  );
                }}
              >
                <Sparkles size={13} />
                <span>
                  {currentStep >= 3
                    ? isZh
                      ? "已完成放行"
                      : "Shipped"
                    : isZh
                      ? "通过并推进"
                      : "Approve Stage"}
                </span>
              </ArcoButton>
            </div>
          </div>

          <ArcoSteps
            current={currentStep}
            onStepClick={(idx) => setStepMap((prev) => ({ ...prev, [campaign.id]: idx }))}
            steps={[
              { title: isZh ? "素材与预算提交" : "Brief Submitted", subtitle: campaign.owner },
              {
                title: isZh ? "版权与合规初审" : "Legal Compliance",
                subtitle: isZh ? "区域政策校验" : "Regional checks",
              },
              {
                title: isZh ? "运营与 SRE 复核" : "Ops & SRE Review",
                subtitle: isZh ? "容量与排期确认" : "Capacity & window",
              },
              { title: isZh ? "全网灰度放量" : "Global Rollout", subtitle: campaign.window },
            ]}
          />
        </ArcoCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Campaign Overview, Regional Allocation Table & Checklist */}
          <ArcoCard className="space-y-5 p-5 lg:col-span-7">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <Globe size={15} style={{ color: "var(--arc-primary-ink)" }} />
                <span>
                  {isZh ? "专题投放方案与预算拆分" : "Campaign Brief & Budget Allocation"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
                {campaign.summary[locale]}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="arc-tabular w-full min-w-[440px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--arc-fill-1)",
                      borderColor: "var(--arc-border)",
                    }}
                    className="border-b text-[var(--arc-ink-muted)]"
                  >
                    <th className="px-3 py-2">{isZh ? "投放区域" : "Region"}</th>
                    <th className="px-3 py-2">{isZh ? "分发渠道" : "Channel"}</th>
                    <th className="px-3 py-2">{isZh ? "激励预算" : "Budget"}</th>
                    <th className="px-3 py-2">{isZh ? "曝光目标" : "Target"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arc-border)]">
                  {campaign.allocations.map((row) => (
                    <tr key={`${row.region}-${row.channel}`}>
                      <td className="px-3 py-2.5 font-semibold">{row.region}</td>
                      <td className="px-3 py-2.5 text-[var(--arc-ink-secondary)]">{row.channel}</td>
                      <td
                        style={{
                          fontFamily: "var(--arc-font-mono)",
                          color: "var(--arc-primary-ink)",
                        }}
                        className="px-3 py-2.5 font-semibold"
                      >
                        {row.budget}
                      </td>
                      <td style={{ fontFamily: "var(--arc-font-mono)" }} className="px-3 py-2.5">
                        {row.target}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Interactive Pre-Launch Checklist */}
            <div className="space-y-2 border-t border-[var(--arc-border)] pt-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <ClipboardCheck size={14} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "上线前双签核验项" : "Pre-Launch Sign-Off Checklist"}</span>
              </div>
              <div className="space-y-1.5">
                {campaign.checklist.map((item) => {
                  const checked = Boolean(checks[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      style={{
                        backgroundColor: "var(--arc-fill-1)",
                        borderRadius: "var(--arc-radius-xs)",
                      }}
                      className="arc-ctrl arc-focus flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-xs"
                    >
                      <span
                        style={{
                          backgroundColor: checked ? "var(--arc-primary)" : "var(--arc-bg-surface)",
                          borderColor: checked ? "var(--arc-primary)" : "var(--arc-border-strong)",
                          color: "var(--arc-ink-on-primary)",
                          borderRadius: "var(--arc-radius-xs)",
                        }}
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center border text-[10px] font-bold"
                      >
                        {checked ? "✓" : ""}
                      </span>
                      <span
                        style={{
                          color: checked ? "var(--arc-ink-muted)" : "var(--arc-ink)",
                          textDecoration: checked ? "line-through" : "none",
                        }}
                      >
                        {item.label[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ArcoCard>

          {/* Right: Live Cross-Team Review Thread */}
          <ArcoCard className="flex flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--arc-border)] pb-3">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--arc-primary-ink)" }} />
                  <span>{isZh ? "跨团队审核记录" : "Cross-Team Review Thread"}</span>
                </h2>
                <span className="arc-tabular text-xs text-[var(--arc-ink-muted)]">
                  {notes.length} {isZh ? "条" : "notes"}
                </span>
              </div>

              <div className="space-y-3">
                {notes.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--arc-fill-1)",
                      borderColor: "var(--arc-border)",
                      borderRadius: "var(--arc-radius-sm)",
                    }}
                    className="arc-fade-up border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-[var(--arc-ink)]">{c.author}</span>
                        <ArcoTag tone={c.approved ? "success" : "neutral"}>
                          {c.approved ? <CheckCircle2 size={10} /> : null}
                          <span>{c.role[locale]}</span>
                        </ArcoTag>
                      </div>
                      <span
                        style={{ fontFamily: "var(--arc-font-mono)" }}
                        className="arc-tabular text-[11px] text-[var(--arc-ink-muted)]"
                      >
                        {c.time}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
                      {c.text[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePost}
              className="space-y-2 border-t border-[var(--arc-border)] pt-3"
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "补充运营复核意见或灰度观察要求…"
                    : "Add a campaign review note or rollout requirement…"
                }
                style={{
                  backgroundColor: "var(--arc-fill-1)",
                  color: "var(--arc-ink)",
                  borderColor: "var(--arc-border-strong)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="arc-ctrl arc-focus w-full border p-2.5 text-xs placeholder:text-[var(--arc-ink-muted)]"
              />
              <div className="flex justify-end">
                <ArcoButton variant="primary" size="sm" type="submit">
                  <Send size={12} />
                  <span>{isZh ? "提交审核意见" : "Post Note"}</span>
                </ArcoButton>
              </div>
            </form>
          </ArcoCard>
        </div>
      </main>
    </div>
  );
}
