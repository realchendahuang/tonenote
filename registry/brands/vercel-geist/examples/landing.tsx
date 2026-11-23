import * as React from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  GitBranch,
  Globe,
  Play,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import {
  ApexApertureMark,
  GeistButton,
  GeistCrosshair,
  GeistCrosshairFrame,
  GeistIcon,
  GeistKbd,
  GeistSegmentedControl,
  GeistStatusPill,
} from "../primitives";

type BranchId = "main" | "feat/edge-cache" | "fix/stream-ssr";

const BRANCH_DATA: Record<
  BranchId,
  { sha: string; url: string; buildMs: string; regions: { code: string; ms: number }[] }
> = {
  main: {
    sha: "9f4a21c",
    url: "apex-cloud.dev",
    buildMs: "412ms",
    regions: [
      { code: "iad1", ms: 12 },
      { code: "fra1", ms: 18 },
      { code: "hnd1", ms: 21 },
      { code: "sin1", ms: 24 },
    ],
  },
  "feat/edge-cache": {
    sha: "c81e04b",
    url: "edge-cache-git-preview.apex-cloud.dev",
    buildMs: "368ms",
    regions: [
      { code: "iad1", ms: 9 },
      { code: "fra1", ms: 14 },
      { code: "hnd1", ms: 16 },
      { code: "sin1", ms: 19 },
    ],
  },
  "fix/stream-ssr": {
    sha: "7d02ab9",
    url: "stream-ssr-git-preview.apex-cloud.dev",
    buildMs: "445ms",
    regions: [
      { code: "iad1", ms: 15 },
      { code: "fra1", ms: 20 },
      { code: "hnd1", ms: 23 },
      { code: "sin1", ms: 26 },
    ],
  },
};

export default function GeistLandingExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [branch, setBranch] = React.useState<BranchId>("main");
  const [deployStep, setDeployStep] = React.useState<"ready" | "building" | "propagating">("ready");
  const [copiedCli, setCopiedCli] = React.useState(false);

  const info = BRANCH_DATA[branch];
  const cliCmd = "npx apex-edge deploy --prod";

  const triggerDeploy = () => {
    if (deployStep !== "ready") return;
    setDeployStep("building");
    window.setTimeout(() => setDeployStep("propagating"), 520);
    window.setTimeout(() => setDeployStep("ready"), 1100);
  };

  const copyCli = () => {
    navigator.clipboard?.writeText(cliCmd).catch(() => {});
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1400);
  };

  const navLinks = isZh
    ? ["产品", "文档", "模板", "定价"]
    : ["Products", "Docs", "Templates", "Pricing"];

  const pillars = [
    {
      icon: Globe,
      code: "01 / EDGE NETWORK",
      title: isZh ? "全球 35 节点亚秒级边缘路由" : "Global Edge Routing across 35 POPs",
      desc: isZh
        ? "每次 Git 推送自动生成隔离预览链接，静态资产与边缘函数 300ms 内同步全球。"
        : "Every Git push provisions an immutable preview URL while static assets and functions replicate in 300ms.",
    },
    {
      icon: Cpu,
      code: "02 / FLUID COMPUTE",
      title: isZh ? "零冷启动弹性流式算力" : "Zero-Cold-Start Streaming Compute",
      desc: isZh
        ? "自动按并发弹性伸缩 Serverless 与 Edge Runtime，按毫秒真实执行时长计费。"
        : "Elastic concurrency across serverless and edge isolates billed strictly by active execution milliseconds.",
    },
    {
      icon: ShieldCheck,
      code: "03 / ZERO-TRUST",
      title: isZh ? "原生边缘防火墙与瞬时回滚" : "Edge Firewall & Instant Rollback",
      desc: isZh
        ? "DDoS L7 过滤规则与安全标头毫秒下发，任意历史部署一键原子级回滚。"
        : "Deploy L7 firewall rules globally in milliseconds and revert to any prior deployment atomically.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--gst-bg-200)",
        color: "var(--gst-gray-1000)",
        fontFamily: "var(--gst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Hairline Nav */}
      <header
        style={{
          backgroundColor: "var(--gst-bg-200)",
          borderColor: "var(--gst-guide-color)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ApexApertureMark className="h-5 w-5 text-[var(--gst-gray-1000)]" />
              <span className="text-sm font-semibold tracking-[-0.03em]">Apex Edge</span>
            </div>
            <nav className="hidden items-center gap-5 md:flex">
              {navLinks.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="gst-btn-snap gst-focus cursor-pointer rounded-[4px] text-[13px] text-[var(--gst-gray-900)] hover:text-[var(--gst-gray-1000)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <GeistButton variant="secondary" size="sm" className="hidden sm:inline-flex">
              {isZh ? "登录" : "Log In"}
            </GeistButton>
            <GeistButton variant="primary" size="sm">
              {isZh ? "免费开始" : "Sign Up"}
            </GeistButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        {/* ARCHITECTURAL CROSSHAIR HERO FRAME */}
        <GeistCrosshairFrame className="bg-[var(--gst-bg-100)]">
          {/* Upper Hero Band */}
          <div className="relative overflow-hidden px-5 py-10 text-center sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="gst-grid-surface pointer-events-none absolute inset-0 opacity-45"
            />
            <div className="relative z-10 mx-auto max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gst-guide-color)] bg-[var(--gst-bg-100)] px-3 py-1 text-xs text-[var(--gst-gray-900)]">
                <GeistStatusPill tone="preview">v4.2</GeistStatusPill>
                <span>
                  {isZh
                    ? "Fluid Edge Runtime 现已支持多区域流式推理"
                    : "Fluid Edge Runtime now supports multi-region streaming"}
                </span>
              </div>

              <h1 className="text-[36px] leading-[1.04] font-semibold tracking-[-0.055em] sm:text-[56px]">
                {isZh
                  ? "从提交代码到全球上线，只需一次推送。"
                  : "Build and deploy on the edge of the web."}
              </h1>

              <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--gst-gray-900)] sm:text-base">
                {isZh
                  ? "Apex Edge 为前端与全栈团队提供零配置构建、每分支预览环境与全球 35 个边缘节点的亚毫秒级路由。"
                  : "Apex Edge gives frontend and AI teams zero-config builds, per-branch preview environments, and instant global edge propagation."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <GeistButton variant="primary" size="lg" shape="pill" onClick={triggerDeploy}>
                  <Play size={13} />
                  <span>{isZh ? "模拟触发边缘部署" : "Start Deploying"}</span>
                </GeistButton>
                <GeistButton variant="secondary" size="lg" shape="pill">
                  <span>{isZh ? "预约架构演示" : "Get a Demo"}</span>
                  <ArrowUpRight size={14} />
                </GeistButton>
              </div>
            </div>
          </div>

          {/* LIVE INTERACTIVE DEPLOYMENT PREVIEW CELL */}
          <div
            style={{ borderColor: "var(--gst-guide-color)" }}
            className="relative grid border-t lg:grid-cols-12"
          >
            <GeistCrosshair position="tl" />
            <GeistCrosshair position="tr" />

            {/* Left: Interactive Branch & Deploy Trigger */}
            <div
              style={{ borderColor: "var(--gst-guide-color)" }}
              className="space-y-4 border-b p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--gst-gray-900)]">
                  <GeistIcon icon={GitBranch} size="xs" />
                  <span>{isZh ? "交互式分支预览器" : "Live Deployment Preview"}</span>
                </div>
                <GeistStatusPill
                  tone={deployStep === "ready" ? "ready" : "building"}
                  pulse={deployStep !== "ready"}
                >
                  {deployStep === "ready"
                    ? "Ready"
                    : deployStep === "building"
                      ? isZh
                        ? "构建中"
                        : "Building"
                      : isZh
                        ? "分发中"
                        : "Propagating"}
                </GeistStatusPill>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-[var(--gst-gray-700)]">
                  {isZh ? "选择 Git 分支" : "Select Git Branch"}
                </div>
                <GeistSegmentedControl
                  value={branch}
                  onChange={(b) => {
                    setBranch(b);
                    setDeployStep("ready");
                  }}
                  options={[
                    { value: "main", label: "main" },
                    { value: "feat/edge-cache", label: "edge-cache" },
                    { value: "fix/stream-ssr", label: "stream-ssr" },
                  ]}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  boxShadow: "var(--gst-shadow-ring)",
                }}
                className="space-y-2 rounded-[6px] p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--gst-gray-700)]">{isZh ? "预览域名" : "Domain"}</span>
                  <code
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="truncate font-medium text-[var(--gst-blue-ink)]"
                  >
                    https://{info.url}
                  </code>
                </div>
                <div className="gst-tabular flex items-center justify-between gap-2">
                  <span className="text-[var(--gst-gray-700)]">{isZh ? "提交 SHA" : "Commit"}</span>
                  <code
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[var(--gst-gray-1000)]"
                  >
                    {info.sha} · {info.buildMs}
                  </code>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <GeistButton
                  variant="secondary"
                  size="sm"
                  onClick={triggerDeploy}
                  disabled={deployStep !== "ready"}
                >
                  <Zap size={13} />
                  <span>{isZh ? "重新触发构建" : "Redeploy Branch"}</span>
                </GeistButton>
                <GeistKbd>⌘⇧D</GeistKbd>
              </div>
            </div>

            {/* Right: Live Edge Propagation Console */}
            <div className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--gst-gray-1000)]">
                  <GeistIcon icon={Terminal} size="xs" />
                  <span style={{ fontFamily: "var(--gst-font-mono)" }}>
                    edge-propagation // {branch}@{info.sha}
                  </span>
                </span>
                <span
                  style={{ fontFamily: "var(--gst-font-mono)" }}
                  className="gst-tabular text-[11px] text-[var(--gst-green-ink)]"
                >
                  HTTP/3 · TLS 1.3
                </span>
              </div>

              <div
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  borderColor: "var(--gst-guide-color)",
                  fontFamily: "var(--gst-font-mono)",
                }}
                className="gst-dashed-frame space-y-1.5 rounded-[6px] border p-3.5 text-[11px] leading-relaxed"
              >
                <div className="text-[var(--gst-gray-700)]">
                  $ apex build --branch {branch} --target=edge
                </div>
                <div className="text-[var(--gst-gray-900)]">
                  ✓ {isZh ? "静态路由与 RSC 块编译完成" : "Compiled static routes & RSC bundles"} ({info.buildMs})
                </div>
                <div
                  className={
                    deployStep === "building"
                      ? "text-[var(--gst-amber-ink)]"
                      : "text-[var(--gst-green-ink)]"
                  }
                >
                  {deployStep === "building"
                    ? isZh
                      ? "● 正在打包边缘隔离沙盒…"
                      : "● Bundling edge V8 isolates…"
                    : deployStep === "propagating"
                      ? isZh
                        ? "● 正在同步至 35 个边缘节点…"
                        : "● Propagating manifest to 35 global POPs…"
                      : `✓ ${isZh ? "全球边缘节点就绪：" : "Live across global edge:"} https://${info.url}`}
                </div>
              </div>

              {/* Global POP Latency Grid */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {info.regions.map((r) => (
                  <div
                    key={r.code}
                    style={{
                      backgroundColor: "var(--gst-bg-200)",
                      boxShadow: "var(--gst-shadow-ring)",
                    }}
                    className="gst-tabular flex items-center justify-between rounded-[6px] px-3 py-2 text-xs"
                  >
                    <span
                      style={{ fontFamily: "var(--gst-font-mono)" }}
                      className="font-semibold text-[var(--gst-gray-1000)]"
                    >
                      {r.code}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--gst-green-ink)]">
                      {r.ms}ms
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3-COLUMN ARCHITECTURAL PILLARS */}
          <div
            style={{ borderColor: "var(--gst-guide-color)" }}
            className="relative grid divide-y divide-[var(--gst-guide-color)] border-t md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            <GeistCrosshair position="tl" />
            <GeistCrosshair position="tr" />
            {pillars.map((p) => (
              <div key={p.code} className="space-y-2.5 p-6">
                <div className="flex items-center justify-between text-[var(--gst-gray-700)]">
                  <span
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[11px]"
                  >
                    {p.code}
                  </span>
                  <GeistIcon icon={p.icon} size="sm" />
                </div>
                <h2 className="text-base font-semibold tracking-[-0.03em]">{p.title}</h2>
                <p className="text-xs leading-relaxed text-[var(--gst-gray-900)]">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* MONOCHROME CLI FOOTER BAND */}
          <div
            style={{ borderColor: "var(--gst-guide-color)" }}
            className="flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4"
          >
            <div className="text-xs text-[var(--gst-gray-900)]">
              {isZh ? "零配置命令行一键发布：" : "Ship from your terminal in one command:"}
            </div>
            <button
              type="button"
              onClick={copyCli}
              style={{
                backgroundColor: "var(--gst-bg-200)",
                boxShadow: "var(--gst-shadow-ring)",
                fontFamily: "var(--gst-font-mono)",
              }}
              className="gst-btn-snap gst-focus inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-[6px] px-3 py-1.5 text-xs text-[var(--gst-gray-1000)] hover:bg-[var(--gst-gray-100)]"
            >
              <span className="truncate">{cliCmd}</span>
              {copiedCli ? (
                <Check size={13} className="shrink-0 text-[var(--gst-green-ink)]" />
              ) : (
                <Copy size={13} className="shrink-0 text-[var(--gst-gray-700)]" />
              )}
            </button>
          </div>
        </GeistCrosshairFrame>
      </main>
    </div>
  );
}
