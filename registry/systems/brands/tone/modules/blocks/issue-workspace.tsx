"use client";

import {
  AlertCircle,
  ArrowUp,
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  CircleDot,
  Eye,
  Filter,
  LayoutGrid,
  ListChecks,
  Plus,
  Search,
  SignalHigh,
  SignalLow,
  SignalMedium,
  SlidersHorizontal,
  Table2,
  X,
} from "lucide-react";
import * as React from "react";
import { ToneAvatar } from "../avatar";
import { toneCn } from "../cn";
import { ToneEmptyState } from "../empty-state";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  ToneActivityFeed,
  ToneKanbanBoard,
  ToneMasterDetail,
  ToneNotificationCenter,
  type ToneActivityFeedItem,
  type ToneKanbanCard,
  type ToneNotificationItem,
} from "../patterns";
import { isImeComposing, triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneButton } from "../ui/button";
import { ToneCheckbox } from "../ui/checkbox";
import { ToneDialog } from "../ui/dialog";
import { ToneFloatingBar } from "../ui/floating-bar";
import { ToneInput } from "../ui/input";
import { TonePopover } from "../ui/popover";
import { ToneSegmentedControl } from "../ui/segmented-control";
import { ToneSelect } from "../ui/select";
import { ToneTextarea } from "../ui/textarea";
import { ToneTransitionPanel } from "../ui/transition-panel";

/* --- 7. ToneIssueWorkspaceBlock (Linear-grade Issue Table / Kanban / Activity + Rich Inspector) --- */

export interface ToneIssueChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface ToneIssueActivityItem {
  id: string;
  actor: string;
  action: string;
  detail?: string;
  timestamp: string;
}

export interface ToneIssueItem extends Record<string, unknown> {
  id: string;
  code: string;
  title: string;
  status: "todo" | "in_progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  assignee: string;
  pillar: string;
  estimatePts: number;
  tags: string[];
  updatedAt: string;
  overdue?: boolean;
  dueLabel?: string;
  description?: string;
  checklist?: ToneIssueChecklistItem[];
  activity?: ToneIssueActivityItem[];
}

export interface ToneIssueWorkspaceBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Optional custom issue list overriding curated defaults */
  issues?: ReadonlyArray<ToneIssueItem>;
  defaultView?: "table" | "kanban" | "activity";
  locale?: ToneLocale;
  className?: string;
}

type IssueViewTab = "all" | "active" | "overdue";
type SortField = "code" | "title" | "status" | "priority" | "assignee" | "estimatePts";
type ColumnKey = "priority" | "status" | "assignee" | "estimatePts";

const STATUS_ORDER: Record<ToneIssueItem["status"], number> = {
  in_progress: 0,
  review: 1,
  todo: 2,
  done: 3,
};

const PRIORITY_ORDER: Record<ToneIssueItem["priority"], number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

const ESTIMATE_PRESETS = [1, 2, 3, 5, 8] as const;

function buildTeamMembers(isZh: boolean): string[] {
  return isZh
    ? ["沈清音", "林知夏", "陈屿", "周明远", "苏清禾", "陆沉"]
    : ["Alex Chen", "Maya Lin", "Kevin Chen", "Daniel Zhou", "Claire Su", "Marcus Lu"];
}

function buildDefaultIssues(isZh: boolean): ToneIssueItem[] {
  return [
    {
      id: "iss-1",
      code: "TN-401",
      title: isZh ? "边缘节点零停机灰度切换协议" : "Zero-downtime edge canary switchover",
      status: "in_progress",
      priority: "urgent",
      assignee: isZh ? "沈清音" : "Alex Chen",
      pillar: isZh ? "基础设施" : "Infra",
      estimatePts: 5,
      tags: isZh ? ["边缘网关", "可用性"] : ["Edge", "SLA"],
      updatedAt: isZh ? "8 分钟前" : "8m ago",
      overdue: true,
      dueLabel: isZh ? "已延期 1 天" : "1d overdue",
      description: isZh
        ? "HKG/SIN 边缘排空与双写探针，P99 ≤ 12 ms，15s 自动回切。"
        : "Drain & dual-route probes for HKG/SIN edge; P99 ≤ 12 ms, 15s rollback.",
      checklist: [
        {
          id: "c-401-1",
          label: isZh ? "优雅关闭探针" : "Graceful drain probe",
          done: true,
        },
        {
          id: "c-401-2",
          label: isZh ? "5%–50% 切换 P99 压测" : "5%–50% shift P99 benchmark",
          done: true,
        },
        {
          id: "c-401-3",
          label: isZh ? "自动回滚与告警演练" : "Auto-rollback & alert drill",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-401-1",
          actor: isZh ? "沈清音" : "Alex Chen",
          action: isZh ? "优先级 → 紧急" : "set priority to Urgent",
          detail: "hkg-01-canary",
          timestamp: isZh ? "8 分钟前" : "8m ago",
        },
        {
          id: "a-401-2",
          actor: isZh ? "陈屿" : "Kevin Chen",
          action: isZh ? "提交排空压测" : "attached drain benchmark",
          detail: "P99 84 ms",
          timestamp: isZh ? "42 分钟前" : "42m ago",
        },
        {
          id: "a-401-3",
          actor: isZh ? "林知夏" : "Maya Lin",
          action: isZh ? "关联发布清单" : "linked release checklist",
          timestamp: isZh ? "3 小时前" : "3h ago",
        },
      ],
    },
    {
      id: "iss-2",
      code: "TN-402",
      title: isZh ? "产物画布分屏版本对比视图" : "Artifact canvas split version diff",
      status: "review",
      priority: "high",
      assignee: isZh ? "林知夏" : "Maya Lin",
      pillar: isZh ? "智能画布" : "Studio",
      estimatePts: 3,
      tags: isZh ? ["画布", "差异对比"] : ["Canvas", "Diff"],
      updatedAt: isZh ? "26 分钟前" : "26m ago",
      dueLabel: isZh ? "明天" : "Tomorrow",
      description: isZh
        ? "产物画布三视图切换并保持滚动锚点同步。"
        : "Unified preview, source, and diff tabs with synced scroll anchors.",
      checklist: [
        {
          id: "c-402-1",
          label: isZh ? "统一三视图顶栏高度" : "Align tab header height",
          done: true,
        },
        {
          id: "c-402-2",
          label: isZh ? "双向滚动锚点同步" : "Dual-pane scroll sync",
          done: true,
        },
        {
          id: "c-402-3",
          label: isZh ? "暗色对比度回归" : "Dark-mode contrast check",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-402-1",
          actor: isZh ? "林知夏" : "Maya Lin",
          action: isZh ? "状态 → 评审中" : "moved to In Review",
          detail: "8f4c12a",
          timestamp: isZh ? "26 分钟前" : "26m ago",
        },
        {
          id: "a-402-2",
          actor: isZh ? "周明远" : "Daniel Zhou",
          action: isZh ? "通过键盘焦点核验" : "approved focus check",
          timestamp: isZh ? "1 小时前" : "1h ago",
        },
      ],
    },
    {
      id: "iss-3",
      code: "TN-403",
      title: isZh ? "多租户连接池读路径隔离改造" : "Isolate read pool per tenant shard",
      status: "in_progress",
      priority: "urgent",
      assignee: isZh ? "陈屿" : "Kevin Chen",
      pillar: isZh ? "存储引擎" : "Storage",
      estimatePts: 5,
      tags: isZh ? ["连接池", "稳定性"] : ["Pool", "Reliability"],
      updatedAt: isZh ? "42 分钟前" : "42m ago",
      overdue: true,
      dueLabel: isZh ? "已延期 2 天" : "2d overdue",
      description: isZh
        ? "拆分只读分片连接池，隔离重查询尾延迟影响。"
        : "Isolate read shard pools so heavy queries never starve tenants.",
      checklist: [
        {
          id: "c-403-1",
          label: isZh ? "单租户连接上限与超时" : "Per-tenant cap & timeout",
          done: true,
        },
        {
          id: "c-403-2",
          label: isZh ? "只读副本分流灰度" : "Read-replica routing flag",
          done: false,
        },
        {
          id: "c-403-3",
          label: isZh ? "慢查询熔断指标" : "Circuit-breaker metrics",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-403-1",
          actor: isZh ? "陈屿" : "Kevin Chen",
          action: isZh ? "更新分片池配置" : "updated shard pool config",
          detail: "pool_cap=32",
          timestamp: isZh ? "42 分钟前" : "42m ago",
        },
        {
          id: "a-403-2",
          actor: isZh ? "沈清音" : "Alex Chen",
          action: isZh ? "标记为阻断项" : "flagged as blocker",
          timestamp: isZh ? "4 小时前" : "4h ago",
        },
      ],
    },
    {
      id: "iss-4",
      code: "TN-404",
      title: isZh ? "固定列滚动阴影与悬停透色修复" : "Fix pinned column hover bleed on scroll",
      status: "done",
      priority: "medium",
      assignee: isZh ? "周明远" : "Daniel Zhou",
      pillar: isZh ? "核心组件" : "Core UI",
      estimatePts: 2,
      tags: isZh ? ["数据表", "缺陷修复"] : ["Table", "Bugfix"],
      updatedAt: isZh ? "2 小时前" : "2h ago",
      dueLabel: isZh ? "已完成" : "Completed",
      description: isZh
        ? "修复横向滚动时固定列悬停与选中态叠色。"
        : "Fix sticky column background bleed on horizontal scroll.",
      checklist: [
        {
          id: "c-404-1",
          label: isZh ? "固定列不透明底色层" : "Opaque pinned backing",
          done: true,
        },
        {
          id: "c-404-2",
          label: isZh ? "2,000 行滚动回归" : "2k-row scroll check",
          done: true,
        },
      ],
      activity: [
        {
          id: "a-404-1",
          actor: isZh ? "周明远" : "Daniel Zhou",
          action: isZh ? "验证通过并关闭" : "verified & closed",
          detail: "26/26 passed",
          timestamp: isZh ? "2 小时前" : "2h ago",
        },
      ],
    },
    {
      id: "iss-5",
      code: "TN-405",
      title: isZh ? "权限矩阵继承锁与批量保存条" : "RBAC matrix inherited locks & save bar",
      status: "review",
      priority: "high",
      assignee: isZh ? "林知夏" : "Maya Lin",
      pillar: isZh ? "安全权限" : "Security",
      estimatePts: 5,
      tags: isZh ? ["权限", "审计"] : ["RBAC", "Audit"],
      updatedAt: isZh ? "3 小时前" : "3h ago",
      dueLabel: isZh ? "周五" : "Fri",
      description: isZh
        ? "区分继承与覆盖权限，未保存变更提供浮动保存条。"
        : "Differentiate inherited vs. local overrides with floating save bar.",
      checklist: [
        {
          id: "c-405-1",
          label: isZh ? "继承锁来源提示" : "Inherited lock tooltip",
          done: true,
        },
        {
          id: "c-405-2",
          label: isZh ? "未保存离开拦截" : "Unsaved diff guard",
          done: true,
        },
        {
          id: "c-405-3",
          label: isZh ? "变更审计日志" : "Audit log emission",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-405-1",
          actor: isZh ? "林知夏" : "Maya Lin",
          action: isZh ? "请求安全评审" : "requested security review",
          timestamp: isZh ? "3 小时前" : "3h ago",
        },
        {
          id: "a-405-2",
          actor: isZh ? "陆沉" : "Marcus Lu",
          action: isZh ? "核对默认策略" : "checked default policy",
          timestamp: isZh ? "昨天" : "Yesterday",
        },
      ],
    },
    {
      id: "iss-6",
      code: "TN-406",
      title: isZh ? "桌面端原生标题栏拖拽区对齐" : "Align native desktop titlebar drag insets",
      status: "in_progress",
      priority: "medium",
      assignee: isZh ? "苏清禾" : "Claire Su",
      pillar: isZh ? "客户端" : "Desktop",
      estimatePts: 3,
      tags: isZh ? ["桌面端", "交互"] : ["Desktop", "Polish"],
      updatedAt: isZh ? "4 小时前" : "4h ago",
      dueLabel: isZh ? "下周一" : "Next Mon",
      description: isZh
        ? "校准 macOS / Windows 标题栏安全区与拖拽热区。"
        : "Calibrate macOS/Windows titlebar safe insets and drag regions.",
      checklist: [
        {
          id: "c-406-1",
          label: isZh ? "macOS 交通灯边距" : "macOS traffic-light inset",
          done: true,
        },
        {
          id: "c-406-2",
          label: isZh ? "125%/150% DPI 热区验证" : "125%/150% DPI hit targets",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-406-1",
          actor: isZh ? "苏清禾" : "Claire Su",
          action: isZh ? "更新标题栏间距" : "adjusted inset tokens",
          timestamp: isZh ? "4 小时前" : "4h ago",
        },
      ],
    },
    {
      id: "iss-7",
      code: "TN-407",
      title: isZh ? "审计日志导出流式分页优化" : "Stream audit log export pagination",
      status: "todo",
      priority: "high",
      assignee: isZh ? "陆沉" : "Marcus Lu",
      pillar: isZh ? "合规审计" : "Compliance",
      estimatePts: 3,
      tags: isZh ? ["导出", "性能"] : ["Export", "Perf"],
      updatedAt: isZh ? "昨天" : "Yesterday",
      dueLabel: isZh ? "下周二" : "Next Tue",
      description: isZh
        ? "10 万+ 审计日志改为游标流式导出并反馈进度。"
        : "Keyset cursor streaming for 100k+ audit log exports.",
      checklist: [
        {
          id: "c-407-1",
          label: isZh ? "时间戳 + 主键游标" : "Keyset cursor pagination",
          done: false,
        },
        {
          id: "c-407-2",
          label: isZh ? "单区导出并发上限" : "Per-workspace worker cap",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-407-1",
          actor: isZh ? "陆沉" : "Marcus Lu",
          action: isZh ? "确认流式接口契约" : "finalized API contract",
          timestamp: isZh ? "昨天" : "Yesterday",
        },
      ],
    },
    {
      id: "iss-8",
      code: "TN-408",
      title: isZh ? "命令面板中文拼音首字母检索" : "Add fuzzy alias matching to command bar",
      status: "in_progress",
      priority: "medium",
      assignee: isZh ? "周明远" : "Daniel Zhou",
      pillar: isZh ? "核心组件" : "Core UI",
      estimatePts: 2,
      tags: isZh ? ["命令面板", "检索"] : ["Command", "Search"],
      updatedAt: isZh ? "昨天" : "Yesterday",
      dueLabel: isZh ? "下周三" : "Next Wed",
      description: isZh
        ? "命令面板支持拼音首字母与别名索引，匹配 < 10 ms。"
        : "Fuzzy alias matching in command bar under 10 ms.",
      checklist: [
        {
          id: "c-408-1",
          label: isZh ? "静态别名词表" : "Alias dictionary",
          done: true,
        },
        {
          id: "c-408-2",
          label: isZh ? "IME 合成态拦截" : "IME composition guard",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-408-1",
          actor: isZh ? "周明远" : "Daniel Zhou",
          action: isZh ? "开始实现匹配器" : "started alias matcher",
          timestamp: isZh ? "昨天" : "Yesterday",
        },
      ],
    },
    {
      id: "iss-9",
      code: "TN-409",
      title: isZh ? "回调密钥双窗平滑轮换验证" : "Dual-window webhook secret rotation",
      status: "review",
      priority: "high",
      assignee: isZh ? "陈屿" : "Kevin Chen",
      pillar: isZh ? "开放平台" : "Platform",
      estimatePts: 3,
      tags: isZh ? ["安全", "回调"] : ["Security", "Webhook"],
      updatedAt: isZh ? "昨天" : "Yesterday",
      dueLabel: isZh ? "周五" : "Fri",
      description: isZh
        ? "24h 宽限期双密钥验签，到期自动吊销旧密钥。"
        : "Dual-secret validation during 24h rotation grace window.",
      checklist: [
        {
          id: "c-409-1",
          label: isZh ? "双密钥恒定时间验签" : "Constant-time dual verify",
          done: true,
        },
        {
          id: "c-409-2",
          label: isZh ? "旧密钥定时吊销" : "Scheduled key revocation",
          done: true,
        },
      ],
      activity: [
        {
          id: "a-409-1",
          actor: isZh ? "陈屿" : "Kevin Chen",
          action: isZh ? "提交轮换单测" : "pushed rotation tests",
          detail: "18/18 passed",
          timestamp: isZh ? "昨天" : "Yesterday",
        },
      ],
    },
    {
      id: "iss-10",
      code: "TN-410",
      title: isZh ? "暗色模式数据图表对比度校准" : "Calibrate dark-mode chart bar contrast",
      status: "todo",
      priority: "medium",
      assignee: isZh ? "苏清禾" : "Claire Su",
      pillar: isZh ? "设计系统" : "Design System",
      estimatePts: 2,
      tags: isZh ? ["暗色模式", "图表"] : ["Dark Mode", "Charts"],
      updatedAt: isZh ? "2 天前" : "2d ago",
      dueLabel: isZh ? "下周四" : "Next Thu",
      description: isZh
        ? "校准暗色图表亮度与网格线灰度，满足 AA 对比度。"
        : "Tune dark-mode bar luminance and gridlines to WCAG AA.",
      checklist: [
        {
          id: "c-410-1",
          label: isZh ? "暗色主序列亮度阶梯" : "Dark series luminance ramp",
          done: false,
        },
        {
          id: "c-410-2",
          label: isZh ? "悬浮提示对比度校验" : "Tooltip contrast check",
          done: false,
        },
      ],
      activity: [
        {
          id: "a-410-1",
          actor: isZh ? "苏清禾" : "Claire Su",
          action: isZh ? "整理走查清单" : "compiled contrast checklist",
          timestamp: isZh ? "2 天前" : "2d ago",
        },
      ],
    },
    {
      id: "iss-11",
      code: "TN-411",
      title: isZh ? "工作区批量导入幂等去重校验" : "Idempotent deduplication for CSV import",
      status: "done",
      priority: "low",
      assignee: isZh ? "陆沉" : "Marcus Lu",
      pillar: isZh ? "数据管线" : "Data",
      estimatePts: 2,
      tags: isZh ? ["导入", "幂等"] : ["Import", "Idempotency"],
      updatedAt: isZh ? "2 天前" : "2d ago",
      dueLabel: isZh ? "已完成" : "Completed",
      description: isZh
        ? "批量导入增加内容哈希幂等键，跳过重复记录。"
        : "Content-hash idempotency keys to skip duplicate CSV rows.",
      checklist: [
        {
          id: "c-411-1",
          label: isZh ? "批次 + 外部 ID 幂等键" : "Batch/external ID key",
          done: true,
        },
        {
          id: "c-411-2",
          label: isZh ? "重复跳过摘要" : "Skipped count summary",
          done: true,
        },
      ],
      activity: [
        {
          id: "a-411-1",
          actor: isZh ? "陆沉" : "Marcus Lu",
          action: isZh ? "发布并验收" : "deployed & verified",
          timestamp: isZh ? "2 天前" : "2d ago",
        },
      ],
    },
    {
      id: "iss-12",
      code: "TN-412",
      title: isZh ? "对话框关闭后焦点回退修复" : "Restore trigger focus after Esc on dialog",
      status: "done",
      priority: "medium",
      assignee: isZh ? "沈清音" : "Alex Chen",
      pillar: isZh ? "无障碍" : "A11y",
      estimatePts: 1,
      tags: isZh ? ["无障碍", "焦点"] : ["A11y", "Focus"],
      updatedAt: isZh ? "3 天前" : "3d ago",
      dueLabel: isZh ? "已完成" : "Completed",
      description: isZh
        ? "修复嵌套弹层 Esc 关闭后焦点回到触发按钮。"
        : "Restore trigger focus on Escape from nested overlays.",
      checklist: [
        {
          id: "c-412-1",
          label: isZh ? "记录打开前焦点元素" : "Capture opener element",
          done: true,
        },
        {
          id: "c-412-2",
          label: isZh ? "Esc 焦点恢复单测" : "Escape focus test",
          done: true,
        },
      ],
      activity: [
        {
          id: "a-412-1",
          actor: isZh ? "沈清音" : "Alex Chen",
          action: isZh ? "合并焦点修复补丁" : "merged focus fix",
          detail: "a91e4c0",
          timestamp: isZh ? "3 天前" : "3d ago",
        },
      ],
    },
  ];
}

function StatusIndicator({ status, label }: { status: ToneIssueItem["status"]; label: string }) {
  const Icon =
    status === "in_progress"
      ? CircleDot
      : status === "review"
        ? Eye
        : status === "done"
          ? CheckCircle2
          : Circle;

  const iconClass =
    status === "in_progress"
      ? "text-[var(--tone-ink)]"
      : status === "done"
        ? "text-[var(--tone-ink-muted)]"
        : "text-[var(--tone-ink-secondary)]";

  const textClass =
    status === "in_progress"
      ? "text-[var(--tone-ink)]"
      : status === "done"
        ? "text-[var(--tone-ink-muted)]"
        : "text-[var(--tone-ink-secondary)]";

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon
        size={13}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className={toneCn("shrink-0", iconClass)}
      />
      <span className={toneCn("text-[length:var(--tone-text-xs)] font-medium", textClass)}>
        {label}
      </span>
    </span>
  );
}

function PriorityIndicator({
  priority,
  label,
}: {
  priority: ToneIssueItem["priority"];
  label: string;
}) {
  const isUrgent = priority === "urgent";
  const Icon = isUrgent
    ? AlertCircle
    : priority === "high"
      ? SignalHigh
      : priority === "medium"
        ? SignalMedium
        : SignalLow;

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon
        size={13}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className={toneCn(
          "shrink-0",
          isUrgent
            ? "text-[var(--tone-danger)]"
            : priority === "high"
              ? "text-[var(--tone-ink)]"
              : "text-[var(--tone-ink-muted)]"
        )}
      />
      <span
        className={toneCn(
          "text-[length:var(--tone-text-xs)] font-medium",
          isUrgent
            ? "text-[var(--tone-danger-ink)]"
            : priority === "high"
              ? "text-[var(--tone-ink)]"
              : "text-[var(--tone-ink-secondary)]"
        )}
      >
        {label}
      </span>
    </span>
  );
}

export function ToneIssueWorkspaceBlock({
  contained = true,
  issues: customIssues,
  defaultView = "table",
  locale,
  className = "",
}: ToneIssueWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const formUid = React.useId();
  const createFormId = `${formUid}-create-form`;
  const titleInputId = `${formUid}-title`;
  const ptsInputId = `${formUid}-pts`;
  const descInputId = `${formUid}-desc`;

  const [issues, setIssues] = React.useState<ToneIssueItem[]>(() =>
    customIssues && customIssues.length > 0 ? [...customIssues] : buildDefaultIssues(isZh)
  );
  const [view, setView] = React.useState<"table" | "kanban" | "activity">(defaultView);
  const [activeTab, setActiveTab] = React.useState<IssueViewTab>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searchDraft, setSearchDraft] = React.useState<string | null>(null);
  const searchComposingRef = React.useRef(false);

  const [statusFilters, setStatusFilters] = React.useState<ToneIssueItem["status"][]>([]);
  const [priorityFilters, setPriorityFilters] = React.useState<ToneIssueItem["priority"][]>([]);
  const [visibleCols, setVisibleCols] = React.useState<Record<ColumnKey, boolean>>({
    priority: true,
    status: true,
    assignee: true,
    estimatePts: true,
  });

  const [sortState, setSortState] = React.useState<{
    field: SortField | null;
    dir: "asc" | "desc";
  }>({ field: null, dir: "asc" });

  const [selectedId, setSelectedId] = React.useState<string | null>(() =>
    customIssues && customIssues.length > 0 ? (customIssues[0]?.id ?? null) : "iss-1"
  );
  const [checkedIds, setCheckedIds] = React.useState<string[]>([]);
  const [tagDraft, setTagDraft] = React.useState("");
  const [checklistDraft, setChecklistDraft] = React.useState("");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newStatus, setNewStatus] = React.useState<ToneIssueItem["status"]>("todo");
  const [newPriority, setNewPriority] = React.useState<ToneIssueItem["priority"]>("medium");
  const [newAssignee, setNewAssignee] = React.useState(() => buildTeamMembers(isZh)[0] ?? "");
  const [newPts, setNewPts] = React.useState("3");
  const [newDesc, setNewDesc] = React.useState("");

  const buildDefaultNotifications = React.useCallback(
    (zh: boolean): ToneNotificationItem[] => [
      {
        id: "n-1",
        title: zh ? "林知夏请求评审 TN-402" : "Maya Lin requested review on TN-402",
        body: zh ? "三视图对齐已完成" : "Preview, source & diff aligned",
        category: "mention",
        timestamp: zh ? "26 分钟前" : "26m ago",
        actor: zh ? "林知夏" : "Maya Lin",
        read: false,
        actionLabel: zh ? "查看" : "Inspect",
        onAction: () => setSelectedId("iss-2"),
      },
      {
        id: "n-2",
        title: zh ? "TN-404 回归全部通过" : "TN-404 regression passed",
        body: zh ? "26/26 单测与滚动基准通过" : "26/26 tests & 2k-row scroll passed",
        category: "system",
        timestamp: zh ? "2 小时前" : "2h ago",
        read: true,
      },
    ],
    []
  );

  const [notifications, setNotifications] = React.useState<ToneNotificationItem[]>(() =>
    buildDefaultNotifications(isZh)
  );

  React.useEffect(() => {
    if (!customIssues || customIssues.length === 0) {
      setIssues(buildDefaultIssues(isZh));
    }
    setNotifications(buildDefaultNotifications(isZh));
    setNewAssignee(buildTeamMembers(isZh)[0] ?? "");
  }, [isZh, customIssues, buildDefaultNotifications]);

  const teamMembers = React.useMemo(() => buildTeamMembers(isZh), [isZh]);

  const statusLabels = React.useMemo<Record<ToneIssueItem["status"], string>>(
    () => ({
      todo: isZh ? "待处理" : "Todo",
      in_progress: isZh ? "进行中" : "In Progress",
      review: isZh ? "评审中" : "In Review",
      done: isZh ? "已完成" : "Done",
    }),
    [isZh]
  );

  const priorityLabels = React.useMemo<Record<ToneIssueItem["priority"], string>>(
    () => ({
      urgent: isZh ? "紧急" : "Urgent",
      high: isZh ? "高" : "High",
      medium: isZh ? "中" : "Medium",
      low: isZh ? "低" : "Low",
    }),
    [isZh]
  );

  const tabCounts = React.useMemo(
    () => ({
      all: issues.length,
      active: issues.filter((i) => i.status === "in_progress").length,
      overdue: issues.filter((i) => Boolean(i.overdue)).length,
    }),
    [issues]
  );

  const filteredIssues = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = issues.filter((issue) => {
      if (activeTab === "active" && issue.status !== "in_progress") return false;
      if (activeTab === "overdue" && !issue.overdue) return false;
      if (statusFilters.length > 0 && !statusFilters.includes(issue.status)) return false;
      if (priorityFilters.length > 0 && !priorityFilters.includes(issue.priority)) return false;
      if (q) {
        const hay =
          `${issue.code} ${issue.title} ${issue.assignee} ${issue.pillar} ${issue.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!sortState.field) return list;
    const { field, dir } = sortState;
    const factor = dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      if (field === "estimatePts") return (a.estimatePts - b.estimatePts) * factor;
      if (field === "status") return (STATUS_ORDER[a.status] - STATUS_ORDER[b.status]) * factor;
      if (field === "priority") {
        return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * factor;
      }
      return a[field].localeCompare(b[field], isZh ? "zh-CN" : "en") * factor;
    });
  }, [issues, activeTab, statusFilters, priorityFilters, searchQuery, sortState, isZh]);

  const selectedIssue =
    filteredIssues.find((i) => i.id === selectedId) ??
    issues.find((i) => i.id === selectedId) ??
    filteredIssues[0] ??
    null;

  const activeFilterCount = statusFilters.length + priorityFilters.length;
  const totalEstimatePts = React.useMemo(
    () => filteredIssues.reduce((sum, item) => sum + item.estimatePts, 0),
    [filteredIssues]
  );

  const visibleRowIdSet = React.useMemo(
    () => new Set(filteredIssues.map((i) => i.id)),
    [filteredIssues]
  );
  const validCheckedIds = React.useMemo(
    () => checkedIds.filter((id) => visibleRowIdSet.has(id)),
    [checkedIds, visibleRowIdSet]
  );
  const allChecked = filteredIssues.length > 0 && validCheckedIds.length === filteredIssues.length;
  const someChecked = validCheckedIds.length > 0 && validCheckedIds.length < filteredIssues.length;

  const toggleSort = (field: SortField) => {
    setSortState((prev) => {
      if (prev.field !== field) return { field, dir: "asc" };
      if (prev.dir === "asc") return { field, dir: "desc" };
      return { field: null, dir: "asc" };
    });
  };

  const updateIssueField = (
    issueId: string,
    fieldId: keyof ToneIssueItem,
    nextValue: unknown,
    activityText?: string
  ) => {
    const nowLabel = isZh ? "刚刚" : "Just now";
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== issueId) return item;
        const nextActivity: ToneIssueActivityItem[] = activityText
          ? [
              {
                id: `act-${Date.now().toString(36)}`,
                actor: item.assignee,
                action: activityText,
                timestamp: nowLabel,
              },
              ...(item.activity ?? []),
            ]
          : (item.activity ?? []);
        return {
          ...item,
          [fieldId]: nextValue,
          updatedAt: nowLabel,
          activity: nextActivity,
        };
      })
    );
  };

  const toggleChecklistItem = (issueId: string, checkId: string) => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== issueId) return item;
        const list = (item.checklist ?? []).map((c) =>
          c.id === checkId ? { ...c, done: !c.done } : c
        );
        return {
          ...item,
          checklist: list,
          updatedAt: isZh ? "刚刚" : "Just now",
        };
      })
    );
  };

  const addChecklistItem = (issueId: string) => {
    const label = checklistDraft.trim();
    if (!label) return;
    triggerToneHaptic("selection");
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== issueId) return item;
        return {
          ...item,
          checklist: [
            ...(item.checklist ?? []),
            { id: `chk-${Date.now().toString(36)}`, label, done: false },
          ],
          updatedAt: isZh ? "刚刚" : "Just now",
        };
      })
    );
    setChecklistDraft("");
  };

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const nextNum = 401 + issues.length;
    const nextId = `iss-${Date.now().toString(36)}`;
    const parsedPts = Math.max(1, Math.min(21, Number.parseInt(newPts, 10) || 2));
    const created: ToneIssueItem = {
      id: nextId,
      code: `TN-${nextNum}`,
      title,
      status: newStatus,
      priority: newPriority,
      assignee: newAssignee || (teamMembers[0] ?? "Alex Chen"),
      pillar: isZh ? "核心迭代" : "Core",
      estimatePts: parsedPts,
      tags: isZh ? ["新建"] : ["New"],
      updatedAt: isZh ? "刚刚" : "Just now",
      dueLabel: isZh ? "本迭代" : "This sprint",
      description: newDesc.trim() || (isZh ? "待补充验收标准。" : "Acceptance criteria pending."),
      checklist: [
        {
          id: `chk-init-${nextNum}`,
          label: isZh ? "确认验收用例" : "Confirm test cases",
          done: false,
        },
      ],
      activity: [
        {
          id: `act-init-${nextNum}`,
          actor: newAssignee || (teamMembers[0] ?? "Alex Chen"),
          action: isZh ? "创建任务" : "created issue",
          timestamp: isZh ? "刚刚" : "Just now",
        },
      ],
    };
    setIssues((prev) => [created, ...prev]);
    setSelectedId(nextId);
    setActiveTab("all");
    setCreateOpen(false);
    setNewTitle("");
    setNewDesc("");
    setNewPts("3");
    triggerToneHaptic("success");
    triggerToneSound("confirm");
  };

  const kanbanColumns = React.useMemo(
    () => [
      { id: "todo", title: statusLabels.todo, dotColor: "var(--tone-ink-muted)" },
      {
        id: "in_progress",
        title: statusLabels.in_progress,
        dotColor: "var(--tone-ink)",
        wipLimit: 5,
      },
      {
        id: "review",
        title: statusLabels.review,
        dotColor: "var(--tone-ink-secondary)",
        wipLimit: 4,
      },
      { id: "done", title: statusLabels.done, dotColor: "var(--tone-ink-muted)" },
    ],
    [statusLabels]
  );

  const kanbanCards = React.useMemo<ToneKanbanCard[]>(
    () =>
      filteredIssues.map((i) => ({
        id: i.id,
        columnId: i.status,
        code: i.code,
        title: i.title,
        priority: i.priority,
        assignee: i.assignee,
        tags: i.tags,
      })),
    [filteredIssues]
  );

  const globalActivityItems = React.useMemo<ToneActivityFeedItem[]>(() => {
    const entries: ToneActivityFeedItem[] = [];
    for (const issue of filteredIssues) {
      for (const act of issue.activity ?? []) {
        entries.push({
          id: `${issue.id}-${act.id}`,
          dateGroup:
            act.timestamp.includes("昨天") || act.timestamp.includes("Yesterday")
              ? isZh
                ? "昨天"
                : "Yesterday"
              : act.timestamp.includes("天前") || act.timestamp.includes("d ago")
                ? isZh
                  ? "本周早些时候"
                  : "Earlier this week"
                : isZh
                  ? "今天"
                  : "Today",
          actor: act.actor,
          action: act.action,
          target: issue.code,
          scope: issue.pillar,
          tone:
            issue.priority === "urgent"
              ? "warning"
              : issue.status === "done"
                ? "success"
                : "neutral",
          timestamp: act.timestamp,
          metadata: act.detail ? { ref: act.detail, title: issue.title } : undefined,
        });
      }
    }
    return entries;
  }, [filteredIssues, isZh]);

  const toggleStatusFilter = (status: ToneIssueItem["status"]) => {
    setStatusFilters((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const togglePriorityFilter = (priority: ToneIssueItem["priority"]) => {
    setPriorityFilters((prev) =>
      prev.includes(priority) ? prev.filter((p) => p !== priority) : [...prev, priority]
    );
  };

  const clearAllFilters = () => {
    setStatusFilters([]);
    setPriorityFilters([]);
    setSearchDraft(null);
    setSearchQuery("");
    setActiveTab("all");
  };

  const renderSortIcon = (field: SortField) => {
    if (sortState.field === field) {
      return (
        <ArrowUp
          size={11}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
          className={toneCn(
            "shrink-0 text-[var(--tone-ink)] transition-transform duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
            sortState.dir === "desc" && "rotate-180"
          )}
        />
      );
    }
    return (
      <ArrowUpDown
        size={11}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-ink-muted)]"
      />
    );
  };

  const checklistItems = selectedIssue?.checklist ?? [];
  const checklistDoneCount = checklistItems.filter((c) => c.done).length;
  const checklistPct =
    checklistItems.length > 0 ? Math.round((checklistDoneCount / checklistItems.length) * 100) : 0;

  const inspectorPanel = selectedIssue ? (
    <aside
      aria-label={isZh ? "任务详情面板" : "Issue inspector"}
      className="flex h-full min-w-0 flex-col bg-[var(--tone-bg-surface)]"
    >
      {/* Inspector Header */}
      <div className="shrink-0 border-b border-[var(--tone-border)] px-5 py-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)] tabular-nums"
            >
              {selectedIssue.code}
            </span>
            <span aria-hidden="true" className="h-3 w-px shrink-0 bg-[var(--tone-border)]" />
            <span className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
              {selectedIssue.pillar}
            </span>
            {selectedIssue.overdue && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-danger-ink)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--tone-danger)]"
                />
                <span>{selectedIssue.dueLabel ?? (isZh ? "已延期" : "Overdue")}</span>
              </span>
            )}
          </div>
          <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
            {selectedIssue.updatedAt}
          </span>
        </div>
        <h2
          style={{ fontSize: "var(--tone-text-base)" }}
          className="leading-snug font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
        >
          {selectedIssue.title}
        </h2>
      </div>

      {/* Scrollable Inspector Sections */}
      <div className="tone-scrollbar flex-1 divide-y divide-[var(--tone-border)] overflow-y-auto">
        {/* Section 1: Clean Key-Value Property Grid */}
        <section className="px-5 py-3.5" aria-label={isZh ? "任务属性" : "Properties"}>
          <dl className="space-y-1">
            {/* Status */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2 py-0.5">
              <dt className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "状态" : "Status"}
              </dt>
              <dd className="min-w-0">
                <TonePopover
                  align="start"
                  className="min-w-[164px] p-1"
                  trigger={
                    <button
                      type="button"
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                    >
                      <StatusIndicator
                        status={selectedIssue.status}
                        label={statusLabels[selectedIssue.status]}
                      />
                      <ChevronDown
                        size={12}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                    </button>
                  }
                >
                  <div className="space-y-0.5">
                    {(["todo", "in_progress", "review", "done"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          updateIssueField(
                            selectedIssue.id,
                            "status",
                            st,
                            isZh
                              ? `将状态更新为「${statusLabels[st]}」`
                              : `changed status to ${statusLabels[st]}`
                          );
                          triggerToneHaptic("selection");
                        }}
                        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                      >
                        <StatusIndicator status={st} label={statusLabels[st]} />
                        {selectedIssue.status === st && (
                          <Check
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink)]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </TonePopover>
              </dd>
            </div>

            {/* Priority */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2 py-0.5">
              <dt className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "优先级" : "Priority"}
              </dt>
              <dd className="min-w-0">
                <TonePopover
                  align="start"
                  className="min-w-[164px] p-1"
                  trigger={
                    <button
                      type="button"
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                    >
                      <PriorityIndicator
                        priority={selectedIssue.priority}
                        label={priorityLabels[selectedIssue.priority]}
                      />
                      <ChevronDown
                        size={12}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                    </button>
                  }
                >
                  <div className="space-y-0.5">
                    {(["urgent", "high", "medium", "low"] as const).map((pr) => (
                      <button
                        key={pr}
                        type="button"
                        onClick={() => {
                          updateIssueField(
                            selectedIssue.id,
                            "priority",
                            pr,
                            isZh
                              ? `将优先级调整为「${priorityLabels[pr]}」`
                              : `set priority to ${priorityLabels[pr]}`
                          );
                          triggerToneHaptic("selection");
                        }}
                        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                      >
                        <PriorityIndicator priority={pr} label={priorityLabels[pr]} />
                        {selectedIssue.priority === pr && (
                          <Check
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink)]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </TonePopover>
              </dd>
            </div>

            {/* Assignee */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2 py-0.5">
              <dt className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "负责人" : "Assignee"}
              </dt>
              <dd className="min-w-0">
                <TonePopover
                  align="start"
                  className="min-w-[176px] p-1"
                  trigger={
                    <button
                      type="button"
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <ToneAvatar name={selectedIssue.assignee} size="xs" />
                        <span className="truncate text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]">
                          {selectedIssue.assignee}
                        </span>
                      </span>
                      <ChevronDown
                        size={12}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                    </button>
                  }
                >
                  <div className="space-y-0.5">
                    {teamMembers.map((member) => (
                      <button
                        key={member}
                        type="button"
                        onClick={() => {
                          updateIssueField(
                            selectedIssue.id,
                            "assignee",
                            member,
                            isZh ? `将负责人变更为 ${member}` : `reassigned to ${member}`
                          );
                          triggerToneHaptic("selection");
                        }}
                        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                      >
                        <span className="inline-flex min-w-0 items-center gap-2">
                          <ToneAvatar name={member} size="xs" />
                          <span className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink)]">
                            {member}
                          </span>
                        </span>
                        {selectedIssue.assignee === member && (
                          <Check
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink)]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </TonePopover>
              </dd>
            </div>

            {/* Estimate Points */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2 py-0.5">
              <dt className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "预估点数" : "Points"}
              </dt>
              <dd className="min-w-0">
                <TonePopover
                  align="start"
                  className="min-w-[144px] p-1"
                  trigger={
                    <button
                      type="button"
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                    >
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)] tabular-nums"
                      >
                        {selectedIssue.estimatePts} pt
                      </span>
                      <ChevronDown
                        size={12}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                    </button>
                  }
                >
                  <div className="space-y-0.5">
                    {ESTIMATE_PRESETS.map((pt) => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => {
                          updateIssueField(
                            selectedIssue.id,
                            "estimatePts",
                            pt,
                            isZh ? `将预估调整为 ${pt} pt` : `updated estimate to ${pt} pt`
                          );
                          triggerToneHaptic("selection");
                        }}
                        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none"
                      >
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink)] tabular-nums"
                        >
                          {pt} pt
                        </span>
                        {selectedIssue.estimatePts === pt && (
                          <Check
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink)]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </TonePopover>
              </dd>
            </div>

            {/* Updated & Due */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2 py-0.5">
              <dt className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "更新于" : "Updated"}
              </dt>
              <dd className="flex min-w-0 items-center justify-between gap-2 px-2 py-1">
                <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)] tabular-nums">
                  {selectedIssue.updatedAt}
                </span>
                {selectedIssue.dueLabel && !selectedIssue.overdue && (
                  <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                    {isZh ? `目标 ${selectedIssue.dueLabel}` : `Due ${selectedIssue.dueLabel}`}
                  </span>
                )}
              </dd>
            </div>

            {/* Labels */}
            <div className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-2 py-0.5">
              <dt className="pt-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {isZh ? "标签" : "Labels"}
              </dt>
              <dd className="flex min-w-0 flex-wrap items-center gap-1.5 px-2 py-0.5">
                {selectedIssue.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      aria-label={isZh ? `移除标签 ${tag}` : `Remove label ${tag}`}
                      onClick={() =>
                        updateIssueField(
                          selectedIssue.id,
                          "tags",
                          selectedIssue.tags.filter((t) => t !== tag)
                        )
                      }
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                    >
                      <X size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </span>
                ))}
                <TonePopover
                  align="start"
                  className="w-48 p-2"
                  trigger={
                    <button
                      type="button"
                      aria-label={isZh ? "添加标签" : "Add label"}
                      className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-border-strong)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                    >
                      <Plus size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  }
                >
                  <ToneInput
                    size="sm"
                    value={tagDraft}
                    onChange={(e) => setTagDraft(e.target.value)}
                    placeholder={isZh ? "新标签…" : "Add label…"}
                    aria-label={isZh ? "新标签名称" : "New label name"}
                    onKeyDown={(e) => {
                      if (isImeComposing(e)) return;
                      if (e.key === "Enter" && tagDraft.trim()) {
                        e.preventDefault();
                        const nextTag = tagDraft.trim();
                        if (!selectedIssue.tags.includes(nextTag)) {
                          updateIssueField(selectedIssue.id, "tags", [
                            ...selectedIssue.tags,
                            nextTag,
                          ]);
                        }
                        setTagDraft("");
                      }
                    }}
                  />
                </TonePopover>
              </dd>
            </div>
          </dl>
        </section>

        {/* Section 2: Description */}
        <section className="space-y-2 px-5 py-4" aria-label={isZh ? "任务说明" : "Description"}>
          <h3 className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-muted)]">
            {isZh ? "任务说明" : "Description"}
          </h3>
          <p className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]">
            {selectedIssue.description ?? (isZh ? "暂无说明。" : "No description.")}
          </p>
        </section>

        {/* Section 3: Interactive Checklist */}
        <section className="space-y-2.5 px-5 py-4" aria-label={isZh ? "检查项" : "Checklist"}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-muted)]">
              {isZh ? "检查项" : "Checklist"}
            </h3>
            <div className="flex items-center gap-2">
              <div
                aria-hidden="true"
                className="h-1.5 w-16 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]"
              >
                <div
                  style={{ width: `${checklistPct}%` }}
                  className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)] transition-[width] duration-[var(--tone-dur-control)] motion-reduce:transition-none"
                />
              </div>
              <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                {checklistDoneCount} / {checklistItems.length}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            {checklistItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[var(--tone-radius-md)] px-1.5 py-1 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)] motion-reduce:transition-none"
              >
                <ToneCheckbox
                  size="sm"
                  checked={item.done}
                  onCheckedChange={() => toggleChecklistItem(selectedIssue.id, item.id)}
                  label={item.label}
                  labelClassName={toneCn(
                    "text-[length:var(--tone-text-xs)] leading-snug",
                    item.done
                      ? "text-[var(--tone-ink-muted)] line-through"
                      : "text-[var(--tone-ink)]"
                  )}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 pt-1">
            <ToneInput
              size="sm"
              surface="ghost"
              value={checklistDraft}
              onChange={(e) => setChecklistDraft(e.target.value)}
              placeholder={isZh ? "添加检查项…" : "Add item…"}
              aria-label={isZh ? "新增检查项" : "New checklist item"}
              wrapperClassName="min-w-0 flex-1"
              onKeyDown={(e) => {
                if (isImeComposing(e)) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  addChecklistItem(selectedIssue.id);
                }
              }}
            />
            {checklistDraft.trim().length > 0 && (
              <ToneButton
                variant="secondary"
                size="xs"
                onClick={() => addChecklistItem(selectedIssue.id)}
              >
                {isZh ? "添加" : "Add"}
              </ToneButton>
            )}
          </div>
        </section>

        {/* Section 4: Recent Activity */}
        <section className="space-y-3 px-5 py-4" aria-label={isZh ? "最近动态" : "Activity"}>
          <h3 className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-muted)]">
            {isZh ? "最近动态" : "Activity"}
          </h3>
          <ol className="space-y-3">
            {(selectedIssue.activity ?? []).map((entry, idx, arr) => (
              <li key={entry.id} className="relative flex items-start gap-2.5">
                {idx < arr.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-[11px] top-6 -bottom-3 w-px bg-[var(--tone-border)]"
                  />
                )}
                <div className="relative z-10 mt-0.5 shrink-0">
                  <ToneAvatar name={entry.actor} size="xs" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-ink-secondary)]">
                      <span className="font-medium text-[var(--tone-ink)]">{entry.actor}</span>{" "}
                      <span>{entry.action}</span>
                    </p>
                    <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                      {entry.timestamp}
                    </span>
                  </div>
                  {entry.detail && (
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular mt-1 inline-block rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)] tabular-nums"
                    >
                      {entry.detail}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </aside>
  ) : null;

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h3" : "h1";

  const columnDefs: ReadonlyArray<{ key: ColumnKey; label: string }> = [
    { key: "status", label: isZh ? "状态" : "Status" },
    { key: "priority", label: isZh ? "优先级" : "Priority" },
    { key: "assignee", label: isZh ? "负责人" : "Assignee" },
    { key: "estimatePts", label: isZh ? "点数" : "Pts" },
  ];

  const hiddenColsCount = columnDefs.filter((c) => !visibleCols[c.key]).length;

  const viewTabs: ReadonlyArray<{ id: IssueViewTab; label: string; count: number }> = [
    { id: "all", label: isZh ? "全部" : "All", count: tabCounts.all },
    { id: "active", label: isZh ? "进行中" : "In Progress", count: tabCounts.active },
    { id: "overdue", label: isZh ? "已延期" : "Overdue", count: tabCounts.overdue },
  ];

  return (
    <RootTag
      className={toneCn(
        "flex w-full min-w-0 flex-col gap-3",
        contained
          ? "tone-card overflow-hidden rounded-[var(--tone-radius-xl)] p-4 sm:p-5"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] px-5 py-4 shadow-none sm:px-6 lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      {/* Row 1 (~48px): Title + View Tabs + Segmented View Switcher (in trough) + Notifications + Sole Primary CTA */}
      <header className="flex min-h-[48px] shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-3">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <HeadingTag
            style={{ fontSize: contained ? "var(--tone-text-base)" : "var(--tone-text-lg)" }}
            className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
          >
            {isZh ? "迭代交付工作台" : "Issue Workspace"}
          </HeadingTag>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px shrink-0 bg-[var(--tone-border)] sm:inline-block"
          />

          <div
            role="group"
            aria-label={isZh ? "任务视图分组" : "Issue view tabs"}
            className="inline-flex items-center gap-1"
          >
            {viewTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                    triggerToneHaptic("selection");
                  }}
                  className={toneCn(
                    "tone-focus tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                    isActive
                      ? "bg-[var(--tone-bg-subtle)] font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={toneCn(
                      "tone-tabular tabular-nums text-[length:var(--tone-text-xs)]",
                      tab.id === "overdue" && tab.count > 0
                        ? "text-[var(--tone-danger-ink)]"
                        : "text-[var(--tone-ink-muted)]"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<"table" | "kanban" | "activity">
            size="sm"
            value={view}
            onChange={setView}
            ariaLabel={isZh ? "工作台视图" : "Workspace view"}
            className="border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5"
            options={[
              {
                value: "table",
                label: isZh ? "表格" : "Grid",
                icon: <Table2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "kanban",
                label: isZh ? "看板" : "Board",
                icon: <LayoutGrid size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "activity",
                label: isZh ? "审计流" : "Activity",
                icon: <ListChecks size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
            ]}
          />

          <ToneNotificationCenter
            items={notifications}
            onMarkRead={(id) =>
              setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
            }
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            locale={activeLocale}
          />

          <ToneButton variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "新建任务" : "New Issue"}</span>
          </ToneButton>
        </div>
      </header>

      {/* Row 2 (~44px): Compact Search + Filter Popover + Active Chips + Columns Selector + Quiet Tabular Count */}
      <div className="flex min-h-[40px] shrink-0 flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <ToneInput
            size="sm"
            value={searchDraft ?? searchQuery}
            onCompositionStart={() => {
              searchComposingRef.current = true;
            }}
            onCompositionEnd={(e) => {
              searchComposingRef.current = false;
              setSearchDraft(null);
              setSearchQuery(e.currentTarget.value);
            }}
            onChange={(e) => {
              const next = e.target.value;
              if (searchComposingRef.current || (e.nativeEvent as InputEvent).isComposing) {
                setSearchDraft(next);
                return;
              }
              setSearchDraft(null);
              setSearchQuery(next);
            }}
            onKeyDown={(e) => {
              if (isImeComposing(e) || searchComposingRef.current) return;
              if (e.key === "Escape" && (searchDraft ?? searchQuery)) {
                e.preventDefault();
                setSearchDraft(null);
                setSearchQuery("");
              }
            }}
            clearable
            onClear={() => {
              searchComposingRef.current = false;
              setSearchDraft(null);
              setSearchQuery("");
            }}
            locale={activeLocale}
            leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
            placeholder={isZh ? "搜索任务…" : "Search issues…"}
            aria-label={isZh ? "搜索任务" : "Search issues"}
            wrapperClassName="w-full sm:w-[240px]"
          />

          <TonePopover
            side="bottom"
            align="start"
            className="w-64 p-3"
            trigger={
              <ToneButton variant="secondary" size="sm">
                <Filter size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "添加筛选" : "Filter"}</span>
                {activeFilterCount > 0 && (
                  <span className="tone-tabular text-[var(--tone-ink-muted)] tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </ToneButton>
            }
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-muted)]">
                  {isZh ? "筛选条件" : "Filter issues"}
                </span>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setStatusFilters([]);
                      setPriorityFilters([]);
                    }}
                    className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-accent-ink)] hover:underline"
                  >
                    {isZh ? "重置" : "Reset"}
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "状态" : "Status"}
                </div>
                <div className="space-y-1">
                  {(["in_progress", "review", "todo", "done"] as const).map((st) => (
                    <div
                      key={st}
                      className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                    >
                      <ToneCheckbox
                        size="sm"
                        checked={statusFilters.includes(st)}
                        onCheckedChange={() => toggleStatusFilter(st)}
                        label={statusLabels[st]}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 border-t border-[var(--tone-border)] pt-2.5">
                <div className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "优先级" : "Priority"}
                </div>
                <div className="space-y-1">
                  {(["urgent", "high", "medium", "low"] as const).map((pr) => (
                    <div
                      key={pr}
                      className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                    >
                      <ToneCheckbox
                        size="sm"
                        checked={priorityFilters.includes(pr)}
                        onCheckedChange={() => togglePriorityFilter(pr)}
                        label={priorityLabels[pr]}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TonePopover>

          {statusFilters.map((st) => (
            <span
              key={`sf-${st}`}
              className="inline-flex h-7 items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
            >
              <span className="text-[var(--tone-ink-muted)]">{isZh ? "状态" : "Status"}:</span>
              <span className="font-medium text-[var(--tone-ink)]">{statusLabels[st]}</span>
              <button
                type="button"
                aria-label={
                  isZh ? `移除状态筛选 ${statusLabels[st]}` : `Remove ${statusLabels[st]} filter`
                }
                onClick={() => toggleStatusFilter(st)}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              >
                <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </span>
          ))}

          {priorityFilters.map((pr) => (
            <span
              key={`pf-${pr}`}
              className="inline-flex h-7 items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
            >
              <span className="text-[var(--tone-ink-muted)]">{isZh ? "优先级" : "Priority"}:</span>
              <span className="font-medium text-[var(--tone-ink)]">{priorityLabels[pr]}</span>
              <button
                type="button"
                aria-label={
                  isZh
                    ? `移除优先级筛选 ${priorityLabels[pr]}`
                    : `Remove ${priorityLabels[pr]} filter`
                }
                onClick={() => togglePriorityFilter(pr)}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              >
                <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </span>
          ))}

          {(activeFilterCount > 0 || searchQuery.trim().length > 0 || activeTab !== "all") && (
            <ToneButton variant="ghost" size="xs" onClick={clearAllFilters}>
              {isZh ? "清空" : "Clear"}
            </ToneButton>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {view === "table" && (
            <TonePopover
              side="bottom"
              align="end"
              className="w-48 p-2.5"
              trigger={
                <ToneButton
                  variant="secondary"
                  size="sm"
                  aria-label={isZh ? "列显示设置" : "Toggle columns"}
                >
                  <SlidersHorizontal size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "列" : "Columns"}</span>
                  {hiddenColsCount > 0 && (
                    <span className="tone-tabular text-[var(--tone-ink-muted)] tabular-nums">
                      {columnDefs.length - hiddenColsCount}/{columnDefs.length}
                    </span>
                  )}
                </ToneButton>
              }
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-muted)]">
                    {isZh ? "显示列" : "Visible columns"}
                  </span>
                  {hiddenColsCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCols({
                          priority: true,
                          status: true,
                          assignee: true,
                          estimatePts: true,
                        })
                      }
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-accent-ink)] hover:underline"
                    >
                      {isZh ? "重置" : "Reset"}
                    </button>
                  )}
                </div>
                {columnDefs.map((col) => (
                  <div
                    key={col.key}
                    className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                  >
                    <ToneCheckbox
                      size="sm"
                      checked={visibleCols[col.key]}
                      onCheckedChange={(checked) =>
                        setVisibleCols((prev) => ({ ...prev, [col.key]: checked }))
                      }
                      label={col.label}
                    />
                  </div>
                ))}
              </div>
            </TonePopover>
          )}

          <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
            {filteredIssues.length === issues.length
              ? isZh
                ? `${issues.length} 项任务`
                : `${issues.length} issues`
              : isZh
                ? `${filteredIssues.length} / ${issues.length} 项`
                : `${filteredIssues.length} / ${issues.length}`}
          </span>
        </div>
      </div>

      {/* Primary View Area */}
      <ToneTransitionPanel
        activeKey={view}
        direction={view === "table" ? -1 : 1}
        className={contained ? undefined : "min-h-0 flex-1 [&>div]:h-full [&>div>div]:h-full"}
      >
        {view === "table" && (
          <div className={contained ? "h-[480px]" : "h-full min-h-[540px] lg:min-h-0"}>
            <ToneMasterDetail
              className="h-full"
              defaultRatio={0.62}
              itemIds={filteredIssues.map((i) => i.id)}
              selectedId={selectedIssue?.id ?? null}
              onSelectId={setSelectedId}
              mobileDetailTitle={selectedIssue?.code}
              locale={activeLocale}
              master={
                <div className="relative flex h-full min-w-0 flex-col bg-[var(--tone-bg-surface)]">
                  <div className="tone-scrollbar flex-1 overflow-auto">
                    <div
                      role="grid"
                      aria-label={isZh ? "迭代任务列表" : "Issue list"}
                      className="flex min-h-full min-w-[600px] flex-col"
                    >
                      {/* Sticky Table Header */}
                      <div
                        role="row"
                        className="sticky top-0 z-10 flex h-9 shrink-0 items-center border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)] select-none"
                      >
                        <div className="flex w-10 shrink-0 items-center justify-center">
                          <ToneCheckbox
                            size="sm"
                            checked={allChecked ? true : someChecked ? "indeterminate" : false}
                            ariaLabel={isZh ? "全选当前任务" : "Select all issues"}
                            onCheckedChange={(checked) => {
                              setCheckedIds(checked ? filteredIssues.map((i) => i.id) : []);
                            }}
                          />
                        </div>

                        <div
                          role="columnheader"
                          className="flex w-[84px] shrink-0 items-center px-2"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("code")}
                            className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                          >
                            <span>ID</span>
                            {renderSortIcon("code")}
                          </button>
                        </div>

                        <div
                          role="columnheader"
                          className="flex min-w-[200px] flex-1 items-center px-2"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSort("title")}
                            className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                          >
                            <span>{isZh ? "任务标题" : "Title"}</span>
                            {renderSortIcon("title")}
                          </button>
                        </div>

                        {visibleCols.status && (
                          <div
                            role="columnheader"
                            className="flex w-[104px] shrink-0 items-center px-2"
                          >
                            <button
                              type="button"
                              onClick={() => toggleSort("status")}
                              className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                            >
                              <span>{isZh ? "状态" : "Status"}</span>
                              {renderSortIcon("status")}
                            </button>
                          </div>
                        )}

                        {visibleCols.priority && (
                          <div
                            role="columnheader"
                            className="flex w-[84px] shrink-0 items-center px-2"
                          >
                            <button
                              type="button"
                              onClick={() => toggleSort("priority")}
                              className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                            >
                              <span>{isZh ? "优先级" : "Priority"}</span>
                              {renderSortIcon("priority")}
                            </button>
                          </div>
                        )}

                        {visibleCols.assignee && (
                          <div
                            role="columnheader"
                            className="flex w-[112px] shrink-0 items-center px-2"
                          >
                            <button
                              type="button"
                              onClick={() => toggleSort("assignee")}
                              className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                            >
                              <span>{isZh ? "负责人" : "Assignee"}</span>
                              {renderSortIcon("assignee")}
                            </button>
                          </div>
                        )}

                        {visibleCols.estimatePts && (
                          <div
                            role="columnheader"
                            className="flex w-[72px] shrink-0 items-center justify-end px-3"
                          >
                            <button
                              type="button"
                              onClick={() => toggleSort("estimatePts")}
                              className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
                            >
                              <span>{isZh ? "点数" : "Pts"}</span>
                              {renderSortIcon("estimatePts")}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Issue Rows */}
                      {filteredIssues.length === 0 ? (
                        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8">
                          <ToneEmptyState
                            illustration="search"
                            title={isZh ? "没有匹配的任务" : "No matching issues"}
                            className="bg-transparent"
                          />
                          <ToneButton variant="secondary" size="sm" onClick={clearAllFilters}>
                            {isZh ? "重置筛选" : "Reset filters"}
                          </ToneButton>
                        </div>
                      ) : (
                        <div
                          role="rowgroup"
                          className="flex-1 divide-y divide-[var(--tone-border-subtle)]"
                        >
                          {filteredIssues.map((row) => {
                            const isActive = selectedIssue?.id === row.id;
                            const isChecked = validCheckedIds.includes(row.id);
                            return (
                              <div
                                key={row.id}
                                role="row"
                                tabIndex={0}
                                aria-selected={isActive}
                                onClick={() => setSelectedId(row.id)}
                                onKeyDown={(e) => {
                                  if (isImeComposing(e)) return;
                                  if (e.target !== e.currentTarget) return;
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    setSelectedId(row.id);
                                  }
                                }}
                                className={toneCn(
                                  "tone-focus flex h-[48px] cursor-pointer items-center transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                                  isActive
                                    ? "bg-[var(--tone-bg-selected)]"
                                    : "bg-[var(--tone-bg-surface)] hover:bg-[var(--tone-bg-hover)]"
                                )}
                              >
                                <div
                                  role="gridcell"
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex w-10 shrink-0 items-center justify-center"
                                >
                                  <ToneCheckbox
                                    size="sm"
                                    checked={isChecked}
                                    ariaLabel={
                                      isZh ? `选择任务 ${row.code}` : `Select issue ${row.code}`
                                    }
                                    onCheckedChange={(checked) => {
                                      setCheckedIds((prev) =>
                                        checked
                                          ? prev.includes(row.id)
                                            ? prev
                                            : [...prev, row.id]
                                          : prev.filter((id) => id !== row.id)
                                      );
                                    }}
                                  />
                                </div>

                                <div
                                  role="gridcell"
                                  style={{ fontFamily: "var(--tone-font-mono)" }}
                                  className="tone-tabular w-[84px] shrink-0 px-2 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums"
                                >
                                  {row.code}
                                </div>

                                <div
                                  role="gridcell"
                                  className="flex min-w-[200px] flex-1 items-center gap-2 overflow-hidden px-2"
                                >
                                  <span
                                    className={toneCn(
                                      "truncate text-[length:var(--tone-text-caption)]",
                                      row.status === "done"
                                        ? "text-[var(--tone-ink-muted)]"
                                        : isActive
                                          ? "font-semibold text-[var(--tone-ink)]"
                                          : "font-medium text-[var(--tone-ink)]"
                                    )}
                                  >
                                    {row.title}
                                  </span>
                                  {row.overdue && (
                                    <span
                                      aria-label={isZh ? "已延期" : "Overdue"}
                                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-danger)]"
                                    />
                                  )}
                                </div>

                                {visibleCols.status && (
                                  <div
                                    role="gridcell"
                                    className="flex w-[104px] shrink-0 items-center px-2"
                                  >
                                    <StatusIndicator
                                      status={row.status}
                                      label={statusLabels[row.status]}
                                    />
                                  </div>
                                )}

                                {visibleCols.priority && (
                                  <div
                                    role="gridcell"
                                    className="flex w-[84px] shrink-0 items-center px-2"
                                  >
                                    <PriorityIndicator
                                      priority={row.priority}
                                      label={priorityLabels[row.priority]}
                                    />
                                  </div>
                                )}

                                {visibleCols.assignee && (
                                  <div
                                    role="gridcell"
                                    className="flex w-[112px] shrink-0 items-center gap-1.5 overflow-hidden px-2"
                                  >
                                    <ToneAvatar name={row.assignee} size="xs" />
                                    <span className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
                                      {row.assignee}
                                    </span>
                                  </div>
                                )}

                                {visibleCols.estimatePts && (
                                  <div
                                    role="gridcell"
                                    style={{ fontFamily: "var(--tone-font-mono)" }}
                                    className="tone-tabular w-[72px] shrink-0 px-3 text-end text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)] tabular-nums"
                                  >
                                    {row.estimatePts}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Sticky Summary Footer */}
                      <div className="sticky bottom-0 z-10 flex h-9 shrink-0 items-center justify-between border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                        <span className="tone-tabular font-medium text-[var(--tone-ink-secondary)] tabular-nums">
                          {isZh
                            ? `共 ${filteredIssues.length} 项任务`
                            : `${filteredIssues.length} issues`}
                        </span>
                        {visibleCols.estimatePts && (
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular font-semibold text-[var(--tone-ink)] tabular-nums"
                          >
                            {totalEstimatePts} pt
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Multi-select Bulk Action Floating Bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-11 z-[var(--tone-z-dock)] flex justify-center px-3">
                    <div className="pointer-events-auto">
                      <ToneFloatingBar
                        open={validCheckedIds.length > 0}
                        count={validCheckedIds.length}
                        label={isZh ? "项已选" : "selected"}
                        locale={activeLocale}
                        position="inline"
                        onClear={() => setCheckedIds([])}
                      >
                        <ToneButton
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            const idSet = new Set(validCheckedIds);
                            setIssues((prev) =>
                              prev.map((item) =>
                                idSet.has(item.id)
                                  ? {
                                      ...item,
                                      status: "done",
                                      overdue: false,
                                      updatedAt: isZh ? "刚刚" : "Just now",
                                    }
                                  : item
                              )
                            );
                            setCheckedIds([]);
                            triggerToneHaptic("success");
                          }}
                        >
                          {isZh ? "批量标记完成" : "Mark Done"}
                        </ToneButton>
                      </ToneFloatingBar>
                    </div>
                  </div>
                </div>
              }
              detail={inspectorPanel}
            />
          </div>
        )}

        {view === "kanban" && (
          <div className={contained ? undefined : "tone-scrollbar h-full overflow-auto pb-2"}>
            <ToneKanbanBoard
              columns={kanbanColumns}
              cards={kanbanCards}
              selectedCardId={selectedIssue?.id ?? null}
              onSelectCard={(card) => setSelectedId(card.id)}
              onMoveCard={(cardId, toCol) => {
                const nextSt = toCol as ToneIssueItem["status"];
                updateIssueField(
                  cardId,
                  "status",
                  nextSt,
                  isZh
                    ? `将状态更新为「${statusLabels[nextSt]}」`
                    : `moved issue to ${statusLabels[nextSt]}`
                );
              }}
              onAddCard={(colId, title) => {
                const nextId = `iss-${Date.now().toString(36)}`;
                const code = `TN-${401 + issues.length}`;
                setIssues((prev) => [
                  {
                    id: nextId,
                    code,
                    title,
                    status: colId as ToneIssueItem["status"],
                    priority: "medium",
                    assignee: teamMembers[0] ?? "Alex Chen",
                    pillar: isZh ? "核心迭代" : "Core",
                    estimatePts: 2,
                    tags: isZh ? ["新建"] : ["New"],
                    updatedAt: isZh ? "刚刚" : "Just now",
                    description: isZh ? "看板快速创建。" : "Created from board.",
                    checklist: [],
                    activity: [
                      {
                        id: `act-${Date.now().toString(36)}`,
                        actor: teamMembers[0] ?? "Alex Chen",
                        action: isZh ? "创建任务" : "created issue",
                        timestamp: isZh ? "刚刚" : "Just now",
                      },
                    ],
                  },
                  ...prev,
                ]);
                setSelectedId(nextId);
              }}
              locale={activeLocale}
            />
          </div>
        )}

        {view === "activity" && (
          <div className={contained ? undefined : "tone-scrollbar h-full overflow-y-auto pb-2"}>
            <ToneActivityFeed
              searchable={false}
              locale={activeLocale}
              items={globalActivityItems}
            />
          </div>
        )}
      </ToneTransitionPanel>

      {/* New Issue Dialog */}
      <ToneDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={isZh ? "新建任务" : "New Issue"}
        locale={activeLocale}
        maxWidth="md"
        footer={
          <div className="flex w-full items-center justify-end gap-2">
            <ToneButton variant="ghost" size="sm" onClick={() => setCreateOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              type="submit"
              form={createFormId}
              disabled={newTitle.trim().length === 0}
            >
              {isZh ? "创建任务" : "Create Issue"}
            </ToneButton>
          </div>
        }
      >
        <form id={createFormId} onSubmit={handleCreateIssue} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor={titleInputId}
              className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
            >
              {isZh ? "任务标题" : "Title"}
            </label>
            <ToneInput
              id={titleInputId}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={isZh ? "输入任务标题" : "Issue title"}
              autoFocus
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <span className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "状态" : "Status"}
              </span>
              <ToneSelect
                aria-label={isZh ? "任务状态" : "Issue status"}
                value={newStatus}
                onValueChange={(v) => setNewStatus(v as ToneIssueItem["status"])}
                options={[
                  { value: "todo", label: statusLabels.todo },
                  { value: "in_progress", label: statusLabels.in_progress },
                  { value: "review", label: statusLabels.review },
                  { value: "done", label: statusLabels.done },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "优先级" : "Priority"}
              </span>
              <ToneSelect
                aria-label={isZh ? "任务优先级" : "Issue priority"}
                value={newPriority}
                onValueChange={(v) => setNewPriority(v as ToneIssueItem["priority"])}
                options={[
                  { value: "urgent", label: priorityLabels.urgent },
                  { value: "high", label: priorityLabels.high },
                  { value: "medium", label: priorityLabels.medium },
                  { value: "low", label: priorityLabels.low },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "负责人" : "Assignee"}
              </span>
              <ToneSelect
                aria-label={isZh ? "任务负责人" : "Issue assignee"}
                value={newAssignee}
                onValueChange={setNewAssignee}
                options={teamMembers.map((m) => ({ value: m, label: m }))}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={ptsInputId}
                className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
              >
                {isZh ? "预估点数" : "Estimate Points"}
              </label>
              <ToneInput
                id={ptsInputId}
                type="number"
                min={1}
                max={21}
                value={newPts}
                onChange={(e) => setNewPts(e.target.value)}
                className="tone-tabular tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={descInputId}
              className="block text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
            >
              {isZh ? "任务说明" : "Description"}
            </label>
            <ToneTextarea
              id={descInputId}
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder={isZh ? "简述改动与验收标准…" : "Scope & acceptance criteria…"}
            />
          </div>
        </form>
      </ToneDialog>
    </RootTag>
  );
}
