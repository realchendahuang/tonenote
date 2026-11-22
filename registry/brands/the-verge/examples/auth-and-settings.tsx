import * as React from "react";
import {
  Bell,
  Check,
  KeyRound,
  Mail,
  ShieldCheck,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  VrgButton,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  type VrgLocale,
} from "../primitives";

type TierId = "free" | "pro" | "newsroom";
type CadenceId = "realtime" | "daily" | "weekly";

export default function VergeAuthSettingsExample({
  locale = "zh",
}: {
  locale?: VrgLocale;
}) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<TierId>("pro");
  const [email, setEmail] = React.useState("alex.chen@wire.dev");
  const [authStatus, setAuthStatus] = React.useState<"idle" | "sent" | "error">(
    "idle"
  );

  const [beats, setBeats] = React.useState<Record<string, boolean>>({
    ai: true,
    reviews: true,
    policy: false,
    audio: true,
    science: false,
  });
  const [cadence, setCadence] = React.useState<CadenceId>("daily");
  const [serifBody, setSerifBody] = React.useState(true);
  const [compactRail, setCompactRail] = React.useState(false);

  const beatList = [
    {
      id: "ai",
      label: isZh ? "AI 与端侧算力" : "AI & LOCAL SILICON",
      desc: isZh
        ? "模型基准测试、芯片架构与开源生态"
        : "Model benchmarks, die teardowns, open weights",
    },
    {
      id: "reviews",
      label: isZh ? "硬件实验室评测" : "HARDWARE REVIEWS",
      desc: isZh
        ? "每一份 10 分制计分卡上线即推送"
        : "Instant alert whenever a 10-point scorecard lands",
    },
    {
      id: "policy",
      label: isZh ? "科技政策与反垄断" : "POLICY & ANTITRUST",
      desc: isZh
        ? "右修权、平台监管与开源合规追踪"
        : "Right-to-repair, platform hearings, privacy law",
    },
    {
      id: "audio",
      label: isZh ? "影音与显示面板" : "AUDIO & DISPLAYS",
      desc: isZh
        ? "OLED 面板评测、耳机声学与桌面音频"
        : "Tandem OLED panels, planar headphones, desktop hi-fi",
    },
    {
      id: "science",
      label: isZh ? "科学、能源与航天" : "SCIENCE & ENERGY",
      desc: isZh
        ? "电池材料突破、清洁电网与商业发射"
        : "Battery chemistry, clean grid engineering, launches",
    },
  ];

  const activeBeatCount = Object.values(beats).filter(Boolean).length;

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setAuthStatus("error");
      return;
    }
    setAuthStatus("sent");
  };

  return (
    <VrgShell>
      <VrgSlashBar height={5} />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <VrgSectionHeader
          title={isZh ? "订阅通行证与快讯偏好" : "SUBSCRIBER PASS & FEED SETTINGS"}
          deck={
            isZh
              ? "无广告阅读、完整评测数据库与个性化 Story Stream 频道定制"
              : "Ad-free reading, full scorecard archive, and tailored Story Stream alerts"
          }
          accent="mint"
          rightSlot={
            <VrgSlashBadge tone="mint">
              <ShieldCheck size={12} strokeWidth={2} />
              <span>{isZh ? "通行证同步就绪" : "PASSKEY READY"}</span>
            </VrgSlashBadge>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column (5 cols): Subscriber Membership Pass & Magic-Link Auth */}
          <section
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border-strong)",
            }}
            className="vrg-slash-ribbon min-w-0 space-y-5 rounded-[2px] border-2 p-5 lg:col-span-5"
          >
            <div className="space-y-1.5">
              <VrgSlashBadge tone="uv">
                <KeyRound size={12} strokeWidth={2} />
                <span>{isZh ? "编辑部会员登录" : "ALL-ACCESS SIGN IN"}</span>
              </VrgSlashBadge>
              <h2 className="vrg-display text-3xl font-bold uppercase text-[var(--vrg-ink)]">
                {isZh ? "选择你的新闻室通行证" : "CHOOSE YOUR NEWSROOM PASS"}
              </h2>
            </div>

            {/* Membership Tier Cards */}
            <div className="space-y-2.5">
              {(
                [
                  {
                    id: "free",
                    name: isZh ? "FREE WIRE / 免费流" : "FREE WIRE",
                    price: "$0",
                    perk: isZh
                      ? "每日头条与实时 Story Stream 浏览"
                      : "Daily frontpage & live Story Stream access",
                  },
                  {
                    id: "pro",
                    name: isZh ? "ALL-ACCESS / 全站会员" : "ALL-ACCESS PRO",
                    price: "$7 / MO",
                    perk: isZh
                      ? "零广告阅读、独家周末长文与完整评测评分库"
                      : "Ad-free reading, exclusive essays & full scorecard archive",
                  },
                  {
                    id: "newsroom",
                    name: isZh ? "NEWSROOM+ / 实验室版" : "NEWSROOM+ LAB",
                    price: "$14 / MO",
                    perk: isZh
                      ? "下载原始跑分 CSV 数据表 + 参与编辑部 AMA 问答"
                      : "Raw lab CSV benchmark exports + live editor AMA threads",
                  },
                ] as const
              ).map((t) => {
                const active = tier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTier(t.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--vrg-surface-alt)"
                        : "var(--vrg-bg)",
                      borderColor: active
                        ? "var(--vrg-mint)"
                        : "var(--vrg-border)",
                    }}
                    className="block w-full cursor-pointer rounded-[2px] border-2 p-3 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                        {t.name}
                      </span>
                      <span
                        style={{
                          backgroundColor: active
                            ? "var(--vrg-mint)"
                            : "var(--vrg-surface-alt)",
                          color: active
                            ? "var(--vrg-mint-ink)"
                            : "var(--vrg-ink)",
                        }}
                        className="vrg-mono rounded-[2px] px-2 py-0.5 text-[11px] font-bold"
                      >
                        {t.price}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--vrg-ink-secondary)]">
                      {t.perk}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Magic-Link Auth Form */}
            <form
              onSubmit={handleSendLink}
              style={{ borderColor: "var(--vrg-border)" }}
              className="space-y-3 border-t pt-4"
            >
              <label
                htmlFor="vrg-email-input"
                className="vrg-mono block text-xs font-bold uppercase text-[var(--vrg-ink-muted)]"
              >
                {isZh ? "订阅邮箱 / MAGIC LINK" : "SUBSCRIBER EMAIL / MAGIC LINK"}
              </label>
              <input
                id="vrg-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setAuthStatus("idle");
                }}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: "var(--vrg-border-strong)",
                  color: "var(--vrg-ink)",
                }}
                className="vrg-mono w-full rounded-[2px] border px-3 py-2 text-xs outline-none focus:border-[var(--vrg-mint)]"
              />

              <VrgButton type="submit" variant="mint" className="w-full">
                <Mail size={13} strokeWidth={2} />
                <span>
                  {isZh ? "发送一键登录链接" : "SEND MAGIC SIGN-IN LINK"}
                </span>
              </VrgButton>

              {authStatus === "sent" ? (
                <div
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-mint)",
                    color: "var(--vrg-mint-text)",
                  }}
                  className="vrg-mono flex items-center gap-2 rounded-[2px] border p-2.5 text-xs font-bold"
                >
                  <Check size={14} strokeWidth={2.5} />
                  <span>
                    {isZh
                      ? `登录凭证已发往 ${email}（有效期 15 分钟）`
                      : `Magic link dispatched to ${email} (valid 15m)`}
                  </span>
                </div>
              ) : null}

              {authStatus === "error" ? (
                <div
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-magenta-solid)",
                    color: "var(--vrg-magenta-text)",
                  }}
                  className="vrg-mono rounded-[2px] border p-2.5 text-xs font-bold"
                >
                  {isZh
                    ? "请输入包含 @ 的有效电子邮箱地址。"
                    : "Please enter a valid email address containing @."}
                </div>
              ) : null}
            </form>
          </section>

          {/* Right Column (7 cols): Story Stream Beats, Cadence & Live Preview */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            {/* Beat Subscriptions */}
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="min-w-0 space-y-4 rounded-[2px] border p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="vrg-display inline-flex items-center gap-2 text-2xl font-bold uppercase text-[var(--vrg-ink)]">
                  <Bell size={18} strokeWidth={2} />
                  <span>{isZh ? "频道追踪矩阵" : "STORY STREAM BEATS"}</span>
                </h2>
                <VrgSlashBadge tone="uv">
                  <span>
                    {activeBeatCount} / {beatList.length}{" "}
                    {isZh ? "已开启" : "ACTIVE"}
                  </span>
                </VrgSlashBadge>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {beatList.map((b) => {
                  const on = Boolean(beats[b.id]);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() =>
                        setBeats((prev) => ({ ...prev, [b.id]: !prev[b.id] }))
                      }
                      style={{
                        backgroundColor: on
                          ? "var(--vrg-surface-alt)"
                          : "var(--vrg-bg)",
                        borderColor: on ? "var(--vrg-mint)" : "var(--vrg-border)",
                      }}
                      className="flex min-w-0 cursor-pointer items-start justify-between gap-3 rounded-[2px] border p-3 text-left"
                    >
                      <div className="min-w-0">
                        <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                          {b.label}
                        </div>
                        <p className="mt-1 text-xs text-[var(--vrg-ink-secondary)]">
                          {b.desc}
                        </p>
                      </div>
                      <span
                        style={{
                          backgroundColor: on
                            ? "var(--vrg-mint)"
                            : "transparent",
                          color: on
                            ? "var(--vrg-mint-ink)"
                            : "var(--vrg-ink-muted)",
                          borderColor: on
                            ? "var(--vrg-mint)"
                            : "var(--vrg-border)",
                        }}
                        className="vrg-mono shrink-0 rounded-[2px] border px-1.5 py-0.5 text-[10px] font-bold uppercase"
                      >
                        {on ? "ON" : "OFF"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Digest Cadence + Reading Surface Controls */}
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="min-w-0 space-y-4 rounded-[2px] border p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="vrg-display inline-flex items-center gap-2 text-2xl font-bold uppercase text-[var(--vrg-ink)]">
                  <Sliders size={18} strokeWidth={2} />
                  <span>{isZh ? "简报频率与排版偏好" : "DIGEST & READING STYLE"}</span>
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "realtime", label: isZh ? "实时推流" : "REAL-TIME" },
                    { id: "daily", label: isZh ? "每日早报" : "DAILY WIRE" },
                    { id: "weekly", label: isZh ? "周末精选" : "WEEKEND" },
                  ] as const
                ).map((c) => (
                  <VrgButton
                    key={c.id}
                    size="sm"
                    variant={cadence === c.id ? "mint" : "outline"}
                    onClick={() => setCadence(c.id)}
                    className="w-full"
                  >
                    {c.label}
                  </VrgButton>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSerifBody((v) => !v)}
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: serifBody
                      ? "var(--vrg-uv)"
                      : "var(--vrg-border)",
                  }}
                  className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                      {isZh ? "长文衬线阅读体" : "EDITORIAL SERIF BODY"}
                    </div>
                    <div className="text-[11px] text-[var(--vrg-ink-muted)]">
                      {isZh
                        ? "英文 Newsreader + 中文 Noto Sans SC"
                        : "Newsreader serif on long-form features"}
                    </div>
                  </div>
                  <VrgSlashBadge tone={serifBody ? "uv" : "neutral"}>
                    {serifBody ? "ON" : "OFF"}
                  </VrgSlashBadge>
                </button>

                <button
                  type="button"
                  onClick={() => setCompactRail((v) => !v)}
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: compactRail
                      ? "var(--vrg-mint)"
                      : "var(--vrg-border)",
                  }}
                  className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[2px] border p-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                      {isZh ? "高密度快讯轨" : "COMPACT STREAM RAIL"}
                    </div>
                    <div className="text-[11px] text-[var(--vrg-ink-muted)]">
                      {isZh
                        ? "折叠快讯摘要，单屏容纳双倍新闻"
                        : "Collapse quick blurbs for 2x scan density"}
                    </div>
                  </div>
                  <VrgSlashBadge tone={compactRail ? "mint" : "neutral"}>
                    {compactRail ? "ON" : "OFF"}
                  </VrgSlashBadge>
                </button>
              </div>

              {/* Live Personalized Wire Preview */}
              <div
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: "var(--vrg-border-strong)",
                }}
                className="rounded-[2px] border-l-4 border border-l-[var(--vrg-mint)] p-4"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="vrg-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--vrg-mint-text)]">
                    <Sparkles size={12} strokeWidth={2} />
                    <span>
                      {isZh ? "实时个性简报预览" : "LIVE STREAM PREVIEW"}
                    </span>
                  </span>
                  <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-uv-text)]">
                    {tier.toUpperCase()} // {cadence.toUpperCase()}
                  </span>
                </div>
                <p
                  className={`${
                    serifBody ? "vrg-editorial" : ""
                  } ${compactRail ? "text-xs leading-snug" : "text-sm leading-relaxed"} text-[var(--vrg-ink-secondary)]`}
                >
                  {isZh
                    ? `你的专属新闻室已接入 ${activeBeatCount} 个追踪频道。系统将以「${cadence.toUpperCase()}」节奏推送最新评测计分卡与端侧快讯。`
                    : `Your personalized desk tracks ${activeBeatCount} active beats on a ${cadence.toUpperCase()} wire cadence with instant scorecard alerts.`}
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <Zap size={12} strokeWidth={2} style={{ color: "var(--vrg-mint-text)" }} />
                  <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {email}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </VrgShell>
  );
}
