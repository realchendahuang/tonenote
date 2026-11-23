import { Check, Copy, Play } from "lucide-react";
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

interface WebhookTemplate {
  id: string;
  event: string;
  label: { zh: string; en: string };
  tone: PstBadgeTone;
  statusCode: string;
  signature: string;
  payload: Record<string, unknown>;
  timeline: {
    attempt: string;
    status: string;
    latency: string;
    note: { zh: string; en: string };
  }[];
}

const WEBHOOK_TEMPLATES: WebhookTemplate[] = [
  {
    id: "delivered",
    event: "message.delivered",
    label: { zh: "短信送达回执", en: "message.delivered" },
    tone: "success",
    statusCode: "200 OK",
    signature: "t=1732356852,v1=8c4f1a92e0d7b64a31f5c20911e7d82a",
    payload: {
      event: "message.delivered",
      sid: "SM98f2a41c09",
      channel: "sms",
      to: "+14155550148",
      carrierCode: "200",
      deliveredAt: "2026-11-23T14:34:12Z",
    },
    timeline: [
      {
        attempt: "#1",
        status: "200 OK",
        latency: "142 ms",
        note: {
          zh: "HMAC 验签通过并立即确认接收",
          en: "HMAC verified & acknowledged on first attempt",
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
    signature: "t=1732356838,v1=3b109ea4c77211d8a5e09f24c83011bb",
    payload: {
      event: "verify.otp_verified",
      sid: "VE41b90e7721",
      to: "+442079460921",
      riskScore: 0.04,
      elapsedSeconds: 18,
    },
    timeline: [
      {
        attempt: "#1",
        status: "200 OK",
        latency: "118 ms",
        note: { zh: "身份会话已升级为已验证状态", en: "Session upgraded to verified state" },
      },
    ],
  },
  {
    id: "fallback",
    event: "sip.edge_failover",
    label: { zh: "SIP 故障切换", en: "sip.edge_failover" },
    tone: "warning",
    statusCode: "202 RETRIED",
    signature: "t=1732356740,v1=f92a77c0411b82d390e6a41b5520c9ee",
    payload: {
      event: "sip.edge_failover",
      callSid: "CA77d12f8840",
      primaryEdge: "eu-west-1",
      failoverEdge: "eu-central-1",
      reason: "UPSTREAM_503_REROUTED",
    },
    timeline: [
      {
        attempt: "#1",
        status: "503 ERR",
        latency: "510 ms",
        note: {
          zh: "主回调端点超时，触发 2s 退避",
          en: "Primary endpoint timed out; 2s backoff queued",
        },
      },
      {
        attempt: "#2",
        status: "200 OK",
        latency: "164 ms",
        note: {
          zh: "备用回调端点成功接收故障切换事件",
          en: "Fallback endpoint accepted failover event",
        },
      },
    ],
  },
];

export default function TwilioPasteContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tplIdx, setTplIdx] = React.useState(0);
  const [verifyHmac, setVerifyHmac] = React.useState(true);
  const [replaying, setReplaying] = React.useState(false);
  const [replayCount, setReplayCount] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  const tpl = WEBHOOK_TEMPLATES[tplIdx];

  const handleReplay = () => {
    setReplaying(true);
    window.setTimeout(() => {
      setReplaying(false);
      setReplayCount((c) => c + 1);
    }, 440);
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
        <header
          style={{
            backgroundColor: "var(--pst-surface)",
            borderColor: "var(--pst-border)",
            borderRadius: "var(--pst-radius-md)",
            boxShadow: "var(--pst-shadow-card)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <RelayWaveMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-semibold">
                  {isZh ? "Webhook 验签调试与重放台" : "Webhook Debugger & Replay Playground"}
                </h1>
                <PstBadge tone={tpl.tone} dot>
                  {tpl.statusCode}
                </PstBadge>
              </div>
              <p style={{ color: "var(--pst-ink-muted)" }} className="text-xs">
                {isZh
                  ? "切换事件模板、检验 HMAC-SHA256 签名并模拟回调重试时间轴。"
                  : "Inspect event templates, verify HMAC-SHA256 signatures, and replay callbacks."}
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
              {isZh ? "模拟重放" : "Replay Event"}
            </PstButton>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Event Templates, HMAC Switch & Retry Timeline */}
          <PstCard
            title={isZh ? "事件模板与投递时间轴" : "Event Templates & Delivery Timeline"}
            right={
              replayCount > 0 ? (
                <PstBadge tone="success">
                  {isZh ? `已重放 ${replayCount} 次` : `Replayed ×${replayCount}`}
                </PstBadge>
              ) : undefined
            }
            className="lg:col-span-5"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap gap-1.5">
              {WEBHOOK_TEMPLATES.map((item, idx) => (
                <PstBadge
                  key={item.id}
                  tone={idx === tplIdx ? item.tone : "neutral"}
                  dot={idx === tplIdx}
                  interactive
                  selected={idx === tplIdx}
                  onClick={() => setTplIdx(idx)}
                >
                  {item.label[isZh ? "zh" : "en"]}
                </PstBadge>
              ))}
            </div>

            <div style={{ borderColor: "var(--pst-divider)" }} className="border-t pt-3">
              <PstSwitch
                checked={verifyHmac}
                onChange={setVerifyHmac}
                label={
                  isZh
                    ? "附带 X-RelayPulse-Signature 签名头"
                    : "Include HMAC-SHA256 Signature Header"
                }
                helpText={
                  isZh
                    ? "关闭以测试下游服务对无签名请求的 401 拒绝逻辑。"
                    : "Toggle off to test downstream 401 signature rejection."
                }
              />
            </div>

            <div className="space-y-2">
              <div style={{ color: "var(--pst-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "投递尝试记录" : "Delivery Attempts"}
              </div>
              {tpl.timeline.map((step) => (
                <div
                  key={step.attempt}
                  style={{
                    backgroundColor: "var(--pst-surface-code)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="space-y-1 border p-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span style={{ fontFamily: "var(--pst-font-mono)" }} className="font-semibold">
                      Attempt {step.attempt} · {step.status}
                    </span>
                    <span
                      style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                      className="pst-tabular text-[11px]"
                    >
                      {step.latency}
                    </span>
                  </div>
                  <p style={{ color: "var(--pst-ink-secondary)" }} className="text-[11px]">
                    {step.note[isZh ? "zh" : "en"]}
                  </p>
                </div>
              ))}
            </div>
          </PstCard>

          {/* Right: HTTP Headers & JSON Request Body */}
          <PstCard
            title={isZh ? "HTTP 请求头与 JSON 负载" : "HTTP Headers & JSON Payload"}
            right={<PstBadge tone="primary">POST /hooks/events</PstBadge>}
            elevated
            className="lg:col-span-7"
            bodyClassName="space-y-3.5 p-4"
          >
            <div
              style={{
                backgroundColor: "var(--pst-surface-code)",
                borderColor: "var(--pst-border)",
                borderRadius: "var(--pst-radius-sm)",
                fontFamily: "var(--pst-font-mono)",
              }}
              className="space-y-1 overflow-x-auto border p-3 text-[11px]"
            >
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
                  {verifyHmac ? tpl.signature : "<omitted — unsigned test>"}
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

            <PstCallout
              tone={verifyHmac ? "success" : "crimson"}
              title={
                verifyHmac
                  ? isZh
                    ? "HMAC-SHA256 签名验证通过"
                    : "HMAC-SHA256 Signature Valid"
                  : isZh
                    ? "未附带签名头（仅限沙盒调试）"
                    : "Unsigned Payload (Sandbox Only)"
              }
            >
              {verifyHmac
                ? isZh
                  ? "摘要时间戳在 300s 防重放窗口内，可安全重放至生产回调服务。"
                  : "Timestamp falls inside the 300s anti-replay window; safe to verify."
                : isZh
                  ? "生产端点应返回 HTTP 401 并拒绝处理缺少签名头的请求。"
                  : "Production endpoints must reject unsigned webhooks with HTTP 401."}
            </PstCallout>
          </PstCard>
        </div>
      </div>
    </div>
  );
}
