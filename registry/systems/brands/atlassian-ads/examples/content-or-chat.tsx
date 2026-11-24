import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  FolderOpen,
  Link2,
  MessageSquare,
  Send,
  Star,
} from "lucide-react";
import * as React from "react";
import {
  AdsBanner,
  type AdsBannerTone,
  AdsButton,
  AdsGlobalNav,
  AdsIcon,
  AdsLozenge,
  type AdsLozengeAppearance,
  AdsSurface,
} from "../primitives";

type PageId = "rfc12" | "rfc14" | "rfc15" | "runbook04";

interface WikiDoc {
  id: PageId;
  group: "rfc" | "runbook";
  key: string;
  title: { zh: string; en: string };
  author: string;
  updated: string;
  linkedEpic: string;
  status: AdsLozengeAppearance;
  bannerTone: AdsBannerTone;
  bannerTitle: { zh: string; en: string };
  bannerBody: { zh: string; en: string };
  sections: Array<{ heading: { zh: string; en: string }; body: { zh: string; en: string } }>;
  comparison: Array<{
    option: { zh: string; en: string };
    latency: string;
    risk: { zh: string; en: string };
    verdict: AdsLozengeAppearance;
  }>;
  checklist: Array<{ id: string; text: { zh: string; en: string }; checked: boolean }>;
  comments: Array<{
    id: string;
    author: string;
    time: string;
    body: { zh: string; en: string };
    resolved: boolean;
  }>;
}

const WIKI_DOCS: WikiDoc[] = [
  {
    id: "rfc12",
    group: "rfc",
    key: "RFC-12",
    title: {
      zh: "多活只读副本自动故障切流方案",
      en: "Regional Read-Replica Automatic Failover",
    },
    author: "Kenji R.",
    updated: "2026-10-18",
    linkedEpic: "DATA-204",
    status: "inprogress",
    bannerTone: "info",
    bannerTitle: { zh: "架构决策摘要 (ADR-041)", en: "Architecture Decision Record (ADR-041)" },
    bannerBody: {
      zh: "当区域只读副本复制延迟连续 15 秒超过 400ms 时，路由层自动将非强一致查询摘除至邻近可用区副本，避免主库连接池打满。",
      en: "When regional replica lag exceeds 400ms for 15 consecutive seconds, read routers automatically drain stale replicas to the nearest healthy AZ without saturating the primary writer.",
    },
    sections: [
      {
        heading: { zh: "1. 健康探测与摘除阈值", en: "1. Health Probes & Drain Thresholds" },
        body: {
          zh: "每个区域控制面每 3 秒通过轻量 WAL 位点探针采集延迟，连续 5 次越界触发软摘除，恢复需连续 10 次低于 120ms 防止抖动。",
          en: "Regional controllers sample WAL LSN lag every 3s. Five consecutive breaches initiate soft drain; recovery requires ten consecutive samples below 120ms to prevent flapping.",
        },
      },
      {
        heading: { zh: "2. 写后读一致性保障", en: "2. Read-Your-Writes Session Pinning" },
        body: {
          zh: "涉及席位变更与权限修改的写操作会在会话 Cookie 写入 5 秒主库粘性令牌，确保管理员刷新页面后立即可见最新配置。",
          en: "Mutations touching billing seats or RBAC stamp a 5-second writer-pinning cookie so admins immediately see fresh state after saving.",
        },
      },
    ],
    comparison: [
      {
        option: { zh: "DNS 权重切换", en: "Weighted DNS Failover" },
        latency: "45–90s",
        risk: { zh: "客户端缓存滞后", en: "TTL cache staleness" },
        verdict: "removed",
      },
      {
        option: { zh: "连接池代理热摘除 (采纳)", en: "Proxy Pool Soft Drain (Selected)" },
        latency: "< 1.5s",
        risk: { zh: "可控 · 零断连", en: "Low · Zero drops" },
        verdict: "success",
      },
    ],
    checklist: [
      {
        id: "c1",
        text: {
          zh: "完成亚太/法兰克福混沌切流演练",
          en: "Complete APAC/Frankfurt chaos failover drill",
        },
        checked: true,
      },
      {
        id: "c2",
        text: { zh: "安全团队确认粘性令牌签名算法", en: "Security sign-off on pinning token HMAC" },
        checked: true,
      },
      {
        id: "c3",
        text: {
          zh: "更新 SRE 值班手册与 PagerDuty 告警",
          en: "Update SRE runbook & PagerDuty routing",
        },
        checked: false,
      },
    ],
    comments: [
      {
        id: "cm1",
        author: "Yue Lin",
        time: "10:14",
        body: {
          zh: "建议将恢复窗口从 10 次采样调整为 8 次，配合 15% 渐进回切流量会更平稳。",
          en: "Consider tuning recovery to 8 samples paired with a 15% gradual traffic ramp-back.",
        },
        resolved: false,
      },
    ],
  },
  {
    id: "rfc14",
    group: "rfc",
    key: "RFC-14",
    title: {
      zh: "OAuth2 PKCE 刷新令牌家族轮换设计",
      en: "OAuth2 PKCE Refresh Token Family Rotation",
    },
    author: "Yue Lin",
    updated: "2026-10-20",
    linkedEpic: "CORE-101",
    status: "new",
    bannerTone: "discovery",
    bannerTitle: { zh: "安全评审重点", en: "Security Review Focus" },
    bannerBody: {
      zh: "每次刷新均签发新令牌并作废旧令牌；若检测到已被轮换的旧令牌重放，立即吊销整个令牌族并触发安全告警邮件。",
      en: "Each refresh issues a fresh token and invalidates the parent; replay of any previously rotated token immediately revokes the entire token family and alerts the account owner.",
    },
    sections: [
      {
        heading: { zh: "1. 并发刷新宽限期", en: "1. Concurrent Refresh Grace Window" },
        body: {
          zh: "移动端弱网重发可能导致 2 秒内的合法双请求，服务端提供 3 秒幂等缓存返回同一新令牌，避免误判为窃取重放。",
          en: "Flaky mobile networks can duplicate refresh calls within 2s; a 3-second idempotency cache returns the same successor token without false-positive revocations.",
        },
      },
      {
        heading: { zh: "2. 审计日志与会话管理", en: "2. Audit Trail & Session Revocation" },
        body: {
          zh: "所有令牌族与设备指纹关联，管理员可在安全设置页按设备一键吊销所有派生刷新令牌。",
          en: "Token families link to device fingerprints so admins can terminate a compromised laptop and all descendant sessions in one click.",
        },
      },
    ],
    comparison: [
      {
        option: { zh: "长效静态 Refresh Token", en: "Static 30-Day Refresh Token" },
        latency: "2ms",
        risk: { zh: "泄露无法感知", en: "Silent exfiltration risk" },
        verdict: "removed",
      },
      {
        option: { zh: "单次轮换 + 3s 幂等窗 (采纳)", en: "Rotating Family + 3s Grace (Selected)" },
        latency: "6ms",
        risk: { zh: "重放即时熔断", en: "Immediate replay tripwire" },
        verdict: "success",
      },
    ],
    checklist: [
      {
        id: "c4",
        text: {
          zh: "iOS / Web SDK 同步适配 401 退避",
          en: "Update iOS & Web SDK 401 retry handling",
        },
        checked: true,
      },
      {
        id: "c5",
        text: { zh: "压测 Redis 令牌族索引内存占用", en: "Benchmark Redis family index footprint" },
        checked: false,
      },
    ],
    comments: [
      {
        id: "cm2",
        author: "Maya Chen",
        time: "14:32",
        body: {
          zh: "已确认重放告警弹窗文案，建议同时展示设备地区与最近活跃 IP。",
          en: "Confirmed the session-revoked alert copy; let's display region and last seen IP too.",
        },
        resolved: true,
      },
    ],
  },
  {
    id: "rfc15",
    group: "rfc",
    key: "RFC-15",
    title: {
      zh: "Webhook 指数退避与死信重放队列",
      en: "Webhook Exponential Backoff & DLQ Replay",
    },
    author: "Maya Chen",
    updated: "2026-10-21",
    linkedEpic: "AUTO-409",
    status: "moved",
    bannerTone: "warning",
    bannerTitle: { zh: "向后兼容提醒", en: "Backwards Compatibility Note" },
    bannerBody: {
      zh: "所有出站 Webhook 将新增 X-RelaySprint-Delivery-ID 请求头，便于企业接收端实现幂等去重。",
      en: "All outbound webhooks will include X-RelaySprint-Delivery-ID so enterprise consumers can deduplicate retried deliveries idempotently.",
    },
    sections: [
      {
        heading: { zh: "1. 退避阶梯策略", en: "1. Backoff Schedule" },
        body: {
          zh: "连续失败按 30s → 2m → 10m → 1h → 6h 重试，超过 5 次后转入保留 14 天的死信队列，支持按时间范围批量重放。",
          en: "Failed deliveries retry at 30s, 2m, 10m, 1h, and 6h before entering a 14-day dead-letter queue with time-range bulk replay.",
        },
      },
    ],
    comparison: [
      {
        option: { zh: "固定间隔 1 分钟重试", en: "Fixed 1-Minute Retries" },
        latency: "60s",
        risk: { zh: "易引发下游雪崩", en: "Thundering herd on recovery" },
        verdict: "moved",
      },
      {
        option: { zh: "抖动指数退避 + DLQ (采纳)", en: "Jittered Backoff + DLQ (Selected)" },
        latency: "Adaptive",
        risk: { zh: "保护下游与可追溯", en: "Smooth recovery & replayable" },
        verdict: "success",
      },
    ],
    checklist: [
      {
        id: "c6",
        text: {
          zh: "公开 HMAC-SHA256 验签示例仓库",
          en: "Publish HMAC-SHA256 signature verification guide",
        },
        checked: true,
      },
    ],
    comments: [],
  },
  {
    id: "runbook04",
    group: "runbook",
    key: "OPS-04",
    title: {
      zh: "席位计费锁超时应急处置手册",
      en: "Seat-Billing Lock Timeout Incident Runbook",
    },
    author: "Sofia T.",
    updated: "2026-10-19",
    linkedEpic: "ENT-318",
    status: "success",
    bannerTone: "success",
    bannerTitle: { zh: "已验证演练手册", en: "Verified Incident Procedure" },
    bannerBody: {
      zh: "当账单队列 P95 超过 2,500ms 且出现 lock_timeout 错误时，按以下步骤隔离大租户批量扩容任务。",
      en: "Follow this sequence whenever billing queue P95 crosses 2,500ms with PostgreSQL lock_timeout errors during enterprise seat imports.",
    },
    sections: [
      {
        heading: { zh: "1. 快速定位阻塞事务", en: "1. Identify Blocking Transactions" },
        body: {
          zh: "在只读诊断面板检索超过 5 秒的 invoice_ledger 行锁持有者，优先将批量 CSV 任务切换至异步低优先级队列。",
          en: "Inspect active invoice_ledger locks exceeding 5s in diagnostics and shunt bulk CSV jobs to the async low-priority worker tier.",
        },
      },
    ],
    comparison: [
      {
        option: { zh: "直接重启计费 Worker", en: "Restart Billing Workers" },
        latency: "120s",
        risk: { zh: "可能触发重复扣款校验", en: "Triggers duplicate reconciliation" },
        verdict: "removed",
      },
      {
        option: { zh: "切换异步队列限流 (采纳)", en: "Throttle Async Queue (Selected)" },
        latency: "< 10s",
        risk: { zh: "零中断恢复", en: "Zero-downtime mitigation" },
        verdict: "success",
      },
    ],
    checklist: [
      {
        id: "c7",
        text: {
          zh: "确认财务对账任务零差异",
          en: "Confirm zero variance in ledger reconciliation",
        },
        checked: true,
      },
    ],
    comments: [],
  },
];

export default function AtlassianContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<PageId>("rfc12");
  const [approvedMap, setApprovedMap] = React.useState<Record<PageId, boolean>>({
    rfc12: false,
    rfc14: false,
    rfc15: false,
    runbook04: true,
  });
  const [watching, setWatching] = React.useState(true);
  const [starred, setStarred] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [checkState, setCheckState] = React.useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const doc of WIKI_DOCS) {
      for (const item of doc.checklist) map[item.id] = item.checked;
    }
    return map;
  });
  const [draft, setDraft] = React.useState("");
  const [extraComments, setExtraComments] = React.useState<
    Record<
      PageId,
      Array<{ id: string; author: string; time: string; body: string; resolved: boolean }>
    >
  >({
    rfc12: [],
    rfc14: [],
    rfc15: [],
    runbook04: [],
  });
  const [resolvedIds, setResolvedIds] = React.useState<Record<string, boolean>>({ cm2: true });

  const doc = WIKI_DOCS.find((d) => d.id === activeId) ?? WIKI_DOCS[0];
  const isApproved = approvedMap[doc.id];

  const allComments = [
    ...doc.comments.map((c) => ({
      id: c.id,
      author: c.author,
      time: c.time,
      body: c.body[locale],
      resolved: Boolean(resolvedIds[c.id]),
    })),
    ...extraComments[doc.id].map((c) => ({
      ...c,
      resolved: Boolean(resolvedIds[c.id]),
    })),
  ];

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const id = `new-${Date.now()}`;
    setExtraComments((prev) => ({
      ...prev,
      [doc.id]: [
        ...prev[doc.id],
        {
          id,
          author: "Yue Lin",
          time: isZh ? "刚刚" : "Just now",
          body: draft.trim(),
          resolved: false,
        },
      ],
    }));
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <AdsGlobalNav
        locale={locale}
        activeSection="wiki"
        onCreateClick={() => setActiveId("rfc14")}
        createLabel={isZh ? "新建页面" : "Create Page"}
      />

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Confluence Space Tree */}
        <AdsSurface elevation="default" className="min-w-0 space-y-3 p-3.5 lg:col-span-4">
          <div className="flex items-center gap-2 border-b border-[var(--ads-border)] pb-2.5">
            <span
              style={{
                backgroundColor: "var(--ads-blue)",
                color: "var(--ads-ink-on-blue)",
                borderRadius: "var(--ads-radius-sm)",
              }}
              className="inline-flex h-7 w-7 items-center justify-center"
            >
              <AdsIcon icon={BookOpen} size="sm" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold">
                {isZh ? "工程架构知识库" : "Engineering Wiki Space"}
              </div>
              <div style={{ color: "var(--ads-ink-muted)" }} className="text-[10px]">
                SPACE · CORE-ARCH
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <div
                style={{ color: "var(--ads-ink-muted)" }}
                className="flex items-center gap-1.5 px-1.5 text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                <AdsIcon icon={FolderOpen} size="xs" />
                <span>{isZh ? "架构提案 (RFC)" : "ARCHITECTURE RFCS"}</span>
              </div>
              {WIKI_DOCS.filter((d) => d.group === "rfc").map((page) => {
                const active = page.id === doc.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => setActiveId(page.id)}
                    style={{
                      backgroundColor: active ? "var(--ads-blue-soft)" : "transparent",
                      color: active ? "var(--ads-blue-ink)" : "var(--ads-ink-secondary)",
                      borderRadius: "var(--ads-radius-xs)",
                    }}
                    className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs font-semibold hover:bg-[var(--ads-bg-hover)]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <AdsIcon icon={FileText} size="xs" />
                      <span className="truncate">
                        {page.key} · {page.title[locale]}
                      </span>
                    </span>
                    {approvedMap[page.id] ? <AdsLozenge appearance="success">OK</AdsLozenge> : null}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1 border-t border-[var(--ads-border)] pt-2.5">
              <div
                style={{ color: "var(--ads-ink-muted)" }}
                className="flex items-center gap-1.5 px-1.5 text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                <AdsIcon icon={FolderOpen} size="xs" />
                <span>{isZh ? "运维演练手册" : "SRE RUNBOOKS"}</span>
              </div>
              {WIKI_DOCS.filter((d) => d.group === "runbook").map((page) => {
                const active = page.id === doc.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => setActiveId(page.id)}
                    style={{
                      backgroundColor: active ? "var(--ads-blue-soft)" : "transparent",
                      color: active ? "var(--ads-blue-ink)" : "var(--ads-ink-secondary)",
                      borderRadius: "var(--ads-radius-xs)",
                    }}
                    className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-semibold hover:bg-[var(--ads-bg-hover)]"
                  >
                    <AdsIcon icon={FileText} size="xs" />
                    <span className="truncate">
                      {page.key} · {page.title[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </AdsSurface>

        {/* Right Structured RFC Document & Comments */}
        <AdsSurface elevation="default" className="min-w-0 space-y-5 p-5 lg:col-span-8">
          {/* Page Breadcrumb & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div
              style={{ color: "var(--ads-ink-muted)" }}
              className="flex items-center gap-1 font-medium"
            >
              <span>CORE-ARCH</span>
              <AdsIcon icon={ChevronRight} size="xs" />
              <span>{doc.group === "rfc" ? "RFCs" : "Runbooks"}</span>
              <AdsIcon icon={ChevronRight} size="xs" />
              <span style={{ fontFamily: "var(--ads-font-mono)" }}>{doc.key}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <AdsButton
                variant={watching ? "default" : "subtle"}
                size="sm"
                onClick={() => setWatching((v) => !v)}
              >
                <AdsIcon icon={Eye} size="xs" />
                <span>{watching ? (isZh ? "已关注" : "Watching") : isZh ? "关注" : "Watch"}</span>
              </AdsButton>
              <AdsButton
                variant={starred ? "default" : "subtle"}
                size="sm"
                onClick={() => setStarred((v) => !v)}
              >
                <AdsIcon icon={Star} size="xs" />
              </AdsButton>
              <AdsButton
                variant="subtle"
                size="sm"
                onClick={() => {
                  setCopiedLink(true);
                  window.setTimeout(() => setCopiedLink(false), 1600);
                }}
              >
                <AdsIcon icon={Link2} size="xs" />
                <span>
                  {copiedLink ? (isZh ? "已复制" : "Copied") : isZh ? "复制链接" : "Share"}
                </span>
              </AdsButton>
            </div>
          </div>

          {/* Document Title & Approval Bar */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--ads-border)] pb-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <AdsLozenge appearance={isApproved ? "success" : doc.status} isBold>
                  {isApproved
                    ? isZh
                      ? "已签核 APPROVED"
                      : "APPROVED"
                    : isZh
                      ? "评审中 IN REVIEW"
                      : "IN REVIEW"}
                </AdsLozenge>
                <AdsLozenge appearance="new">{doc.key}</AdsLozenge>
                <AdsLozenge appearance="default">{doc.linkedEpic}</AdsLozenge>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.02em]">{doc.title[locale]}</h1>
            </div>
            <AdsButton
              variant={isApproved ? "default" : "primary"}
              size="sm"
              onClick={() => setApprovedMap((prev) => ({ ...prev, [doc.id]: !prev[doc.id] }))}
            >
              <AdsIcon icon={CheckCircle2} size="xs" />
              <span>
                {isApproved
                  ? isZh
                    ? "撤销签核"
                    : "Revoke Approval"
                  : isZh
                    ? "批准提案"
                    : "Approve Page"}
              </span>
            </AdsButton>
          </div>

          {/* Confluence Page Properties Metadata Grid */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { k: isZh ? "提案负责人" : "Owner", v: doc.author },
              { k: isZh ? "最近更新" : "Last Updated", v: doc.updated },
              { k: isZh ? "关联史诗" : "Linked Epic", v: doc.linkedEpic },
            ].map((meta) => (
              <AdsSurface key={meta.k} elevation="sunken" className="px-3 py-2">
                <div style={{ color: "var(--ads-ink-muted)" }} className="text-[10px] font-bold">
                  {meta.k}
                </div>
                <div
                  style={{ fontFamily: "var(--ads-font-mono)" }}
                  className="mt-0.5 text-xs font-bold"
                >
                  {meta.v}
                </div>
              </AdsSurface>
            ))}
          </div>

          <AdsBanner tone={doc.bannerTone} title={doc.bannerTitle[locale]}>
            {doc.bannerBody[locale]}
          </AdsBanner>

          {/* Dynamic Document Sections */}
          <div className="space-y-4">
            {doc.sections.map((sec) => (
              <div key={sec.heading.en} className="space-y-1.5">
                <h2 className="text-sm font-bold">{sec.heading[locale]}</h2>
                <p style={{ color: "var(--ads-ink-secondary)" }} className="text-xs leading-[1.68]">
                  {sec.body[locale]}
                </p>
              </div>
            ))}
          </div>

          {/* Trade-Off Comparison Table */}
          <div className="overflow-x-auto">
            <table className="ads-tabular w-full min-w-[380px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ads-bg-sunken)",
                    color: "var(--ads-ink-secondary)",
                  }}
                >
                  <th className="px-3 py-2 font-bold">{isZh ? "备选方案" : "Option"}</th>
                  <th className="px-3 py-2 font-bold">{isZh ? "切流/处理延迟" : "Latency"}</th>
                  <th className="px-3 py-2 font-bold">{isZh ? "主要权衡" : "Trade-off"}</th>
                  <th className="px-3 py-2 font-bold">{isZh ? "结论" : "Decision"}</th>
                </tr>
              </thead>
              <tbody>
                {doc.comparison.map((row) => (
                  <tr key={row.option.en} className="border-t border-[var(--ads-border)]">
                    <td className="px-3 py-2 font-semibold">{row.option[locale]}</td>
                    <td
                      style={{ fontFamily: "var(--ads-font-mono)" }}
                      className="px-3 py-2 text-[11px]"
                    >
                      {row.latency}
                    </td>
                    <td style={{ color: "var(--ads-ink-secondary)" }} className="px-3 py-2">
                      {row.risk[locale]}
                    </td>
                    <td className="px-3 py-2">
                      <AdsLozenge appearance={row.verdict}>
                        {row.verdict === "success"
                          ? isZh
                            ? "采纳"
                            : "ADOPT"
                          : row.verdict === "moved"
                            ? isZh
                              ? "待定"
                              : "DEFER"
                            : isZh
                              ? "否决"
                              : "REJECT"}
                      </AdsLozenge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Sign-Off Checklist */}
          <div className="space-y-2 border-t border-[var(--ads-border)] pt-4">
            <div className="text-xs font-bold">
              {isZh ? "上线前评审检查清单" : "Pre-Ship Sign-Off Checklist"}
            </div>
            <div className="space-y-1.5">
              {doc.checklist.map((item) => {
                const checked = Boolean(checkState[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setCheckState((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    style={{
                      backgroundColor: "var(--ads-bg-sunken)",
                      borderRadius: "var(--ads-radius-xs)",
                    }}
                    className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-xs"
                  >
                    <span
                      style={{
                        backgroundColor: checked ? "var(--ads-blue)" : "var(--ads-bg)",
                        border: checked
                          ? "1.5px solid var(--ads-blue)"
                          : "1.5px solid var(--ads-border-strong)",
                        color: "var(--ads-ink-on-blue)",
                        borderRadius: "var(--ads-radius-xs)",
                      }}
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[10px] font-bold"
                    >
                      {checked ? "✓" : ""}
                    </span>
                    <span
                      style={{
                        color: checked ? "var(--ads-ink-muted)" : "var(--ads-ink)",
                        textDecoration: checked ? "line-through" : "none",
                      }}
                    >
                      {item.text[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inline Comment Thread */}
          <div className="space-y-3 border-t border-[var(--ads-border)] pt-4">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <AdsIcon icon={MessageSquare} size="xs" />
              <span>
                {isZh
                  ? `评审讨论 (${allComments.length})`
                  : `Inline Review Comments (${allComments.length})`}
              </span>
            </div>

            {allComments.length > 0 ? (
              <div className="space-y-2">
                {allComments.map((c) => (
                  <AdsSurface key={c.id} elevation="sunken" className="space-y-1.5 p-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{c.author}</span>
                        <span
                          style={{
                            fontFamily: "var(--ads-font-mono)",
                            color: "var(--ads-ink-muted)",
                          }}
                        >
                          {c.time}
                        </span>
                        {c.resolved ? (
                          <AdsLozenge appearance="success">
                            {isZh ? "已解决" : "RESOLVED"}
                          </AdsLozenge>
                        ) : null}
                      </div>
                      <AdsButton
                        variant="subtle"
                        size="sm"
                        onClick={() => setResolvedIds((prev) => ({ ...prev, [c.id]: !prev[c.id] }))}
                      >
                        {c.resolved
                          ? isZh
                            ? "重新打开"
                            : "Reopen"
                          : isZh
                            ? "标记已解决"
                            : "Resolve"}
                      </AdsButton>
                    </div>
                    <p
                      style={{ color: "var(--ads-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {c.body}
                    </p>
                  </AdsSurface>
                ))}
              </div>
            ) : null}

            <form onSubmit={handleComment} className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--ads-bg)",
                  border: "1.5px solid var(--ads-border-strong)",
                  borderRadius: "var(--ads-radius-sm)",
                }}
                className="ads-input-shell min-w-0 flex-1 px-2.5 py-1.5"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={isZh ? "发表 RFC 评审意见…" : "Add an RFC review comment…"}
                  style={{ color: "var(--ads-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <AdsButton type="submit" variant="primary" size="md">
                <AdsIcon icon={Send} size="xs" />
                <span>{isZh ? "发布评论" : "Comment"}</span>
              </AdsButton>
            </form>
          </div>
        </AdsSurface>
      </div>
    </div>
  );
}
