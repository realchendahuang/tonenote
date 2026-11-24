import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Globe,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  MozButton,
  MozCard,
  MozEditorialIllustration,
  MozIcon,
  MozSlabStrip,
  MozTag,
  OpenWebCommonsMark,
} from "../primitives";

const CHARTER_PRINCIPLES = [
  {
    no: "01",
    zhTitle: "互联网是全人类共享的公共资源，必须保持开放与可访问。",
    enTitle: "The internet is a global public resource that must remain open and accessible.",
    zhBody: "任何单一平台或封闭协议都不应垄断信息流通，开放标准让每一位创作者与读者平等连接。",
    enBody:
      "No single walled garden should gatekeep expression; open standards keep the network verifiable and interoperable.",
  },
  {
    no: "02",
    zhTitle: "个人隐私与安全是互联网的基本权利，而非付费附加项。",
    enTitle: "Individuals' security and privacy on the internet are fundamental, never optional.",
    zhBody: "默认阻断跨站画像追踪、设备指纹采集与隐蔽遥测，让用户重新掌控自己的数字足迹。",
    enBody:
      "Default tracker isolation, anti-fingerprinting, and transparent telemetry put agency back in people's hands.",
  },
  {
    no: "03",
    zhTitle: "开源协作、透明治理与可审计代码塑造值得信赖的数字生态。",
    enTitle:
      "Transparent community-based processes promote participation, accountability, and trust.",
    zhBody: "从浏览器引擎到公共出版工具，公开源代码与独立审计是抵御黑箱算法的最强防线。",
    enBody:
      "Open source specifications and independent security audits build durable public trust across every layer of the stack.",
  },
];

export default function MozillaProtocolLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activePrinciple, setActivePrinciple] = React.useState(0);
  const [email, setEmail] = React.useState("");
  const [subError, setSubError] = React.useState<string | null>(null);
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubError(
        isZh
          ? "请输入有效的电子邮箱地址以接收双周开放网络简报。"
          : "Please enter a valid email address for the biweekly OpenWeb Dispatch."
      );
      setSubscribed(false);
      return;
    }
    setSubError(null);
    setSubscribed(true);
  };

  const dispatches = [
    {
      accent: "violet" as const,
      tagTone: "violet" as const,
      variant: "shield" as const,
      kicker: isZh ? "隐私研究 · 2026" : "PRIVACY REPORT · 2026",
      title: isZh
        ? "彻底拆解第三方追踪 Cookie 退场后的新一代指纹对抗"
        : "Beyond Third-Party Cookies: Defeating Canvas & Font Fingerprinting",
      excerpt: isZh
        ? "实测 1,200 个热门新闻与零售站点，揭示无 Cookie 追踪脚本的真实拦截率与防护策略。"
        : "Field benchmarks across 1,200 news and commerce sites measuring real-world fingerprinter containment.",
    },
    {
      accent: "coral" as const,
      tagTone: "coral" as const,
      variant: "manifesto" as const,
      kicker: isZh ? "开放出版 · 专刊" : "EDITORIAL · ZINE",
      title: isZh
        ? "为什么独立出版物需要高辨识度的粗衬线与可移植 RSS"
        : "Why Independent Publications Still Need Bold Type & Open RSS",
      excerpt: isZh
        ? "在算法信息流之外，重建属于读者和编辑部的直连订阅协议与明快阅读体验。"
        : "Reclaiming direct reader relationships through interoperable syndication and unmistakable editorial design.",
    },
    {
      accent: "blue" as const,
      tagTone: "blue" as const,
      variant: "mesh" as const,
      kicker: isZh ? "开源标准 · 指南" : "OPEN STANDARDS · GUIDE",
      title: isZh
        ? "DNS-over-HTTPS 与全局隐私控制 (GPC) 部署实务手册"
        : "Practical Rollout Guide for DNS-over-HTTPS & Global Privacy Control",
      excerpt: isZh
        ? "面向社区运维者与前端团队的零追踪遥测架构与加密解析最佳实践。"
        : "Zero-tracking telemetry blueprints and encrypted resolver setups for modern web engineering teams.",
    },
  ];

  const currentPrinciple = CHARTER_PRINCIPLES[activePrinciple];

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-canvas)",
        color: "var(--moz-ink)",
        fontFamily: "var(--moz-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Crisp Top Editorial Masthead */}
      <header
        style={{
          backgroundColor: "var(--moz-bg-canvas)",
          borderBottom: "2px solid var(--moz-border-strong)",
        }}
        className="px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenWebCommonsMark className="h-8 w-8" />
            <div>
              <div className="moz-slab-heading text-base font-bold">
                {isZh ? "开放网络宣言" : "OpenWeb Commons"}
              </div>
              <div
                style={{ color: "var(--moz-ink-muted)", fontFamily: "var(--moz-font-mono)" }}
                className="text-[10px] font-semibold tracking-wider uppercase"
              >
                {isZh ? "独立出版 · 隐私审计" : "INDEPENDENT PRESS · PRIVACY AUDIT"}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-bold md:flex">
            <span>{isZh ? "宣言宪章" : "Charter"}</span>
            <span>{isZh ? "隐私护盾" : "Privacy Shield"}</span>
            <span>{isZh ? "深度调查" : "Dispatches"}</span>
            <span>{isZh ? "开放标准" : "Standards"}</span>
          </nav>

          <MozButton variant="violet" size="sm">
            <MozIcon icon={ShieldCheck} size="xs" />
            {isZh ? "开启护盾审计" : "Launch Shield"}
          </MozButton>
        </div>
      </header>

      {/* Bold Zilla Slab Black-Highlight Manifesto Hero */}
      <section
        style={{
          backgroundColor: "var(--moz-bg-subtle)",
          borderBottom: "2px solid var(--moz-border-strong)",
        }}
        className="px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <MozTag tone="violet">
                <MozIcon icon={Sparkles} size="xs" />
                {isZh ? "2026 年度开放网络特刊" : "2026 OPEN-WEB EDITION"}
              </MozTag>
              <MozTag tone="coral">RSS / GPC / DOH</MozTag>
            </div>

            <h1 className="moz-slab-heading space-y-2 text-3xl font-bold sm:text-5xl">
              <span className="block">
                <MozSlabStrip tone="ink" className="moz-strip-slide">
                  {isZh ? "让开放的互联网" : "Keep the internet"}
                </MozSlabStrip>
              </span>
              <span className="block">
                <MozSlabStrip tone="violet" className="moz-strip-slide">
                  {isZh ? "始终属于每一个人。" : "open & people-first."}
                </MozSlabStrip>
              </span>
            </h1>

            <p
              style={{ color: "var(--moz-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "我们出版独立的隐私技术调查、开源协议手册与实时追踪器审计工具。没有隐秘画像，没有围墙花园，只有透明可读的公共网络。"
                : "We publish independent privacy investigations, open-protocol field guides, and live tracker audits. Zero surveillance profiles, zero walled gardens — just transparent civic web engineering."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MozButton variant="violet" size="lg">
                {isZh ? "立即扫描网站隐私" : "Audit a Site Now"}
                <MozIcon icon={ArrowRight} size="sm" />
              </MozButton>
              <MozButton variant="secondary" size="lg">
                <MozIcon icon={BookOpen} size="sm" />
                {isZh ? "阅读完整十条宣言" : "Read the Charter"}
              </MozButton>
            </div>
          </div>

          {/* Interactive Charter Principle Card */}
          <div className="min-w-0 lg:col-span-5">
            <MozCard accent="coral" hardShadow className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--moz-font-mono)", color: "var(--moz-coral-ink)" }}
                  className="text-xs font-bold uppercase"
                >
                  {isZh
                    ? `开放宪章 · 第 ${currentPrinciple.no} 条`
                    : `CHARTER PRINCIPLE ${currentPrinciple.no}`}
                </span>
                <div className="flex items-center gap-1">
                  {CHARTER_PRINCIPLES.map((p, idx) => (
                    <button
                      key={p.no}
                      type="button"
                      onClick={() => setActivePrinciple(idx)}
                      style={{
                        backgroundColor:
                          idx === activePrinciple
                            ? "var(--moz-highlight-bg)"
                            : "var(--moz-bg-wash)",
                        color:
                          idx === activePrinciple ? "var(--moz-highlight-fg)" : "var(--moz-ink)",
                        borderRadius: "var(--moz-radius-xs)",
                        fontFamily: "var(--moz-font-mono)",
                      }}
                      className="moz-btn-motion moz-focus-ring h-7 w-8 cursor-pointer text-[11px] font-bold"
                    >
                      {p.no}
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="moz-slab-heading text-xl font-bold">
                {isZh ? currentPrinciple.zhTitle : currentPrinciple.enTitle}
              </h2>
              <p
                style={{ color: "var(--moz-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-sm"
              >
                {isZh ? currentPrinciple.zhBody : currentPrinciple.enBody}
              </p>

              <div
                style={{
                  borderTop: "1px solid var(--moz-border)",
                  fontFamily: "var(--moz-font-mono)",
                  color: "var(--moz-ink-muted)",
                }}
                className="moz-tabular flex items-center justify-between pt-3 text-[11px]"
              >
                <span className="flex items-center gap-1">
                  <MozIcon icon={Globe} size="xs" />
                  148,920 {isZh ? "位签署者" : "signatories"}
                </span>
                <span style={{ color: "var(--moz-blue-ink)" }} className="font-bold">
                  CC-BY-SA 4.0
                </span>
              </div>
            </MozCard>
          </div>
        </div>
      </section>

      {/* Sharp 4px Hard-Edged Editorial Dispatch Grid */}
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="moz-slab-heading text-2xl font-bold">
                {isZh ? "最新深度调查与出版特辑" : "Featured Dispatches & Field Guides"}
              </h2>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "深入拆解浏览器防指纹技术、开放协议标准与公共数字基础设施。"
                  : "Independent research into anti-fingerprinting, encrypted DNS, and interoperable publishing."}
              </p>
            </div>
            <MozButton variant="ghost" size="sm">
              {isZh ? "查看全部归档" : "Browse All Issues"}
              <MozIcon icon={ArrowUpRight} size="xs" />
            </MozButton>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {dispatches.map((item) => (
              <MozCard
                key={item.kicker}
                accent={item.accent}
                interactive
                className="flex flex-col overflow-hidden"
              >
                <MozEditorialIllustration variant={item.variant} className="h-36 w-full" />
                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div className="space-y-2">
                    <MozTag tone={item.tagTone}>{item.kicker}</MozTag>
                    <h3 className="moz-slab-heading text-lg leading-snug font-bold">
                      {item.title}
                    </h3>
                    <p
                      style={{ color: "var(--moz-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {item.excerpt}
                    </p>
                  </div>
                  <div
                    style={{ color: "var(--moz-blue-ink)" }}
                    className="inline-flex items-center gap-1 text-xs font-bold"
                  >
                    <span>{isZh ? "阅读全文" : "Read dispatch"}</span>
                    <MozIcon icon={ArrowRight} size="xs" />
                  </div>
                </div>
              </MozCard>
            ))}
          </div>
        </div>

        {/* Bold High-Contrast Newsletter Strip */}
        <MozCard accent="blue" hardShadow className="p-5 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
            <div className="space-y-1.5 md:col-span-6">
              <div className="flex items-center gap-2">
                <MozIcon icon={Mail} size="md" />
                <h2 className="moz-slab-heading text-xl font-bold">
                  {isZh ? "订阅双周《开放网络简报》" : "Get the Biweekly OpenWeb Dispatch"}
                </h2>
              </div>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "零追踪像素、零广告转售。每两周直达你的收件箱，亦可随时通过纯文本 RSS 订阅。"
                  : "Zero tracking pixels, zero list brokers. Delivered every second Tuesday — or follow via plain RSS."}
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2 md:col-span-6" noValidate>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subError) setSubError(null);
                  }}
                  aria-label={isZh ? "订阅邮箱" : "Newsletter email"}
                  aria-invalid={subError ? true : undefined}
                  placeholder="reader@openweb-commons.org"
                  style={{
                    backgroundColor: "var(--moz-bg-subtle)",
                    border: "2px solid var(--moz-border-strong)",
                    borderRadius: "var(--moz-radius-sm)",
                    color: "var(--moz-ink)",
                  }}
                  className={`moz-input-ring h-10 min-w-0 flex-1 px-3 text-sm outline-none ${
                    subError ? "moz-input-error" : ""
                  }`}
                />
                <MozButton type="submit" variant="blue" size="md">
                  {isZh ? "立即订阅" : "Sign Up"}
                </MozButton>
              </div>
              {subError ? (
                <p
                  role="alert"
                  style={{ color: "var(--moz-danger-ink)" }}
                  className="text-xs font-semibold"
                >
                  {subError}
                </p>
              ) : subscribed ? (
                <p
                  role="status"
                  style={{ color: "var(--moz-positive-ink)" }}
                  className="flex items-center gap-1.5 text-xs font-bold"
                >
                  <MozIcon icon={CheckCircle2} size="xs" />
                  {isZh
                    ? "已加入订阅列表，欢迎关注开放网络！"
                    : "Subscribed — welcome to OpenWeb Commons!"}
                </p>
              ) : null}
            </form>
          </div>
        </MozCard>
      </main>

      {/* Authentic Protocol Stark-Black Editorial Footer (mzp-c-footer) */}
      <footer
        style={{
          backgroundColor: "#000000",
          color: "#ffffff",
          borderTop: "4px solid var(--moz-violet)",
        }}
        className="mt-6 px-4 py-10 sm:px-6"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-4">
            <div className="col-span-2 space-y-2 sm:col-span-1">
              <div
                style={{ fontFamily: "var(--moz-font-slab)" }}
                className="inline-block bg-[#ffffff] px-2 py-0.5 text-base font-bold text-[#000000]"
              >
                openweb
              </div>
              <p className="leading-relaxed text-[#cfcfd8]">
                {isZh
                  ? "致力于让开放、可审计的公共网络惠及全球每位用户。"
                  : "Keeping the open web healthy, accountable, and accessible to all."}
              </p>
            </div>
            {[
              {
                heading: isZh ? "公共使命" : "Mission",
                links: isZh
                  ? ["十条开放宪章", "独立调查局", "社区治理", "年度透明度"]
                  : ["Open Charter", "Investigations", "Governance", "Transparency"],
              },
              {
                heading: isZh ? "隐私工具" : "Privacy Tools",
                links: isZh
                  ? ["追踪器审计台", "邮件中继别名", "DoH 加密解析", "GPC 信号检测"]
                  : ["Tracker Audit", "Email Masking", "Encrypted DoH", "GPC Signal"],
              },
              {
                heading: isZh ? "开发者" : "Developers",
                links: isZh
                  ? ["开源代码仓库", "RSS 订阅源", "安全漏洞通报", "CC-BY-SA 许可"]
                  : ["Open Repositories", "Plain RSS Feed", "Security Advisories", "CC-BY-SA 4.0"],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2">
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#b895ff] uppercase">
                  {col.heading}
                </div>
                <ul className="space-y-1.5 text-[#cfcfd8]">
                  {col.links.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#42414d] pt-5 font-mono text-[11px] text-[#9f9fad]">
            <span>OpenWeb Commons © 2026 · CC-BY-SA 4.0</span>
            <span>NO TRACKING PIXELS · ZERO AD BROKERS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
