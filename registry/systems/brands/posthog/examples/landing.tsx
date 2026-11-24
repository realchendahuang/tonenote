import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  Database,
  Flag,
  Play,
  Terminal,
  Video,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  HogStackMark,
  PostHogBadge,
  PostHogButton,
  PostHogIcon,
  PostHogWindow,
} from "../primitives";

type ProductTab = "overview" | "funnels" | "flags" | "replay";

export default function PostHogLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<ProductTab>("overview");
  const [monthlyEventsM, setMonthlyEventsM] = React.useState(4);
  const [copiedCli, setCopiedCli] = React.useState(false);

  // Honest transparent usage pricing (First 1M events free every month)
  const billableM = Math.max(0, monthlyEventsM - 1);
  const monthlyPrice = billableM === 0 ? 0 : Math.round(billableM * 55);
  const legacyBundleCost = Math.round(690 + monthlyEventsM * 185);

  const handleCopyCli = () => {
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1600);
  };

  const navItems = isZh
    ? ["产品矩阵", "公开定价", "技术文档", "开源仓库"]
    : ["Products", "Pricing", "Docs", "GitHub"];

  const miniModules = [
    {
      id: "funnels" as const,
      icon: BarChart3,
      tone: "blue" as const,
      title: isZh ? "产品分析与漏斗" : "Product Analytics",
      stat: isZh ? "每月 100 万事件免费" : "1M events/mo free",
      desc: isZh
        ? "漏斗、留存、路径与 ClickHouse 驱动的任意维度下钻。"
        : "Funnels, retention, paths, and SQL breakdowns backed by ClickHouse.",
    },
    {
      id: "replay" as const,
      icon: Video,
      tone: "yellow" as const,
      title: isZh ? "会话回放 Replay" : "Session Replay",
      stat: isZh ? "每月 5,000 次录屏免费" : "5k recordings/mo free",
      desc: isZh
        ? "同步还原 DOM 操作、Console 报错与慢网络请求瀑布流。"
        : "Watch real DOM sessions synced with console logs and network timing.",
    },
    {
      id: "flags" as const,
      icon: Flag,
      tone: "green" as const,
      title: isZh ? "灰度开关与 A/B" : "Feature Flags & A/B",
      stat: isZh ? "每月 100 万次评估免费" : "1M requests/mo free",
      desc: isZh
        ? "本地毫秒级评估灰度比例，自动绑定贝叶斯实验显著性检验。"
        : "Local sub-millisecond flag evaluation wired directly to Bayesian A/B stats.",
    },
    {
      id: "overview" as const,
      icon: Database,
      tone: "purple" as const,
      title: isZh ? "HogQL 数据仓库" : "HogQL Warehouse",
      stat: isZh ? "直连 Stripe / Postgres" : "Join Stripe & Postgres",
      desc: isZh
        ? "用标准 SQL 把账单收入与产品行为放在同一张表里实时联查。"
        : "Query product events alongside billing and CRM tables in one SQL view.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--phg-bg)",
        color: "var(--phg-ink)",
        fontFamily: "var(--phg-font-sans)",
      }}
      className="phg-paper-grid min-h-full w-full overflow-x-hidden"
    >
      {/* Top OS Menu Bar */}
      <header
        style={{
          backgroundColor: "var(--phg-bg-chrome)",
          borderColor: "var(--phg-border)",
        }}
        className="border-b px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-5">
            <div className="inline-flex items-center gap-2">
              <HogStackMark className="h-6.5 w-6.5" />
              <span
                style={{ fontFamily: "var(--phg-font-display)", color: "var(--phg-ink)" }}
                className="text-base font-extrabold tracking-[-0.03em]"
              >
                HogStack OS
              </span>
            </div>
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  style={{
                    backgroundColor: idx === 0 ? "var(--phg-bg-card)" : "transparent",
                    borderColor: idx === 0 ? "var(--phg-border)" : "transparent",
                    color: "var(--phg-ink)",
                  }}
                  className="cursor-pointer rounded-[5px] border px-2.5 py-1 text-xs font-bold transition-colors duration-150 hover:bg-[var(--phg-bg-hover)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <PostHogButton variant="paper" size="sm" className="hidden sm:inline-flex">
              {isZh ? "预约演示（绝不推销）" : "Talk to an engineer"}
            </PostHogButton>
            <PostHogButton variant="yellow" size="sm">
              {isZh ? "免费开始" : "Get started - free"}
            </PostHogButton>
          </div>
        </div>
      </header>

      {/* MAIN PLAYFUL OS WINDOW HERO */}
      <section className="px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <PostHogWindow
            title="hogstack.os"
            tabs={[
              { id: "overview", label: isZh ? "product-os.md" : "product-os.md", icon: Terminal },
              { id: "funnels", label: "funnel-live.hog", icon: BarChart3 },
              { id: "flags", label: "rollout-flags.json", icon: Flag },
              { id: "replay", label: "session-replay.dom", icon: Video },
            ]}
            activeTab={activeTab}
            onTabChange={(id) => setActiveTab(id as ProductTab)}
            rightSlot={
              <PostHogBadge tone="green" dot pulse>
                {isZh ? "开源 MIT · 99.98% 稳定" : "Open Source · 99.98% Uptime"}
              </PostHogBadge>
            }
            bodyClassName="p-5 sm:p-8"
          >
            <div className="grid items-start gap-7 lg:grid-cols-12">
              {/* Left: Candid Engineering Pitch */}
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <PostHogBadge tone="yellow">
                    {isZh ? "无需信用卡 · 永久免费额度" : "No credit card · Generous free tier"}
                  </PostHogBadge>
                  <PostHogBadge tone="orange">
                    {isZh ? "一个 SDK 替代 8 款 SaaS" : "1 SDK replaces 8 tools"}
                  </PostHogBadge>
                </div>

                <h1
                  style={{ fontFamily: "var(--phg-font-display)", color: "var(--phg-ink)" }}
                  className="text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl"
                >
                  {isZh
                    ? "工程师打造成功产品的开源全栈分析 OS"
                    : "How developers build successful products — without 8 separate tools"}
                </h1>

                <p className="max-w-2xl text-sm leading-relaxed text-[var(--phg-ink-secondary)] sm:text-base">
                  {isZh
                    ? "把产品漏斗分析、会话回放、灰度开关、A/B 实验和 SQL 数据仓库装进同一个暖纸面工作台。定价完全公开，无需和销售约 45 分钟电话。"
                    : "Product analytics, session replay, feature flags, experiments, and SQL in one open-source OS. Transparent usage pricing — zero mandatory sales calls."}
                </p>

                {/* Tactile 2px CTA Bar */}
                <div className="flex flex-wrap items-center gap-3">
                  <PostHogButton variant="yellow" size="lg">
                    <span>{isZh ? "免费部署云端版" : "Get started - free"}</span>
                    <PostHogIcon icon={ArrowRight} size="sm" />
                  </PostHogButton>
                  <PostHogButton
                    variant="paper"
                    size="lg"
                    onClick={() =>
                      setActiveTab((prev) =>
                        prev === "overview"
                          ? "funnels"
                          : prev === "funnels"
                            ? "flags"
                            : prev === "flags"
                              ? "replay"
                              : "overview"
                      )
                    }
                  >
                    <PostHogIcon icon={Play} size="xs" />
                    <span>{isZh ? "切换右侧实时模块" : "Cycle live tab preview"}</span>
                  </PostHogButton>
                </div>

                {/* One-line CLI Installer */}
                <div
                  style={{
                    backgroundColor: "var(--phg-code-bg)",
                    color: "var(--phg-code-ink)",
                    borderColor: "var(--phg-border)",
                    borderRadius: "var(--phg-radius-sm)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2 text-xs">
                    <span className="font-bold text-[var(--phg-code-yellow)]">$</span>
                    <code
                      style={{ fontFamily: "var(--phg-font-mono)" }}
                      className="truncate text-xs"
                    >
                      npx @hogstack/wizard@latest --region=eu
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCli}
                    style={{
                      backgroundColor: copiedCli
                        ? "var(--phg-code-btn-copied)"
                        : "var(--phg-code-btn-bg)",
                      color: "var(--phg-on-color)",
                      fontFamily: "var(--phg-font-mono)",
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-bold"
                  >
                    <PostHogIcon icon={copiedCli ? Check : Code2} size="xs" />
                    <span>
                      {copiedCli ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right: Live Tab-Switched Preview Canvas */}
              <div
                style={{
                  backgroundColor: "var(--phg-bg)",
                  borderColor: "var(--phg-border)",
                  borderRadius: "var(--phg-radius-sm)",
                }}
                className="phg-panel-pop min-w-0 space-y-4 border p-4 lg:col-span-5"
              >
                {activeTab === "overview" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--phg-font-mono)" }}
                        className="text-xs font-bold text-[var(--phg-ink)]"
                      >
                        {isZh ? "核心全栈模块" : "Core Product OS Stack"}
                      </span>
                      <PostHogBadge tone="blue">4-in-1</PostHogBadge>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {miniModules.map((mod) => (
                        <button
                          key={mod.title}
                          type="button"
                          onClick={() => setActiveTab(mod.id)}
                          style={{
                            backgroundColor: "var(--phg-bg-card)",
                            borderColor: "var(--phg-border)",
                            borderRadius: "var(--phg-radius-sm)",
                            boxShadow: "0 2px 0 var(--phg-btn-lip)",
                          }}
                          className="phg-tactile-btn flex min-w-0 cursor-pointer flex-col justify-between border p-3 text-left"
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <PostHogIcon
                              icon={mod.icon}
                              size="sm"
                              className="text-[var(--phg-orange-ink)]"
                            />
                            <PostHogBadge tone={mod.tone}>{mod.stat}</PostHogBadge>
                          </div>
                          <div className="mt-2.5 space-y-1">
                            <div className="text-xs font-extrabold text-[var(--phg-ink)]">
                              {mod.title}
                            </div>
                            <p className="text-[11px] leading-snug text-[var(--phg-ink-muted)]">
                              {mod.desc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : activeTab === "funnels" ? (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">
                        {isZh ? "实时激活转化漏斗 (7 天)" : "Live Activation Funnel (7d)"}
                      </span>
                      <PostHogBadge tone="green">34.8% Conv</PostHogBadge>
                    </div>
                    {[
                      {
                        step: isZh ? "1. 访问文档页" : "1. Docs $pageview",
                        pct: 100,
                        count: "18,420",
                        color: "var(--phg-blue)",
                      },
                      {
                        step: isZh ? "2. 执行 CLI 安装" : "2. Run CLI wizard",
                        pct: 68,
                        count: "12,525",
                        color: "var(--phg-purple)",
                      },
                      {
                        step: isZh ? "3. 上报首个事件" : "3. First $capture",
                        pct: 49,
                        count: "9,025",
                        color: "var(--phg-yellow)",
                      },
                      {
                        step: isZh ? "4. 团队激活留存" : "4. Team activated",
                        pct: 35,
                        count: "6,410",
                        color: "var(--phg-green)",
                      },
                    ].map((row) => (
                      <div key={row.step} className="space-y-1">
                        <div className="phg-tabular flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--phg-ink)]">{row.step}</span>
                          <span className="font-bold text-[var(--phg-ink-secondary)]">
                            {row.count} ({row.pct}%)
                          </span>
                        </div>
                        <div
                          style={{ backgroundColor: "var(--phg-bg-chrome)" }}
                          className="h-3.5 w-full overflow-hidden rounded-[3px] border border-[var(--phg-border)]"
                        >
                          <div
                            style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                            className="h-full transition-all duration-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : activeTab === "flags" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">
                        {isZh ? "灰度开关实时状态" : "Live Feature Flag Rollouts"}
                      </span>
                      <PostHogBadge tone="yellow">Local Eval 0.4ms</PostHogBadge>
                    </div>
                    {[
                      { key: "rust-ingest-v3", rollout: "100%", status: "green" as const },
                      { key: "ai-hogql-copilot", rollout: "45%", status: "orange" as const },
                      { key: "canvas-replay-beta", rollout: "15%", status: "purple" as const },
                    ].map((flag) => (
                      <div
                        key={flag.key}
                        style={{
                          backgroundColor: "var(--phg-bg-card)",
                          borderColor: "var(--phg-border)",
                          borderRadius: "var(--phg-radius-xs)",
                        }}
                        className="flex items-center justify-between gap-2 border p-2.5 text-xs"
                      >
                        <code
                          style={{ fontFamily: "var(--phg-font-mono)" }}
                          className="truncate font-bold text-[var(--phg-ink)]"
                        >
                          {flag.key}
                        </code>
                        <PostHogBadge tone={flag.status}>{flag.rollout}</PostHogBadge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">
                        {isZh ? "会话回放控制台快照" : "Session Replay Snapshot"}
                      </span>
                      <PostHogBadge tone="red" dot>
                        1 Console Error
                      </PostHogBadge>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--phg-code-bg)",
                        color: "var(--phg-code-ink)",
                        fontFamily: "var(--phg-font-mono)",
                        borderRadius: "var(--phg-radius-xs)",
                      }}
                      className="space-y-1.5 p-3 text-[11px]"
                    >
                      <div>00:01.2 $pageview /settings/billing</div>
                      <div className="text-[var(--phg-code-yellow)]">
                        00:05.8 click button.upgrade-plan
                      </div>
                      <div className="text-[var(--phg-code-red)]">
                        00:06.1 POST /api/stripe 422 (Missing VAT)
                      </div>
                      <div className="text-[var(--phg-code-green)]">
                        00:11.4 $autocapture input#vat-id (masked)
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </PostHogWindow>

          {/* Transparent Honest Pricing Estimator */}
          <PostHogWindow
            title="pricing-calculator.ts — honest usage math (no enterprise smoke)"
            rightSlot={
              <PostHogBadge tone="yellow">
                {isZh ? "每月前 100 万事件 $0" : "First 1M events/mo = $0"}
              </PostHogBadge>
            }
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    style={{ fontFamily: "var(--phg-font-display)" }}
                    className="inline-flex items-center gap-1.5 text-base font-extrabold"
                  >
                    <PostHogIcon icon={Zap} size="sm" className="text-[var(--phg-orange-ink)]" />
                    <span>
                      {isZh
                        ? "拖动估算您的月度事件账单"
                        : "Drag to estimate your real monthly bill"}
                    </span>
                  </h2>
                  <span
                    style={{ fontFamily: "var(--phg-font-mono)" }}
                    className="phg-tabular text-sm font-extrabold text-[var(--phg-orange-ink)]"
                  >
                    {monthlyEventsM}M {isZh ? "事件 / 月" : "events / mo"}
                  </span>
                </div>

                <input
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={monthlyEventsM}
                  onChange={(e) => setMonthlyEventsM(Number(e.target.value))}
                  aria-label={isZh ? "月度事件量（百万）" : "Monthly events in millions"}
                  style={{ accentColor: "var(--phg-orange-btn)" }}
                  className="w-full cursor-pointer"
                />

                <div className="phg-tabular flex justify-between text-[11px] font-semibold text-[var(--phg-ink-muted)]">
                  <span>1M ({isZh ? "完全免费" : "Free"})</span>
                  <span>10M</span>
                  <span>25M</span>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-5">
                <div
                  style={{
                    backgroundColor: "var(--phg-yellow-soft)",
                    borderColor: "var(--phg-yellow-lip)",
                    borderRadius: "var(--phg-radius-sm)",
                  }}
                  className="min-w-0 border p-3.5"
                >
                  <div className="text-[11px] font-bold text-[var(--phg-yellow-ink)]">
                    HogStack OS
                  </div>
                  <div
                    style={{ fontFamily: "var(--phg-font-display)", color: "var(--phg-ink)" }}
                    className="phg-tabular mt-1 text-2xl font-extrabold"
                  >
                    ${monthlyPrice}
                    <span className="text-xs font-semibold text-[var(--phg-ink-muted)]">/mo</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--phg-ink-secondary)]">
                    {monthlyPrice === 0
                      ? isZh
                        ? "完全落入永久免费档"
                        : "100% inside free tier"
                      : isZh
                        ? "按量阶梯自动封顶"
                        : "Usage-based with billing caps"}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--phg-bg)",
                    borderColor: "var(--phg-border)",
                    borderRadius: "var(--phg-radius-sm)",
                  }}
                  className="min-w-0 border p-3.5"
                >
                  <div className="text-[11px] font-bold text-[var(--phg-ink-muted)]">
                    {isZh ? "拼凑 4 款传统工具" : "4 Separate SaaS Tools"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--phg-font-display)",
                      color: "var(--phg-ink-secondary)",
                    }}
                    className="phg-tabular mt-1 text-2xl font-extrabold line-through decoration-[var(--phg-orange-ink)]/70"
                  >
                    ${legacyBundleCost}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--phg-ink-muted)]">
                    {isZh ? "另加年付锁定期与座席费" : "Plus annual lock-in & seat tax"}
                  </div>
                </div>
              </div>
            </div>
          </PostHogWindow>
        </div>
      </section>
    </div>
  );
}
