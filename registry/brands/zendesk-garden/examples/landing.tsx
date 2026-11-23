import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  KeyRound,
  LifeBuoy,
  Search,
  Webhook,
} from "lucide-react";
import * as React from "react";
import { ZgdButton, ZgdIcon, ZgdTopBar, ZgdWell, type ZgdLocale } from "../primitives";

interface HelpTopic {
  id: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  category: { zh: string; en: string };
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  articles: number;
}

const TOPICS: HelpTopic[] = [
  {
    id: "billing",
    icon: CreditCard,
    category: { zh: "账单与税务", en: "Billing & VAT" },
    title: { zh: "欧盟 VAT 发票抬头与周期变更", en: "EU VAT Invoices & Billing Cycles" },
    summary: {
      zh: "自助修改企业税号、补发历史账单 PDF 以及核对多币种退款进度。",
      en: "Update corporate VAT IDs, reissue PDF statements, and track multi-currency refunds.",
    },
    articles: 18,
  },
  {
    id: "sso",
    icon: KeyRound,
    category: { zh: "身份与安全", en: "Identity & SSO" },
    title: { zh: "SAML 2.0 单点登录与座席权限", en: "SAML 2.0 SSO & Agent Roles" },
    summary: {
      zh: "配置企业身份提供商、SCIM 自动同步成员以及分级只读审计角色。",
      en: "Configure enterprise IdPs, SCIM user provisioning, and scoped read-only audit roles.",
    },
    articles: 14,
  },
  {
    id: "webhooks",
    icon: Webhook,
    category: { zh: "集成与 API", en: "Integrations" },
    title: { zh: "工单事件 Webhook 与宏自动化", en: "Ticket Webhooks & Macro Triggers" },
    summary: {
      zh: "订阅 SLA 预警回调、签名校验与跨系统 CRM 客户上下文同步。",
      en: "Subscribe to SLA webhooks, verify HMAC signatures, and sync CRM context cards.",
    },
    articles: 22,
  },
  {
    id: "onboarding",
    icon: BookOpen,
    category: { zh: "快速上手", en: "Getting Started" },
    title: { zh: "全渠道邮箱与实时聊天接入", en: "Omnichannel Email & Chat Setup" },
    summary: {
      zh: "绑定支持域名 SPF/DKIM、配置北欧低干扰工作时段与自动应答。",
      en: "Verify SPF/DKIM support domains, schedule quiet hours, and craft calm auto-replies.",
    },
    articles: 11,
  },
];

export default function ZendeskGardenLandingExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedTopicId, setSelectedTopicId] = React.useState<string>("billing");
  const [helpfulSent, setHelpfulSent] = React.useState(false);

  const visibleTopics = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOPICS;
    return TOPICS.filter(
      (t) =>
        t.title.zh.toLowerCase().includes(q) ||
        t.title.en.toLowerCase().includes(q) ||
        t.summary.zh.toLowerCase().includes(q) ||
        t.summary.en.toLowerCase().includes(q)
    );
  }, [query]);

  const activeTopic =
    visibleTopics.find((t) => t.id === selectedTopicId) ?? visibleTopics[0] ?? TOPICS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "帮助中心与知识门户" : "Help Center"} />

      {/* Signature Deep Kale Hero Band */}
      <section
        style={{
          backgroundColor: "var(--zgd-kale)",
          color: "var(--zgd-kale-ink)",
        }}
        className="w-full px-4 py-10 sm:px-6"
      >
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <span
            style={{
              backgroundColor: "var(--zgd-kale-hover)",
              borderColor: "var(--zgd-kale-border)",
              color: "var(--zgd-kale-muted)",
              borderRadius: "var(--zgd-radius-pill)",
            }}
            className="inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[11px] font-semibold"
          >
            <ZgdIcon icon={LifeBuoy} size="xs" />
            <span>{isZh ? "HEARTHLINE 知识库 · 静谧支持" : "HEARTHLINE HELP CENTER"}</span>
          </span>
          <h1 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            {isZh ? "有什么我们可以平静协助您的？" : "How can we help you today?"}
          </h1>
          <p style={{ color: "var(--zgd-kale-muted)" }} className="mx-auto max-w-xl text-sm">
            {isZh
              ? "检索账单发票、SAML 单点登录与 Webhook 指南，大部分问题无需等待工单即可即时解决。"
              : "Search VAT invoices, SAML single sign-on, and webhook guides for immediate calm answers."}
          </p>

          <div className="mx-auto max-w-xl pt-1">
            <div className="relative">
              <span
                style={{ color: "var(--zgd-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
              >
                <ZgdIcon icon={Search} size="sm" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "搜索关键词，例如：VAT、SAML、Webhook..."
                    : "Search guides, e.g. VAT, SAML, Webhook..."
                }
                className="zgd-input w-full py-2.5 pr-4 pl-10 text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Service Health Bar */}
        <div className="zgd-pane flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
          <span
            style={{ color: "var(--zgd-solved-ink)" }}
            className="inline-flex items-center gap-2 font-semibold"
          >
            <ZgdIcon icon={CheckCircle2} size="sm" />
            <span>
              {isZh
                ? "所有客服渠道与欧盟账单网关运行平稳（首次响应中位时间 11 分钟）"
                : "All support channels and EU billing gateways operational (median first reply 11m)"}
            </span>
          </span>
          <span
            style={{
              backgroundColor: "var(--zgd-sand)",
              color: "var(--zgd-terracotta-ink)",
              borderRadius: "var(--zgd-radius-sm)",
            }}
            className="px-2 py-0.5 font-mono text-[11px] font-bold"
          >
            99.98% UPTIME
          </span>
        </div>

        {/* Knowledge Topic Grid */}
        {visibleTopics.length === 0 ? (
          <ZgdWell title={isZh ? "未找到匹配文档" : "No matching help guides"}>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <span>
                {isZh
                  ? "您可以清除搜索关键词，或直接提交工单给值班专员。"
                  : "Clear your search terms or open a direct ticket with our on-duty team."}
              </span>
              <ZgdButton size="sm" variant="default" onClick={() => setQuery("")}>
                {isZh ? "清除搜索" : "Clear Search"}
              </ZgdButton>
            </div>
          </ZgdWell>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {visibleTopics.map((topic) => {
              const selected = activeTopic.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setHelpfulSent(false);
                  }}
                  style={{
                    backgroundColor: selected ? "var(--zgd-surface-warm)" : "var(--zgd-surface)",
                    borderColor: selected ? "var(--zgd-primary)" : "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-md)",
                  }}
                  className="zgd-focus min-w-0 border p-5 text-left transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      style={{
                        backgroundColor: "var(--zgd-sand)",
                        color: "var(--zgd-terracotta-ink)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center"
                    >
                      <ZgdIcon icon={topic.icon} size="md" />
                    </span>
                    <span
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="zgd-tabular font-mono text-[11px] font-semibold"
                    >
                      {topic.articles} {isZh ? "篇指南" : "guides"}
                    </span>
                  </div>
                  <div
                    style={{ color: "var(--zgd-terracotta-ink)" }}
                    className="mt-3 text-[11px] font-bold tracking-[0.04em] uppercase"
                  >
                    {isZh ? topic.category.zh : topic.category.en}
                  </div>
                  <h2 className="mt-1 text-base font-bold">
                    {isZh ? topic.title.zh : topic.title.en}
                  </h2>
                  <p
                    style={{ color: "var(--zgd-ink-secondary)" }}
                    className="mt-1.5 text-xs leading-relaxed"
                  >
                    {isZh ? topic.summary.zh : topic.summary.en}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Selected Topic Self-Service Preview */}
        <section className="zgd-well flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0 space-y-1">
            <div style={{ color: "var(--zgd-ink-muted)" }} className="text-xs font-semibold">
              {isZh ? "当前预览专题" : "Previewing Topic"}
            </div>
            <h3 className="text-base font-bold">
              {isZh ? activeTopic.title.zh : activeTopic.title.en}
            </h3>
            <p style={{ color: "var(--zgd-ink-secondary)" }} className="max-w-2xl text-xs">
              {isZh ? activeTopic.summary.zh : activeTopic.summary.en}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ZgdButton
              size="sm"
              variant={helpfulSent ? "basic" : "kale"}
              onClick={() => setHelpfulSent(true)}
            >
              <span>
                {helpfulSent
                  ? isZh
                    ? "已记录反馈 · 感谢！"
                    : "Feedback Recorded"
                  : isZh
                    ? "这篇指南有帮助"
                    : "Mark Helpful"}
              </span>
              {!helpfulSent ? <ZgdIcon icon={ArrowRight} size="xs" /> : null}
            </ZgdButton>
          </div>
        </section>
      </main>
    </div>
  );
}
