import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Lock,
  MessageSquare,
  PhoneCall,
  Play,
  Send,
  ShieldCheck,
  Terminal,
  Webhook,
  Zap,
} from "lucide-react";
import * as React from "react";
import { PstBadge, PstButton, PstCard, PstIcon, RelayWaveMark } from "../primitives";

type ChannelKey = "sms" | "voice" | "verify" | "webhook";
type SdkLang = "node" | "python" | "curl";

interface ChannelSpec {
  id: ChannelKey;
  label: { zh: string; en: string };
  badge: string;
  icon: typeof MessageSquare;
  deliveryRate: string;
  medianLatency: string;
  volume24h: string;
  unitCost: string;
  bars: { label: string; pct: number; latency: string }[];
  endpoint: string;
  snippets: Record<SdkLang, string>;
  responseJson: Record<string, unknown>;
  summary: { zh: string; en: string };
}

const CHANNELS: ChannelSpec[] = [
  {
    id: "sms",
    label: { zh: "可编程 SMS", en: "Programmable SMS" },
    badge: "POST /v1/Messages",
    icon: MessageSquare,
    deliveryRate: "99.84%",
    medianLatency: "310 ms",
    volume24h: "1,428,900",
    unitCost: "$0.0079 / seg",
    bars: [
      { label: "US / CA", pct: 99, latency: "240 ms" },
      { label: "EU-WEST", pct: 98, latency: "288 ms" },
      { label: "APAC", pct: 96, latency: "365 ms" },
      { label: "LATAM", pct: 94, latency: "412 ms" },
    ],
    endpoint: "POST https://api.relaypulse.io/2026-04/Accounts/AC8f21/Messages.json",
    snippets: {
      node: `import RelayPulse from "@relaypulse/sdk";
const client = new RelayPulse(process.env.RELAY_ACCOUNT_SID, process.env.RELAY_AUTH_TOKEN);

const msg = await client.messages.create({
  messagingServiceSid: "MG92a4c10e7d82",
  to: "+14155550199",
  body: "Your RelayPulse login code is 482910. Expires in 5 minutes.",
  statusCallback: "https://hooks.relaypulse.io/v1/sms-status"
});`,
      python: `from relaypulse.rest import Client
client = Client(os.environ["RELAY_ACCOUNT_SID"], os.environ["RELAY_AUTH_TOKEN"])

msg = client.messages.create(
    messaging_service_sid="MG92a4c10e7d82",
    to="+14155550199",
    body="Your RelayPulse login code is 482910. Expires in 5 minutes.",
    status_callback="https://hooks.relaypulse.io/v1/sms-status",
)`,
      curl: `curl -X POST https://api.relaypulse.io/2026-04/Accounts/AC8f21/Messages.json \\
  -u "$RELAY_ACCOUNT_SID:$RELAY_AUTH_TOKEN" \\
  --data-urlencode "MessagingServiceSid=MG92a4c10e7d82" \\
  --data-urlencode "To=+14155550199" \\
  --data-urlencode "Body=Your RelayPulse login code is 482910."`,
    },
    responseJson: {
      sid: "SM98f2a41c09d84b12",
      status: "queued",
      direction: "outbound-api",
      num_segments: "1",
      price: "-0.00790",
      price_unit: "USD",
      carrier_edge: "us-west-2-tier1",
    },
    summary: {
      zh: "全球 180+ 国家运营商直连路由与智能发信号码池，实时返回送达回执与错误码诊断。",
      en: "Direct Tier-1 carrier routing across 180+ countries with adaptive sender pools and real-time delivery receipts.",
    },
  },
  {
    id: "voice",
    label: { zh: "Voice SIP 中继", en: "Voice SIP Trunk" },
    badge: "POST /v1/Calls",
    icon: PhoneCall,
    deliveryRate: "99.92%",
    medianLatency: "48 ms",
    volume24h: "284,120",
    unitCost: "$0.0140 / min",
    bars: [
      { label: "US-EAST", pct: 100, latency: "36 ms" },
      { label: "EU-FRA", pct: 99, latency: "44 ms" },
      { label: "AP-TYO", pct: 98, latency: "58 ms" },
      { label: "AU-SYD", pct: 97, latency: "71 ms" },
    ],
    endpoint: "POST https://api.relaypulse.io/2026-04/Accounts/AC8f21/Calls.json",
    snippets: {
      node: `const call = await client.calls.create({
  sipTrunkSid: "TK8841a9c2e0",
  from: "+14155550148",
  to: "sip:oncall-bridge@pbx.acme.internal;transport=tls",
  mediaEncryption: "SRTP_AES_256",
  statusCallbackEvent: ["initiated", "ringing", "answered", "completed"]
});`,
      python: `call = client.calls.create(
    sip_trunk_sid="TK8841a9c2e0",
    from_="+14155550148",
    to="sip:oncall-bridge@pbx.acme.internal;transport=tls",
    media_encryption="SRTP_AES_256",
)`,
      curl: `curl -X POST https://api.relaypulse.io/2026-04/Accounts/AC8f21/Calls.json \\
  -u "$RELAY_ACCOUNT_SID:$RELAY_AUTH_TOKEN" \\
  --data-urlencode "SipTrunkSid=TK8841a9c2e0" \\
  --data-urlencode "To=sip:oncall-bridge@pbx.acme.internal;transport=tls"`,
    },
    responseJson: {
      sid: "CA77d12f8840e12a",
      status: "ringing",
      codec: "OPUS/48000",
      encryption: "SRTP_TLS_1_3",
      edge_pop: "fra1-voice-gw",
      setup_ms: 48,
    },
    summary: {
      zh: "端到端 SRTP/TLS 语音信令与多区域边缘故障切换，保障关键值班告警语音秒级接通。",
      en: "End-to-end SRTP/TLS voice signaling with multi-region edge failover for mission-critical alerts and contact centers.",
    },
  },
  {
    id: "verify",
    label: { zh: "Verify OTP 核验", en: "Verify OTP" },
    badge: "POST /v2/Verifications",
    icon: ShieldCheck,
    deliveryRate: "99.78%",
    medianLatency: "290 ms",
    volume24h: "912,450",
    unitCost: "$0.0500 / verify",
    bars: [
      { label: "SMS OTP", pct: 99, latency: "280 ms" },
      { label: "VOICE OTP", pct: 98, latency: "310 ms" },
      { label: "EMAIL OTP", pct: 100, latency: "190 ms" },
      { label: "PASSKEY", pct: 99, latency: "65 ms" },
    ],
    endpoint: "POST https://verify.relaypulse.io/v2/Services/VA41e290c/Verifications",
    snippets: {
      node: `const check = await client.verify.v2
  .services("VA41e290c88a")
  .verifications.create({
    to: "+442079460921",
    channel: "sms",
    locale: "en",
    fraudGuard: "strict"
  });`,
      python: `check = client.verify.v2.services("VA41e290c88a").verifications.create(
    to="+442079460921",
    channel="sms",
    locale="en",
    fraud_guard="strict",
)`,
      curl: `curl -X POST https://verify.relaypulse.io/v2/Services/VA41e290c/Verifications \\
  -u "$RELAY_ACCOUNT_SID:$RELAY_AUTH_TOKEN" \\
  -d "To=+442079460921" -d "Channel=sms" -d "FraudGuard=strict"`,
    },
    responseJson: {
      sid: "VE41b90e7721a83c",
      status: "pending",
      channel: "sms",
      fraud_guard_score: 0.04,
      carrier_lookup: "Vodafone UK",
      ttl_seconds: 300,
    },
    summary: {
      zh: "内置 SMS Pumping 防短信轰炸引擎与多通道自动降级，显著提升全球一次性验证码转化率。",
      en: "Built-in SMS pumping fraud guard with automatic SMS-to-Voice/Email fallback for higher global OTP conversion.",
    },
  },
  {
    id: "webhook",
    label: { zh: "Webhook 事件流", en: "Webhook Relays" },
    badge: "HMAC-SHA256",
    icon: Webhook,
    deliveryRate: "99.96%",
    medianLatency: "142 ms",
    volume24h: "4,812,300",
    unitCost: "Included",
    bars: [
      { label: "200 OK", pct: 99, latency: "142 ms" },
      { label: "RETRY-1", pct: 96, latency: "220 ms" },
      { label: "HMAC-OK", pct: 100, latency: "2 ms" },
      { label: "DLQ", pct: 1, latency: "0 ms" },
    ],
    endpoint: "POST https://hooks.relaypulse.io/v1/events",
    snippets: {
      node: `import { validateSignature } from "@relaypulse/sdk/webhooks";

export function verifyWebhook(req: Request, rawBody: string) {
  return validateSignature({
    authToken: process.env.RELAY_SIGNING_SECRET!,
    signature: req.headers.get("x-relaypulse-signature") ?? "",
    url: "https://hooks.relaypulse.io/v1/events",
    rawBody
  });
}`,
      python: `from relaypulse.request_validator import RequestValidator

validator = RequestValidator(os.environ["RELAY_SIGNING_SECRET"])
is_valid = validator.validate(
    "https://hooks.relaypulse.io/v1/events",
    request.form,
    request.headers.get("X-RelayPulse-Signature", ""),
)`,
      curl: `curl -X POST https://hooks.relaypulse.io/v1/events \\
  -H "Content-Type: application/json" \\
  -H "X-RelayPulse-Signature: t=1732356852,v1=8c4f1a92e0d7b64a" \\
  -d '{"event":"message.delivered","sid":"SM98f2a41c09"}'`,
    },
    responseJson: {
      verified: true,
      replay_window_sec: 300,
      http_status: 200,
      delivery_attempt: 1,
      latency_ms: 142,
    },
    summary: {
      zh: "强制 HMAC-SHA256 签名头校验与指数退避重试，支持在控制台按任意 Message SID 一键重放。",
      en: "Mandatory HMAC-SHA256 request signing, exponential backoff retries, and instant console replay by Message SID.",
    },
  },
];

export default function TwilioPasteLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channelId, setChannelId] = React.useState<ChannelKey>("sms");
  const [sdkLang, setSdkLang] = React.useState<SdkLang>("node");
  const [copied, setCopied] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [testRunCount, setTestRunCount] = React.useState(1);

  const active = CHANNELS.find((c) => c.id === channelId) ?? CHANNELS[0];

  const handleRunTest = () => {
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setTestRunCount((n) => n + 1);
    }, 380);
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
      {/* Signature Deep Navy Twilio Top Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--pst-rail)",
          borderColor: "var(--pst-rail-border)",
          color: "var(--pst-rail-ink)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2.5">
              <RelayWaveMark className="h-7 w-7" />
              <div className="flex items-center gap-2">
                <span
                  style={{ fontFamily: "var(--pst-font-display)" }}
                  className="text-sm font-bold tracking-[-0.02em]"
                >
                  RelayPulse
                </span>
                <span
                  style={{
                    backgroundColor: "var(--pst-rail-surface)",
                    color: "var(--pst-rail-muted)",
                    fontFamily: "var(--pst-font-mono)",
                  }}
                  className="hidden rounded-[4px] px-1.5 py-0.5 text-[10px] font-medium sm:inline-block"
                >
                  API v2026.04
                </span>
              </div>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
              {(isZh
                ? ["产品矩阵", "API 文档", "全球资费", "状态监控", "控制台"]
                : ["Products", "Docs", "Pricing", "Status", "Console"]
              ).map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  style={{
                    color: idx === 0 ? "var(--pst-rail-ink)" : "var(--pst-rail-muted)",
                  }}
                  className="pst-btn-motion pst-focus-ring cursor-pointer rounded-[4px] px-1 py-0.5 text-xs font-medium hover:text-white"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--pst-rail-surface)",
                borderColor: "var(--pst-rail-border)",
                color: "var(--pst-rail-muted)",
                fontFamily: "var(--pst-font-mono)",
              }}
              className="hidden items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[10px] lg:inline-flex"
            >
              <span
                style={{ backgroundColor: "var(--pst-success)" }}
                className="pst-pulse-relay h-1.5 w-1.5 rounded-full"
              />
              99.95% SLA
            </span>
            <PstButton variant="primary" size="sm" onClick={handleRunTest} loading={sending}>
              {!sending && <PstIcon icon={Send} size="xs" />}
              {isZh ? "免费获取 API Key" : "Start for free"}
            </PstButton>
          </div>
        </div>
      </header>

      {/* Hero Section on Crisp White Sheet */}
      <section
        style={{
          backgroundColor: "var(--pst-surface)",
          borderColor: "var(--pst-border)",
        }}
        className="border-b px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12">
          {/* Left: Product Thesis & Primary Actions */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--pst-primary-soft)",
                  color: "var(--pst-primary-ink)",
                  borderRadius: "var(--pst-radius-sm)",
                  fontFamily: "var(--pst-font-mono)",
                }}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold"
              >
                <span
                  style={{ backgroundColor: "var(--pst-signal-red)" }}
                  className="h-1.5 w-1.5 rounded-full"
                />
                {isZh ? "全球 180+ 国家运营商直连" : "180+ Country Direct Carrier Network"}
              </span>
              <PstBadge tone="success" dot>
                {isZh ? "全链路在线" : "All Systems Operational"}
              </PstBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--pst-font-display)", color: "var(--pst-ink)" }}
              className="text-3xl leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-5xl"
            >
              {isZh ? (
                <>
                  用几行代码，连接全球
                  <span style={{ color: "var(--pst-primary-ink)" }}>短信、语音与身份核验</span>
                </>
              ) : (
                <>
                  Communications APIs built for{" "}
                  <span style={{ color: "var(--pst-primary-ink)" }}>global reliability</span>
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--pst-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-[15px]"
            >
              {isZh
                ? "RelayPulse 为工程团队提供统一的可编程 SMS、Voice SIP 中继、Verify OTP 防刷核验与签名 Webhook 回调。无需对接各地运营商协议，数分钟内上线生产级消息通道。"
                : "Ship programmable SMS, Voice SIP trunks, fraud-protected OTP verification, and signed Webhooks from one resilient developer platform with real-time delivery diagnostics."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <PstButton variant="primary" size="md" onClick={handleRunTest} loading={sending}>
                {!sending && <PstIcon icon={Play} size="sm" />}
                <span>{isZh ? "发送实时沙盒请求" : "Send Test Request"}</span>
              </PstButton>
              <PstButton
                variant="secondary"
                size="md"
                onClick={() => {
                  const idx = CHANNELS.findIndex((c) => c.id === channelId);
                  setChannelId(CHANNELS[(idx + 1) % CHANNELS.length].id);
                }}
              >
                <span>{isZh ? "切换下一通道 API" : "Cycle Channel API"}</span>
                <PstIcon icon={ArrowRight} size="xs" />
              </PstButton>
            </div>

            {/* Key Operational Metrics Row */}
            <div
              style={{ borderColor: "var(--pst-divider)" }}
              className="grid grid-cols-3 gap-3 border-t pt-5"
            >
              {[
                {
                  val: active.deliveryRate,
                  label: isZh ? "全球送达率" : "Delivery Rate",
                },
                {
                  val: active.medianLatency,
                  label: isZh ? "P50 端到端延迟" : "Median Latency",
                },
                {
                  val: active.unitCost,
                  label: isZh ? "按量透明计费" : "Pay-as-you-go",
                },
              ].map((m) => (
                <div key={m.label} className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--pst-font-mono)", color: "var(--pst-ink)" }}
                    className="pst-tabular truncate text-base font-bold sm:text-lg"
                  >
                    {m.val}
                  </div>
                  <div style={{ color: "var(--pst-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Interactive Multi-Language API Request & Response Sandbox */}
          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--pst-surface)",
                borderColor: "var(--pst-border)",
                borderRadius: "var(--pst-radius-md)",
                boxShadow: "var(--pst-shadow-elevated)",
              }}
              className="overflow-hidden border"
            >
              {/* Dark Navy Request Chrome */}
              <div
                style={{
                  backgroundColor: "var(--pst-rail)",
                  borderColor: "var(--pst-rail-border)",
                  color: "var(--pst-rail-ink)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <PstIcon icon={Terminal} size="xs" className="text-[#8ec2ff]" />
                  <code
                    style={{ fontFamily: "var(--pst-font-mono)" }}
                    className="truncate text-[11px] font-medium"
                  >
                    {active.badge}
                  </code>
                </div>

                <div className="flex items-center gap-1">
                  {(["node", "python", "curl"] as const).map((lang) => {
                    const sel = sdkLang === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSdkLang(lang)}
                        style={{
                          backgroundColor: sel ? "var(--pst-primary)" : "transparent",
                          color: sel ? "#ffffff" : "var(--pst-rail-muted)",
                          borderRadius: "var(--pst-radius-sm)",
                          fontFamily: "var(--pst-font-mono)",
                        }}
                        className="pst-btn-motion pst-focus-ring cursor-pointer px-2 py-0.5 text-[10px] font-semibold uppercase"
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Channel Selector Tabs inside Sandbox */}
              <div
                style={{
                  backgroundColor: "var(--pst-surface-subtle)",
                  borderColor: "var(--pst-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
              >
                <div className="flex flex-wrap items-center gap-1">
                  {CHANNELS.map((ch) => {
                    const isSel = ch.id === active.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setChannelId(ch.id)}
                        aria-pressed={isSel}
                        style={{
                          backgroundColor: isSel ? "var(--pst-surface)" : "transparent",
                          borderColor: isSel ? "var(--pst-border)" : "transparent",
                          color: isSel ? "var(--pst-primary-ink)" : "var(--pst-ink-secondary)",
                          borderRadius: "var(--pst-radius-sm)",
                        }}
                        className="pst-btn-motion pst-focus-ring inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold"
                      >
                        <PstIcon icon={ch.icon} size="xs" />
                        <span>{ch.label[isZh ? "zh" : "en"]}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1200);
                  }}
                  style={{
                    color: "var(--pst-ink-secondary)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="pst-btn-motion pst-focus-ring inline-flex cursor-pointer items-center gap-1 px-2 py-1 text-[11px] font-medium hover:text-[var(--pst-ink)]"
                >
                  <PstIcon icon={copied ? Check : Copy} size="xs" />
                  <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </button>
              </div>

              {/* Code Snippet */}
              <div
                style={{ backgroundColor: "var(--pst-surface-code)" }}
                className="overflow-x-auto p-4"
              >
                <pre
                  style={{ fontFamily: "var(--pst-font-mono)", color: "var(--pst-ink)" }}
                  className="text-[11.5px] leading-[1.6]"
                >
                  {active.snippets[sdkLang]}
                </pre>
              </div>

              {/* Simulated Live JSON Response Drawer */}
              <div
                style={{
                  backgroundColor: "var(--pst-surface)",
                  borderColor: "var(--pst-border)",
                }}
                className="border-t p-3.5"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PstBadge tone="success" dot>
                      201 CREATED
                    </PstBadge>
                    <span
                      style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                      className="pst-tabular text-[10.5px]"
                    >
                      {active.medianLatency} · run #{testRunCount}
                    </span>
                  </div>
                  <PstButton variant="link" size="sm" onClick={handleRunTest} loading={sending}>
                    <PstIcon icon={Zap} size="xs" />
                    <span>{isZh ? "再次试发" : "Re-run"}</span>
                  </PstButton>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--pst-surface-code)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="overflow-x-auto border px-3 py-2"
                >
                  <pre
                    style={{
                      fontFamily: "var(--pst-font-mono)",
                      color: "var(--pst-ink-secondary)",
                    }}
                    className="text-[11px] leading-relaxed"
                  >
                    {JSON.stringify(active.responseJson, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Carrier Performance & Capabilities Section */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          <PstCard
            title={
              isZh
                ? `${active.label.zh} · 区域运营商健康分布`
                : `${active.label.en} · Regional Carrier Health`
            }
            subtitle={active.summary[isZh ? "zh" : "en"]}
            right={<PstBadge tone="primary">{active.volume24h} / 24h</PstBadge>}
            className="lg:col-span-7"
            bodyClassName="space-y-3.5 p-4"
          >
            {active.bars.map((b) => (
              <div key={b.label} className="flex items-center gap-3">
                <span
                  style={{ color: "var(--pst-ink-secondary)", fontFamily: "var(--pst-font-mono)" }}
                  className="w-20 shrink-0 text-[11px] font-semibold"
                >
                  {b.label}
                </span>
                <div
                  style={{
                    backgroundColor: "var(--pst-surface-subtle)",
                    borderRadius: "var(--pst-radius-pill)",
                  }}
                  className="h-2 flex-1 overflow-hidden"
                >
                  <div
                    style={{
                      width: `${b.pct}%`,
                      backgroundColor:
                        b.pct < 10
                          ? "var(--pst-crimson)"
                          : b.pct >= 98
                            ? "var(--pst-success)"
                            : "var(--pst-primary)",
                    }}
                    className="h-full"
                  />
                </div>
                <span
                  style={{ fontFamily: "var(--pst-font-mono)", color: "var(--pst-ink)" }}
                  className="pst-tabular w-10 shrink-0 text-right text-[11px] font-semibold"
                >
                  {b.pct}%
                </span>
                <span
                  style={{ fontFamily: "var(--pst-font-mono)", color: "var(--pst-ink-muted)" }}
                  className="pst-tabular hidden w-14 shrink-0 text-right text-[10.5px] sm:inline"
                >
                  {b.latency}
                </span>
              </div>
            ))}
          </PstCard>

          <PstCard
            title={isZh ? "企业级合规与安全基线" : "Enterprise Trust & Security"}
            subtitle={
              isZh
                ? "面向金融、医疗与全球 SaaS 场景构建的高可用通信基础设施"
                : "Resilient communications infrastructure verified for regulated industries"
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-4"
          >
            {[
              {
                icon: Globe,
                title: isZh ? "智能运营商故障自动切换" : "Adaptive Carrier Failover",
                desc: isZh
                  ? "实时监测各地通道拥塞与 30008 错误码，500ms 内切换备用发信池。"
                  : "Detects regional carrier congestion and shifts sender pools within 500ms.",
              },
              {
                icon: Lock,
                title: isZh ? "端到端 TLS 1.3 与 HMAC 验签" : "TLS 1.3 & Signed Webhooks",
                desc: isZh
                  ? "支持欧盟/亚太数据驻留、OTP 日志脱敏及 300s 防重放签名验证。"
                  : "Regional data residency, OTP body redaction, and 300s replay-safe HMAC headers.",
              },
              {
                icon: CheckCircle2,
                title: isZh ? "合规认证与 99.95% SLA" : "SOC 2 Type II · HIPAA · ISO 27001",
                desc: isZh
                  ? "全量 API 请求附带唯一 Request SID，支持按合规要求导出 90 天审计日志。"
                  : "Every request carries a traceable SID with 90-day exportable compliance logs.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-2.5">
                <span
                  style={{
                    backgroundColor: "var(--pst-primary-soft)",
                    color: "var(--pst-primary-ink)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center"
                >
                  <PstIcon icon={item.icon} size="sm" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{item.title}</div>
                  <p style={{ color: "var(--pst-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </PstCard>
        </div>

        {/* Clean Console Footer Strip */}
        <footer
          style={{
            borderColor: "var(--pst-border)",
            color: "var(--pst-ink-muted)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
        >
          <div className="flex items-center gap-2">
            <RelayWaveMark className="h-5 w-5" />
            <span className="font-semibold text-[var(--pst-ink)]">RelayPulse Communications</span>
            <span>·</span>
            <span style={{ fontFamily: "var(--pst-font-mono)" }} className="text-[11px]">
              US1 · IE1 · AU1 · JP1
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span>SOC 2 Type II</span>
            <span>HIPAA Eligible</span>
            <span>ISO 27001</span>
            <span>GDPR</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
