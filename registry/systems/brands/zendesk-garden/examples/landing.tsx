import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  FileText,
  KeyRound,
  LifeBuoy,
  MessageCircle,
  Search,
  Send,
  ThumbsDown,
  ThumbsUp,
  Webhook,
  X,
} from "lucide-react";
import * as React from "react";
import { ZgdButton, ZgdIcon, ZgdTopBar, ZgdWell, type ZgdLocale } from "../primitives";

interface KbArticle {
  id: string;
  topicId: string;
  kind: "article" | "community";
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  steps: { zh: string[]; en: string[] };
  snippet: string;
  updated: string;
  helpfulCount: number;
  keywords: string[];
}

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
    title: { zh: "SAML 2.0 单点登录与坐席权限", en: "SAML 2.0 SSO & Agent Roles" },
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

const KB_ARTICLES: KbArticle[] = [
  {
    id: "kb-vat",
    topicId: "billing",
    kind: "article",
    title: {
      zh: "如何更新欧盟 VAT 税号并即时补发修正 PDF 发票",
      en: "Update an EU VAT ID and reissue a corrected PDF invoice",
    },
    excerpt: {
      zh: "无需等待人工工单：在账单档案保存新税号后，系统 60 秒内自动冲红旧单并重签发票。",
      en: "Save your updated VAT ID under Billing Profile to trigger automatic credit note and PDF reissue in 60 seconds.",
    },
    steps: {
      zh: [
        "进入「组织设置 → 账单与税务」，输入完整欧盟 VAT 编号（例如 SE556891-0102）。",
        "点击「验证 VIES 税号」，确认企业法定名称与注册地址一致。",
        "在历史账单列表中选择需修正的月份，点击「重签 PDF」即可下载。",
      ],
      en: [
        "Open Admin → Billing & Tax and enter your full EU VAT ID (e.g. SE556891-0102).",
        "Click Verify via VIES to confirm legal entity name and registered street address.",
        "Select the target billing cycle and click Reissue PDF to generate the revised invoice.",
      ],
    },
    snippet: 'POST /api/v2/billing/invoices/INV-9041/reissue  { vat_id: "SE556891-0102" }',
    updated: "2026-11-18",
    helpfulCount: 142,
    keywords: ["vat", "invoice", "billing", "pdf", "tax", "发票", "税号", "账单"],
  },
  {
    id: "kb-saml",
    topicId: "sso",
    kind: "article",
    title: {
      zh: "SAML 2.0 证书轮换后修复坐席角色属性映射",
      en: "Restore SAML 2.0 role attribute mapping after certificate rotation",
    },
    excerpt: {
      zh: "当身份提供商更新 X.509 签名证书时，保留双重证书过渡窗口避免坐席登录中断。",
      en: "Keep dual X.509 certificates active during rollover so agent role assertions map without lockout.",
    },
    steps: {
      zh: [
        "在「安全 → SAML 2.0」上传新指纹并勾选「与旧证书并行生效 24 小时」。",
        "核对断言字段 custom_role 仍映射为 hearthline_agent 或 billing_lead。",
        "使用「测试断言」按钮验证返回负载无误后再停用旧证书。",
      ],
      en: [
        "Upload the new SHA-256 fingerprint under Security → SAML 2.0 with 24h dual-cert overlap.",
        "Confirm the custom_role claim still emits hearthline_agent or billing_lead.",
        "Run Test Assertion before retiring the previous certificate.",
      ],
    },
    snippet: 'AttributeName="custom_role"  ->  hearthline_agent | billing_lead',
    updated: "2026-11-20",
    helpfulCount: 98,
    keywords: ["saml", "sso", "cert", "login", "role", "单点登录", "证书", "权限"],
  },
  {
    id: "kb-webhook",
    topicId: "webhooks",
    kind: "article",
    title: {
      zh: "使用 HMAC-SHA256 校验 SLA 预警 Webhook 回调签名",
      en: "Verify HMAC-SHA256 signatures on SLA breach webhooks",
    },
    excerpt: {
      zh: "每个工单事件均携带 X-HearthLine-Signature 请求头，建议 5 分钟时间戳防重放。",
      en: "Every ticket webhook carries an X-HearthLine-Signature header with 5-minute replay protection.",
    },
    steps: {
      zh: [
        "从「集成 → Webhook 密钥」复制工作台签名密钥（支持滚动双密钥）。",
        "拼接时间戳与原始 JSON 请求体，计算 HMAC-SHA256 Base64 摘要。",
        "使用常量时间比对验证请求头，并在 3 秒内返回 HTTP 200。",
      ],
      en: [
        "Copy your signing secret from Integrations → Webhooks (dual-secret rotation supported).",
        "Compute Base64 HMAC-SHA256 over timestamp + raw request payload.",
        "Compare with constant-time equality and return HTTP 200 within 3 seconds.",
      ],
    },
    snippet: "X-HearthLine-Signature: t=1763950021,v1=8d9c4f...e12a",
    updated: "2026-11-15",
    helpfulCount: 117,
    keywords: ["webhook", "hmac", "api", "sla", "签名", "回调", "集成"],
  },
  {
    id: "kb-quiet",
    topicId: "onboarding",
    kind: "community",
    title: {
      zh: "社区最佳实践：多时区客服团队如何配置北欧静默时段路由",
      en: "Community Guide: Configuring quiet-hours routing across EU & US shifts",
    },
    excerpt: {
      zh: "结合并发容量上限（每坐席 6 单）与静默提醒，将晚班误操作率降低 42%。",
      en: "Pair 6-ticket capacity limits with silent visual nudges to cut handoff errors by 42%.",
    },
    steps: {
      zh: [
        "在路由策略中为 EU 与 US 班组分别建立工作时间表，并设置 30 分钟交接缓冲。",
        "开启「默认内部备注模式」，避免交接班草稿直接外发给客户。",
        "对距 SLA 到期不足 15 分钟的工单单独启用柔和提醒。",
      ],
      en: [
        "Define separate EU and US business schedules with a 30-minute calm handoff buffer.",
        "Enable Default Internal Note Mode so shift handoff drafts never email customers.",
        "Reserve gentle audio nudges strictly for tickets under 15m from SLA breach.",
      ],
    },
    snippet: "routing.capacity_max=6  |  composer.default_mode=internal_note",
    updated: "2026-11-21",
    helpfulCount: 74,
    keywords: ["quiet", "routing", "chat", "email", "shift", "静默", "路由", "聊天", "邮箱"],
  },
  {
    id: "kb-csat",
    topicId: "billing",
    kind: "community",
    title: {
      zh: "社区问答：如何按季度定时导出脱敏 CSAT 满意度 CSV 报表",
      en: "Community Q&A: Exporting anonymized quarterly CSAT CSV reports",
    },
    excerpt: {
      zh: "支持一键过滤 PII 个人字段并生成符合欧盟 GDPR 审计口径的季度明细。",
      en: "Strip customer PII automatically and generate GDPR-ready quarterly CSAT extracts.",
    },
    steps: {
      zh: [
        "进入「分析报表 → CSAT 满意度」，筛选目标季度与渠道范围。",
        "勾选「隐藏客户邮箱与 IP（GDPR 模式）」。",
        "点击导出 CSV 或配置每季度首日自动投递至财务归档邮箱。",
      ],
      en: [
        "Navigate to Analytics → CSAT Satisfaction and choose quarter and channel filters.",
        "Enable Anonymize Email & IP (GDPR Mode).",
        "Click Export CSV or schedule quarterly delivery to compliance archive.",
      ],
    },
    snippet: "export.csat --quarter=2026-Q3 --redact-pii=true --format=csv",
    updated: "2026-11-12",
    helpfulCount: 63,
    keywords: ["csat", "csv", "export", "gdpr", "满意度", "导出", "报表"],
  },
];

const SERVICE_COMPONENTS = [
  {
    name: { zh: "全渠道工单路由引擎 (EU-North)", en: "Omnichannel Ticket Routing (EU-North)" },
    uptime: "99.99%",
    latency: "48ms",
  },
  {
    name: { zh: "欧盟 VAT 发票与账单网关", en: "EU VAT Invoice & Billing Gateway" },
    uptime: "99.98%",
    latency: "112ms",
  },
  {
    name: { zh: "事件 Webhook 与宏执行器", en: "Event Webhooks & Macro Runner" },
    uptime: "99.97%",
    latency: "64ms",
  },
];

export default function ZendeskGardenLandingExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedTopicId, setSelectedTopicId] = React.useState<string>("all");
  const [feedTab, setFeedTab] = React.useState<"article" | "community">("article");
  const [openArticleId, setOpenArticleId] = React.useState<string>("kb-vat");
  const [statusExpanded, setStatusExpanded] = React.useState(false);
  const [votes, setVotes] = React.useState<Record<string, "up" | "down">>({});
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  // Self-service deflection request form
  const [reqSubject, setReqSubject] = React.useState("");
  const [reqDetail, setReqDetail] = React.useState("");
  const [submittedTicket, setSubmittedTicket] = React.useState<string | null>(null);

  const searchMatches = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return KB_ARTICLES.filter(
      (a) =>
        a.title.zh.toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q) ||
        a.excerpt.zh.toLowerCase().includes(q) ||
        a.excerpt.en.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  const deflectionSuggestions = React.useMemo(() => {
    const q = reqSubject.trim().toLowerCase();
    if (q.length < 2) return [];
    return KB_ARTICLES.filter(
      (a) =>
        a.keywords.some((k) => q.includes(k) || k.includes(q)) ||
        a.title.zh.toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q)
    ).slice(0, 2);
  }, [reqSubject]);

  const visibleFeed = React.useMemo(() => {
    return KB_ARTICLES.filter((a) => {
      if (selectedTopicId !== "all" && a.topicId !== selectedTopicId) return false;
      if (selectedTopicId === "all" && a.kind !== feedTab) return false;
      return true;
    });
  }, [selectedTopicId, feedTab]);

  const activeArticle = KB_ARTICLES.find((a) => a.id === openArticleId) ?? KB_ARTICLES[0];

  const handleVote = (id: string, dir: "up" | "down") => {
    setVotes((prev) => ({ ...prev, [id]: dir }));
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqSubject.trim()) return;
    setSubmittedTicket("#48302");
    setReqSubject("");
    setReqDetail("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "帮助中心门户" : "Help Center Home"} />

      {/* Deep Kale Hero Banner + Live KB Instant Search */}
      <section
        style={{
          backgroundColor: "var(--zgd-kale)",
          color: "var(--zgd-kale-ink)",
        }}
        className="w-full px-4 py-9 sm:px-6"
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
            <span>{isZh ? "HEARTHLINE 知识库 · 自助支持" : "HEARTHLINE HELP CENTER"}</span>
          </span>
          <h1 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            {isZh ? "有什么我们可以平静协助您的？" : "How can we help you today?"}
          </h1>
          <p style={{ color: "var(--zgd-kale-muted)" }} className="mx-auto max-w-xl text-sm">
            {isZh
              ? "输入关键词实时检索知识库指南；大部分账单、SSO 与 Webhook 问题可在 1 分钟内自助解决。"
              : "Search live knowledge guides for immediate answers on EU VAT billing, SAML SSO, and webhooks."}
          </p>

          <div className="mx-auto max-w-xl space-y-2 pt-1 text-left">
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
                    ? "搜索关键词，例如：VAT、SAML、Webhook、CSAT..."
                    : "Search guides, e.g. VAT, SAML, Webhook, CSAT..."
                }
                className="zgd-input w-full py-2.5 pr-9 pl-10 text-sm"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={isZh ? "清空搜索" : "Clear search"}
                  style={{ color: "var(--zgd-ink-muted)" }}
                  className="zgd-focus absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1"
                >
                  <ZgdIcon icon={X} size="xs" />
                </button>
              ) : null}
            </div>

            {/* Instant Search Results Popover */}
            {query.trim() ? (
              <div
                style={{
                  backgroundColor: "var(--zgd-surface)",
                  borderColor: "var(--zgd-border)",
                  color: "var(--zgd-ink)",
                  borderRadius: "var(--zgd-radius-md)",
                  boxShadow: "var(--zgd-shadow-md)",
                }}
                className="zgd-pane-reveal border p-2"
              >
                {searchMatches.length === 0 ? (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
                    <span style={{ color: "var(--zgd-ink-muted)" }}>
                      {isZh
                        ? `未找到与「${query}」匹配的指南，可直接填写下方工单。`
                        : `No guides matched "${query}" — try submitting a request below.`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      style={{ color: "var(--zgd-primary-ink)" }}
                      className="zgd-focus shrink-0 font-semibold hover:underline"
                    >
                      {isZh ? "重置" : "Clear"}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {searchMatches.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          setOpenArticleId(art.id);
                          setQuery("");
                        }}
                        style={{ borderRadius: "var(--zgd-radius-sm)" }}
                        className="zgd-focus zgd-row-interactive flex w-full items-start justify-between gap-3 px-3 py-2 text-left transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold">
                            {isZh ? art.title.zh : art.title.en}
                          </div>
                          <div
                            style={{ color: "var(--zgd-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {isZh ? art.excerpt.zh : art.excerpt.en}
                          </div>
                        </div>
                        <span
                          style={{ color: "var(--zgd-primary-ink)" }}
                          className="shrink-0 text-[11px] font-bold"
                        >
                          {isZh ? "阅读" : "Read"} →
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[11px]">
                <span style={{ color: "var(--zgd-kale-muted)" }}>
                  {isZh ? "热门词条:" : "Popular:"}
                </span>
                {["VAT", "SAML", "Webhook", "CSAT"].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setQuery(kw)}
                    style={{
                      backgroundColor: "var(--zgd-kale-hover)",
                      borderColor: "var(--zgd-kale-border)",
                      color: "var(--zgd-kale-ink)",
                      borderRadius: "var(--zgd-radius-sm)",
                    }}
                    className="zgd-focus border px-2 py-0.5 font-mono font-semibold hover:opacity-90"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Interactive Service Health Status Banner */}
        <section className="zgd-pane overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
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
            <div className="flex items-center gap-2">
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
              <button
                type="button"
                onClick={() => setStatusExpanded((v) => !v)}
                style={{ color: "var(--zgd-primary-ink)" }}
                className="zgd-focus inline-flex items-center gap-1 font-semibold hover:underline"
              >
                <span>
                  {statusExpanded
                    ? isZh
                      ? "收起节点"
                      : "Hide"
                    : isZh
                      ? "查看各节点"
                      : "Components"}
                </span>
                <ZgdIcon icon={statusExpanded ? ChevronUp : ChevronDown} size="xs" />
              </button>
            </div>
          </div>

          {statusExpanded ? (
            <div
              style={{
                backgroundColor: "var(--zgd-surface-warm)",
                borderColor: "var(--zgd-border-subtle)",
              }}
              className="zgd-pane-reveal grid gap-3 border-t px-4 py-3 sm:grid-cols-3"
            >
              {SERVICE_COMPONENTS.map((comp) => (
                <div
                  key={comp.name.en}
                  style={{
                    backgroundColor: "var(--zgd-surface)",
                    borderColor: "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                >
                  <span className="truncate font-semibold">
                    {isZh ? comp.name.zh : comp.name.en}
                  </span>
                  <span
                    style={{ color: "var(--zgd-solved-ink)" }}
                    className="zgd-tabular shrink-0 font-mono text-[11px] font-bold"
                  >
                    {comp.uptime} · {comp.latency}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </section>

        {/* Warm Sand Topic Category Grid */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">
              {isZh ? "按业务专题浏览帮助文档" : "Browse Help Topics"}
            </h2>
            {selectedTopicId !== "all" ? (
              <ZgdButton size="sm" variant="basic" onClick={() => setSelectedTopicId("all")}>
                {isZh ? "查看全部专题" : "All Topics"}
              </ZgdButton>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((topic) => {
              const selected = selectedTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    const nextTopic = selected ? "all" : topic.id;
                    setSelectedTopicId(nextTopic);
                    const firstInTopic = KB_ARTICLES.find((a) => a.topicId === topic.id);
                    if (firstInTopic) setOpenArticleId(firstInTopic.id);
                  }}
                  style={{
                    backgroundColor: selected ? "var(--zgd-surface-warm)" : "var(--zgd-surface)",
                    borderColor: selected ? "var(--zgd-primary)" : "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-md)",
                  }}
                  className="zgd-focus zgd-row-interactive min-w-0 border p-4 text-left transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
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
                      {topic.articles} {isZh ? "篇" : "docs"}
                    </span>
                  </div>
                  <div
                    style={{ color: "var(--zgd-terracotta-ink)" }}
                    className="mt-3 text-[11px] font-bold tracking-[0.04em] uppercase"
                  >
                    {isZh ? topic.category.zh : topic.category.en}
                  </div>
                  <h3 className="mt-1 text-sm font-bold">
                    {isZh ? topic.title.zh : topic.title.en}
                  </h3>
                  <p
                    style={{ color: "var(--zgd-ink-secondary)" }}
                    className="mt-1 line-clamp-2 text-xs leading-relaxed"
                  >
                    {isZh ? topic.summary.zh : topic.summary.en}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Promoted Articles / Community Q&A + Interactive Article Reader Panel */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 5 cols: Promoted Articles & Community Q&A */}
          <section className="zgd-pane min-w-0 space-y-3 p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopicId("all");
                    setFeedTab("article");
                  }}
                  style={{
                    backgroundColor:
                      selectedTopicId === "all" && feedTab === "article"
                        ? "var(--zgd-primary-soft)"
                        : "transparent",
                    color:
                      selectedTopicId === "all" && feedTab === "article"
                        ? "var(--zgd-primary-soft-ink)"
                        : "var(--zgd-ink-secondary)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold"
                >
                  <ZgdIcon icon={FileText} size="xs" />
                  <span>{isZh ? "精选指南" : "Promoted Articles"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopicId("all");
                    setFeedTab("community");
                  }}
                  style={{
                    backgroundColor:
                      selectedTopicId === "all" && feedTab === "community"
                        ? "var(--zgd-primary-soft)"
                        : "transparent",
                    color:
                      selectedTopicId === "all" && feedTab === "community"
                        ? "var(--zgd-primary-soft-ink)"
                        : "var(--zgd-ink-secondary)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold"
                >
                  <ZgdIcon icon={MessageCircle} size="xs" />
                  <span>{isZh ? "社区问答" : "Community Q&A"}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {visibleFeed.map((art) => {
                const active = activeArticle.id === art.id;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setOpenArticleId(art.id)}
                    style={{
                      backgroundColor: active ? "var(--zgd-surface-selected)" : "var(--zgd-bg)",
                      borderColor: active ? "var(--zgd-primary)" : "var(--zgd-border-subtle)",
                      borderRadius: "var(--zgd-radius-sm)",
                    }}
                    className="zgd-focus block w-full border p-3 text-left transition-colors"
                  >
                    <div className="text-xs leading-snug font-bold">
                      {isZh ? art.title.zh : art.title.en}
                    </div>
                    <p
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="mt-1 line-clamp-2 text-[11px] leading-relaxed"
                    >
                      {isZh ? art.excerpt.zh : art.excerpt.en}
                    </p>
                    <div
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="zgd-tabular mt-2 flex items-center justify-between font-mono text-[10px]"
                    >
                      <span>{art.updated}</span>
                      <span>
                        {art.helpfulCount + (votes[art.id] === "up" ? 1 : 0)}{" "}
                        {isZh ? "人觉得有帮助" : "helpful"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Right 7 cols: Interactive Article Reader Panel */}
          <article className="zgd-pane zgd-pane-reveal min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 space-y-1">
                <span
                  style={{
                    backgroundColor: "var(--zgd-sand)",
                    color: "var(--zgd-terracotta-ink)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="inline-block px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                >
                  {activeArticle.kind === "community"
                    ? isZh
                      ? "社区精选问答"
                      : "COMMUNITY Q&A"
                    : isZh
                      ? "官方自助指南"
                      : "KNOWLEDGE GUIDE"}
                </span>
                <h2 className="text-base font-bold sm:text-lg">
                  {isZh ? activeArticle.title.zh : activeArticle.title.en}
                </h2>
              </div>
              <span style={{ color: "var(--zgd-ink-muted)" }} className="font-mono text-[11px]">
                {isZh ? "更新于" : "Updated"} {activeArticle.updated}
              </span>
            </div>

            <p
              style={{ color: "var(--zgd-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh ? activeArticle.excerpt.zh : activeArticle.excerpt.en}
            </p>

            <ol className="space-y-2 text-xs leading-relaxed">
              {(isZh ? activeArticle.steps.zh : activeArticle.steps.en).map((step, index) => (
                <li
                  key={step}
                  style={{
                    backgroundColor: "var(--zgd-bg)",
                    borderColor: "var(--zgd-border-subtle)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="flex items-start gap-2.5 border p-3"
                >
                  <span
                    style={{
                      backgroundColor: "var(--zgd-kale)",
                      color: "var(--zgd-kale-ink)",
                    }}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div
              style={{
                backgroundColor: "var(--zgd-surface-warm)",
                borderColor: "var(--zgd-border)",
                borderRadius: "var(--zgd-radius-sm)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
            >
              <code
                style={{ fontFamily: "var(--zgd-font-mono)", color: "var(--zgd-ink)" }}
                className="min-w-0 truncate text-[11px] font-medium"
              >
                {activeArticle.snippet}
              </code>
              <ZgdButton size="sm" variant="basic" onClick={() => setCopiedId(activeArticle.id)}>
                {copiedId === activeArticle.id
                  ? isZh
                    ? "已复制命令"
                    : "Copied"
                  : isZh
                    ? "复制示例"
                    : "Copy"}
              </ZgdButton>
            </div>

            <div
              style={{ borderColor: "var(--zgd-border-subtle)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs"
            >
              <span style={{ color: "var(--zgd-ink-secondary)" }} className="font-semibold">
                {isZh ? "这篇文档是否解决了您的问题？" : "Was this article helpful?"}
              </span>
              <div className="flex items-center gap-2">
                <ZgdButton
                  size="sm"
                  variant={votes[activeArticle.id] === "up" ? "primary" : "basic"}
                  onClick={() => handleVote(activeArticle.id, "up")}
                >
                  <ZgdIcon icon={ThumbsUp} size="xs" />
                  <span>
                    {isZh ? "有帮助" : "Yes"} (
                    {activeArticle.helpfulCount + (votes[activeArticle.id] === "up" ? 1 : 0)})
                  </span>
                </ZgdButton>
                <ZgdButton
                  size="sm"
                  variant={votes[activeArticle.id] === "down" ? "kale" : "basic"}
                  onClick={() => handleVote(activeArticle.id, "down")}
                >
                  <ZgdIcon icon={ThumbsDown} size="xs" />
                  <span>{isZh ? "仍需协助" : "No"}</span>
                </ZgdButton>
              </div>
            </div>
          </article>
        </div>

        {/* Interactive "Submit a Request" Self-Service Deflection Preview Widget */}
        <section className="zgd-well space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">
                {isZh
                  ? "提交支持工单 · 智能自助分流预览"
                  : "Submit a Request · Smart Self-Service Deflection"}
              </h2>
              <p style={{ color: "var(--zgd-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "输入主题（例如输入 VAT、SAML 或 Webhook）将在提交前自动推荐对应知识库指南。"
                  : "Type an issue subject (try VAT, SAML, or Webhook) to preview instant knowledge deflection before opening a ticket."}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                {
                  label: isZh ? "填入 VAT 示例" : "Try VAT",
                  val: isZh ? "欧盟 VAT 发票抬头更新" : "Update EU VAT invoice address",
                },
                {
                  label: isZh ? "填入 SAML 示例" : "Try SAML",
                  val: isZh ? "SAML 证书轮换登录报错" : "SAML cert rotation login error",
                },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSubmittedTicket(null);
                    setReqSubject(preset.val);
                  }}
                  style={{
                    backgroundColor: "var(--zgd-surface)",
                    borderColor: "var(--zgd-border)",
                    color: "var(--zgd-primary-ink)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus border px-2.5 py-1 text-[11px] font-semibold"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {submittedTicket ? (
            <ZgdWell
              tone="warm"
              title={
                isZh
                  ? `工单 ${submittedTicket} 已受理，北欧专员将在 15 分钟内回复`
                  : `Ticket ${submittedTicket} received — median response under 15m`
              }
            >
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span>
                  {isZh
                    ? "我们已向您的工作邮箱发送确认回执，您也可以继续浏览上方知识库。"
                    : "A confirmation receipt has been emailed to your workspace address."}
                </span>
                <ZgdButton size="sm" variant="default" onClick={() => setSubmittedTicket(null)}>
                  {isZh ? "再提交一笔" : "Open Another Request"}
                </ZgdButton>
              </div>
            </ZgdWell>
          ) : (
            <form onSubmit={handleSubmitRequest} className="grid gap-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <input
                  type="text"
                  value={reqSubject}
                  onChange={(e) => setReqSubject(e.target.value)}
                  placeholder={
                    isZh
                      ? "简要描述您遇到的问题（输入 VAT / SAML / Webhook 触发智能推荐）..."
                      : "Briefly describe your issue (type VAT, SAML, or Webhook for instant suggestions)..."
                  }
                  className="zgd-input w-full px-3 py-2 text-xs sm:text-sm"
                />
                <textarea
                  rows={2}
                  value={reqDetail}
                  onChange={(e) => setReqDetail(e.target.value)}
                  placeholder={
                    isZh
                      ? "补充账号子域、发票号或报错信息（可选）..."
                      : "Optional workspace subdomain, invoice #, or details..."
                  }
                  className="zgd-input w-full px-3 py-2 text-xs sm:text-sm"
                />
                <ZgdButton type="submit" size="sm" variant="kale" disabled={!reqSubject.trim()}>
                  <ZgdIcon icon={Send} size="xs" />
                  <span>{isZh ? "仍需人工支持 · 提交工单" : "Submit Support Request"}</span>
                </ZgdButton>
              </div>

              <div className="lg:col-span-5">
                <div
                  style={{
                    backgroundColor: "var(--zgd-surface)",
                    borderColor: "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-md)",
                  }}
                  className="h-full space-y-2 border p-3.5"
                >
                  <div
                    style={{ color: "var(--zgd-terracotta-ink)" }}
                    className="font-mono text-[10px] font-bold tracking-[0.06em] uppercase"
                  >
                    {isZh ? "实时自助分流建议" : "INSTANT DEFLECTION SUGGESTIONS"}
                  </div>
                  {deflectionSuggestions.length === 0 ? (
                    <p
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh
                        ? "在左侧输入问题关键词，这里会立即匹配无需排队的自助操作指南。"
                        : "Start typing on the left to surface matching self-service articles immediately."}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {deflectionSuggestions.map((art) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => setOpenArticleId(art.id)}
                          style={{
                            backgroundColor: "var(--zgd-primary-soft)",
                            borderColor: "var(--zgd-primary)",
                            borderRadius: "var(--zgd-radius-sm)",
                          }}
                          className="zgd-focus flex w-full items-center justify-between gap-2 border p-2.5 text-left text-xs"
                        >
                          <span
                            style={{ color: "var(--zgd-primary-soft-ink)" }}
                            className="leading-snug font-bold"
                          >
                            {isZh ? art.title.zh : art.title.en}
                          </span>
                          <ZgdIcon icon={ArrowRight} size="xs" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
