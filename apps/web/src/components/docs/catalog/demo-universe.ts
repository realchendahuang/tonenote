import type { Locale } from "@tonenote/core";
import { resolveLocaleCopy } from "@/lib/i18n";

/**
 * Shared fictional product universe (`Alder Grid` / `桤木电网`) for Tone UI documentation demos.
 *
 * Replaces self-referential library copy, contradictory version/item counts, repeated magic deltas
 * (`+14.2%`, `+12.4%`), and placeholder timestamps (`2h ago`) with one coherent, domain-authentic
 * clean-energy telemetry & microgrid operations dataset.
 */
export const ALDER_BRAND = {
  en: "Alder Grid",
  zh: "桤木电网",
  studioEn: "Alder Grid Ops",
  studioZh: "桤木电网调度台",
  domain: "aldergrid.org",
  subdomain: "qinghai-b3",
  handle: "@aldergrid/ops",
  apiOrigin: "https://api.aldergrid.org",
  releaseVersion: "3.4.2",
  commitHash: "7d3c9b4",
  region: "cn-northwest-1",
  runtimeZh: "边缘遥测网关 (Go 1.24)",
  runtimeEn: "Edge Telemetry Gateway (Go 1.24)",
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
    email: "zhiyao@aldergrid.org",
    roleZh: "并网调度架构师",
    roleEn: "Grid Dispatch Architect",
    status: "online",
  },
  {
    id: "linqi",
    zh: "林栖",
    en: "Lin Qi",
    email: "linqi@aldergrid.org",
    roleZh: "遥测数据工程",
    roleEn: "Telemetry Data Eng",
    status: "busy",
  },
  {
    id: "mina",
    zh: "朴美娜",
    en: "Mina Park",
    email: "mina@aldergrid.org",
    roleZh: "逆变器固件安全",
    roleEn: "Inverter Firmware Security",
    status: "away",
  },
  {
    id: "alexandrina",
    zh: "亚历山德拉·科瓦尔斯卡",
    en: "Alexandrina Kowalski",
    email: "a.kowalski@aldergrid.org",
    roleZh: "欧洲微电网审计顾问",
    roleEn: "EU Microgrid Audit Advisor",
    status: "online",
  },
  {
    id: "chenyan",
    zh: "陈砚",
    en: "Chen Yan",
    email: "yan@aldergrid.org",
    roleZh: "能源年报主笔",
    roleEn: "Energy Report Editor",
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
    code: "qinghai-b3",
    nameZh: "青藏格尔木 B3 储能阵列",
    nameEn: "Golmud B3 Storage Array",
    region: "cn-northwest-1",
    firmware: "3.4.2",
    uptime: "98.47%",
    p95Ms: 37,
    outputMw: "48.6 MW",
    status: "online",
  },
  {
    id: "2",
    code: "hokkaido-e09",
    nameZh: "北海道东岸 09 风场",
    nameEn: "Hokkaido East 09 Wind",
    region: "jp-north-2",
    firmware: "3.4.2",
    uptime: "99.12%",
    p95Ms: 29,
    outputMw: "62.4 MW",
    status: "online",
  },
  {
    id: "3",
    code: "rotterdam-p4",
    nameZh: "鹿特丹港区微网",
    nameEn: "Rotterdam Port Microgrid",
    region: "eu-west-3",
    firmware: "3.5.0-rc2",
    uptime: "96.84%",
    p95Ms: 84,
    outputMw: "21.8 MW",
    status: "degraded",
  },
  {
    id: "4",
    code: "zhangbei-pv14",
    nameZh: "张北张家口 14 光伏",
    nameEn: "Zhangbei 14 Solar Farm",
    region: "cn-north-1",
    firmware: "3.4.1",
    uptime: "99.38%",
    p95Ms: 23,
    outputMw: "74.2 MW",
    status: "online",
  },
  {
    id: "5",
    code: "malmo-s02",
    nameZh: "马尔默南岸调频站",
    nameEn: "Malmo South Frequency Hub",
    region: "eu-north-1",
    firmware: "3.4.2",
    uptime: "98.91%",
    p95Ms: 31,
    outputMw: "33.9 MW",
    status: "online",
  },
] as const;

export const ALDER_ENDPOINTS = [
  { ep: "/v1/sites/qinghai-b3/telemetry", method: "GET", status: "200", p95: "37 ms" },
  { ep: "/v1/dispatch/schedules", method: "POST", status: "200", p95: "24 ms" },
  { ep: "/v1/inverters/health", method: "GET", status: "200", p95: "19 ms" },
  { ep: "/v1/tariffs/east-china", method: "GET", status: "200", p95: "14 ms" },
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
    code: "AG-214",
    titleZh: "校准格尔木 B3 低温充电倍率阈值",
    titleEn: "Calibrate Golmud B3 sub-zero charge C-rate",
    ownerId: "zhiyao",
    status: "review",
    summaryZh:
      "在 -12°C 以下将磷酸铁锂储能阵列最大充电倍率从 0.65C 收紧至 0.42C，并同步下发至 36 台 PCS 控制器。",
    summaryEn:
      "Throttle LFP storage charge rate from 0.65C to 0.42C below -12°C across all 36 PCS controllers.",
    scope: "telemetry/charge-curve.ts",
    updatedZh: ALDER_TIMESTAMPS.todayMorning.zh,
    updatedEn: ALDER_TIMESTAMPS.todayMorning.en,
  },
  {
    id: "t-2",
    code: "AG-219",
    titleZh: "补充逆变器离线 90 秒二次确认防抖",
    titleEn: "Add 90s debounce before inverter offline alert",
    ownerId: "linqi",
    status: "open",
    summaryZh:
      "在戈壁卫星链路瞬断场景下先等待 90 秒心跳二次探针，再触发并网调度告警工单，减少误报。",
    summaryEn:
      "Require a 90-second secondary heartbeat probe before raising dispatch alerts during satellite link blips.",
    scope: "dispatch/health-probe.ts",
    updatedZh: ALDER_TIMESTAMPS.yesterday.zh,
    updatedEn: ALDER_TIMESTAMPS.yesterday.en,
  },
  {
    id: "t-3",
    code: "AG-223",
    titleZh: "核对鹿特丹港区微网峰谷电价切换日志",
    titleEn: "Audit Rotterdam microgrid tariff switch logs",
    ownerId: "alexandrina",
    status: "done",
    summaryZh:
      "已完成欧盟冬令时切换期间 15 分钟电价结算窗核对，3 笔边际差额已自动回填至月度对账单。",
    summaryEn:
      "Verified 15-minute tariff windows across the EU DST transition and reconciled 3 marginal settlement diffs.",
    scope: "billing/tariff-rules.ts",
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
    zh: "2026 Q3 华东微电网峰谷调频季报",
    en: "2026 Q3 East China Microgrid Tariff Report",
    url: "https://aldergrid.org/reports/2026-q3-tariff",
    metaZh: "季度研报 · PDF / MD",
    metaEn: "Quarterly Report · PDF / MD",
  },
  telemetrySpec: {
    zh: "边缘逆变器遥测接入协议（Modbus / MQTT）",
    en: "Inverter Telemetry Ingest Spec (Modbus / MQTT)",
    url: "https://aldergrid.org/docs/telemetry-ingest",
    metaZh: "148 座场站 · v3.4",
    metaEn: "148 stations · v3.4",
  },
} as const;
