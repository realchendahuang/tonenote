import {
  ToneActivityFeed,
  ToneApiKeyList,
  ToneKanbanBoard,
  ToneMasterDetail,
  ToneNotificationCenter,
  TonePermissionMatrix,
  TonePricingTable,
  TonePropertyInspector,
  ToneShortcutRecorder,
  type ToneActivityFeedItem,
  type ToneApiKeyItem,
  type ToneKanbanCard,
  type ToneKanbanColumn,
  type ToneNotificationItem,
  type TonePermissionMap,
  type TonePermissionResource,
  type TonePermissionRole,
  type TonePricingComparisonRow,
  type TonePricingTier,
  type TonePropertySection,
} from "@registry/systems/brands/tone/extensions";
import { ToneBadge, ToneButton } from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ShortcutRecorderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [paletteKey, setPaletteKey] = React.useState("mod+k");
  const [inspectorKey, setInspectorKey] = React.useState("mod+shift+i");

  return (
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-[var(--tone-ink)]">
            {isZh ? "打开命令面板" : "Open command palette"}
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {isZh
              ? "点击录制，按 Esc 取消，Backspace 清除"
              : "Click to record, Esc cancels, Backspace clears"}
          </div>
        </div>
        <ToneShortcutRecorder
          value={paletteKey}
          onChange={setPaletteKey}
          conflictKeys={[inspectorKey].filter(Boolean)}
          locale={locale}
          className="w-44"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
        <div>
          <div className="text-xs font-medium text-[var(--tone-ink)]">
            {isZh ? "切换属性检查器" : "Toggle property inspector"}
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {isZh
              ? "重复绑定上方快捷键将触发冲突检测"
              : "Binding the same key triggers collision alert"}
          </div>
        </div>
        <ToneShortcutRecorder
          value={inspectorKey}
          onChange={setInspectorKey}
          conflictKeys={[paletteKey].filter(Boolean)}
          locale={locale}
          className="w-44"
        />
      </div>
    </div>
  );
}

interface InspectorState {
  service: string;
  status: string;
  timeoutMs: number;
  canary: boolean;
  tags: string[];
}

const INITIAL_INSPECTOR_STATE: InspectorState = {
  service: "edge-gateway",
  status: "healthy",
  timeoutMs: 1200,
  canary: true,
  tags: ["workers", "h2"],
};

function PropertyInspectorDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [saved, setSaved] = React.useState<InspectorState>(INITIAL_INSPECTOR_STATE);
  const [draft, setDraft] = React.useState<InspectorState>(INITIAL_INSPECTOR_STATE);

  const dirty =
    draft.service !== saved.service ||
    draft.status !== saved.status ||
    draft.timeoutMs !== saved.timeoutMs ||
    draft.canary !== saved.canary ||
    draft.tags.join(",") !== saved.tags.join(",");

  const sections: TonePropertySection[] = [
    {
      id: "general",
      title: isZh ? "基础配置" : "General",
      fields: [
        {
          id: "service",
          label: isZh ? "服务名" : "Service",
          kind: "text",
          value: draft.service,
          mono: true,
          dirty: draft.service !== saved.service,
        },
        {
          id: "status",
          label: isZh ? "运行态" : "Status",
          kind: "select",
          value: draft.status,
          dirty: draft.status !== saved.status,
          options: [
            { value: "healthy", label: isZh ? "健康" : "Healthy", dotColor: "var(--tone-success)" },
            {
              value: "degraded",
              label: isZh ? "降级" : "Degraded",
              dotColor: "var(--tone-warning)",
            },
            {
              value: "draining",
              label: isZh ? "摘流中" : "Draining",
              dotColor: "var(--tone-danger)",
            },
          ],
        },
        {
          id: "tags",
          label: isZh ? "标签" : "Tags",
          kind: "tags",
          value: draft.tags,
          dirty: draft.tags.join(",") !== saved.tags.join(","),
        },
      ],
    },
    {
      id: "runtime",
      title: isZh ? "流量策略" : "Traffic Policy",
      fields: [
        {
          id: "timeoutMs",
          label: isZh ? "超时上限" : "Timeout",
          kind: "number",
          value: draft.timeoutMs,
          unit: "ms",
          mono: true,
          dirty: draft.timeoutMs !== saved.timeoutMs,
        },
        {
          id: "canary",
          label: isZh ? "灰度放量" : "Canary",
          kind: "boolean",
          value: draft.canary,
          dirty: draft.canary !== saved.canary,
        },
        {
          id: "region",
          label: isZh ? "集群" : "Cluster",
          kind: "readonly",
          value: "ap-northeast-1",
          mono: true,
        },
      ],
    },
  ];

  const handleFieldChange = (fieldId: string, nextValue: unknown) => {
    setDraft((prev) => {
      if (fieldId === "service" && typeof nextValue === "string")
        return { ...prev, service: nextValue };
      if (fieldId === "status" && typeof nextValue === "string")
        return { ...prev, status: nextValue };
      if (fieldId === "timeoutMs" && typeof nextValue === "number")
        return { ...prev, timeoutMs: nextValue };
      if (fieldId === "canary" && typeof nextValue === "boolean")
        return { ...prev, canary: nextValue };
      if (fieldId === "tags" && Array.isArray(nextValue)) {
        return { ...prev, tags: nextValue.filter((t): t is string => typeof t === "string") };
      }
      return prev;
    });
  };

  return (
    <div className="w-full max-w-sm">
      <TonePropertyInspector
        title="edge-gateway"
        subtitle="rev-2026.12.06"
        headerAction={
          <ToneBadge tone="success" dot>
            v2.4
          </ToneBadge>
        }
        sections={sections}
        dirty={dirty}
        locale={locale}
        onChange={handleFieldChange}
        onSave={() => setSaved(draft)}
        onReset={() => setDraft(saved)}
      />
    </div>
  );
}

interface TicketItem {
  id: string;
  code: string;
  titleZh: string;
  titleEn: string;
  owner: string;
  status: "open" | "review" | "done";
  summaryZh: string;
  summaryEn: string;
  scope: string;
  updated: string;
}

const MASTER_DETAIL_TICKETS: readonly TicketItem[] = [
  {
    id: "t-1",
    code: "TN-412",
    titleZh: "重构多图同步十字准星状态",
    titleEn: "Sync hover crosshair across multi-chart dashboards",
    owner: "Lin Wei",
    status: "review",
    summaryZh:
      "通过 ToneChartSyncProvider 在相同 syncId 的折线图与柱状图间共享索引，并支持受控回调。",
    summaryEn:
      "Share hover index across line and bar charts using ToneChartSyncProvider with matching syncId.",
    scope: "modules/charts.tsx",
    updated: "12m ago",
  },
  {
    id: "t-2",
    code: "TN-418",
    titleZh: "为快捷键录制器补充冲突提醒",
    titleEn: "Add binding collision feedback in ShortcutRecorder",
    owner: "Alex Chen",
    status: "open",
    summaryZh: "在录入阶段实时比对 conflictKeys，命中已占用组合键时触发触觉提示与警告边框。",
    summaryEn:
      "Compare captured chords against conflictKeys in real time and highlight collisions inline.",
    scope: "modules/patterns.tsx",
    updated: "46m ago",
  },
  {
    id: "t-3",
    code: "TN-421",
    titleZh: "验证产物画布移动端视口切换",
    titleEn: "Verify mobile viewport preview in ArtifactCanvas",
    owner: "Mina Park",
    status: "done",
    summaryZh: "切换 Mobile 视口后画布自动收敛至 390px 居中框架，支持一键恢复全宽桌面视图。",
    summaryEn:
      "Switching to mobile viewport constrains preview to a 390px frame with instant desktop restore.",
    scope: "modules/ai.tsx",
    updated: "2h ago",
  },
];

function MasterDetailDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<string | null>("t-1");
  const active = MASTER_DETAIL_TICKETS.find((t) => t.id === selectedId) ?? null;

  return (
    <div className="w-full">
      <ToneMasterDetail
        className="h-[310px]"
        itemIds={MASTER_DETAIL_TICKETS.map((t) => t.id)}
        selectedId={selectedId}
        onSelectId={setSelectedId}
        mobileDetailTitle={active ? active.code : undefined}
        locale={locale}
        master={
          <div className="divide-y divide-[var(--tone-border-subtle)]">
            {MASTER_DETAIL_TICKETS.map((ticket) => {
              const isSelected = ticket.id === selectedId;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={`flex w-full cursor-pointer flex-col gap-1 px-3.5 py-3 text-left transition-colors ${
                    isSelected ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-hover)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                      {ticket.code}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                      {ticket.updated}
                    </span>
                  </div>
                  <div className="line-clamp-1 text-xs font-medium text-[var(--tone-ink)]">
                    {isZh ? ticket.titleZh : ticket.titleEn}
                  </div>
                </button>
              );
            })}
          </div>
        }
        detail={
          active ? (
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--tone-ink-muted)]">
                    {active.code}
                  </span>
                  <ToneBadge
                    tone={
                      active.status === "done"
                        ? "success"
                        : active.status === "review"
                          ? "warning"
                          : "info"
                    }
                    dot
                  >
                    {active.status}
                  </ToneBadge>
                </div>
                <span className="text-xs text-[var(--tone-ink-muted)]">{active.owner}</span>
              </div>
              <h4 className="text-sm font-semibold text-[var(--tone-ink)]">
                {isZh ? active.titleZh : active.titleEn}
              </h4>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
                {isZh ? active.summaryZh : active.summaryEn}
              </p>
              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--tone-ink-muted)]">
                scope: {active.scope}
              </div>
            </div>
          ) : null
        }
      />
    </div>
  );
}

function createInitialNotifications(isZh: boolean): ToneNotificationItem[] {
  return [
    {
      id: "n1",
      category: "approval",
      actor: "Lin Wei",
      title: isZh ? "请求审批生产发布 v2.4.1" : "Requested approval for v2.4.1 deploy",
      body: isZh
        ? "包含 21 个 L3 套件文档条目与样式同步。"
        : "Includes 21 L3 catalog entries and token updates.",
      timestamp: isZh ? "3 分钟前" : "3m ago",
      read: false,
      actionLabel: isZh ? "批准发布" : "Approve",
    },
    {
      id: "n2",
      category: "mention",
      actor: "Mina Park",
      title: isZh ? "在 TN-412 中提到了你" : "Mentioned you in TN-412",
      body: isZh
        ? "请确认深色模式下柱线组合图的右轴刻度对比度。"
        : "Please verify right-axis tick contrast in dark mode.",
      timestamp: isZh ? "18 分钟前" : "18m ago",
      read: false,
    },
    {
      id: "n3",
      category: "system",
      title: isZh ? "注册表校验全部通过" : "Registry validation passed",
      body: "114 items · 0 Radix imports · 0 type errors",
      timestamp: isZh ? "1 小时前" : "1h ago",
      read: true,
    },
    {
      id: "n4",
      category: "update",
      title: isZh ? "边缘节点证书已自动续期" : "Edge TLS certificate renewed",
      timestamp: isZh ? "昨天" : "Yesterday",
      read: true,
    },
  ];
}

function NotificationCenterDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState<ToneNotificationItem[]>(() =>
    createInitialNotifications(isZh)
  );
  const [quietHours, setQuietHours] = React.useState(false);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  React.useEffect(() => {
    setItems(createInitialNotifications(isZh));
  }, [isZh]);

  const enriched = items.map((item) =>
    item.id === "n1" && item.actionLabel
      ? {
          ...item,
          onAction: () => {
            setItems((prev) =>
              prev.map((it) =>
                it.id === "n1" ? { ...it, read: true, actionLabel: undefined } : it
              )
            );
            setLastAction(isZh ? "已批准 v2.4.1 发布请求" : "Approved v2.4.1 release");
          },
        }
      : item
  );

  const unread = items.filter((i) => !i.read).length;

  return (
    <div className="w-full max-w-md space-y-2.5">
      <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
        <div>
          <div className="text-xs font-semibold text-[var(--tone-ink)]">
            {isZh ? "Tone 工作台顶栏" : "Tone Workspace Header"}
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {quietHours
              ? isZh
                ? "勿扰模式已开启"
                : "Quiet hours enabled"
              : isZh
                ? `点击右侧铃铛查看 ${unread} 条未读通知`
                : `Click bell to inspect ${unread} unread notifications`}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {unread === 0 ? (
            <ToneButton
              size="sm"
              variant="ghost"
              onClick={() => {
                setItems(createInitialNotifications(isZh));
                setLastAction(null);
              }}
            >
              {isZh ? "重置" : "Reset"}
            </ToneButton>
          ) : null}
          <ToneNotificationCenter
            items={enriched}
            quietHours={quietHours}
            onQuietHoursChange={setQuietHours}
            onMarkRead={(id) =>
              setItems((prev) => prev.map((it) => (it.id === id ? { ...it, read: true } : it)))
            }
            onMarkAllRead={() => setItems((prev) => prev.map((it) => ({ ...it, read: true })))}
            locale={locale}
          />
        </div>
      </div>
      {lastAction ? (
        <div className="text-right font-mono text-[11px] text-[var(--tone-success-ink)]">
          {lastAction}
        </div>
      ) : null}
    </div>
  );
}

function ActivityFeedDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  const items = React.useMemo<ToneActivityFeedItem[]>(
    () => [
      {
        id: "a1",
        dateGroup: isZh ? "今天" : "Today",
        actor: "Lin Wei",
        action: isZh ? "更新了网关限流阈值" : "updated gateway rate limit",
        target: "edge-gateway",
        scope: "production",
        tone: "info",
        timestamp: "14:26",
        changes: [
          { field: "burst_rps", before: "1200", after: "2400" },
          { field: "canary", before: "false", after: "true" },
        ],
        metadata: { actorRole: "maintainer", commit: "8a91c4e", region: "global" },
      },
      {
        id: "a2",
        dateGroup: isZh ? "今天" : "Today",
        actor: "CI Bot",
        action: isZh ? "完成组件注册表构建" : "completed registry build",
        target: "r/tone/manifest.json",
        scope: "ci",
        tone: "success",
        timestamp: "11:04",
        metadata: { items: 114, durationMs: 840 },
      },
      {
        id: "a3",
        dateGroup: isZh ? "昨天" : "Yesterday",
        actor: "Alex Chen",
        action: isZh ? "吊销了过期访问密钥" : "revoked expired API key",
        target: "tk_live_98a2",
        scope: "security",
        tone: "warning",
        timestamp: "19:42",
      },
    ],
    [isZh]
  );

  return (
    <div className="w-full max-w-lg">
      <ToneActivityFeed items={items} searchable locale={locale} />
    </div>
  );
}

function KanbanBoardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<string | null>("k2");
  const [cards, setCards] = React.useState<ToneKanbanCard[]>(() => [
    {
      id: "k1",
      columnId: "todo",
      code: "TN-430",
      title: isZh ? "补充矩阵热力图键盘焦点遍历" : "Keyboard traversal for matrix heatmap",
      priority: "medium",
      assignee: "Mina Park",
      tags: ["a11y", "charts"],
    },
    {
      id: "k2",
      columnId: "doing",
      code: "TN-432",
      title: isZh ? "补齐官网 L3 套件文档条目" : "Publish L3 suite catalog entries",
      priority: "high",
      assignee: "Lin Wei",
      tags: ["docs", "l3"],
    },
    {
      id: "k3",
      columnId: "doing",
      code: "TN-435",
      title: isZh ? "对齐权限矩阵浮动保存条动效" : "Tune floating save bar in permission matrix",
      priority: "urgent",
      assignee: "Alex Chen",
      tags: ["patterns"],
    },
    {
      id: "k4",
      columnId: "done",
      code: "TN-428",
      title: isZh ? "完成 Base UI 对话框焦点回收回归" : "Verify Base UI dialog focus restoration",
      priority: "low",
      assignee: "Sam Liu",
      tags: ["qa"],
    },
  ]);

  const columns: ToneKanbanColumn[] = [
    { id: "todo", title: isZh ? "待规划" : "Backlog", dotColor: "var(--tone-ink-faint)" },
    {
      id: "doing",
      title: isZh ? "进行中" : "In Progress",
      dotColor: "var(--tone-accent)",
      wipLimit: 3,
    },
    { id: "done", title: isZh ? "已完成" : "Done", dotColor: "var(--tone-success)" },
  ];

  return (
    <div className="w-full">
      <ToneKanbanBoard
        columns={columns}
        cards={cards}
        selectedCardId={selectedId}
        locale={locale}
        onSelectCard={(card) => setSelectedId(card.id)}
        onMoveCard={(cardId, toColumnId) =>
          setCards((prev) =>
            prev.map((c) => (c.id === cardId ? { ...c, columnId: toColumnId } : c))
          )
        }
        onAddCard={(columnId, title) =>
          setCards((prev) => [
            ...prev,
            {
              id: `k-${Date.now()}`,
              columnId,
              code: `TN-${440 + prev.length}`,
              title,
              priority: "medium",
            },
          ])
        }
      />
    </div>
  );
}

const PERMISSION_ROLES: readonly TonePermissionRole[] = [
  { id: "owner", label: "Owner", description: "Org root" },
  { id: "maintainer", label: "Maintainer", description: "Core team" },
  { id: "viewer", label: "Viewer", description: "Read only" },
];

const INITIAL_PERMISSIONS: TonePermissionMap = {
  owner: {
    "reg:read": true,
    "reg:publish": true,
    "deploy:preview": true,
    "deploy:prod": true,
    "keys:manage": true,
  },
  maintainer: {
    "reg:read": true,
    "reg:publish": true,
    "deploy:preview": true,
    "deploy:prod": false,
    "keys:manage": false,
  },
  viewer: {
    "reg:read": true,
    "reg:publish": false,
    "deploy:preview": false,
    "deploy:prod": false,
    "keys:manage": false,
  },
};

const INHERITED_PERMISSIONS: TonePermissionMap = {
  owner: {
    "reg:read": true,
    "reg:publish": true,
    "deploy:prod": true,
    "keys:manage": true,
  },
};

function PermissionMatrixDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [matrix, setMatrix] = React.useState<TonePermissionMap>(INITIAL_PERMISSIONS);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const resources = React.useMemo<TonePermissionResource[]>(
    () => [
      {
        id: "reg:read",
        group: "Registry",
        label: isZh ? "拉取组件清单" : "Read registry",
        description: "GET /r/tone/*",
      },
      {
        id: "reg:publish",
        group: "Registry",
        label: isZh ? "发布组件版本" : "Publish package",
        description: "build & sign artifacts",
      },
      {
        id: "deploy:preview",
        group: isZh ? "部署" : "Deployments",
        label: isZh ? "创建预览环境" : "Deploy preview",
      },
      {
        id: "deploy:prod",
        group: isZh ? "部署" : "Deployments",
        label: isZh ? "推送生产集群" : "Deploy production",
      },
      {
        id: "keys:manage",
        group: isZh ? "安全" : "Security",
        label: isZh ? "轮换与吊销密钥" : "Rotate & revoke keys",
      },
    ],
    [isZh]
  );

  return (
    <div className="w-full space-y-2">
      <TonePermissionMatrix
        roles={PERMISSION_ROLES}
        resources={resources}
        value={matrix}
        inherited={INHERITED_PERMISSIONS}
        locale={locale}
        onSave={(next) => {
          setMatrix(next);
          setSavedNotice(true);
          window.setTimeout(() => setSavedNotice(false), 1800);
        }}
      />
      {savedNotice ? (
        <div className="text-right font-mono text-[11px] text-[var(--tone-success-ink)]">
          {isZh ? "权限策略已保存生效" : "Permission policy saved"}
        </div>
      ) : null}
    </div>
  );
}

function ApiKeyListDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [keys, setKeys] = React.useState<ToneApiKeyItem[]>([
    {
      id: "key-1",
      name: "Production Edge CI",
      prefix: "tk_live_9f2a",
      secret: "tk_live_9f2a8c41e0b7d312f68a",
      scope: "read-write",
      lastUsed: isZh ? "2 分钟前" : "2m ago",
      expiresAt: "2027-06-01",
      status: "active",
    },
    {
      id: "key-2",
      name: "Docs MCP Reader",
      prefix: "tk_read_41cd",
      secret: "tk_read_41cd77b29e0411ac9b20",
      scope: "read-only",
      lastUsed: isZh ? "3 小时前" : "3h ago",
      expiresAt: "2026-12-20",
      status: "expiring",
    },
    {
      id: "key-3",
      name: "Legacy Staging Bot",
      prefix: "tk_stg_10ab",
      secret: "tk_stg_10ab33f8901c22e47d11",
      scope: "read-only",
      lastUsed: "2026-10-08",
      expiresAt: "2026-11-01",
      status: "expired",
    },
  ]);

  return (
    <div className="w-full">
      <ToneApiKeyList
        items={keys}
        locale={locale}
        scopes={[
          { value: "read-write", label: "read-write" },
          { value: "read-only", label: "read-only" },
          { value: "deploy", label: "deploy" },
        ]}
        onCreate={({ name, scope }) => {
          const suffix = Math.random().toString(16).slice(2, 10);
          const created: ToneApiKeyItem = {
            id: `key-${Date.now()}`,
            name,
            prefix: `tk_live_${suffix.slice(0, 4)}`,
            secret: `tk_live_${suffix}c49e10ab`,
            scope,
            lastUsed: isZh ? "刚刚" : "Just now",
            expiresAt: "2027-12-06",
            status: "active",
          };
          setKeys((prev) => [created, ...prev]);
          return created;
        }}
        onRotate={(id) =>
          setKeys((prev) =>
            prev.map((k) => {
              if (k.id !== id) return k;
              const nextHex = Math.random().toString(16).slice(2, 10);
              return {
                ...k,
                prefix: `tk_live_${nextHex.slice(0, 4)}`,
                secret: `tk_live_${nextHex}a81d44f0`,
                lastUsed: isZh ? "刚轮换" : "Rotated now",
                status: "active",
              };
            })
          )
        }
        onRevoke={(id) => setKeys((prev) => prev.filter((k) => k.id !== id))}
      />
    </div>
  );
}

function PricingTableDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [selectedPlan, setSelectedPlan] = React.useState<string | null>(null);

  const tiers = React.useMemo<TonePricingTier[]>(
    () => [
      {
        id: "starter",
        name: "Starter",
        description: isZh ? "个人开发者与独立原型项目" : "Solo builders and side projects",
        monthlyPrice: 0,
        yearlyPrice: 0,
        unit: isZh ? "/月" : "/mo",
        ctaLabel: isZh ? "免费开始" : "Start free",
        features: isZh
          ? ["全部开源基础组件", "CLI 本地源码安装", "社区讨论支持"]
          : ["All open-source UI primitives", "CLI source install", "Community support"],
      },
      {
        id: "pro",
        name: "Pro",
        description: isZh
          ? "产品研发团队与 AI 应用生产线"
          : "Product teams shipping AI & SaaS apps",
        monthlyPrice: 39,
        yearlyPrice: 29,
        unit: isZh ? "/席位/月" : "/seat/mo",
        badge: isZh ? "推荐" : "Popular",
        featured: true,
        ctaLabel: isZh ? "升级 Pro" : "Upgrade to Pro",
        features: isZh
          ? ["含 AI / 图表 / SaaS 全部 L3 套件", "私有 Registry 与多品牌主题", "远程 MCP 文档索引"]
          : [
              "Full AI, Charts & SaaS L3 suites",
              "Private registry & brand themes",
              "Remote MCP docs index",
            ],
      },
      {
        id: "enterprise",
        name: "Enterprise",
        description: isZh
          ? "多团队设计系统治理与专属 SLA"
          : "Multi-team governance & dedicated SLA",
        monthlyPrice: isZh ? "定制" : "Custom",
        yearlyPrice: isZh ? "定制" : "Custom",
        ctaLabel: isZh ? "联系架构团队" : "Contact sales",
        features: isZh
          ? ["SSO / SCIM 权限矩阵同步", "私有化镜像与审计日志", "专属设计工程顾问"]
          : [
              "SSO / SCIM permission sync",
              "Self-hosted mirror & audit logs",
              "Dedicated design engineering",
            ],
      },
    ],
    [isZh]
  );

  const comparisonRows = React.useMemo<TonePricingComparisonRow[]>(
    () => [
      {
        id: "r1",
        label: isZh ? "L3 垂直业务套件" : "L3 vertical suites",
        values: { starter: false, pro: true, enterprise: true },
      },
      {
        id: "r2",
        label: isZh ? "私有组件注册表" : "Private registry",
        values: { starter: false, pro: "3 workspaces", enterprise: "Unlimited" },
      },
      {
        id: "r3",
        label: isZh ? "审计日志留存" : "Audit log retention",
        values: { starter: "7d", pro: "90d", enterprise: "365d+" },
      },
    ],
    [isZh]
  );

  return (
    <div className="w-full space-y-2.5">
      <TonePricingTable
        tiers={tiers}
        comparisonRows={comparisonRows}
        defaultBilling="yearly"
        yearlySavingsLabel={isZh ? "年付省 25%" : "Save 25%"}
        locale={locale}
        onSelectTier={(tier, billing) =>
          setSelectedPlan(
            isZh
              ? `已选择 ${tier.name}（${billing === "yearly" ? "按年" : "按月"}）`
              : `Selected ${tier.name} (${billing})`
          )
        }
      />
      {selectedPlan ? (
        <div className="text-center font-mono text-xs text-[var(--tone-accent-ink)]">
          {selectedPlan}
        </div>
      ) : null}
    </div>
  );
}

export const PATTERNS_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "shortcut-recorder",
    name: "Shortcut Recorder",
    nameZh: "快捷键录制器",
    exportName: "ToneShortcutRecorder",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["shortcut", "hotkey", "keybinding", "kbd", "recorder", "快捷键", "按键录制"],
    code: `import { ToneShortcutRecorder } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [keys, setKeys] = React.useState("mod+k");
  return (
    <ToneShortcutRecorder
      value={keys}
      onChange={setKeys}
      conflictKeys={["mod+shift+p"]}
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控快捷键字符串（如 mod+k、mod+shift+p）。",
        descriptionEn: "Controlled shortcut binding string (e.g. mod+k).",
      },
      {
        name: "onChange",
        type: "(keys: string) => void",
        descriptionZh: "录制或清空快捷键后的回调。",
        descriptionEn: "Callback fired when a binding is captured or cleared.",
      },
      {
        name: "conflictKeys",
        type: "ReadonlyArray<string>",
        descriptionZh: "用于碰撞检测的已占用快捷键列表。",
        descriptionEn: "Existing shortcut bindings to check for collisions.",
      },
      {
        name: "onConflict",
        type: "(keys: string) => void",
        descriptionZh: "命中冲突快捷键时的回调。",
        descriptionEn: "Fired when a recorded binding collides with conflictKeys.",
      },
    ],
    renderDemo: (locale) => <ShortcutRecorderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <span className="text-[10px] text-[var(--tone-ink-muted)]">Palette</span>
        <span className="inline-flex items-center gap-1 font-mono text-[9px]">
          <kbd className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1 py-0.5 text-[var(--tone-ink)]">
            ⌘
          </kbd>
          <kbd className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1 py-0.5 text-[var(--tone-ink)]">
            K
          </kbd>
        </span>
      </div>
    ),
  },
  {
    slug: "property-inspector",
    name: "Property Inspector",
    nameZh: "属性检查器",
    exportName: "TonePropertyInspector",
    category: "patterns",
    registryItem: "patterns",
    keywords: [
      "inspector",
      "properties",
      "sidebar",
      "linear",
      "figma",
      "edit",
      "属性面板",
      "检查器",
    ],
    code: `import { TonePropertyInspector } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [timeoutMs, setTimeoutMs] = React.useState(1200);
  return (
    <TonePropertyInspector
      title="edge-gateway"
      sections={[
        {
          id: "runtime",
          title: "Runtime",
          fields: [
            { id: "timeout", label: "Timeout", kind: "number", value: timeoutMs, unit: "ms", mono: true },
          ],
        },
      ]}
      onChange={(_id, next) => typeof next === "number" && setTimeoutMs(next)}
    />
  );
}`,
    props: [
      {
        name: "sections",
        type: "ReadonlyArray<TonePropertySection>",
        descriptionZh:
          "可折叠属性分组，支持 text / number / select / boolean / date / tags / readonly。",
        descriptionEn: "Collapsible property sections supporting inline editing field kinds.",
      },
      {
        name: "onChange",
        type: "(fieldId: string, nextValue: unknown) => void",
        descriptionZh: "字段变更回调。",
        descriptionEn: "Callback fired when any field value is updated.",
      },
      {
        name: "dirty",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "存在未保存修改时展示底部保存/重置条。",
        descriptionEn: "Shows footer save/reset bar when unsaved changes exist.",
      },
      {
        name: "onSave / onReset",
        type: "() => void",
        descriptionZh: "提交或撤销未保存变更的回调。",
        descriptionEn: "Handlers for committing or reverting draft edits.",
      },
    ],
    renderDemo: (locale) => <PropertyInspectorDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="font-semibold text-[var(--tone-ink)]">edge-gateway</div>
        <div className="flex justify-between">
          <span className="text-[var(--tone-ink-faint)]">Status</span>
          <span className="text-[var(--tone-success-ink)]">● Healthy</span>
        </div>
        <div className="flex justify-between font-mono">
          <span className="text-[var(--tone-ink-faint)]">Timeout</span>
          <span className="text-[var(--tone-ink)]">1200 ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "master-detail",
    name: "Master Detail",
    nameZh: "主从分栏视图",
    exportName: "ToneMasterDetail",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["master", "detail", "split", "inbox", "keyboard", "主从视图", "分栏详情"],
    wideStage: true,
    code: `import { ToneMasterDetail } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [id, setId] = React.useState<string | null>("1");
  return (
    <ToneMasterDetail
      className="h-[320px]"
      itemIds={["1", "2"]}
      selectedId={id}
      onSelectId={setId}
      master={<div>List items</div>}
      detail={id ? <div>Detail for {id}</div> : null}
    />
  );
}`,
    props: [
      {
        name: "master",
        type: "React.ReactNode",
        descriptionZh: "左侧主列表视图。",
        descriptionEn: "Master list pane content.",
      },
      {
        name: "detail",
        type: "React.ReactNode",
        descriptionZh: "右侧详情内容（为空时展示空态占位）。",
        descriptionEn: "Detail view pane (renders empty state when null).",
      },
      {
        name: "inspector",
        type: "React.ReactNode",
        descriptionZh: "可选第三列右侧检查器。",
        descriptionEn: "Optional third inspector column on wide screens.",
      },
      {
        name: "itemIds / selectedId",
        type: "ReadonlyArray<string> / string | null",
        descriptionZh: "启用 J / K 与上下方向键列表切换。",
        descriptionEn: "Enables J / K and arrow-key selection navigation.",
      },
      {
        name: "defaultRatio",
        type: "number",
        defaultValue: "0.36",
        descriptionZh: "主栏默认宽度占比。",
        descriptionEn: "Default master pane width ratio.",
      },
    ],
    renderDemo: (locale) => <MasterDetailDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid h-12 w-44 grid-cols-5 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[8px] shadow-[var(--tone-shadow-xs)]">
        <div className="col-span-2 space-y-1 border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="rounded bg-[var(--tone-bg-selected)] px-1 py-0.5 font-mono text-[var(--tone-ink)]">
            TN-412
          </div>
          <div className="px-1 font-mono text-[var(--tone-ink-faint)]">TN-418</div>
        </div>
        <div className="col-span-3 p-1.5 text-left">
          <div className="font-medium text-[var(--tone-ink)]">Crosshair sync</div>
          <div className="mt-0.5 text-[var(--tone-ink-faint)]">J / K nav</div>
        </div>
      </div>
    ),
  },
  {
    slug: "notification-center",
    name: "Notification Center",
    nameZh: "通知中心",
    exportName: "ToneNotificationCenter",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["notification", "inbox", "bell", "alerts", "unread", "通知中心", "消息铃铛"],
    code: `import { ToneNotificationCenter } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [items, setItems] = React.useState([
    { id: "1", category: "approval" as const, title: "Approve v2.4.1 deploy", timestamp: "3m ago", read: false },
  ]);

  return (
    <ToneNotificationCenter
      items={items}
      onMarkRead={(id) => setItems((prev) => prev.map((it) => (it.id === id ? { ...it, read: true } : it)))}
      onMarkAllRead={() => setItems((prev) => prev.map((it) => ({ ...it, read: true })))}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneNotificationItem>",
        descriptionZh: "通知条目列表，支持分类过滤与内联快捷按钮。",
        descriptionEn: "Notification feed entries with category filtering and quick actions.",
      },
      {
        name: "onMarkRead / onMarkAllRead",
        type: "(id: string) => void / () => void",
        descriptionZh: "标记单条或全部已读回调。",
        descriptionEn: "Handlers for marking single or all items read.",
      },
      {
        name: "quietHours",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "勿扰模式开关，开启时隐藏未读角标。",
        descriptionEn: "Mutes unread badge indicator when enabled.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end"',
        defaultValue: '"end"',
        descriptionZh: "桌面端浮层对齐方向。",
        descriptionEn: "Desktop popover alignment.",
      },
    ],
    renderDemo: (locale) => <NotificationCenterDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <div className="text-left">
          <div className="text-[10px] font-medium text-[var(--tone-ink)]">Notifications</div>
          <div className="text-[8px] text-[var(--tone-ink-faint)]">All · Unread · Mentions</div>
        </div>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--tone-accent)] px-1 font-mono text-[9px] font-semibold text-white">
          2
        </span>
      </div>
    ),
  },
  {
    slug: "activity-feed",
    name: "Activity Feed",
    nameZh: "活动时间流",
    exportName: "ToneActivityFeed",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["activity", "audit", "log", "diff", "events", "活动流", "审计日志"],
    code: `import { ToneActivityFeed } from "@/components/tone/patterns";

export function Example() {
  return (
    <ToneActivityFeed
      searchable
      items={[
        {
          id: "1",
          dateGroup: "Today",
          actor: "Lin Wei",
          action: "updated rate limit",
          target: "edge-gateway",
          timestamp: "14:26",
          changes: [{ field: "burst_rps", before: "1200", after: "2400" }],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneActivityFeedItem>",
        descriptionZh: "按日期分组的审计活动流，支持字段 diff 与 JSON 元数据展开。",
        descriptionEn: "Date-grouped activity items with field diffs and expandable metadata.",
      },
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启内置顶部关键字检索框。",
        descriptionEn: "Show built-in instant search input.",
      },
      {
        name: "emptyLabel",
        type: "string",
        descriptionZh: "筛选无结果时的空状态提示。",
        descriptionEn: "Custom empty state message.",
      },
    ],
    renderDemo: (locale) => <ActivityFeedDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex justify-between text-[var(--tone-ink)]">
          <span className="font-medium">Lin Wei</span>
          <span className="font-mono text-[var(--tone-ink-faint)]">14:26</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[8px]">
          <span className="rounded bg-[var(--tone-danger-soft)] px-1 text-[var(--tone-danger-ink)] line-through">
            1200
          </span>
          <span>→</span>
          <span className="rounded bg-[var(--tone-success-soft)] px-1 text-[var(--tone-success-ink)]">
            2400
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "kanban-board",
    name: "Kanban Board",
    nameZh: "看板视图",
    exportName: "ToneKanbanBoard",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["kanban", "board", "columns", "tasks", "wip", "sprint", "看板", "任务流"],
    wideStage: true,
    code: `import { ToneKanbanBoard } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [cards, setCards] = React.useState([
    { id: "1", columnId: "todo", code: "TN-430", title: "Audit heatmap keyboard focus", priority: "medium" as const },
    { id: "2", columnId: "doing", code: "TN-432", title: "Ship L3 docs catalog", priority: "high" as const },
  ]);

  return (
    <ToneKanbanBoard
      columns={[
        { id: "todo", title: "Backlog" },
        { id: "doing", title: "In Progress", wipLimit: 3 },
        { id: "done", title: "Done" },
      ]}
      cards={cards}
      onMoveCard={(cardId, toCol) =>
        setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, columnId: toCol } : c)))
      }
    />
  );
}`,
    props: [
      {
        name: "columns",
        type: "ReadonlyArray<ToneKanbanColumn>",
        descriptionZh: "看板泳道列配置，支持状态色点与 WIP 上限提示。",
        descriptionEn: "Kanban column definitions with optional dot color and WIP limit.",
      },
      {
        name: "cards",
        type: "ReadonlyArray<ToneKanbanCard>",
        descriptionZh: "任务卡片数据数组。",
        descriptionEn: "Task card items across columns.",
      },
      {
        name: "onMoveCard",
        type: "(cardId: string, toColumnId: string) => void",
        descriptionZh: "跨列拖拽或快捷移动卡片时的回调。",
        descriptionEn: "Fired when a card moves to another column.",
      },
      {
        name: "onAddCard",
        type: "(columnId: string, title: string) => void",
        descriptionZh: "列内快速新建卡片回调。",
        descriptionEn: "Optional inline quick-add handler per column.",
      },
      {
        name: "density",
        type: '"comfortable" | "compact"',
        defaultValue: '"comfortable"',
        descriptionZh: "卡片密度模式。",
        descriptionEn: "Card spacing density.",
      },
    ],
    renderDemo: (locale) => <KanbanBoardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-3 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 shadow-[var(--tone-shadow-xs)]">
        {[2, 2, 1].map((count, colIdx) => (
          <div key={colIdx} className="space-y-1 rounded bg-[var(--tone-bg-subtle)] p-1">
            <div className="h-1 w-6 rounded-full bg-[var(--tone-border-strong)]" />
            {Array.from({ length: count }, (_, cardIdx) => (
              <div
                key={cardIdx}
                className="h-3.5 rounded-[3px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
              />
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    slug: "permission-matrix",
    name: "Permission Matrix",
    nameZh: "权限矩阵",
    exportName: "TonePermissionMatrix",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["rbac", "acl", "roles", "permissions", "matrix", "security", "权限矩阵", "角色管理"],
    wideStage: true,
    code: `import { TonePermissionMatrix } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [value, setValue] = React.useState({
    owner: { deploy: true },
    viewer: { deploy: false },
  });

  return (
    <TonePermissionMatrix
      roles={[{ id: "owner", label: "Owner" }, { id: "viewer", label: "Viewer" }]}
      resources={[{ id: "deploy", group: "Ops", label: "Deploy production" }]}
      value={value}
      inherited={{ owner: { deploy: true } }}
      onSave={setValue}
    />
  );
}`,
    props: [
      {
        name: "roles",
        type: "ReadonlyArray<TonePermissionRole>",
        descriptionZh: "列头角色定义，支持整列批量勾选。",
        descriptionEn: "Role columns with column-wide batch toggling.",
      },
      {
        name: "resources",
        type: "ReadonlyArray<TonePermissionResource>",
        descriptionZh: "行权限资源定义，支持按 group 分组归类。",
        descriptionEn: "Permission resources grouped by optional category.",
      },
      {
        name: "value",
        type: "TonePermissionMap",
        descriptionZh: "roleId → resourceId → boolean 权限状态映射表。",
        descriptionEn: "Nested map of roleId to resourceId grants.",
      },
      {
        name: "inherited",
        type: "TonePermissionMap",
        descriptionZh: "继承锁定权限表，显示锁图标且禁止局部关闭。",
        descriptionEn: "Locked inherited grants that cannot be toggled locally.",
      },
      {
        name: "onSave",
        type: "(next: TonePermissionMap) => void",
        descriptionZh: "传入后自动追踪草稿变更并在底部浮现液态玻璃保存条。",
        descriptionEn: "Enables draft diff tracking with floating Liquid Glass save bar.",
      },
    ],
    renderDemo: (locale) => <PermissionMatrixDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 font-mono text-[8px] shadow-[var(--tone-shadow-xs)]">
        <div className="grid grid-cols-4 pb-1 text-[var(--tone-ink-faint)]">
          <span>Scope</span>
          <span className="text-center">Own</span>
          <span className="text-center">Mnt</span>
          <span className="text-center">Vwr</span>
        </div>
        <div className="grid grid-cols-4 border-t border-[var(--tone-border-subtle)] py-1">
          <span className="text-[var(--tone-ink)]">Deploy</span>
          <span className="text-center text-[var(--tone-ink-muted)]">🔒</span>
          <span className="text-center text-[var(--tone-success-ink)]">✓</span>
          <span className="text-center text-[var(--tone-ink-faint)]">–</span>
        </div>
      </div>
    ),
  },
  {
    slug: "api-key-list",
    name: "API Key List",
    nameZh: "密钥管理列表",
    exportName: "ToneApiKeyList",
    category: "patterns",
    registryItem: "patterns",
    keywords: ["api", "key", "token", "secret", "rotate", "revoke", "密钥管理", "访问令牌"],
    wideStage: true,
    code: `import { ToneApiKeyList } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [items, setItems] = React.useState([
    {
      id: "1",
      name: "Production Edge CI",
      prefix: "tk_live_9f2a",
      secret: "tk_live_9f2a8c41e0b7d312f68a",
      scope: "read-write",
      status: "active" as const,
    },
  ]);

  return (
    <ToneApiKeyList
      items={items}
      onRevoke={(id) => setItems((prev) => prev.filter((k) => k.id !== id))}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneApiKeyItem>",
        descriptionZh: "API 密钥列表，支持掩码显示、一键复制及有效期状态标识。",
        descriptionEn: "API key records with masked reveal, copy, and expiry badges.",
      },
      {
        name: "scopes",
        type: "ReadonlyArray<{ value: string; label: string }>",
        descriptionZh: "新建密钥表单可选权限范围列表。",
        descriptionEn: "Selectable scopes in the create-key form.",
      },
      {
        name: "onCreate",
        type: "(payload: { name: string; scope: string }) => ToneApiKeyItem | void",
        descriptionZh: "新建密钥回调；返回新条目时自动展示一次性明文复制横幅。",
        descriptionEn: "Creates a key and reveals a one-time copy banner when returned.",
      },
      {
        name: "onRotate / onRevoke",
        type: "(id: string) => void",
        descriptionZh: "密钥轮换与二次确认吊销回调。",
        descriptionEn: "Handlers for rotating or revoking an API key.",
      },
    ],
    renderDemo: (locale) => <ApiKeyListDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left font-mono text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between">
          <span className="font-medium text-[var(--tone-ink)]">Edge CI</span>
          <span className="text-[var(--tone-success-ink)]">● active</span>
        </div>
        <div className="flex items-center justify-between text-[var(--tone-ink-muted)]">
          <span>tk_live_••••</span>
          <span>read-write</span>
        </div>
      </div>
    ),
  },
  {
    slug: "pricing-table",
    name: "Pricing Table",
    nameZh: "定价方案表",
    exportName: "TonePricingTable",
    category: "patterns",
    registryItem: "patterns",
    keywords: [
      "pricing",
      "plans",
      "billing",
      "subscription",
      "tiers",
      "saas",
      "定价表",
      "订阅方案",
    ],
    wideStage: true,
    code: `import { TonePricingTable } from "@/components/tone/patterns";

export function Example() {
  return (
    <TonePricingTable
      defaultBilling="yearly"
      yearlySavingsLabel="Save 25%"
      tiers={[
        { id: "starter", name: "Starter", monthlyPrice: 0, yearlyPrice: 0, ctaLabel: "Start free", features: ["Core UI"] },
        { id: "pro", name: "Pro", monthlyPrice: 39, yearlyPrice: 29, featured: true, badge: "Popular", ctaLabel: "Upgrade", features: ["All L3 Suites"] },
      ]}
    />
  );
}`,
    props: [
      {
        name: "tiers",
        type: "ReadonlyArray<TonePricingTier>",
        descriptionZh: "定价档位列表，支持推荐高亮、月/年双价格与权益清单。",
        descriptionEn: "Pricing tier cards with monthly/yearly rates and feature lists.",
      },
      {
        name: "billing / defaultBilling",
        type: '"monthly" | "yearly"',
        defaultValue: '"yearly"',
        descriptionZh: "当前计费周期，切换时数字自动平滑滚动更新。",
        descriptionEn: "Billing cadence toggle with smooth rolling price transitions.",
      },
      {
        name: "comparisonRows",
        type: "ReadonlyArray<TonePricingComparisonRow>",
        descriptionZh: "可选底部功能矩阵对比表。",
        descriptionEn: "Optional feature comparison matrix below tier cards.",
      },
      {
        name: "onSelectTier",
        type: "(tier: TonePricingTier, billing: 'monthly' | 'yearly') => void",
        descriptionZh: "点击任意档位 CTA 按钮时的回调。",
        descriptionEn: "Callback fired when a tier CTA button is clicked.",
      },
    ],
    renderDemo: (locale) => <PricingTableDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-3 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-center font-mono text-[8px] shadow-[var(--tone-shadow-xs)]">
        <div className="rounded border border-[var(--tone-border-subtle)] py-1.5 text-[var(--tone-ink-muted)]">
          $0
        </div>
        <div className="rounded border border-[var(--tone-primary)] bg-[var(--tone-bg-selected)] py-1.5 font-semibold text-[var(--tone-ink)]">
          $29
        </div>
        <div className="rounded border border-[var(--tone-border-subtle)] py-1.5 text-[var(--tone-ink-muted)]">
          Custom
        </div>
      </div>
    ),
  },
];
