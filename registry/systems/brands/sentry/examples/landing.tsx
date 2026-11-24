import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  GitCommitHorizontal,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  FaultWatchMark,
  SentryBadge,
  SentryButton,
  SentryCard,
  SentryIcon,
  SentrySparkline,
  SentryStackFrameCard,
  type StackFrame,
} from "../primitives";

const HERO_FRAMES: StackFrame[] = [
  {
    id: "hero-1",
    file: "apps/api/checkout/ledger.ts",
    fn: "finalizeCharge",
    line: 84,
    col: 19,
    inApp: true,
    code: [
      { lineNo: 82, text: "export async function finalizeCharge(order: Order) {" },
      { lineNo: 83, text: "  const row = order.entries[order.primaryIndex];" },
      { lineNo: 84, text: "  return await gateway.capture(row.ledgerId.trim());", offending: true },
      { lineNo: 85, text: "}" },
    ],
  },
  {
    id: "hero-2",
    file: "apps/api/routes/pay.ts",
    fn: "handlePostPayment",
    line: 41,
    col: 11,
    inApp: true,
    code: [
      { lineNo: 39, text: "const order = await loadOrderWithLock(ctx.params.id);" },
      { lineNo: 40, text: "ctx.span.setTag('currency', order.currency);" },
      { lineNo: 41, text: "const receipt = await finalizeCharge(order);", offending: true },
    ],
  },
];

const SDK_LIST = [
  {
    id: "ts",
    name: "TypeScript",
    install: "npm install @faultwatch/node",
    crashFree: "99.91%",
    initSnippet: `FaultWatch.init({\n  dsn: "https://f84a21@ingest.faultwatch.dev/402",\n  release: "checkout-api@4.18.2",\n  tracesSampleRate: 0.25,\n});`,
  },
  {
    id: "py",
    name: "Python",
    install: "pip install faultwatch-sdk",
    crashFree: "99.84%",
    initSnippet: `faultwatch_sdk.init(\n    dsn="https://f84a21@ingest.faultwatch.dev/402",\n    release="billing-worker@2.11.0",\n    traces_sample_rate=0.25,\n)`,
  },
  {
    id: "go",
    name: "Go",
    install: "go get faultwatch.dev/sdk-go",
    crashFree: "99.96%",
    initSnippet: `faultwatch.Init(faultwatch.ClientOptions{\n    Dsn:              "https://f84a21@ingest.faultwatch.dev/402",\n    Release:          "edge-router@3.9.4",\n    TracesSampleRate: 0.25,\n})`,
  },
  {
    id: "rs",
    name: "Rust",
    install: "cargo add faultwatch-apm",
    crashFree: "99.99%",
    initSnippet: `let _guard = faultwatch::init((\n    "https://f84a21@ingest.faultwatch.dev/402",\n    faultwatch::ClientOptions { release: Some("ingest@1.7.0".into()), ..Default::default() },\n));`,
  },
];

export default function SentryLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [openFrame, setOpenFrame] = React.useState("hero-1");
  const [selectedSdk, setSelectedSdk] = React.useState("ts");
  const [resolvedDemo, setResolvedDemo] = React.useState(false);
  const [copiedInstall, setCopiedInstall] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState<"errors" | "tracing" | "releases" | "replays">(
    "errors"
  );

  const activeSdk = SDK_LIST.find((s) => s.id === selectedSdk) ?? SDK_LIST[0]!;

  const handleCopyInstall = () => {
    setCopiedInstall(true);
    window.setTimeout(() => setCopiedInstall(false), 1600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--snt-bg-canvas)",
        color: "var(--snt-ink)",
        fontFamily: "var(--snt-font-sans)",
      }}
      className="min-w-0 overflow-x-hidden"
    >
      {/* Signature Deep Plum-Violet Top Navigation */}
      <nav className="snt-rail-surface border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <FaultWatchMark className="h-7 w-7" inverted />
            <span
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="truncate text-sm font-bold tracking-tight text-[#f5f3fa]"
            >
              {isZh ? "哨兵排障台 FaultWatch APM" : "FaultWatch APM"}
            </span>
          </div>
          <div className="hidden items-center gap-1.5 text-xs font-medium md:flex">
            {(
              [
                { id: "errors", label: isZh ? "异常追踪" : "Error Tracking" },
                { id: "tracing", label: isZh ? "性能链路" : "Tracing" },
                { id: "releases", label: isZh ? "版本健康" : "Releases" },
                { id: "replays", label: isZh ? "会话回放" : "Session Replays" },
              ] as const
            ).map((navItem) => {
              const isSelected = activeNav === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => setActiveNav(navItem.id)}
                  style={{
                    backgroundColor: isSelected ? "var(--snt-rail-active)" : "transparent",
                    color: isSelected ? "var(--snt-rail-ink)" : "var(--snt-rail-muted)",
                    borderRadius: "var(--snt-radius-sm)",
                  }}
                  className="snt-btn-motion cursor-pointer px-2.5 py-1 text-xs font-medium hover:text-white"
                >
                  {navItem.label}
                </button>
              );
            })}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <SentryButton variant="iris" size="sm" onClick={handleCopyInstall}>
              {isZh ? "接入项目" : "Start Free"}
              <SentryIcon icon={ArrowRight} size="xs" />
            </SentryButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <SentryBadge tone="iris" dot pulse mono>
                RELEASE 2026.11
              </SentryBadge>
              <SentryBadge tone="error" mono>
                &lt; 80ms INGEST
              </SentryBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="text-3xl leading-[1.08] font-bold tracking-[-0.025em] sm:text-4xl"
            >
              {isZh
                ? "代码崩溃的那一毫秒，直达报错源码行。"
                : "See the exact broken line the millisecond code fails."}
            </h1>

            <p
              style={{ color: "var(--snt-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-[15px]"
            >
              {isZh
                ? "面向全栈团队的应用性能监控与堆栈诊断平台。实时聚合生产异常、精准关联可疑 Git Commit、还原用户操作面包屑与版本无崩溃会话率。"
                : "Full-stack error monitoring and stacktrace diagnostics for engineering teams. Group production exceptions in real time, pinpoint suspect commits, and inspect breadcrumbs before users file a ticket."}
            </p>

            {/* Interactive SDK Switcher + Live Init Snippet */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {SDK_LIST.map((sdk) => {
                  const active = sdk.id === selectedSdk;
                  return (
                    <button
                      key={sdk.id}
                      type="button"
                      onClick={() => setSelectedSdk(sdk.id)}
                      style={{
                        backgroundColor: active ? "var(--snt-iris)" : "var(--snt-bg-subtle)",
                        color: active ? "var(--snt-ink-on-iris)" : "var(--snt-ink-secondary)",
                        borderRadius: "var(--snt-radius-sm)",
                      }}
                      className="cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[var(--snt-border-focus)] focus-visible:outline-none"
                    >
                      {sdk.name}
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--snt-bg-card)",
                  borderColor: "var(--snt-border-strong)",
                  borderRadius: "var(--snt-radius-sm)",
                  fontFamily: "var(--snt-font-mono)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
              >
                <span className="inline-flex min-w-0 items-center gap-2 truncate">
                  <SentryIcon icon={Terminal} size="xs" className="text-[var(--snt-iris)]" />
                  <code className="truncate">{activeSdk.install}</code>
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    style={{ color: "var(--snt-success-ink)" }}
                    className="snt-tabular text-[11px] font-semibold"
                  >
                    {activeSdk.crashFree}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyInstall}
                    aria-label={isZh ? "复制安装命令" : "Copy install command"}
                    style={{
                      backgroundColor: "var(--snt-bg-subtle)",
                      color: "var(--snt-ink-secondary)",
                      borderRadius: "var(--snt-radius-xs)",
                    }}
                    className="snt-btn-motion inline-flex cursor-pointer items-center gap-1 px-2 py-0.5 text-[11px] font-medium"
                  >
                    <SentryIcon icon={copiedInstall ? Check : Copy} size="xs" />
                    <span>
                      {copiedInstall ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--snt-bg-code)",
                  borderColor: "var(--snt-border)",
                  borderRadius: "var(--snt-radius-sm)",
                  fontFamily: "var(--snt-font-mono)",
                  color: "var(--snt-ink-secondary)",
                }}
                className="overflow-x-auto border px-3 py-2.5 text-[11.5px] leading-relaxed"
              >
                {activeSdk.initSnippet}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <SentryButton variant="iris" size="lg" onClick={handleCopyInstall}>
                <SentryIcon icon={Zap} size="sm" />
                {isZh ? "立即接入 DSN" : "Configure DSN"}
              </SentryButton>
              <SentryButton
                variant="outline"
                size="lg"
                onClick={() => setOpenFrame((cur) => (cur === "hero-1" ? "hero-2" : "hero-1"))}
              >
                <SentryIcon icon={Code2} size="sm" />
                {isZh ? "切换堆栈帧" : "Inspect Next Frame"}
              </SentryButton>
            </div>
          </div>

          {/* Interactive Hero Stacktrace Card */}
          <div className="min-w-0 lg:col-span-6">
            <SentryCard elevated className="overflow-hidden">
              <div
                style={{
                  backgroundColor: "var(--snt-bg-subtle)",
                  borderColor: "var(--snt-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <SentryBadge tone={resolvedDemo ? "success" : "error"} dot mono>
                    {resolvedDemo ? "RESOLVED" : "UNHANDLED · ERROR"}
                  </SentryBadge>
                  <span
                    style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-ink-muted)" }}
                    className="truncate text-[11px]"
                  >
                    FW-API-9042
                  </span>
                </div>
                <SentryButton
                  variant={resolvedDemo ? "outline" : "iris"}
                  size="sm"
                  onClick={() => setResolvedDemo((v) => !v)}
                >
                  <SentryIcon icon={CheckCircle2} size="xs" />
                  {resolvedDemo ? (isZh ? "重新打开" : "Reopen") : isZh ? "标记已解决" : "Resolve"}
                </SentryButton>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--snt-font-mono)" }}
                      className="text-sm font-bold"
                    >
                      TypeError
                    </div>
                    <p
                      style={{ color: "var(--snt-ink-secondary)" }}
                      className="mt-0.5 text-xs break-words"
                    >
                      Cannot read properties of undefined (reading &apos;ledgerId&apos;)
                    </p>
                  </div>
                  <SentrySparkline
                    data={[6, 8, 9, 14, 18, 49, 88, 72, 54, 41]}
                    tone={resolvedDemo ? "success" : "error"}
                    width={92}
                    height={26}
                    showArea
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <SentryBadge tone="neutral" mono>
                    env:production
                  </SentryBadge>
                  <SentryBadge tone="iris" mono>
                    release:v4.18.2
                  </SentryBadge>
                  <span
                    style={{ color: "var(--snt-ink-muted)", fontFamily: "var(--snt-font-mono)" }}
                    className="inline-flex items-center gap-1"
                  >
                    <SentryIcon icon={GitCommitHorizontal} size="xs" />
                    a8f31c9 · lin.chen
                  </span>
                </div>

                <div
                  style={{ borderColor: "var(--snt-border)", borderRadius: "var(--snt-radius-sm)" }}
                  className="overflow-hidden border"
                >
                  {HERO_FRAMES.map((frame) => (
                    <SentryStackFrameCard
                      key={frame.id}
                      frame={frame}
                      expanded={openFrame === frame.id}
                      onToggle={() => setOpenFrame((cur) => (cur === frame.id ? "" : frame.id))}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            </SentryCard>
          </div>
        </div>
      </section>

      {/* Telemetry Proof Strip */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: Activity,
              label: isZh ? "无崩溃会话率 (14d)" : "Crash-Free Sessions (14d)",
              value: "99.84%",
              delta: "+0.18%",
              tone: "success" as const,
              series: [99.1, 99.3, 99.45, 99.6, 99.72, 99.8, 99.84],
            },
            {
              icon: ShieldAlert,
              label: isZh ? "P95 异常归因耗时" : "P95 Suspect Commit Match",
              value: "64 ms",
              delta: "Source Maps",
              tone: "iris" as const,
              series: [98, 91, 86, 78, 72, 68, 64],
            },
            {
              icon: Zap,
              label: isZh ? "活跃项目告警降噪" : "Alert Noise Reduction",
              value: "91.4%",
              delta: "Fingerprinted",
              tone: "iris" as const,
              series: [62, 70, 76, 82, 86, 89, 91.4],
            },
          ].map((metric) => (
            <SentryCard key={metric.label} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 space-y-1">
                  <div
                    style={{ color: "var(--snt-ink-muted)" }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                  >
                    <SentryIcon icon={metric.icon} size="xs" />
                    <span className="truncate">{metric.label}</span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--snt-font-display)" }}
                    className="snt-tabular text-2xl font-bold"
                  >
                    {metric.value}
                  </div>
                </div>
                <SentrySparkline
                  data={metric.series}
                  tone={metric.tone}
                  width={76}
                  height={24}
                  showArea
                />
              </div>
              <div className="mt-2">
                <SentryBadge tone={metric.tone === "success" ? "success" : "iris"} mono>
                  {metric.delta}
                </SentryBadge>
              </div>
            </SentryCard>
          ))}
        </div>
      </section>
    </div>
  );
}
