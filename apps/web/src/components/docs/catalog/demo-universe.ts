import type { Locale } from "@tonenote/core";
import { resolveLocaleCopy } from "@/lib/i18n";

/**
 * Shared product universe (`ToneNote` / `tonenote.app`) for Tone UI documentation demos.
 *
 * Replaces self-referential library copy, contradictory version/item counts, repeated magic deltas
 * (`+14.2%`, `+12.4%`), and placeholder timestamps (`2h ago`) with one coherent, instantly
 * understandable collaborative docs & notes workspace dataset.
 */
export const ALDER_BRAND = {
  en: "ToneNote",
  zh: "ToneNote",
  studioEn: "ToneNote Docs",
  studioZh: "ToneNote 文档台",
  domain: "tonenote.app",
  subdomain: "handbook",
  handle: "@tonenote/docs",
  apiOrigin: "https://api.tonenote.app",
  releaseVersion: "3.4.2",
  commitHash: "7d3c9b4",
  region: "cn-east-1",
  runtimeZh: "文档同步服务 (Go 1.24)",
  runtimeEn: "Doc Sync Service (Go 1.24)",
} as const;

export interface AlderMember {
  readonly id: "zhiyao" | "linqi" | "mina" | "alexandrina" | "chenyan";
  readonly zh: string;
  readonly en: string;
  readonly email: string;
  readonly roleZh: string;
  readonly roleEn: string;
  readonly status: "online" | "busy" | "away" | "offline";
}

export const ALDER_MEMBERS: readonly AlderMember[] = [
  {
    id: "zhiyao",
    zh: "沈知遥",
    en: "Shen Zhiyao",
    email: "zhiyao@tonenote.app",
    roleZh: "产品负责人",
    roleEn: "Product Lead",
    status: "online",
  },
  {
    id: "linqi",
    zh: "林栖",
    en: "Lin Qi",
    email: "linqi@tonenote.app",
    roleZh: "前端与体验工程",
    roleEn: "Frontend Engineering",
    status: "busy",
  },
  {
    id: "mina",
    zh: "朴美娜",
    en: "Mina Park",
    email: "mina@tonenote.app",
    roleZh: "同步安全工程",
    roleEn: "Sync Security",
    status: "away",
  },
  {
    id: "alexandrina",
    zh: "亚历山德拉·科瓦尔斯卡",
    en: "Alexandrina Kowalski",
    email: "a.kowalski@tonenote.app",
    roleZh: "国际文档审校顾问",
    roleEn: "Global Docs Reviewer",
    status: "online",
  },
  {
    id: "chenyan",
    zh: "陈砚",
    en: "Chen Yan",
    email: "yan@tonenote.app",
    roleZh: "文档主笔",
    roleEn: "Lead Technical Writer",
    status: "online",
  },
] as const;

export function alderMemberName(id: AlderMember["id"], locale: Locale): string {
  const found = ALDER_MEMBERS.find((m) => m.id === id) ?? ALDER_MEMBERS[0];
  return resolveLocaleCopy(locale, "components-meta", found.zh, found.en);
}

export interface AlderSiteRow {
  readonly id: string;
  readonly code: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly region: string;
  readonly firmware: string;
  readonly uptime: string;
  readonly p95Ms: number;
  readonly outputMw: string;
  readonly status: "online" | "degraded";
}

export const ALDER_SITES: readonly AlderSiteRow[] = [
  {
    id: "1",
    code: "handbook-v3",
    nameZh: "产品设计规范手册",
    nameEn: "Design Handbook v3",
    region: "cn-east-1",
    firmware: "3.4.2",
    uptime: "99.47%",
    p95Ms: 37,
    outputMw: "1,284 字",
    status: "online",
  },
  {
    id: "2",
    code: "release-notes",
    nameZh: "Q4 版本发布说明",
    nameEn: "Q4 Release Notes",
    region: "jp-east-1",
    firmware: "3.4.2",
    uptime: "99.12%",
    p95Ms: 29,
    outputMw: "962 字",
    status: "online",
  },
  {
    id: "3",
    code: "mobile-draft",
    nameZh: "移动端输入适配方案",
    nameEn: "Mobile Input Spec",
    region: "eu-west-3",
    firmware: "3.5.0-rc2",
    uptime: "96.84%",
    p95Ms: 84,
    outputMw: "2,180 字",
    status: "degraded",
  },
  {
    id: "4",
    code: "onboarding",
    nameZh: "新成员入职指南",
    nameEn: "Onboarding Guide",
    region: "cn-north-1",
    firmware: "3.4.1",
    uptime: "99.38%",
    p95Ms: 23,
    outputMw: "1,742 字",
    status: "online",
  },
  {
    id: "5",
    code: "api-reference",
    nameZh: "开放接口文档索引",
    nameEn: "Public API Index",
    region: "eu-north-1",
    firmware: "3.4.2",
    uptime: "98.91%",
    p95Ms: 31,
    outputMw: "3,390 字",
    status: "online",
  },
] as const;

export const ALDER_ENDPOINTS = [
  { ep: "/v1/docs/handbook-v3/revisions", method: "GET", status: "200", p95: "37 ms" },
  { ep: "/v1/docs/publish", method: "POST", status: "200", p95: "24 ms" },
  { ep: "/v1/search/index", method: "GET", status: "200", p95: "19 ms" },
  { ep: "/v1/teams/billing", method: "GET", status: "200", p95: "14 ms" },
] as const;

export const ALDER_METRICS = {
  onlineInverters: 1482,
  onlineInvertersDelta: "+1.83%",
  yesterdayMwh: 418.6,
  yesterdayMwhLabel: "418.6 MWh",
  yesterdayMwhDelta: "+6.42%",
  monthMwhLabel: "1,742 MWh",
  monthMwhDelta: "+9.14%",
  arbitrageNetUsd: 48390,
  arbitrageDeltaNum: 3.17,
  arbitrageDeltaLabel: "+3.17%",
  telemetryP95Ms: 37,
  telemetryP95Delta: "-4.6%",
  fleetTotalStations: 148,
  fleetSyncBatch: 46,
} as const;

export const ALDER_TIMESTAMPS = {
  justNow: { zh: "刚刚", en: "Just now" },
  todayMorning: { zh: "今天 09:14", en: "Today 09:14" },
  todayMidday: { zh: "今天 11:38", en: "Today 11:38" },
  yesterday: { zh: "昨天 16:42", en: "Yesterday 16:42" },
  nov28: { zh: "11 月 28 日", en: "Nov 28" },
} as const;

export const ALDER_FLEET_COUNTS: Record<string, number> = {
  all: 148,
  storage: 46,
  wind: 38,
  solar: 64,
};

export interface AlderTicket {
  readonly id: string;
  readonly code: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly ownerId: AlderMember["id"];
  readonly status: "open" | "review" | "done";
  readonly summaryZh: string;
  readonly summaryEn: string;
  readonly scope: string;
  readonly updatedZh: string;
  readonly updatedEn: string;
}

export const ALDER_TICKETS: readonly AlderTicket[] = [
  {
    id: "t-1",
    code: "TN-214",
    titleZh: "优化移动端编辑器键盘弹出间距",
    titleEn: "Refine mobile editor keyboard inset",
    ownerId: "zhiyao",
    status: "review",
    summaryZh:
      "在 iOS 软键盘升起时自动将底部操作栏上移至 visualViewport 顶部，避免遮挡当前编辑行。",
    summaryEn:
      "Lift the bottom toolbar above visualViewport when the iOS keyboard opens so active lines stay visible.",
    scope: "editor/keyboard-inset.ts",
    updatedZh: ALDER_TIMESTAMPS.todayMorning.zh,
    updatedEn: ALDER_TIMESTAMPS.todayMorning.en,
  },
  {
    id: "t-2",
    code: "TN-219",
    titleZh: "补充离线编辑 90 秒二次重连防抖",
    titleEn: "Add 90s debounce before offline reconnect alert",
    ownerId: "linqi",
    status: "open",
    summaryZh: "在弱网切换场景下先等待 90 秒静默重连，再弹出顶部离线提醒条，减少打断写作的误报。",
    summaryEn:
      "Wait 90 seconds for silent reconnection during brief network drops before displaying the offline banner.",
    scope: "sync/reconnect-probe.ts",
    updatedZh: ALDER_TIMESTAMPS.yesterday.zh,
    updatedEn: ALDER_TIMESTAMPS.yesterday.en,
  },
  {
    id: "t-3",
    code: "TN-223",
    titleZh: "核对团队月度导出配额与账单明细",
    titleEn: "Audit team export quota and billing ledger",
    ownerId: "alexandrina",
    status: "done",
    summaryZh:
      "已完成上月 PDF 与 Markdown 批量导出次数核对，3 笔重复扣费记录已自动退回至团队账户余额。",
    summaryEn:
      "Verified last month's PDF and Markdown batch export counts and refunded 3 duplicate ledger entries.",
    scope: "billing/export-quota.ts",
    updatedZh: ALDER_TIMESTAMPS.nov28.zh,
    updatedEn: ALDER_TIMESTAMPS.nov28.en,
  },
] as const;

export const ALDER_AI_MODELS = [
  {
    value: "claude-sonnet-4.5",
    label: "Claude 4.5 Sonnet",
    groupZh: "旗舰模型",
    groupEn: "Flagship",
    provider: "Anthropic",
    contextWindow: "200K",
    badge: "Flagship",
  },
  {
    value: "gemini-2.5-pro",
    label: "Gemini 2.5 Pro",
    groupZh: "旗舰模型",
    groupEn: "Flagship",
    provider: "Google",
    contextWindow: "1M",
  },
  {
    value: "deepseek-v4.1-flash",
    label: "DeepSeek V4.1 Flash",
    groupZh: "高速轻量",
    groupEn: "Fast",
    provider: "DeepSeek",
    contextWindow: "128K",
    badge: "Fast",
  },
  {
    value: "gpt-5-mini",
    label: "GPT-5 mini",
    groupZh: "高速轻量",
    groupEn: "Fast",
    provider: "OpenAI",
    contextWindow: "256K",
  },
  {
    value: "o4-deep",
    label: "O4 Deep Research",
    groupZh: "深度思考",
    groupEn: "Reasoning",
    provider: "OpenAI",
    contextWindow: "256K",
    badge: "Deep",
  },
] as const;

export const ALDER_DOCS = {
  quarterlyReport: {
    zh: "2026 Q3 团队协作与发布季报",
    en: "2026 Q3 Team Release Report",
    url: "https://tonenote.app/reports/2026-q3-release",
    metaZh: "季度报告 · PDF / MD",
    metaEn: "Quarterly Report · PDF / MD",
  },
  telemetrySpec: {
    zh: "文档同步与冲突合并协议（REST / WebSocket）",
    en: "Doc Sync & Merge Spec (REST / WebSocket)",
    url: "https://tonenote.app/docs/sync-protocol",
    metaZh: "148 个工作区 · v3.4",
    metaEn: "148 workspaces · v3.4",
  },
} as const;
