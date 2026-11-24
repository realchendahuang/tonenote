import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import {
  DeepCompassMark,
  DS_MODELS,
  DsBadge,
  DsButton,
  DsCard,
  DsIcon,
} from "../primitives";

type DocsTab = "quickstart" | "models" | "cache";
type SdkLang = "python" | "curl" | "node";
type CompatProtocol = "openai" | "anthropic";

const NAV_GROUPS = [
  {
    heading: { zh: "快速开始", en: "Quick Start" },
    items: [
      { id: "quickstart", zh: "首次调用 API", en: "Your First API Call", tab: "quickstart" as DocsTab },
      { id: "models", zh: "模型与价格", en: "Models & Pricing", tab: "models" as DocsTab },
      { id: "cache", zh: "上下文硬盘缓存", en: "Context Disk Caching", tab: "cache" as DocsTab },
      { id: "rate", zh: "限速与配额", en: "Rate Limit & Isolation", tab: "quickstart" as DocsTab },
    ],
  },
  {
    heading: { zh: "Agent 工具集成", en: "Agent Integrations" },
    items: [
      { id: "claude-code", zh: "Claude Code 兼容", en: "Claude Code", tab: "quickstart" as DocsTab },
      { id: "codex", zh: "OpenAI SDK 兼容", en: "OpenAI SDK", tab: "quickstart" as DocsTab },
      { id: "reasoning", zh: "思维链输出字段", en: "Reasoning Content", tab: "models" as DocsTab },
    ],
  },
];

function buildSnippet(protocol: CompatProtocol, lang: SdkLang): string {
  if (protocol === "anthropic") {
    if (lang === "curl") {
      return `curl https://api.deepseek.com/anthropic/v1/messages \\
  -H "x-api-key: $DEEPSEEK_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "content-type: application/json" \\
  -d '{
    "model": "deepseek-reasoner",
    "max_tokens": 2048,
    "messages": [{"role": "user", "content": "Explain MLA KV compression"}]
  }'`;
    }
    if (lang === "node") {
      return `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  baseURL: "https://api.deepseek.com/anthropic",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

const msg = await client.messages.create({
  model: "deepseek-reasoner",
  max_tokens: 2048,
  messages: [{ role: "user", content: "Explain MLA KV compression" }],
});`;
    }
    return `import anthropic

client = anthropic.Anthropic(
    base_url="https://api.deepseek.com/anthropic",
    api_key=os.environ["DEEPSEEK_API_KEY"],
)

resp = client.messages.create(
    model="deepseek-reasoner",
    max_tokens=2048,
    messages=[{"role": "user", "content": "Explain MLA KV compression"}],
)`;
  }

  if (lang === "curl") {
    return `curl https://api.deepseek.com/chat/completions \\
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-chat",
    "messages": [
      {"role": "system", "content": "You are a concise systems engineer."},
      {"role": "user", "content": "Design a lock-free token bucket in Go."}
    ],
    "stream": true
  }'`;
  }
  if (lang === "node") {
    return `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

const stream = await client.chat.completions.create({
  model: "deepseek-chat",
  messages: [{ role: "user", content: "Design a lock-free token bucket in Go." }],
  stream: true,
});`;
  }
  return `import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.deepseek.com",
    api_key=os.environ["DEEPSEEK_API_KEY"],
)

response = client.chat.completions.create(
    model="deepseek-chat",
    messages=[
        {"role": "system", "content": "You are a concise systems engineer."},
        {"role": "user", "content": "Design a lock-free token bucket in Go."},
    ],
)`;
}

export default function DeepSeekApiDocsWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [bannerVisible, setBannerVisible] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<DocsTab>("quickstart");
  const [activeNavId, setActiveNavId] = React.useState("quickstart");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [protocol, setProtocol] = React.useState<CompatProtocol>("openai");
  const [sdkLang, setSdkLang] = React.useState<SdkLang>("python");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  // Context Disk Cache Calculator State
  const [dailyReqs, setDailyReqs] = React.useState(12000);
  const [prefixK, setPrefixK] = React.useState(8);
  const [hitRate, setHitRate] = React.useState(85);

  const snippet = buildSnippet(protocol, sdkLang);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1400);
  };

  const monthlyInputMillions = (dailyReqs * prefixK * 30) / 1000;
  const uncachedCost = monthlyInputMillions * 2.0;
  const cachedCost =
    monthlyInputMillions * ((hitRate / 100) * 0.2 + (1 - hitRate / 100) * 2.0);
  const savedCost = Math.max(0, uncachedCost - cachedCost);
  const savedPct = uncachedCost > 0 ? Math.round((savedCost / uncachedCost) * 100) : 0;

  const filteredGroups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return item.zh.toLowerCase().includes(q) || item.en.toLowerCase().includes(q);
    }),
  })).filter((g) => g.items.length > 0);

  return (
    <div
      className="flex min-h-[680px] flex-col"
      style={{
        backgroundColor: "var(--ds-bg-canvas)",
        color: "var(--ds-ink)",
        fontFamily: "var(--ds-font-sans)",
      }}
    >
      {/* Top Signature DeepSeek Blue Announcement Banner (api-docs.deepseek.com) */}
      {bannerVisible ? (
        <div
          className="flex items-center justify-between gap-3 px-4 py-2 text-[12.5px] font-medium"
          style={{
            backgroundColor: "var(--ds-primary)",
            color: "var(--ds-primary-fg)",
          }}
        >
          <div className="mx-auto flex items-center gap-2 text-center">
            <DsIcon icon={Sparkles} size="xs" />
            <span>
              {isZh
                ? "DeepSeek API 现已支持 OpenAI 与 Anthropic 双协议接入及自动上下文硬盘缓存。"
                : "DeepSeek API supports both OpenAI & Anthropic SDK formats with automatic context disk caching."}
            </span>
          </div>
          <button
            type="button"
            aria-label={isZh ? "关闭公告" : "Dismiss banner"}
            onClick={() => setBannerVisible(false)}
            className="ds-control shrink-0 cursor-pointer p-1 opacity-85 hover:opacity-100"
          >
            <DsIcon icon={X} size="xs" />
          </button>
        </div>
      ) : null}

      {/* Two-Tier Sticky Docs Header */}
      <header
        className="border-b"
        style={{
          backgroundColor: "var(--ds-bg-canvas)",
          borderColor: "var(--ds-border)",
        }}
      >
        {/* Row 1: Brand + ⌘K Search + Utility */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--ds-whale-blue)" }}>
                <DeepCompassMark className="h-5 w-5" />
              </span>
              <span className="text-[14.5px] font-semibold tracking-[-0.015em]">
                DeepSeek API Docs
              </span>
            </div>

            <div
              className="ds-composer-ring flex h-8 w-52 items-center gap-2 px-2.5 sm:w-64"
              style={{
                borderRadius: "var(--ds-radius-sm)",
                backgroundColor: "var(--ds-bg-surface)",
                border: "1px solid var(--ds-border)",
              }}
            >
              <span style={{ color: "var(--ds-ink-muted)" }}>
                <DsIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isZh ? "搜索文档…" : "Search docs…"}
                aria-label={isZh ? "搜索文档" : "Search docs"}
                className="min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
                style={{ color: "var(--ds-ink)" }}
              />
              <span
                className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline"
                style={{
                  borderColor: "var(--ds-border)",
                  backgroundColor: "var(--ds-bg-elevated)",
                  color: "var(--ds-ink-muted)",
                }}
              >
                ⌘K
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[13px]" style={{ color: "var(--ds-ink-secondary)" }}>
            <span className="inline-flex items-center gap-1">
              <span>{isZh ? "开放平台" : "Platform"}</span>
              <DsIcon icon={ExternalLink} size="xs" />
            </span>
          </div>
        </div>

        {/* Row 2: Horizontal Docs Tabs with #3964fe Active Underline */}
        <nav className="flex items-center gap-6 overflow-x-auto px-4 sm:px-6" aria-label="Docs sections">
          {(
            [
              { id: "quickstart", zh: "快速开始", en: "Quick Start" },
              { id: "models", zh: "模型与价格", en: "Models & Pricing" },
              { id: "cache", zh: "缓存测算", en: "Cache Calculator" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setActiveNavId(tab.id);
                }}
                className="ds-control relative shrink-0 cursor-pointer py-2.5 text-[13.5px] font-medium"
                style={{
                  color: active ? "var(--ds-primary-text)" : "var(--ds-ink-secondary)",
                }}
              >
                <span>{isZh ? tab.zh : tab.en}</span>
                {active ? (
                  <span
                    className="absolute right-0 bottom-0 left-0 h-[2px]"
                    style={{ backgroundColor: "var(--ds-primary)" }}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Split Docs Body */}
      <div className="flex min-h-0 flex-1">
        {/* Left Bluish Sidebar Rail */}
        <aside
          className="hidden w-[236px] shrink-0 overflow-y-auto border-r p-4 md:block"
          style={{
            backgroundColor: "var(--ds-bg-sidebar)",
            borderColor: "var(--ds-border)",
          }}
        >
          {filteredGroups.length === 0 ? (
            <div className="space-y-2 py-4 text-[12.5px]" style={{ color: "var(--ds-ink-muted)" }}>
              <p>{isZh ? "未找到匹配文档条目。" : "No matching docs entries."}</p>
              <DsButton variant="outline" size="sm" onClick={() => setSearchQuery("")}>
                {isZh ? "清空搜索" : "Clear search"}
              </DsButton>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredGroups.map((group) => (
                <div key={group.heading.en} className="space-y-1">
                  <div
                    className="px-2.5 pb-1 text-[12px] font-semibold"
                    style={{ color: "var(--ds-ink)" }}
                  >
                    {group.heading[locale]}
                  </div>
                  {group.items.map((item) => {
                    const active = activeNavId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveNavId(item.id);
                          setActiveTab(item.tab);
                        }}
                        className="ds-control block w-full cursor-pointer px-2.5 py-1.5 text-left text-[13px]"
                        style={{
                          borderRadius: "var(--ds-radius-sm)",
                          backgroundColor: active ? "var(--ds-primary-soft)" : "transparent",
                          color: active ? "var(--ds-primary-text)" : "var(--ds-ink-secondary)",
                          fontWeight: active ? 500 : 400,
                        }}
                      >
                        {item[locale]}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Right Documentation Content Pane */}
        <main className="min-w-0 flex-1 overflow-y-auto px-5 pt-7 pb-24 sm:px-9">
          <div className="mx-auto max-w-3xl space-y-6">
            {activeTab === "quickstart" ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <h1
                      className="text-[26px] font-semibold tracking-[-0.02em]"
                      style={{ color: "var(--ds-ink)" }}
                    >
                      {isZh ? "首次调用 DeepSeek API" : "Your First API Call"}
                    </h1>
                    <p
                      className="text-[14.5px] leading-[1.68]"
                      style={{ color: "var(--ds-ink-body)" }}
                    >
                      {isZh
                        ? "DeepSeek API 采用与 OpenAI 及 Anthropic 完全兼容的接口格式，仅需替换 base_url 与 api_key 即可直接接入现有 SDK 或编程 Agent。"
                        : "The DeepSeek API uses a format compatible with OpenAI and Anthropic SDKs — update base_url and api_key to switch seamlessly."}
                    </p>
                  </div>
                  <DsButton
                    variant="outline"
                    size="sm"
                    pill={false}
                    onClick={() => copyText("md", snippet)}
                  >
                    <DsIcon icon={copiedKey === "md" ? Check : FileText} size="xs" />
                    <span>
                      {copiedKey === "md"
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : isZh
                          ? "复制 Markdown"
                          : "Copy Markdown"}
                    </span>
                  </DsButton>
                </div>

                {/* Official Parameter Table */}
                <div
                  className="overflow-x-auto border"
                  style={{
                    borderRadius: "var(--ds-radius-md)",
                    borderColor: "var(--ds-border)",
                  }}
                >
                  <table className="w-full min-w-[420px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--ds-bg-sidebar)",
                          borderBottom: "1px solid var(--ds-border)",
                        }}
                      >
                        <th
                          className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: "var(--ds-ink-muted)" }}
                        >
                          PARAM
                        </th>
                        <th
                          className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: "var(--ds-ink-muted)" }}
                        >
                          VALUE
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { k: "base_url (OpenAI)", v: "https://api.deepseek.com" },
                        { k: "base_url (Anthropic)", v: "https://api.deepseek.com/anthropic" },
                        { k: "model", v: "deepseek-chat · deepseek-reasoner · deepseek-flash" },
                      ].map((row, idx) => (
                        <tr
                          key={row.k}
                          style={{
                            borderTop: idx > 0 ? "1px solid var(--ds-border)" : "none",
                          }}
                        >
                          <td className="px-4 py-3 font-medium" style={{ color: "var(--ds-ink)" }}>
                            {row.k}
                          </td>
                          <td className="px-4 py-3">
                            <code
                              className="px-2 py-0.5 text-[12.5px]"
                              style={{
                                fontFamily: "var(--ds-font-mono)",
                                borderRadius: "var(--ds-radius-sm)",
                                backgroundColor: "var(--ds-bg-subtle)",
                                color: "var(--ds-ink)",
                              }}
                            >
                              {row.v}
                            </code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Dual-Protocol SDK Code Switcher */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {(["openai", "anthropic"] as const).map((proto) => (
                        <button
                          key={proto}
                          type="button"
                          onClick={() => setProtocol(proto)}
                          className="ds-control cursor-pointer px-3 py-1.5 text-[12.5px] font-medium"
                          style={{
                            borderRadius: "var(--ds-radius-pill)",
                            backgroundColor:
                              protocol === proto ? "var(--ds-primary-soft)" : "var(--ds-bg-surface)",
                            border: `1px solid ${
                              protocol === proto ? "var(--ds-primary-border)" : "var(--ds-border)"
                            }`,
                            color:
                              protocol === proto ? "var(--ds-primary-text)" : "var(--ds-ink-secondary)",
                          }}
                        >
                          {proto === "openai" ? "OpenAI SDK" : "Anthropic SDK"}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      {(["python", "node", "curl"] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setSdkLang(lang)}
                          className="ds-control cursor-pointer px-2.5 py-1 font-mono text-[12px]"
                          style={{
                            borderRadius: "var(--ds-radius-sm)",
                            backgroundColor:
                              sdkLang === lang ? "var(--ds-bg-hover)" : "transparent",
                            color: sdkLang === lang ? "var(--ds-ink)" : "var(--ds-ink-muted)",
                          }}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    className="overflow-hidden border"
                    style={{
                      borderRadius: "var(--ds-radius-md)",
                      borderColor: "var(--ds-border)",
                      backgroundColor: "var(--ds-bg-code)",
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-3.5 py-2 text-[12px]"
                      style={{
                        borderColor: "var(--ds-border)",
                        backgroundColor: "var(--ds-bg-code-banner)",
                        color: "var(--ds-ink-secondary)",
                      }}
                    >
                      <span className="font-mono">{`${protocol}-${sdkLang}`}</span>
                      <button
                        type="button"
                        onClick={() => copyText("code", snippet)}
                        className="ds-control inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium"
                        style={{ color: "var(--ds-ink)" }}
                      >
                        <DsIcon icon={copiedKey === "code" ? Check : Copy} size="xs" />
                        <span>
                          {copiedKey === "code"
                            ? isZh
                              ? "已复制"
                              : "Copied"
                            : isZh
                              ? "复制代码"
                              : "Copy"}
                        </span>
                      </button>
                    </div>
                    <pre
                      className="overflow-x-auto p-4 text-[12.5px] leading-[1.6]"
                      style={{ fontFamily: "var(--ds-font-mono)", color: "var(--ds-ink)" }}
                    >
                      <code>{snippet}</code>
                    </pre>
                  </div>
                </div>
              </>
            ) : activeTab === "models" ? (
              <div className="space-y-5">
                <div>
                  <h1 className="text-[24px] font-semibold tracking-[-0.02em]">
                    {isZh ? "模型规格与价格" : "Models & Pricing"}
                  </h1>
                  <p className="mt-1 text-[14px]" style={{ color: "var(--ds-ink-muted)" }}>
                    {isZh
                      ? "按每百万 Token 计费，系统自动匹配前缀硬盘缓存，无需修改代码即可享受缓存命中折扣。"
                      : "Billed per 1M tokens with automatic disk prefix caching enabled by default."}
                  </p>
                </div>

                <div
                  className="overflow-x-auto border"
                  style={{ borderRadius: "var(--ds-radius-md)", borderColor: "var(--ds-border)" }}
                >
                  <table className="ds-tabular w-full min-w-[520px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--ds-bg-sidebar)",
                          borderBottom: "1px solid var(--ds-border)",
                          color: "var(--ds-ink-muted)",
                        }}
                      >
                        <th className="px-4 py-2.5 font-medium">{isZh ? "模型 ID" : "Model"}</th>
                        <th className="px-4 py-2.5 font-medium">{isZh ? "上下文" : "Context"}</th>
                        <th className="px-4 py-2.5 font-medium">{isZh ? "输入（命中）" : "Input (Hit)"}</th>
                        <th className="px-4 py-2.5 font-medium">{isZh ? "输入（未命中）" : "Input (Miss)"}</th>
                        <th className="px-4 py-2.5 font-medium">{isZh ? "输出" : "Output"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DS_MODELS.map((m, i) => (
                        <tr
                          key={m.id}
                          style={{ borderTop: i > 0 ? "1px solid var(--ds-border)" : "none" }}
                        >
                          <td className="px-4 py-3">
                            <div className="font-mono font-medium">{m.id}</div>
                            <div className="text-[11.5px]" style={{ color: "var(--ds-ink-muted)" }}>
                              {m.name}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-mono">{m.contextWindow}</td>
                          <td className="px-4 py-3">
                            <DsBadge tone="success">{m.inputHitPrice}</DsBadge>
                          </td>
                          <td className="px-4 py-3 font-mono">{m.inputMissPrice}</td>
                          <td className="px-4 py-3 font-mono">{m.outputPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <h1 className="text-[24px] font-semibold tracking-[-0.02em]">
                    {isZh ? "上下文硬盘缓存成本测算" : "Context Disk Cache Estimator"}
                  </h1>
                  <p className="mt-1 text-[14px]" style={{ color: "var(--ds-ink-muted)" }}>
                    {isZh
                      ? "调整 Agent 每日请求量与固定前缀长度，实时估算命中缓存后的月度输入费用。"
                      : "Tune daily agent volume and shared prefix size to estimate monthly input savings."}
                  </p>
                </div>

                <DsCard elevated className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <label className="space-y-1.5 text-[13px]">
                      <div className="flex justify-between">
                        <span style={{ color: "var(--ds-ink-secondary)" }}>
                          {isZh ? "日请求量" : "Daily Requests"}
                        </span>
                        <span className="ds-tabular font-mono font-medium">
                          {dailyReqs.toLocaleString()}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1000}
                        max={50000}
                        step={1000}
                        value={dailyReqs}
                        onChange={(e) => setDailyReqs(Number(e.target.value))}
                        className="w-full accent-[#3964fe]"
                      />
                    </label>

                    <label className="space-y-1.5 text-[13px]">
                      <div className="flex justify-between">
                        <span style={{ color: "var(--ds-ink-secondary)" }}>
                          {isZh ? "固定前缀" : "Shared Prefix"}
                        </span>
                        <span className="ds-tabular font-mono font-medium">{prefixK}K tok</span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={64}
                        step={2}
                        value={prefixK}
                        onChange={(e) => setPrefixK(Number(e.target.value))}
                        className="w-full accent-[#3964fe]"
                      />
                    </label>

                    <label className="space-y-1.5 text-[13px]">
                      <div className="flex justify-between">
                        <span style={{ color: "var(--ds-ink-secondary)" }}>
                          {isZh ? "缓存命中率" : "Cache Hit Rate"}
                        </span>
                        <span
                          className="ds-tabular font-mono font-medium"
                          style={{ color: "var(--ds-primary-text)" }}
                        >
                          {hitRate}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={98}
                        step={1}
                        value={hitRate}
                        onChange={(e) => setHitRate(Number(e.target.value))}
                        className="w-full accent-[#3964fe]"
                      />
                    </label>
                  </div>

                  <div
                    className="ds-tabular grid gap-3 border-t pt-4 sm:grid-cols-3"
                    style={{ borderColor: "var(--ds-border)" }}
                  >
                    <div
                      className="p-3.5"
                      style={{
                        borderRadius: "var(--ds-radius-md)",
                        backgroundColor: "var(--ds-bg-surface)",
                      }}
                    >
                      <div className="text-[12px]" style={{ color: "var(--ds-ink-muted)" }}>
                        {isZh ? "未启用缓存月费" : "Without Cache / mo"}
                      </div>
                      <div className="mt-1 font-mono text-[20px] font-semibold">
                        ¥{uncachedCost.toFixed(0)}
                      </div>
                    </div>
                    <div
                      className="p-3.5"
                      style={{
                        borderRadius: "var(--ds-radius-md)",
                        backgroundColor: "var(--ds-primary-soft)",
                        border: "1px solid var(--ds-primary-border)",
                      }}
                    >
                      <div className="text-[12px]" style={{ color: "var(--ds-primary-text)" }}>
                        {isZh ? "命中缓存实付月费" : "With Disk Cache / mo"}
                      </div>
                      <div
                        className="mt-1 font-mono text-[20px] font-semibold"
                        style={{ color: "var(--ds-primary-text)" }}
                      >
                        ¥{cachedCost.toFixed(0)}
                      </div>
                    </div>
                    <div
                      className="p-3.5"
                      style={{
                        borderRadius: "var(--ds-radius-md)",
                        backgroundColor: "var(--ds-success-soft)",
                      }}
                    >
                      <div className="text-[12px]" style={{ color: "var(--ds-success-ink)" }}>
                        {isZh ? "预计每月节省" : "Estimated Savings"}
                      </div>
                      <div
                        className="mt-1 font-mono text-[20px] font-semibold"
                        style={{ color: "var(--ds-success-ink)" }}
                      >
                        ¥{savedCost.toFixed(0)} ({savedPct}%)
                      </div>
                    </div>
                  </div>
                </DsCard>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
