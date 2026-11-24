import {
  Activity,
  CheckCircle2,
  KeyRound,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import * as React from "react";
import {
  PstBadge,
  PstButton,
  PstCallout,
  PstCard,
  PstIcon,
  RelayWaveMark,
  type PstBadgeTone,
} from "../primitives";

type DeliveryState = "all" | "delivered" | "queued" | "throttled" | "undelivered";
type NavSection = "logs" | "messaging" | "voice" | "verify" | "debugger";

interface MessageLogRow {
  sid: string;
  channel: "SMS" | "VOICE" | "OTP";
  direction: "OUTBOUND" | "INBOUND";
  from: string;
  to: string;
  state: Exclude<DeliveryState, "all">;
  httpCode: string;
  latency: string;
  segments: number;
  cost: string;
  ts: string;
  carrier: string;
  steps: { label: string; time: string; ok: boolean }[];
  carrierNote: { zh: string; en: string };
}

const LOG_ROWS: MessageLogRow[] = [
  {
    sid: "SM98f2a41c09",
    channel: "SMS",
    direction: "OUTBOUND",
    from: "+1 415 555 0100",
    to: "+1 415 555 0148",
    state: "delivered",
    httpCode: "200",
    latency: "284 ms",
    segments: 1,
    cost: "$0.0079",
    ts: "14:34:12Z",
    carrier: "AT&T Mobility US",
    steps: [
      { label: "API Queued", time: "14:34:11.71Z", ok: true },
      { label: "Carrier Hand-off", time: "14:34:11.84Z", ok: true },
      { label: "Handset DLR", time: "14:34:12.00Z", ok: true },
      { label: "Webhook 200 OK", time: "14:34:12.14Z", ok: true },
    ],
    carrierNote: {
      zh: "运营商直连回执确认已送达终端，状态回调在 142ms 内返回 200 OK。",
      en: "Direct Tier-1 carrier DLR confirmed handset delivery; status callback returned 200 OK in 142ms.",
    },
  },
  {
    sid: "VE41b90e7721",
    channel: "OTP",
    direction: "OUTBOUND",
    from: "Verify-Auth",
    to: "+44 20 7946 0921",
    state: "delivered",
    httpCode: "200",
    latency: "312 ms",
    segments: 1,
    cost: "$0.0500",
    ts: "14:33:58Z",
    carrier: "Vodafone UK",
    steps: [
      { label: "Fraud Guard Pass (0.04)", time: "14:33:57.62Z", ok: true },
      { label: "SMS Dispatched", time: "14:33:57.93Z", ok: true },
      { label: "OTP Verified (+18s)", time: "14:34:15.40Z", ok: true },
    ],
    carrierNote: {
      zh: "一次性验证码在 18 秒内完成用户核验，风控评分 0.04（低风险）。",
      en: "OTP verified by recipient within 18s; SMS pumping fraud score 0.04 (low risk).",
    },
  },
  {
    sid: "CA77d12f8840",
    channel: "VOICE",
    direction: "OUTBOUND",
    from: "+1 415 555 0148",
    to: "+81 3 5555 0182",
    state: "queued",
    httpCode: "202",
    latency: "95 ms",
    segments: 1,
    cost: "$0.0140",
    ts: "14:33:41Z",
    carrier: "NTT SIP Trunk AP1",
    steps: [
      { label: "SIP INVITE Sent", time: "14:33:41.04Z", ok: true },
      { label: "SRTP/TLS Negotiated", time: "14:33:41.13Z", ok: true },
      { label: "180 Ringing", time: "Pending", ok: true },
    ],
    carrierNote: {
      zh: "SIP 边缘节点已建立 SRTP/TLS 媒体加密通道，等待被叫振铃响应。",
      en: "SIP edge established SRTP/TLS media path on AP1; awaiting remote ring confirmation.",
    },
  },
  {
    sid: "SM33c09b5118",
    channel: "SMS",
    direction: "OUTBOUND",
    from: "+49 30 5550 0010",
    to: "+49 30 5550 1122",
    state: "throttled",
    httpCode: "429",
    latency: "42 ms",
    segments: 2,
    cost: "$0.0000",
    ts: "14:32:19Z",
    carrier: "Telekom DE",
    steps: [
      { label: "Sender Pool 120 MPS Cap", time: "14:32:19.02Z", ok: false },
      { label: "Backoff Queue (2s)", time: "14:32:21.02Z", ok: true },
    ],
    carrierNote: {
      zh: "触发发信号码池 120 MPS 速率上限（HTTP 429），已自动进入 2s 退避重试队列。",
      en: "Sender pool 120 MPS ceiling hit (HTTP 429); automatically queued for 2s backoff retry.",
    },
  },
  {
    sid: "SM19a44e0073",
    channel: "SMS",
    direction: "OUTBOUND",
    from: "SHORT-74821",
    to: "+1 206 555 0199",
    state: "undelivered",
    httpCode: "30008",
    latency: "618 ms",
    segments: 1,
    cost: "$0.0079",
    ts: "14:30:05Z",
    carrier: "T-Mobile US",
    steps: [
      { label: "API Accepted", time: "14:30:04.40Z", ok: true },
      { label: "Carrier Rejected (30008)", time: "14:30:05.02Z", ok: false },
    ],
    carrierNote: {
      zh: "错误码 30008：目标终端不可达或运营商拦截短码路由，建议降级至备案长号重发。",
      en: "Error 30008: handset unreachable or short-code blocked; retry via registered 10DLC long code.",
    },
  },
  {
    sid: "SM64d80f1942",
    channel: "SMS",
    direction: "INBOUND",
    from: "+1 650 555 0177",
    to: "+1 415 555 0100",
    state: "delivered",
    httpCode: "200",
    latency: "164 ms",
    segments: 1,
    cost: "$0.0075",
    ts: "14:28:47Z",
    carrier: "Verizon Wireless",
    steps: [
      { label: "Inbound SMS Received", time: "14:28:47.11Z", ok: true },
      { label: "Webhook POST 200 OK", time: "14:28:47.27Z", ok: true },
    ],
    carrierNote: {
      zh: "用户上行回复 STOP 退订关键词，已自动更新号码池退订清单并通知业务回调。",
      en: "Inbound STOP opt-out keyword processed; suppression list updated and webhook notified.",
    },
  },
];

function stateTone(state: Exclude<DeliveryState, "all">): PstBadgeTone {
  if (state === "delivered") return "success";
  if (state === "queued") return "primary";
  if (state === "throttled") return "warning";
  return "crimson";
}

export default function TwilioPasteWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navSection, setNavSection] = React.useState<NavSection>("logs");
  const [envMode, setEnvMode] = React.useState<"live" | "test">("live");
  const [query, setQuery] = React.useState("");
  const [stateFilter, setStateFilter] = React.useState<DeliveryState>("all");
  const [selectedSid, setSelectedSid] = React.useState(LOG_ROWS[0].sid);
  const [replayingSid, setReplayingSid] = React.useState<string | null>(null);
  const [replayedSids, setReplayedSids] = React.useState<string[]>([]);

  const channelScope =
    navSection === "messaging"
      ? "SMS"
      : navSection === "voice"
        ? "VOICE"
        : navSection === "verify"
          ? "OTP"
          : null;

  const filtered = LOG_ROWS.filter((row) => {
    const okNav = !channelScope || row.channel === channelScope;
    const okState = stateFilter === "all" || row.state === stateFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      row.sid.toLowerCase().includes(q) ||
      row.to.toLowerCase().includes(q) ||
      row.carrier.toLowerCase().includes(q) ||
      row.channel.toLowerCase().includes(q) ||
      row.httpCode.toLowerCase().includes(q);
    return okNav && okState && okQuery;
  });

  const active = filtered.find((r) => r.sid === selectedSid) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setQuery("");
    setStateFilter("all");
    setNavSection("logs");
  };

  const handleReplay = (sid: string) => {
    setReplayingSid(sid);
    window.setTimeout(() => {
      setReplayingSid(null);
      setReplayedSids((prev) => (prev.includes(sid) ? prev : [...prev, sid]));
    }, 420);
  };

  const navItems: { id: NavSection; icon: typeof Activity; zh: string; en: string }[] = [
    { id: "logs", icon: Activity, zh: "全部遥测日志", en: "Monitor Logs" },
    { id: "messaging", icon: MessageSquare, zh: "可编程短信", en: "Messaging" },
    { id: "voice", icon: PhoneCall, zh: "Voice SIP", en: "Voice SIP" },
    { id: "verify", icon: ShieldCheck, zh: "Verify OTP", en: "Verify OTP" },
    { id: "debugger", icon: Webhook, zh: "异常与告警", en: "Error Alerts" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-col lg:min-h-[680px] lg:flex-row">
        {/* Signature Deep Navy Twilio Console Left Rail */}
        <aside
          style={{
            backgroundColor: "var(--pst-rail)",
            borderColor: "var(--pst-rail-border)",
            color: "var(--pst-rail-ink)",
          }}
          className="flex shrink-0 flex-col justify-between border-b p-3.5 lg:w-56 lg:border-r lg:border-b-0"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <RelayWaveMark className="h-6 w-6" />
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--pst-font-display)" }}
                    className="truncate text-xs font-bold"
                  >
                    RelayPulse Console
                  </div>
                  <div
                    style={{ color: "var(--pst-rail-muted)", fontFamily: "var(--pst-font-mono)" }}
                    className="truncate text-[10px]"
                  >
                    AC8f21d0…90c4
                  </div>
                </div>
              </div>
              <span
                style={{ backgroundColor: "var(--pst-signal-red)" }}
                className="h-2 w-2 shrink-0 rounded-full"
                aria-hidden="true"
              />
            </div>

            {/* Live / Test Environment Switcher */}
            <div
              style={{
                backgroundColor: "var(--pst-rail-surface)",
                borderRadius: "var(--pst-radius-sm)",
              }}
              className="grid grid-cols-2 gap-1 p-1"
            >
              {(["live", "test"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setEnvMode(m)}
                  style={{
                    backgroundColor: envMode === m ? "var(--pst-primary)" : "transparent",
                    color: envMode === m ? "#ffffff" : "var(--pst-rail-muted)",
                    borderRadius: "var(--pst-radius-sm)",
                    fontFamily: "var(--pst-font-mono)",
                  }}
                  className="pst-btn-motion pst-focus-ring cursor-pointer py-1 text-[10px] font-semibold uppercase"
                >
                  {m === "live" ? "Live Creds" : "Test Creds"}
                </button>
              ))}
            </div>

            <nav aria-label="Console Navigation" className="flex gap-1 overflow-x-auto lg:flex-col">
              {navItems.map((item) => {
                const isSel = navSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNavSection(item.id);
                      if (item.id === "debugger") {
                        setStateFilter("undelivered");
                      } else if (stateFilter === "undelivered") {
                        setStateFilter("all");
                      }
                    }}
                    style={{
                      backgroundColor: isSel ? "var(--pst-rail-surface)" : "transparent",
                      color: isSel ? "var(--pst-rail-ink)" : "var(--pst-rail-muted)",
                      borderLeftColor: isSel ? "var(--pst-primary)" : "transparent",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="pst-btn-motion pst-focus-ring flex shrink-0 cursor-pointer items-center gap-2 border-l-2 px-2.5 py-2 text-left text-xs font-medium whitespace-nowrap hover:text-white"
                  >
                    <PstIcon icon={item.icon} size="sm" />
                    <span>{isZh ? item.zh : item.en}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div
            style={{
              backgroundColor: "var(--pst-rail-surface)",
              borderColor: "var(--pst-rail-border)",
              borderRadius: "var(--pst-radius-sm)",
            }}
            className="mt-4 hidden space-y-1.5 border p-2.5 text-[11px] lg:block"
          >
            <div className="flex items-center justify-between">
              <span style={{ color: "var(--pst-rail-muted)" }}>
                {isZh ? "账户余额" : "Account Balance"}
              </span>
              <span
                style={{ fontFamily: "var(--pst-font-mono)" }}
                className="pst-tabular font-semibold"
              >
                $418.60
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#6ee39c]">
              <PstIcon icon={KeyRound} size="xs" />
              <span>{envMode === "live" ? "US1 Production" : "Sandbox Mode"}</span>
            </div>
          </div>
        </aside>

        {/* Main Console Workspace Area */}
        <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--pst-font-display)" }}
                  className="text-lg font-bold tracking-[-0.02em] sm:text-xl"
                >
                  {isZh ? "消息与语音遥测日志" : "Programmable Comms Monitor"}
                </h1>
                <PstBadge tone={envMode === "live" ? "success" : "warning"} dot>
                  {envMode === "live" ? "LIVE" : "SANDBOX"}
                </PstBadge>
              </div>
              <p style={{ color: "var(--pst-ink-muted)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "按 Message SID、E.164 号码或运营商错误码实时检视投递链路并重放状态回调。"
                  : "Inspect live Message SIDs, E.164 recipients, carrier error codes, and replay delivery webhooks."}
              </p>
            </div>
            <PstButton variant="secondary" size="sm" onClick={resetFilters}>
              <PstIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Clear Filters"}</span>
            </PstButton>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: isZh ? "24h 送达率" : "24h Delivery",
                val: "99.84%",
                badge: "+0.08%",
                tone: "success" as PstBadgeTone,
              },
              {
                label: isZh ? "中位回执延迟" : "Median DLR",
                val: "284 ms",
                badge: "P50",
                tone: "primary" as PstBadgeTone,
              },
              {
                label: isZh ? "触发限流 429" : "Throttled 429",
                val: "1",
                badge: "120 MPS",
                tone: "warning" as PstBadgeTone,
              },
              {
                label: isZh ? "运营商失败" : "Undelivered",
                val: "1",
                badge: "Err 30008",
                tone: "crimson" as PstBadgeTone,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  backgroundColor: "var(--pst-surface)",
                  borderColor: "var(--pst-border)",
                  borderRadius: "var(--pst-radius-md)",
                  boxShadow: "var(--pst-shadow-card)",
                }}
                className="min-w-0 border p-3"
              >
                <div className="flex items-center justify-between gap-1">
                  <span style={{ color: "var(--pst-ink-muted)" }} className="truncate text-[11px]">
                    {kpi.label}
                  </span>
                  <PstBadge tone={kpi.tone}>{kpi.badge}</PstBadge>
                </div>
                <div
                  style={{ fontFamily: "var(--pst-font-mono)" }}
                  className="pst-tabular mt-1.5 text-lg font-bold"
                >
                  {kpi.val}
                </div>
              </div>
            ))}
          </div>

          {/* Search & Status Filter Strip */}
          <div
            style={{
              backgroundColor: "var(--pst-surface)",
              borderColor: "var(--pst-border)",
              borderRadius: "var(--pst-radius-md)",
              boxShadow: "var(--pst-shadow-card)",
            }}
            className="flex flex-col gap-3 border p-3.5 lg:flex-row lg:items-center lg:justify-between"
          >
            <div
              style={{
                backgroundColor: "var(--pst-surface)",
                borderColor: "var(--pst-border-strong)",
                borderRadius: "var(--pst-radius-sm)",
              }}
              className="pst-input-shell flex h-9 min-w-[200px] flex-1 items-center gap-2 border px-2.5 lg:max-w-sm"
            >
              <span style={{ color: "var(--pst-ink-muted)" }}>
                <PstIcon icon={Search} size="sm" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "搜索 SID、号码、运营商或错误码..."
                    : "Search SID, E.164, carrier, or code..."
                }
                aria-label={isZh ? "筛选通信遥测日志" : "Filter message telemetry logs"}
                style={{ color: "var(--pst-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All", tone: "neutral" },
                  { id: "delivered", label: "Delivered", tone: "success" },
                  { id: "queued", label: "Queued", tone: "primary" },
                  { id: "throttled", label: "Throttled", tone: "warning" },
                  { id: "undelivered", label: "Undelivered", tone: "crimson" },
                ] as const
              ).map((chip) => (
                <PstBadge
                  key={chip.id}
                  tone={chip.tone}
                  dot={chip.id !== "all"}
                  interactive
                  selected={stateFilter === chip.id}
                  onClick={() => setStateFilter(chip.id)}
                >
                  {chip.label}
                </PstBadge>
              ))}
            </div>
          </div>

          {/* Message Logs Table + SID Trace Inspector */}
          <div className="grid gap-4 xl:grid-cols-12">
            <PstCard
              title={isZh ? "实时投递记录" : "Delivery Event Stream"}
              right={
                <PstBadge tone="primary">
                  {filtered.length} / {LOG_ROWS.length}
                </PstBadge>
              }
              className="xl:col-span-8"
              bodyClassName="p-0"
            >
              {filtered.length === 0 ? (
                <div className="space-y-3 p-5">
                  <PstCallout
                    tone="warning"
                    title={isZh ? "未找到匹配的通信记录" : "No Matching Telemetry Logs"}
                  >
                    {isZh
                      ? "当前 SID 关键字与投递状态筛选组合无命中记录。"
                      : "Zero delivery logs match your current search string and status filter."}
                  </PstCallout>
                  <PstButton variant="primary" size="sm" onClick={resetFilters}>
                    <PstIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复全部日志" : "Show All Messages"}
                  </PstButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--pst-surface-subtle)",
                          borderColor: "var(--pst-divider)",
                          color: "var(--pst-ink-muted)",
                        }}
                        className="border-b text-[10px] font-semibold tracking-wider uppercase"
                      >
                        <th className="px-3.5 py-2.5">Message SID</th>
                        <th className="px-3.5 py-2.5">{isZh ? "目标号码" : "Recipient"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "投递状态" : "Status"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "代码" : "Code"}</th>
                        <th className="px-3.5 py-2.5 text-right">
                          {isZh ? "费用 / 延迟" : "Cost / Latency"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const sel = active?.sid === row.sid;
                        return (
                          <tr
                            key={row.sid}
                            onClick={() => setSelectedSid(row.sid)}
                            style={{
                              backgroundColor: sel ? "var(--pst-primary-soft)" : "transparent",
                              borderColor: "var(--pst-divider)",
                            }}
                            className="pst-btn-motion cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-3.5 py-2.5 whitespace-nowrap">
                              <div
                                style={{
                                  fontFamily: "var(--pst-font-mono)",
                                  color: "var(--pst-primary-ink)",
                                }}
                                className="font-semibold"
                              >
                                {row.sid}
                              </div>
                              <div
                                style={{ color: "var(--pst-ink-muted)" }}
                                className="text-[10px]"
                              >
                                {row.channel} · {row.direction} · {row.ts}
                              </div>
                            </td>
                            <td className="px-3.5 py-2.5 whitespace-nowrap">
                              <div
                                style={{ fontFamily: "var(--pst-font-mono)" }}
                                className="pst-tabular font-medium"
                              >
                                {row.to}
                              </div>
                              <div
                                style={{ color: "var(--pst-ink-muted)" }}
                                className="text-[10px]"
                              >
                                {row.carrier}
                              </div>
                            </td>
                            <td className="px-3.5 py-2.5 whitespace-nowrap">
                              <PstBadge tone={stateTone(row.state)} dot>
                                {row.state.toUpperCase()}
                              </PstBadge>
                            </td>
                            <td
                              style={{ fontFamily: "var(--pst-font-mono)" }}
                              className="pst-tabular px-3.5 py-2.5 font-semibold whitespace-nowrap"
                            >
                              {row.httpCode}
                            </td>
                            <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                              <div
                                style={{ fontFamily: "var(--pst-font-mono)" }}
                                className="pst-tabular font-medium"
                              >
                                {row.cost}
                              </div>
                              <div
                                style={{
                                  color: "var(--pst-ink-muted)",
                                  fontFamily: "var(--pst-font-mono)",
                                }}
                                className="pst-tabular text-[10px]"
                              >
                                {row.latency}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </PstCard>

            {/* Right-Hand SID Delivery Diagnostics & Carrier Trace */}
            <PstCard
              title={isZh ? "SID 链路诊断" : "SID Trace Inspector"}
              right={
                active ? (
                  <PstBadge tone={stateTone(active.state)}>{active.httpCode}</PstBadge>
                ) : undefined
              }
              elevated
              className="xl:col-span-4"
              bodyClassName="space-y-3.5 p-4"
            >
              {active ? (
                <>
                  <div
                    style={{
                      backgroundColor: "var(--pst-surface-code)",
                      borderColor: "var(--pst-border)",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="space-y-1.5 border p-3"
                  >
                    <div
                      style={{ fontFamily: "var(--pst-font-mono)" }}
                      className="text-xs font-bold"
                    >
                      {active.sid}
                    </div>
                    <div
                      style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                      className="text-[11px]"
                    >
                      {active.from} → {active.to}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <PstBadge tone="neutral">{active.carrier}</PstBadge>
                      <PstBadge tone="neutral">{active.segments} seg</PstBadge>
                      <PstBadge tone="neutral">{active.cost}</PstBadge>
                    </div>
                  </div>

                  {/* Step-by-step Carrier Delivery Timeline */}
                  <div className="space-y-2">
                    <div
                      style={{ color: "var(--pst-ink-secondary)" }}
                      className="text-[11px] font-semibold tracking-wider uppercase"
                    >
                      {isZh ? "投递追踪事件" : "Carrier Trace"}
                    </div>
                    <div className="space-y-1.5">
                      {active.steps.map((step) => (
                        <div
                          key={step.label}
                          style={{ borderColor: "var(--pst-divider)" }}
                          className="flex items-center justify-between gap-2 border-b pb-1.5 text-[11px] last:border-b-0 last:pb-0"
                        >
                          <span className="flex min-w-0 items-center gap-1.5 font-medium">
                            <span
                              style={{
                                backgroundColor: step.ok
                                  ? "var(--pst-success)"
                                  : "var(--pst-crimson)",
                              }}
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                            <span className="truncate">{step.label}</span>
                          </span>
                          <span
                            style={{
                              color: "var(--pst-ink-muted)",
                              fontFamily: "var(--pst-font-mono)",
                            }}
                            className="pst-tabular shrink-0 text-[10px]"
                          >
                            {step.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <PstCallout
                    tone={
                      active.state === "delivered"
                        ? "success"
                        : active.state === "queued"
                          ? "primary"
                          : active.state === "throttled"
                            ? "warning"
                            : "crimson"
                    }
                    title={isZh ? "运营商遥测说明" : "Carrier Telemetry Detail"}
                  >
                    {active.carrierNote[isZh ? "zh" : "en"]}
                  </PstCallout>

                  <div className="flex flex-wrap items-center gap-2">
                    <PstButton
                      variant="primary"
                      size="sm"
                      loading={replayingSid === active.sid}
                      onClick={() => handleReplay(active.sid)}
                    >
                      {replayingSid !== active.sid && <PstIcon icon={RefreshCw} size="xs" />}
                      {isZh ? "重放状态回调" : "Replay Webhook"}
                    </PstButton>
                    {replayedSids.includes(active.sid) && (
                      <span
                        style={{ color: "var(--pst-success-ink)" }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold"
                      >
                        <PstIcon icon={CheckCircle2} size="xs" />
                        {isZh ? "已重发 200" : "Replayed 200"}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <p style={{ color: "var(--pst-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "选择左侧消息记录以查看遥测详情。"
                    : "Select a message row to inspect diagnostics."}
                </p>
              )}
            </PstCard>
          </div>
        </div>
      </div>
    </div>
  );
}
