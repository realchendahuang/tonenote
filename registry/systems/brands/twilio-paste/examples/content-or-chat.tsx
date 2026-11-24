import { Check, Copy, Play, ShieldAlert, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  PstBadge,
  PstButton,
  PstCallout,
  PstCard,
  PstIcon,
  PstSwitch,
  RelayWaveMark,
  type PstBadgeTone,
} from "../primitives";

interface AttemptRecord {
  attempt: string;
  status: string;
  latency: string;
  note: { zh: string; en: string };
}

interface WebhookTemplate {
  id: string;
  event: string;
  label: { zh: string; en: string };
  tone: PstBadgeTone;
  statusCode: string;
  signature: string;
  endpoint: string;
  payload: Record<string, unknown>;
  timeline: AttemptRecord[];
}

const WEBHOOK_TEMPLATES: WebhookTemplate[] = [
  {
    id: "delivered",
    event: "message.delivered",
    label: { zh: "短信送达回执", en: "message.delivered" },
    tone: "success",
    statusCode: "200 OK",
    endpoint: "https://hooks.relaypulse.io/v1/sms-status",
    signature: "t=1732356852,v1=8c4f1a92e0d7b64a31f5c20911e7d82a",
    payload: {
      event: "message.delivered",
      sid: "SM98f2a41c09",
      account_sid: "AC8f21d0c94e7a",
      channel: "sms",
      to: "+14155550148",
      carrier_code: "200",
      segments: 1,
      delivered_at: "2026-11-23T14:34:12Z",
    },
    timeline: [
      {
        attempt: "#1",
        status: "200 OK",
        latency: "142 ms",
        note: {
          zh: "HMAC 验签通过并立即返回 200 OK 确认接收",
          en: "HMAC verified & acknowledged 200 OK on first attempt",
        },
      },
    ],
  },
  {
    id: "otp",
    event: "verify.otp_verified",
    label: { zh: "OTP 核验通过", en: "verify.otp_verified" },
    tone: "primary",
    statusCode: "200 OK",
    endpoint: "https://hooks.relaypulse.io/v1/verify-events",
    signature: "t=1732356838,v1=3b109ea4c77211d8a5e09f24c83011bb",
    payload: {
      event: "verify.otp_verified",
      sid: "VE41b90e7721",
      service_sid: "VA41e290c88a",
      to: "+442079460921",
      fraud_guard_score: 0.04,
      elapsed_seconds: 18,
    },
    timeline: [
      {
        attempt: "#1",
        status: "200 OK",
        latency: "118 ms",
        note: { zh: "身份会话已升级为已验证状态", en: "Auth session upgraded to verified state" },
      },
    ],
  },
  {
    id: "fallback",
    event: "sip.edge_failover",
    label: { zh: "SIP 故障切换", en: "sip.edge_failover" },
    tone: "warning",
    statusCode: "202 RETRIED",
    endpoint: "https://hooks.relaypulse.io/v1/voice-alerts",
    signature: "t=1732356740,v1=f92a77c0411b82d390e6a41b5520c9ee",
    payload: {
      event: "sip.edge_failover",
      call_sid: "CA77d12f8840",
      primary_edge: "eu-west-1",
      failover_edge: "eu-central-1",
      reason: "UPSTREAM_503_REROUTED",
    },
    timeline: [
      {
        attempt: "#1",
        status: "503 ERR",
        latency: "510 ms",
        note: {
          zh: "主回调端点超时，触发 2s 指数退避重试",
          en: "Primary endpoint timed out; 2s exponential backoff queued",
        },
      },
      {
        attempt: "#2",
        status: "200 OK",
        latency: "164 ms",
        note: {
          zh: "备用回调端点成功接收故障切换事件",
          en: "Fallback endpoint accepted failover callback",
        },
      },
    ],
  },
];

export default function TwilioPasteContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tplIdx, setTplIdx] = React.useState(0);
  const [verifyHmac, setVerifyHmac] = React.useState(true);
  const [inspectTab, setInspectTab] = React.useState<"request" | "response">("request");
  const [replaying, setReplaying] = React.useState(false);
  const [extraAttempts, setExtraAttempts] = React.useState<Record<string, AttemptRecord[]>>({});
  const [copied, setCopied] = React.useState(false);

  const tpl = WEBHOOK_TEMPLATES[tplIdx];
  const combinedTimeline = [...tpl.timeline, ...(extraAttempts[tpl.id] ?? [])];

  const handleReplay = () => {
    setReplaying(true);
    window.setTimeout(() => {
      setReplaying(false);
      setExtraAttempts((prev) => {
        const cur = prev[tpl.id] ?? [];
        const nextIdx = tpl.timeline.length + cur.length + 1;
        const entry: AttemptRecord = {
          attempt: `#${nextIdx}`,
          status: verifyHmac ? "200 OK" : "401 UNAUTH",
          latency: verifyHmac ? "128 ms" : "34 ms",
          note: verifyHmac
            ? {
                zh: "手动重放通过 HMAC-SHA256 校验并成功入库",
                en: "Manual replay passed HMAC-SHA256 verification and returned 200 OK",
              }
            : {
                zh: "缺少签名头，下游服务按安全策略返回 HTTP 401 拒绝",
                en: "Missing signature header; downstream rejected with HTTP 401",
              },
        };
        return { ...prev, [tpl.id]: [...cur, entry] };
      });
    }, 420);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Deep Navy Debugger Sub-Bar */}
      <header
        style={{
          backgroundColor: "var(--pst-rail)",
          borderColor: "var(--pst-rail-border)",
          color: "var(--pst-rail-ink)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <RelayWaveMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--pst-font-display)" }}
                  className="text-sm font-bold sm:text-base"
                >
                  {isZh ? "Webhook 验签调试与重放台" : "Webhook Debugger & Replay Studio"}
                </h1>
                <PstBadge tone={tpl.tone} dot>
                  {tpl.statusCode}
                </PstBadge>
              </div>
              <p style={{ color: "var(--pst-rail-muted)" }} className="truncate text-xs">
                {isZh
                  ? "选择实时回调事件、模拟 HMAC-SHA256 签名验证并检查重试时间轴。"
                  : "Inspect live callback events, test HMAC-SHA256 signatures, and replay deliveries."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PstButton
              variant="secondary"
              size="sm"
              onClick={() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1100);
              }}
            >
              <PstIcon icon={copied ? Check : Copy} size="xs" />
              {copied ? (isZh ? "已复制 JSON" : "Copied") : isZh ? "复制负载" : "Copy JSON"}
            </PstButton>
            <PstButton variant="primary" size="sm" loading={replaying} onClick={handleReplay}>
              {!replaying && <PstIcon icon={Play} size="xs" />}
              {isZh ? "模拟重放回调" : "Replay Callback"}
            </PstButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Event Stream Templates, HMAC Switch & Live Retry Timeline */}
          <PstCard
            title={isZh ? "回调事件与重试记录" : "Events & Delivery Attempts"}
            right={
              <PstBadge tone="primary">
                {combinedTimeline.length} {isZh ? "次尝试" : "attempts"}
              </PstBadge>
            }
            className="lg:col-span-5"
            bodyClassName="space-y-4 p-4"
          >
            <div className="space-y-2">
              {WEBHOOK_TEMPLATES.map((item, idx) => {
                const sel = idx === tplIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTplIdx(idx)}
                    style={{
                      backgroundColor: sel ? "var(--pst-primary-soft)" : "var(--pst-surface-code)",
                      borderColor: sel ? "var(--pst-primary)" : "var(--pst-border)",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="pst-btn-motion pst-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                  >
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--pst-font-mono)" }}
                        className="truncate text-xs font-semibold"
                      >
                        {item.event}
                      </div>
                      <div
                        style={{ color: "var(--pst-ink-muted)" }}
                        className="truncate text-[11px]"
                      >
                        {item.label[isZh ? "zh" : "en"]}
                      </div>
                    </div>
                    <PstBadge tone={item.tone} dot>
                      {item.statusCode}
                    </PstBadge>
                  </button>
                );
              })}
            </div>

            <div style={{ borderColor: "var(--pst-divider)" }} className="border-t pt-3.5">
              <PstSwitch
                checked={verifyHmac}
                onChange={setVerifyHmac}
                label={
                  isZh
                    ? "附带 X-RelayPulse-Signature 签名头"
                    : "Attach X-RelayPulse-Signature Header"
                }
                helpText={
                  isZh
                    ? "关闭后点击重放，可验证业务端对未签名请求的 HTTP 401 拒绝响应。"
                    : "Toggle off and click Replay to verify HTTP 401 rejection on unsigned calls."
                }
              />
            </div>

            <div className="space-y-2">
              <div style={{ color: "var(--pst-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "投递重试时间轴" : "Delivery Attempt Timeline"}
              </div>
              {combinedTimeline.map((step) => {
                const isFail = step.status.startsWith("4") || step.status.startsWith("5");
                return (
                  <div
                    key={step.attempt}
                    style={{
                      backgroundColor: "var(--pst-surface-code)",
                      borderColor: isFail ? "var(--pst-border-error)" : "var(--pst-border)",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="pst-panel-in space-y-1 border p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        style={{
                          fontFamily: "var(--pst-font-mono)",
                          color: isFail ? "var(--pst-crimson-ink)" : "var(--pst-ink)",
                        }}
                        className="font-semibold"
                      >
                        Attempt {step.attempt} · {step.status}
                      </span>
                      <span
                        style={{
                          color: "var(--pst-ink-muted)",
                          fontFamily: "var(--pst-font-mono)",
                        }}
                        className="pst-tabular text-[11px]"
                      >
                        {step.latency}
                      </span>
                    </div>
                    <p style={{ color: "var(--pst-ink-secondary)" }} className="text-[11px]">
                      {step.note[isZh ? "zh" : "en"]}
                    </p>
                  </div>
                );
              })}
            </div>
          </PstCard>

          {/* Right: HTTP Headers & Request/Response Inspector */}
          <PstCard
            title={isZh ? "HTTP 请求与响应检视" : "HTTP Request & Response Inspector"}
            subtitle={tpl.endpoint}
            right={
              <div className="flex items-center gap-1">
                {(["request", "response"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setInspectTab(tab)}
                    style={{
                      backgroundColor:
                        inspectTab === tab ? "var(--pst-primary)" : "var(--pst-surface-subtle)",
                      color:
                        inspectTab === tab
                          ? "var(--pst-ink-on-primary)"
                          : "var(--pst-ink-secondary)",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="pst-btn-motion pst-focus-ring cursor-pointer px-2.5 py-1 text-[11px] font-semibold"
                  >
                    {tab === "request"
                      ? isZh
                        ? "请求负载"
                        : "Request"
                      : isZh
                        ? "下游响应"
                        : "Response"}
                  </button>
                ))}
              </div>
            }
            elevated
            className="lg:col-span-7"
            bodyClassName="space-y-3.5 p-4"
          >
            {inspectTab === "request" ? (
              <>
                <div
                  style={{
                    backgroundColor: "var(--pst-surface-code)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                    fontFamily: "var(--pst-font-mono)",
                  }}
                  className="space-y-1.5 overflow-x-auto border p-3 text-[11px]"
                >
                  <div>
                    <span style={{ color: "var(--pst-ink-muted)" }}>POST </span>
                    <span className="font-semibold">{tpl.endpoint}</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--pst-ink-muted)" }}>Content-Type: </span>
                    <span>application/json; charset=utf-8</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--pst-ink-muted)" }}>X-RelayPulse-Event: </span>
                    <span style={{ color: "var(--pst-primary-ink)" }}>{tpl.event}</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--pst-ink-muted)" }}>X-RelayPulse-Signature: </span>
                    <span
                      style={{
                        color: verifyHmac ? "var(--pst-success-ink)" : "var(--pst-crimson-ink)",
                      }}
                    >
                      {verifyHmac ? tpl.signature : "<omitted — unsigned sandbox test>"}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--pst-surface-code)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="overflow-x-auto border p-3.5"
                >
                  <pre
                    style={{ fontFamily: "var(--pst-font-mono)", color: "var(--pst-ink)" }}
                    className="text-xs leading-relaxed"
                  >
                    {JSON.stringify(tpl.payload, null, 2)}
                  </pre>
                </div>
              </>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--pst-surface-code)",
                  borderColor: "var(--pst-border)",
                  borderRadius: "var(--pst-radius-sm)",
                  fontFamily: "var(--pst-font-mono)",
                }}
                className="space-y-2.5 overflow-x-auto border p-4 text-xs"
              >
                <div className="flex items-center gap-2">
                  <PstBadge tone={verifyHmac ? "success" : "crimson"} dot>
                    {verifyHmac ? "HTTP/2 200 OK" : "HTTP/2 401 UNAUTHORIZED"}
                  </PstBadge>
                  <span
                    style={{ color: "var(--pst-ink-muted)" }}
                    className="pst-tabular text-[11px]"
                  >
                    {verifyHmac ? "128 ms" : "34 ms"}
                  </span>
                </div>
                <pre style={{ color: "var(--pst-ink)" }} className="leading-relaxed">
                  {JSON.stringify(
                    verifyHmac
                      ? {
                          ok: true,
                          acknowledged: tpl.event,
                          signature_verified: true,
                          idempotency_key: `evt_${tpl.id}_98f2`,
                        }
                      : {
                          ok: false,
                          error: "INVALID_HMAC_SIGNATURE",
                          message: "Missing X-RelayPulse-Signature header",
                        },
                    null,
                    2
                  )}
                </pre>
              </div>
            )}

            <PstCallout
              tone={verifyHmac ? "success" : "crimson"}
              title={
                verifyHmac
                  ? isZh
                    ? "HMAC-SHA256 签名验证通过"
                    : "HMAC-SHA256 Signature Verified"
                  : isZh
                    ? "未附带签名头（仅限沙盒调试）"
                    : "Unsigned Request (Sandbox Test Only)"
              }
            >
              <span className="inline-flex items-center gap-1.5">
                <PstIcon icon={verifyHmac ? ShieldCheck : ShieldAlert} size="xs" />
                <span>
                  {verifyHmac
                    ? isZh
                      ? "摘要时间戳在 300s 防重放窗口内，可安全重放至生产回调端点。"
                      : "Timestamp falls inside the 300s anti-replay window; safe for production replay."
                    : isZh
                      ? "生产回调服务应拒绝缺少签名头的请求并返回 HTTP 401。"
                      : "Production receivers must reject unsigned webhook payloads with HTTP 401."}
                </span>
              </span>
            </PstCallout>
          </PstCard>
        </div>
      </main>
    </div>
  );
}
