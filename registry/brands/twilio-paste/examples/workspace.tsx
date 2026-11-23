import { RotateCcw, Search, Webhook } from "lucide-react";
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

interface MessageLogRow {
  sid: string;
  channel: "SMS" | "VOICE" | "OTP";
  to: string;
  state: Exclude<DeliveryState, "all">;
  httpCode: string;
  latency: string;
  ts: string;
  carrierNote: { zh: string; en: string };
}

const LOG_ROWS: MessageLogRow[] = [
  {
    sid: "SM98f2a41c09",
    channel: "SMS",
    to: "+1 415 555 0148",
    state: "delivered",
    httpCode: "200",
    latency: "284 ms",
    ts: "14:34:12Z",
    carrierNote: {
      zh: "运营商直连回执确认已送达终端，Webhook 回调返回 200 OK。",
      en: "Direct carrier DLR confirmed handset delivery; webhook returned 200 OK.",
    },
  },
  {
    sid: "VE41b90e7721",
    channel: "OTP",
    to: "+44 20 7946 0921",
    state: "delivered",
    httpCode: "200",
    latency: "312 ms",
    ts: "14:33:58Z",
    carrierNote: {
      zh: "一次性验证码在 18 秒内完成用户核验，风控评分 0.04（低风险）。",
      en: "OTP verified by user within 18s; fraud risk score 0.04 (low risk).",
    },
  },
  {
    sid: "CA77d12f8840",
    channel: "VOICE",
    to: "+81 3 5555 0182",
    state: "queued",
    httpCode: "202",
    latency: "95 ms",
    ts: "14:33:41Z",
    carrierNote: {
      zh: "SIP 边缘节点正在建立 SRTP/TLS 媒体通道，等待被叫振铃响应。",
      en: "SIP edge establishing SRTP/TLS media path; awaiting remote ring.",
    },
  },
  {
    sid: "SM33c09b5118",
    channel: "SMS",
    to: "+49 30 5550 1122",
    state: "throttled",
    httpCode: "429",
    latency: "42 ms",
    ts: "14:32:19Z",
    carrierNote: {
      zh: "触发发信号码池 120 MPS 上限（HTTP 429），已自动进入 2s 退避重试队列。",
      en: "Sender pool 120 MPS ceiling hit (HTTP 429); queued for 2s exponential backoff.",
    },
  },
  {
    sid: "SM19a44e0073",
    channel: "SMS",
    to: "+1 206 555 0199",
    state: "undelivered",
    httpCode: "30008",
    latency: "618 ms",
    ts: "14:30:05Z",
    carrierNote: {
      zh: "错误码 30008：目标终端停机或拒绝短码路由，建议降级至备案长号重发。",
      en: "Error 30008: handset unreachable or short code blocked; retry via registered long code.",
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
  const [query, setQuery] = React.useState("");
  const [stateFilter, setStateFilter] = React.useState<DeliveryState>("all");
  const [selectedSid, setSelectedSid] = React.useState(LOG_ROWS[0].sid);

  const filtered = LOG_ROWS.filter((row) => {
    const okState = stateFilter === "all" || row.state === stateFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      row.sid.toLowerCase().includes(q) ||
      row.to.toLowerCase().includes(q) ||
      row.channel.toLowerCase().includes(q) ||
      row.httpCode.toLowerCase().includes(q);
    return okState && okQuery;
  });

  const active = filtered.find((r) => r.sid === selectedSid) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setQuery("");
    setStateFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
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
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
            <RelayWaveMark className="h-6 w-6" />
            <div
              style={{
                backgroundColor: "var(--pst-surface)",
                borderColor: "var(--pst-border-strong)",
                borderRadius: "var(--pst-radius-sm)",
              }}
              className="pst-input-shell flex h-8 min-w-[180px] flex-1 items-center gap-2 border px-2.5 sm:max-w-xs"
            >
              <span style={{ color: "var(--pst-ink-muted)" }}>
                <PstIcon icon={Search} size="sm" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索 SID、号码或状态码..." : "Search SID, phone, or code..."}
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

          <PstButton variant="secondary" size="sm" onClick={resetFilters}>
            <PstIcon icon={RotateCcw} size="xs" />
            {isZh ? "重置筛选" : "Reset"}
          </PstButton>
        </div>

        {/* Message Logs Table + SID Payload Inspector */}
        <div className="grid gap-4 lg:grid-cols-12">
          <PstCard
            title={isZh ? "消息与语音遥测日志" : "Programmable Comms Delivery Logs"}
            right={
              <PstBadge tone="primary">
                {filtered.length} / {LOG_ROWS.length}
              </PstBadge>
            }
            className="lg:col-span-8"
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
                  {isZh ? "恢复全部日志" : "Reset All Filters"}
                </PstButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pst-surface-subtle)",
                        borderColor: "var(--pst-divider)",
                        color: "var(--pst-ink-muted)",
                      }}
                      className="border-b text-[10px] font-semibold tracking-wider uppercase"
                    >
                      <th className="px-3.5 py-2.5">SID</th>
                      <th className="px-3.5 py-2.5">{isZh ? "目标号码" : "Recipient"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "状态码" : "Code"}</th>
                      <th className="px-3.5 py-2.5 text-right">{isZh ? "延迟" : "Latency"}</th>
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
                          <td className="whitespace-nowrap px-3.5 py-2.5">
                            <div
                              style={{
                                fontFamily: "var(--pst-font-mono)",
                                color: "var(--pst-primary-ink)",
                              }}
                              className="font-semibold"
                            >
                              {row.sid}
                            </div>
                            <div style={{ color: "var(--pst-ink-muted)" }} className="text-[10px]">
                              {row.channel} · {row.ts}
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--pst-font-mono)" }}
                            className="pst-tabular whitespace-nowrap px-3.5 py-2.5"
                          >
                            {row.to}
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5">
                            <PstBadge tone={stateTone(row.state)} dot>
                              {row.state.toUpperCase()}
                            </PstBadge>
                          </td>
                          <td
                            style={{ fontFamily: "var(--pst-font-mono)" }}
                            className="pst-tabular whitespace-nowrap px-3.5 py-2.5 font-medium"
                          >
                            {row.httpCode}
                          </td>
                          <td
                            style={{ fontFamily: "var(--pst-font-mono)" }}
                            className="pst-tabular whitespace-nowrap px-3.5 py-2.5 text-right"
                          >
                            {row.latency}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </PstCard>

          <PstCard
            title={isZh ? "SID 投递诊断检视" : "SID Delivery Diagnostics"}
            right={
              active ? (
                <PstBadge tone={stateTone(active.state)}>{active.httpCode}</PstBadge>
              ) : undefined
            }
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-4"
          >
            {active ? (
              <>
                <div>
                  <div
                    style={{ fontFamily: "var(--pst-font-mono)" }}
                    className="text-sm font-semibold"
                  >
                    {active.sid}
                  </div>
                  <div
                    style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                    className="mt-0.5 text-[11px]"
                  >
                    {active.channel} → {active.to} ({active.latency})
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
                <PstButton variant="secondary" size="sm">
                  <PstIcon icon={Webhook} size="xs" />
                  {isZh ? "在调试台重放回调" : "Replay in Debugger"}
                </PstButton>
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
  );
}
