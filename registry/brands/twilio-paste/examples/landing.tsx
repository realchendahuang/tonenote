import { Check, Copy, MessageSquare, PhoneCall, Send, ShieldCheck, Webhook } from "lucide-react";
import * as React from "react";
import { PstBadge, PstButton, PstCallout, PstCard, PstIcon, RelayWaveMark } from "../primitives";

type ChannelKey = "sms" | "voice" | "verify" | "webhook";

interface ChannelSpec {
  id: ChannelKey;
  label: { zh: string; en: string };
  icon: typeof MessageSquare;
  deliveryRate: string;
  medianLatency: string;
  volume24h: string;
  bars: { label: string; pct: number }[];
  sdkSnippet: string;
  summary: { zh: string; en: string };
}

const CHANNELS: ChannelSpec[] = [
  {
    id: "sms",
    label: { zh: "可编程 SMS", en: "Programmable SMS" },
    icon: MessageSquare,
    deliveryRate: "99.84%",
    medianLatency: "310 ms",
    volume24h: "1,428,900",
    bars: [
      { label: "US/CA", pct: 99 },
      { label: "EU-WEST", pct: 98 },
      { label: "APAC", pct: 96 },
      { label: "LATAM", pct: 94 },
    ],
    sdkSnippet: `await relay.messages.create({
  from: "+14155550148",
  to: "+12065550199",
  body: "Your RelayPulse verification code is 482910.",
  statusCallback: "https://hooks.relaypulse.example/sms"
});`,
    summary: {
      zh: "全球运营商直连路由与智能发信号码池，实时返回投递回执与错误码。",
      en: "Direct carrier routing with automatic sender pools and real-time delivery receipts.",
    },
  },
  {
    id: "voice",
    label: { zh: "Voice SIP 中继", en: "Voice SIP Trunk" },
    icon: PhoneCall,
    deliveryRate: "99.92%",
    medianLatency: "48 ms",
    volume24h: "284,120",
    bars: [
      { label: "US-EAST", pct: 100 },
      { label: "EU-FRA", pct: 99 },
      { label: "AP-TYO", pct: 98 },
      { label: "AU-SYD", pct: 97 },
    ],
    sdkSnippet: `await relay.calls.create({
  sipTrunk: "TK8841a9c2",
  to: "sip:ops-bridge@pbx.relaypulse.example",
  encryption: "SRTP_TLS_1_3",
  fallbackUrl: "https://hooks.relaypulse.example/sip-fallback"
});`,
    summary: {
      zh: "端到端 SRTP/TLS 语音信令与多区域边缘故障切换，保障关键告警语音秒级接通。",
      en: "End-to-end SRTP/TLS voice signaling with multi-region edge failover for critical calls.",
    },
  },
  {
    id: "verify",
    label: { zh: "Verify OTP 核验", en: "Verify OTP" },
    icon: ShieldCheck,
    deliveryRate: "99.78%",
    medianLatency: "290 ms",
    volume24h: "912,450",
    bars: [
      { label: "SMS OTP", pct: 99 },
      { label: "VOICE OTP", pct: 98 },
      { label: "EMAIL OTP", pct: 100 },
      { label: "PASSKEY", pct: 99 },
    ],
    sdkSnippet: `await relay.verify.v2.services("VA41e290c").verifications.create({
  to: "+442079460921",
  channel: "sms",
  locale: "en",
  fraudGuard: "strict"
});`,
    summary: {
      zh: "内置防短信轰炸风控引擎与多通道自动回退，提升一次性口令转化率。",
      en: "Built-in SMS pumping fraud guard with multi-channel fallback for higher OTP conversion.",
    },
  },
  {
    id: "webhook",
    label: { zh: "Webhook 事件流", en: "Webhook Relays" },
    icon: Webhook,
    deliveryRate: "99.96%",
    medianLatency: "142 ms",
    volume24h: "4,812,300",
    bars: [
      { label: "200 OK", pct: 99 },
      { label: "RETRY-1", pct: 96 },
      { label: "HMAC-OK", pct: 100 },
      { label: "DLQ", pct: 1 },
    ],
    sdkSnippet: `const valid = relay.webhooks.validateSignature({
  secret: process.env.RELAY_SIGNING_SECRET,
  header: req.headers["x-relaypulse-signature"],
  url: "https://hooks.relaypulse.example/events",
  rawBody: req.rawBody
});`,
    summary: {
      zh: "强制 HMAC-SHA256 验签与指数退避重试，支持控制台一键重放任意历史回调。",
      en: "Mandatory HMAC-SHA256 signing, exponential backoff retries, and 1-click console replay.",
    },
  },
];

export default function TwilioPasteLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channelId, setChannelId] = React.useState<ChannelKey>("sms");
  const [copied, setCopied] = React.useState(false);
  const [testing, setTesting] = React.useState(false);

  const active = CHANNELS.find((c) => c.id === channelId) ?? CHANNELS[0];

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
                <span className="text-sm font-semibold tracking-[-0.01em]">
                  {isZh ? "脉冲通信台 · RelayPulse API Console" : "RelayPulse API Console"}
                </span>
                <PstBadge tone="success" dot>
                  {isZh ? "全球通道正常" : "All Channels Operational"}
                </PstBadge>
              </div>
              <p style={{ color: "var(--pst-ink-muted)" }} className="truncate text-xs">
                {isZh
                  ? "可编程短信、Voice SIP 与 Webhook 遥测控制台 · WCAG 无障碍标杆"
                  : "Programmable SMS, Voice SIP & Webhook telemetry · WCAG accessibility benchmark"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PstButton
              variant="primary"
              size="sm"
              loading={testing}
              onClick={() => {
                setTesting(true);
                window.setTimeout(() => setTesting(false), 450);
              }}
            >
              {!testing && <PstIcon icon={Send} size="xs" />}
              {isZh ? "发起连通探测" : "Ping API Edge"}
            </PstButton>
          </div>
        </header>

        {/* Channel Selector Tabs */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((ch) => {
            const isSel = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChannelId(ch.id)}
                aria-pressed={isSel}
                style={{
                  backgroundColor: "var(--pst-surface)",
                  borderColor: isSel ? "var(--pst-primary)" : "var(--pst-border)",
                  borderRadius: "var(--pst-radius-md)",
                  boxShadow: isSel ? "var(--pst-shadow-elevated)" : "var(--pst-shadow-card)",
                }}
                className="pst-btn-motion pst-focus-ring flex min-w-0 cursor-pointer flex-col gap-2 border p-3.5 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <PstBadge tone={isSel ? "primary" : "neutral"} dot={isSel}>
                    {ch.label[isZh ? "zh" : "en"]}
                  </PstBadge>
                  <PstIcon icon={ch.icon} size="sm" />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--pst-font-mono)" }}
                    className="pst-tabular text-base font-semibold"
                  >
                    {ch.deliveryRate}
                  </span>
                  <span
                    style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                    className="pst-tabular text-[11px]"
                  >
                    {ch.medianLatency}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Channel Telemetry & SDK Quickstart */}
        <div className="grid gap-4 lg:grid-cols-12">
          <PstCard
            title={active.label[isZh ? "zh" : "en"]}
            subtitle={active.summary[isZh ? "zh" : "en"]}
            right={<PstBadge tone="success">SLA 99.95%</PstBadge>}
            elevated
            className="lg:col-span-6"
            bodyClassName="space-y-4 p-4"
          >
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: isZh ? "投递成功率" : "Delivery Rate", val: active.deliveryRate },
                { label: isZh ? "中位延迟" : "Median Latency", val: active.medianLatency },
                { label: isZh ? "24h 请求量" : "24h Events", val: active.volume24h },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    backgroundColor: "var(--pst-surface-subtle)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="min-w-0 border p-2.5"
                >
                  <div style={{ color: "var(--pst-ink-muted)" }} className="truncate text-[10px]">
                    {m.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--pst-font-mono)" }}
                    className="pst-tabular mt-0.5 truncate text-sm font-semibold"
                  >
                    {m.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div style={{ color: "var(--pst-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "分区域投递健康分布" : "Regional Delivery Breakdown"}
              </div>
              {active.bars.map((b) => (
                <div key={b.label} className="flex items-center gap-3">
                  <span
                    style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                    className="w-16 shrink-0 text-[11px]"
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
                    style={{ fontFamily: "var(--pst-font-mono)" }}
                    className="pst-tabular w-10 shrink-0 text-right text-[11px] font-medium"
                  >
                    {b.pct}%
                  </span>
                </div>
              ))}
            </div>
          </PstCard>

          <PstCard
            title={isZh ? "Node.js SDK 快速接入" : "Node.js SDK Quickstart"}
            right={
              <PstButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1100);
                }}
              >
                <PstIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}
              </PstButton>
            }
            className="lg:col-span-6"
            bodyClassName="space-y-3.5 p-4"
          >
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
                {active.sdkSnippet}
              </pre>
            </div>
            <PstCallout
              tone="primary"
              title={isZh ? "键盘与读屏无障碍校验通过" : "Keyboard & Screen-Reader Verified"}
            >
              {isZh
                ? "所有通道选项卡、代码复制按钮与报错反馈均具备双环高对比焦点与 ARIA 状态声明。"
                : "All channel tabs, copy actions, and alerts implement bold dual focus rings and ARIA semantics."}
            </PstCallout>
          </PstCard>
        </div>
      </div>
    </div>
  );
}
