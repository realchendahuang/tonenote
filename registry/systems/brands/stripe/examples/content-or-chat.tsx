import { Check, Copy, Play, ShieldCheck, Terminal, Webhook } from "lucide-react";
import * as React from "react";
import {
  MeridianMark,
  StripeBadge,
  StripeButton,
  StripeElevationCard,
  StripeIcon,
  StripeSwitch,
} from "../primitives";

type EndpointId = "payment_intents" | "subscriptions" | "refunds";
type SdkLang = "node" | "python" | "curl" | "go";

interface WebhookEvent {
  id: string;
  type: string;
  status: number;
  latencyMs: number;
  timestamp: string;
  payload: string;
}

const ENDPOINTS: {
  id: EndpointId;
  method: "POST";
  path: string;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
}[] = [
  {
    id: "payment_intents",
    method: "POST",
    path: "/v1/payment_intents",
    title: { zh: "创建支付意图 (PaymentIntent)", en: "Create a PaymentIntent" },
    desc: {
      zh: "初始化一笔幂等收款生命周期，自动路由 3DS2 认证、本地支付方式与 Radar 实时风控。",
      en: "Initialize an idempotent payment lifecycle with automatic 3DS2 authentication, local payment rails, and Radar risk evaluation.",
    },
  },
  {
    id: "subscriptions",
    method: "POST",
    path: "/v1/subscriptions",
    title: { zh: "创建周期订阅 (Subscription)", en: "Create a Subscription" },
    desc: {
      zh: "绑定企业客户与阶梯/按量计费方案，并在扣款失败时触发 Smart Retries 自动挽回。",
      en: "Attach a customer to metered or tiered pricing plans with automated Smart Retries on soft declines.",
    },
  },
  {
    id: "refunds",
    method: "POST",
    path: "/v1/refunds",
    title: { zh: "发起原路退款 (Refund)", en: "Issue a Refund" },
    desc: {
      zh: "对已清算交易发起全额或部分退款，实时回冲分账账本并推送 charge.refunded 事件。",
      en: "Trigger a full or partial refund against a captured charge with immediate ledger reversal and webhook delivery.",
    },
  },
];

function buildSnippet(
  endpoint: EndpointId,
  lang: SdkLang,
  opts: { autoMethods: boolean; manualCapture: boolean; require3ds: boolean }
): string {
  const captureLine = opts.manualCapture ? "manual" : "automatic";
  if (endpoint === "payment_intents") {
    if (lang === "node") {
      return `import Meridian from "meridian-pay";
const meridian = new Meridian(process.env.MERIDIAN_SECRET_KEY);

const intent = await meridian.paymentIntents.create({
  amount: 14800,
  currency: "usd",
  capture_method: "${captureLine}",
  automatic_payment_methods: { enabled: ${opts.autoMethods} },
  payment_method_options: {
    card: { request_three_d_secure: "${opts.require3ds ? "any" : "automatic"}" },
  },
});`;
    }
    if (lang === "python") {
      return `import meridian

intent = meridian.PaymentIntent.create(
    amount=14800,
    currency="usd",
    capture_method="${captureLine}",
    automatic_payment_methods={"enabled": ${opts.autoMethods ? "True" : "False"}},
    payment_method_options={
        "card": {"request_three_d_secure": "${opts.require3ds ? "any" : "automatic"}"}
    },
)`;
    }
    if (lang === "go") {
      return `params := &meridian.PaymentIntentParams{
    Amount:        meridian.Int64(14800),
    Currency:      meridian.String("usd"),
    CaptureMethod: meridian.String("${captureLine}"),
    AutomaticPaymentMethods: &meridian.AutoMethodsParams{
        Enabled: meridian.Bool(${opts.autoMethods}),
    },
}
intent, err := paymentintent.New(params)`;
    }
    return `curl https://api.meridianpay.dev/v1/payment_intents \\
  -u mk_test_51Qx9M2...: \\
  -H "Idempotency-Key: ord_2026_88412" \\
  -d amount=14800 \\
  -d currency=usd \\
  -d capture_method="${captureLine}" \\
  -d "automatic_payment_methods[enabled]=${opts.autoMethods}"`;
  }

  if (endpoint === "subscriptions") {
    if (lang === "curl") {
      return `curl https://api.meridianpay.dev/v1/subscriptions \\
  -u mk_test_51Qx9M2...: \\
  -d customer="cus_KestrelAI_01" \\
  -d "items[0][price]=price_enterprise_annual" \\
  -d payment_behavior="default_incomplete"`;
    }
    return `const sub = await meridian.subscriptions.create({
  customer: "cus_KestrelAI_01",
  items: [{ price: "price_enterprise_annual", quantity: 12 }],
  payment_behavior: "default_incomplete",
  expand: ["latest_invoice.payment_intent"],
});`;
  }

  return `const refund = await meridian.refunds.create({
  payment_intent: "pi_3Qx8M2Kestrel",
  amount: 4800,
  reason: "requested_by_customer",
});`;
}

const INITIAL_EVENTS: WebhookEvent[] = [
  {
    id: "evt_3Qx9M4A1",
    type: "payment_intent.created",
    status: 200,
    latencyMs: 38,
    timestamp: "14:21:04.112",
    payload: `{
  "id": "evt_3Qx9M4A1",
  "type": "payment_intent.created",
  "api_version": "2026-04-01",
  "data": {
    "object": {
      "id": "pi_3Qx8M2Kestrel",
      "amount": 14800,
      "currency": "usd",
      "status": "requires_payment_method"
    }
  }
}`,
  },
  {
    id: "evt_3Qx9M4B9",
    type: "charge.succeeded",
    status: 200,
    latencyMs: 44,
    timestamp: "14:21:06.489",
    payload: `{
  "id": "evt_3Qx9M4B9",
  "type": "charge.succeeded",
  "livemode": false,
  "data": {
    "object": {
      "id": "ch_3Qx9K2Nori",
      "amount_captured": 14800,
      "outcome": { "network_status": "approved_by_network", "risk_score": 4 }
    }
  }
}`,
  },
];

export default function StripeApiDocsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [endpointId, setEndpointId] = React.useState<EndpointId>("payment_intents");
  const [lang, setLang] = React.useState<SdkLang>("node");
  const [autoMethods, setAutoMethods] = React.useState(true);
  const [manualCapture, setManualCapture] = React.useState(false);
  const [require3ds, setRequire3ds] = React.useState(true);
  const [copied, setCopied] = React.useState(false);
  const [events, setEvents] = React.useState<WebhookEvent[]>(INITIAL_EVENTS);
  const [activeEventId, setActiveEventId] = React.useState<string>(INITIAL_EVENTS[1].id);

  const activeEndpoint = ENDPOINTS.find((e) => e.id === endpointId) ?? ENDPOINTS[0];
  const code = buildSnippet(endpointId, lang, {
    autoMethods,
    manualCapture,
    require3ds,
  });
  const activeEvent = events.find((e) => e.id === activeEventId) ?? events[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const fireTestWebhook = () => {
    const seq = events.length + 1;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(
      2,
      "0"
    )}:${String(now.getSeconds()).padStart(2, "0")}.${String(now.getMilliseconds()).padStart(
      3,
      "0"
    )}`;
    const eventType =
      endpointId === "payment_intents"
        ? "payment_intent.succeeded"
        : endpointId === "subscriptions"
          ? "invoice.paid"
          : "charge.refunded";
    const nextEvent: WebhookEvent = {
      id: `evt_3Qx9Live${seq}`,
      type: eventType,
      status: 200,
      latencyMs: 31 + (seq % 17),
      timestamp: ts,
      payload: `{
  "id": "evt_3Qx9Live${seq}",
  "type": "${eventType}",
  "signature_verified": "hmac-sha256:valid",
  "data": {
    "object": {
      "endpoint": "${activeEndpoint.path}",
      "capture_method": "${manualCapture ? "manual" : "automatic"}",
      "three_d_secure": "${require3ds ? "enforced" : "adaptive"}",
      "amount_settled": 14800
    }
  }
}`,
    };
    setEvents((prev) => [nextEvent, ...prev.slice(0, 5)]);
    setActiveEventId(nextEvent.id);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-canvas)",
        color: "var(--str-ink)",
        fontFamily: "var(--str-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Docs Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--str-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <MeridianMark className="h-6 w-6" />
            <div>
              <div
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh
                  ? "Meridian API 参考与 Webhook 检视器"
                  : "Meridian API Reference & Webhook Inspector"}
              </div>
              <div className="text-xs text-[var(--str-ink-muted)]">
                {isZh
                  ? "API 版本 2026-04-01 · 参数参考与实时沙盒请求联调控制台"
                  : "API v2026-04-01 · Interactive API specification synced with live sandbox execution"}
              </div>
            </div>
          </div>
          <StripeBadge tone="cyan" dot pulse>
            {isZh ? "沙盒监听已连接" : "CLI Listener Connected"}
          </StripeBadge>
        </div>

        {/* Dual-Column Stripe Docs Split */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Crisp Light API Prose & Parameter Toggles */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--str-ink-muted)]">
                {isZh ? "核心接口端点" : "Core Endpoints"}
              </div>
              <div className="space-y-1.5">
                {ENDPOINTS.map((ep) => {
                  const active = ep.id === endpointId;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => setEndpointId(ep.id)}
                      style={{
                        backgroundColor: active ? "var(--str-bg-card)" : "transparent",
                        borderColor: active ? "var(--str-accent)" : "var(--str-border)",
                        boxShadow: active ? "var(--str-shadow-xs)" : "none",
                      }}
                      className="str-btn-motion flex w-full cursor-pointer items-center justify-between gap-2 rounded-[9px] border px-3 py-2.5 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[var(--str-accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--str-accent-ink)]">
                            {ep.method}
                          </span>
                          <code
                            style={{ fontFamily: "var(--str-font-mono)" }}
                            className="truncate text-xs font-semibold text-[var(--str-ink-strong)]"
                          >
                            {ep.path}
                          </code>
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--str-ink-muted)]">
                          {ep.title[locale]}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <StripeElevationCard level="sm" className="space-y-4 p-4">
              <div className="space-y-1">
                <h2
                  style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                  className="text-base font-bold"
                >
                  {activeEndpoint.title[locale]}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--str-ink-secondary)]">
                  {activeEndpoint.desc[locale]}
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--str-border)] pt-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--str-ink-muted)]">
                  {isZh
                    ? "交互式请求参数（实时同步右侧 SDK）"
                    : "Interactive Request Options (Live-Syncs SDK)"}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <code
                      style={{ fontFamily: "var(--str-font-mono)" }}
                      className="text-xs font-semibold text-[var(--str-ink-strong)]"
                    >
                      automatic_payment_methods
                    </code>
                    <div className="text-[11px] text-[var(--str-ink-muted)]">
                      {isZh ? "自动启用卡组与本地钱包路由" : "Auto-enable cards & local wallets"}
                    </div>
                  </div>
                  <StripeSwitch
                    checked={autoMethods}
                    onChange={setAutoMethods}
                    ariaLabel="automatic_payment_methods"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <code
                      style={{ fontFamily: "var(--str-font-mono)" }}
                      className="text-xs font-semibold text-[var(--str-ink-strong)]"
                    >
                      capture_method: manual
                    </code>
                    <div className="text-[11px] text-[var(--str-ink-muted)]">
                      {isZh
                        ? "先预授权冻结资金，发货后人工请款"
                        : "Hold authorization prior to fulfillment"}
                    </div>
                  </div>
                  <StripeSwitch
                    checked={manualCapture}
                    onChange={setManualCapture}
                    ariaLabel="manual capture"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <code
                      style={{ fontFamily: "var(--str-font-mono)" }}
                      className="text-xs font-semibold text-[var(--str-ink-strong)]"
                    >
                      request_three_d_secure
                    </code>
                    <div className="text-[11px] text-[var(--str-ink-muted)]">
                      {isZh ? "强制触发 3DS2 强客户身份校验" : "Enforce 3DS2 strong customer auth"}
                    </div>
                  </div>
                  <StripeSwitch checked={require3ds} onChange={setRequire3ds} ariaLabel="3ds2" />
                </div>
              </div>
            </StripeElevationCard>
          </div>

          {/* Right Column: Midnight Navy SDK Code & Live Webhook Console */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            {/* Multi-SDK Code Block */}
            <div
              style={{
                backgroundColor: "var(--str-code-bg)",
                borderColor: "var(--str-code-border)",
                color: "var(--str-code-ink)",
              }}
              className="overflow-hidden rounded-[12px] border shadow-[var(--str-shadow-md)]"
            >
              <div
                style={{
                  backgroundColor: "var(--str-code-header)",
                  borderColor: "var(--str-code-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <div className="flex flex-wrap items-center gap-1">
                  {(["node", "python", "curl", "go"] as SdkLang[]).map((l) => {
                    const active = lang === l;
                    return (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setLang(l)}
                        className={`str-focus cursor-pointer rounded-[6px] px-2.5 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[var(--str-code-accent)] text-[var(--str-on-color)]"
                            : "text-[var(--str-code-muted)] hover:bg-white/5 hover:text-[var(--str-on-color)]"
                        }`}
                      >
                        {l === "node"
                          ? "Node.js"
                          : l === "python"
                            ? "Python"
                            : l === "curl"
                              ? "cURL"
                              : "Go"}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="str-focus inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-[var(--str-code-ink-secondary)] hover:bg-white/10"
                  >
                    {copied ? (
                      <Check size={12} className="text-[var(--str-code-green)]" />
                    ) : (
                      <Copy size={12} />
                    )}
                    <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                  </button>
                  <StripeButton variant="cyan" size="sm" onClick={fireTestWebhook}>
                    <span className="inline-flex items-center gap-1">
                      <Play size={11} />
                      {isZh ? "触发测试 Webhook" : "Fire Webhook"}
                    </span>
                  </StripeButton>
                </div>
              </div>

              <pre
                style={{ fontFamily: "var(--str-font-mono)" }}
                className="overflow-x-auto p-4 text-xs leading-relaxed text-[var(--str-code-ink)]"
              >
                <code>{code}</code>
              </pre>
            </div>

            {/* Live Webhook Event Inspector */}
            <div
              style={{
                backgroundColor: "var(--str-code-bg)",
                borderColor: "var(--str-code-border)",
                color: "var(--str-code-ink)",
              }}
              className="overflow-hidden rounded-[12px] border shadow-[var(--str-shadow-md)]"
            >
              <div
                style={{
                  backgroundColor: "var(--str-code-header)",
                  borderColor: "var(--str-code-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--str-on-color)]">
                  <StripeIcon icon={Webhook} size="xs" className="text-[var(--str-code-cyan)]" />
                  <span>{isZh ? "Webhook 实时事件流" : "Live Webhook Delivery Stream"}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-[var(--str-code-green-ink)]">
                  <ShieldCheck size={12} />
                  HMAC-SHA256 Verified
                </span>
              </div>

              <div className="grid divide-y divide-[var(--str-code-border)] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                <div className="divide-y divide-[var(--str-code-border)] sm:col-span-5">
                  {events.map((ev) => {
                    const active = ev.id === activeEvent.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setActiveEventId(ev.id)}
                        className={`str-panel-enter str-focus flex w-full cursor-pointer flex-col gap-1 px-3.5 py-2.5 text-left transition-colors ${
                          active ? "bg-[var(--str-code-accent-soft)]" : "hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-[var(--str-code-green-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--str-code-green-ink)]">
                            {ev.status} OK
                          </span>
                          <span className="str-tabular font-mono text-[10px] text-[var(--str-code-muted)]">
                            {ev.latencyMs}ms · {ev.timestamp}
                          </span>
                        </div>
                        <code
                          style={{ fontFamily: "var(--str-font-mono)" }}
                          className="truncate text-xs font-semibold text-[var(--str-on-color)]"
                        >
                          {ev.type}
                        </code>
                      </button>
                    );
                  })}
                </div>

                <div className="min-w-0 p-4 sm:col-span-7">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--str-code-muted)]">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Terminal size={12} className="text-[var(--str-code-cyan)]" />
                      {activeEvent.id}
                    </span>
                    <span className="font-mono">application/json</span>
                  </div>
                  <pre
                    style={{ fontFamily: "var(--str-font-mono)" }}
                    className="overflow-x-auto rounded-[8px] bg-[var(--str-code-surface)] p-3 text-[11px] leading-relaxed text-[var(--str-code-ink-secondary)]"
                  >
                    <code>{activeEvent.payload}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
