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
} from "@registry/systems/brands/tone/modules/patterns";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneListCell } from "@registry/systems/brands/tone/modules/ui/list-cell";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { type LocaleCopyFn, useLocaleCopy } from "@/lib/i18n";
import {
  ALDER_BRAND,
  ALDER_MEMBERS,
  ALDER_TICKETS,
  ALDER_TIMESTAMPS,
  alderMemberName,
} from "./demo-universe";
import type { ComponentDocEntry } from "./types";

function ShortcutRecorderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [paletteKey, setPaletteKey] = React.useState("mod+k");
  const [inspectorKey, setInspectorKey] = React.useState("mod+shift+i");

  return (
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("打开命令面板", "Open command palette")}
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
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("切换属性检查器", "Toggle property inspector")}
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
  const t = useLocaleCopy("components-blocks", locale);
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
      title: t("基础配置", "General"),
      fields: [
        {
          id: "service",
          label: t("服务名", "Service"),
          kind: "text",
          value: draft.service,
          mono: true,
          dirty: draft.service !== saved.service,
        },
        {
          id: "status",
          label: t("运行态", "Status"),
          kind: "select",
          value: draft.status,
          dirty: draft.status !== saved.status,
          options: [
            { value: "healthy", label: t("健康", "Healthy"), dotColor: "var(--tone-success)" },
            {
              value: "degraded",
              label: t("降级", "Degraded"),
              dotColor: "var(--tone-warning)",
            },
            {
              value: "draining",
              label: t("下线中", "Draining"),
              dotColor: "var(--tone-danger)",
            },
          ],
        },
        {
          id: "tags",
          label: t("标签", "Tags"),
          kind: "tags",
          value: draft.tags,
          dirty: draft.tags.join(",") !== saved.tags.join(","),
        },
      ],
    },
    {
      id: "runtime",
      title: t("流量策略", "Traffic Policy"),
      fields: [
        {
          id: "timeoutMs",
          label: t("超时上限", "Timeout"),
          kind: "number",
          value: draft.timeoutMs,
          unit: "ms",
          mono: true,
          dirty: draft.timeoutMs !== saved.timeoutMs,
        },
        {
          id: "canary",
          label: t("灰度放量", "Canary"),
          kind: "boolean",
          value: draft.canary,
          dirty: draft.canary !== saved.canary,
        },
        {
          id: "region",
          label: t("集群", "Cluster"),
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
        return {
          ...prev,
          tags: nextValue.filter((tag): tag is string => typeof tag === "string"),
        };
      }
      return prev;
    });
  };

  return (
    <div className="w-full max-w-sm">
      <TonePropertyInspector
        title="edge-gateway"
        headerAction={<ToneBadge tone="success">v2.4</ToneBadge>}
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

function MasterDetailDemo({ locale }: { locale: Locale }) {
  const tMeta = useLocaleCopy("components-meta", locale);
  const [selectedId, setSelectedId] = React.useState<string | null>("t-1");
  const active = ALDER_TICKETS.find((ticket) => ticket.id === selectedId) ?? null;

  return (
    <div className="w-full">
      <ToneMasterDetail
        className="h-[310px]"
        itemIds={ALDER_TICKETS.map((ticket) => ticket.id)}
        selectedId={selectedId}
        onSelectId={setSelectedId}
        mobileDetailTitle={active ? active.code : undefined}
        locale={locale}
        master={
          <div className="divide-y divide-[var(--tone-border-subtle)]">
            {ALDER_TICKETS.map((ticket) => {
              const isSelected = ticket.id === selectedId;
              return (
                <ToneListCell
                  key={ticket.id}
                  title={tMeta(ticket.titleZh, ticket.titleEn)}
                  description={<span className="font-mono">{ticket.code}</span>}
                  value={
                    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]">
                      {tMeta(ticket.updatedZh, ticket.updatedEn)}
                    </span>
                  }
                  showChevron={false}
                  onClick={() => setSelectedId(ticket.id)}
                  className={isSelected ? "bg-[var(--tone-bg-selected)]" : undefined}
                />
              );
            })}
          </div>
        }
        detail={
          active ? (
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
                  >
                    {active.status}
                  </ToneBadge>
                </div>
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {alderMemberName(active.ownerId, locale)}
                </span>
              </div>
              <h4 className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {tMeta(active.titleZh, active.titleEn)}
              </h4>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {tMeta(active.summaryZh, active.summaryEn)}
              </p>
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                scope: {active.scope}
              </div>
            </div>
          ) : null
        }
      />
    </div>
  );
}

function createInitialNotifications(
  locale: Locale,
  t: LocaleCopyFn,
  tMeta: LocaleCopyFn
): ToneNotificationItem[] {
  return [
    {
      id: "n1",
      category: "approval",
      actor: alderMemberName("zhiyao", locale),
      title: t("请求审批格尔木 B3 固件 3.4.2", "Requested approval for firmware 3.4.2"),
      body: t(
        "包含低温充电倍率限幅与 36 台 PCS 控制器同步策略。",
        "Includes sub-zero C-rate throttling across 36 PCS units."
      ),
      timestamp: tMeta(ALDER_TIMESTAMPS.justNow.zh, ALDER_TIMESTAMPS.justNow.en),
      read: false,
      actionLabel: t("批准下发", "Approve"),
    },
    {
      id: "n2",
      category: "mention",
      actor: alderMemberName("mina", locale),
      title: t("在 AG-214 中提到了你", "Mentioned you in AG-214"),
      body: t(
        "请确认 -12°C 阈值曲线与北海道风场安全回退阈值是否一致。",
        "Please confirm -12°C threshold matches Hokkaido safety fallback."
      ),
      timestamp: tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en),
      read: false,
    },
    {
      id: "n3",
      category: "system",
      title: t("场站遥测巡检全部通过", "Station telemetry checks passed"),
      body: t("46 座场站 · 0 异常 · 37 ms P95", "46 stations · 0 faults · 37 ms P95"),
      timestamp: tMeta(ALDER_TIMESTAMPS.yesterday.zh, ALDER_TIMESTAMPS.yesterday.en),
      read: true,
    },
    {
      id: "n4",
      category: "update",
      title: t("鹿特丹港区网关证书已自动续期", "Rotterdam gateway TLS cert renewed"),
      timestamp: tMeta(ALDER_TIMESTAMPS.nov28.zh, ALDER_TIMESTAMPS.nov28.en),
      read: true,
    },
  ];
}

function NotificationCenterDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [items, setItems] = React.useState<ToneNotificationItem[]>(() =>
    createInitialNotifications(locale, t, tMeta)
  );
  const [quietHours, setQuietHours] = React.useState(false);

  React.useEffect(() => {
    setItems(createInitialNotifications(locale, t, tMeta));
  }, [locale, t, tMeta]);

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
          },
        }
      : item
  );

  const unread = items.filter((i) => !i.read).length;

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {tMeta(ALDER_BRAND.studioZh, ALDER_BRAND.studioEn)}
        </div>
        <div className="flex items-center gap-2">
          {unread === 0 ? (
            <ToneButton
              size="sm"
              variant="ghost"
              onClick={() => setItems(createInitialNotifications(locale, t, tMeta))}
            >
              {t("重置", "Reset")}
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
    </div>
  );
}

function ActivityFeedDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);

  const items = React.useMemo<ToneActivityFeedItem[]>(
    () => [
      {
        id: "a1",
        dateGroup: t("今天", "Today"),
        actor: tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en),
        action: t("更新了低温充电倍率限幅", "updated sub-zero C-rate cap"),
        target: "qinghai-b3-pcs",
        scope: "dispatch",
        tone: "info",
        timestamp: "09:14",
        changes: [
          { field: "charge_c_rate", before: "0.65C", after: "0.42C" },
          { field: "debounce_sec", before: "30", after: "90" },
        ],
        metadata: {
          actorRole: "architect",
          commit: ALDER_BRAND.commitHash,
          region: ALDER_BRAND.region,
        },
      },
      {
        id: "a2",
        dateGroup: t("今天", "Today"),
        actor: "Telemetry Sync",
        action: t("完成华东储能场站遥测核验", "verified storage telemetry batch"),
        target: "qinghai-b3.aldergrid.org",
        scope: "telemetry",
        tone: "success",
        timestamp: "08:52",
        metadata: { stations: 46, p95Ms: 37 },
      },
      {
        id: "a3",
        dateGroup: t("昨天", "Yesterday"),
        actor: tMeta(ALDER_MEMBERS[2].zh, ALDER_MEMBERS[2].en),
        action: t("吊销了过期边缘网关密钥", "revoked expired ingest key"),
        target: "ag_stg_19e4",
        scope: "security",
        tone: "warning",
        timestamp: "16:42",
      },
    ],
    [t, tMeta]
  );

  return (
    <div className="w-full max-w-lg">
      <ToneActivityFeed items={items} searchable locale={locale} />
    </div>
  );
}

function createInitialKanbanCards(locale: Locale, t: LocaleCopyFn): ToneKanbanCard[] {
  return [
    {
      id: "k1",
      columnId: "todo",
      code: "AG-219",
      title: t("补充逆变器离线 90 秒二次确认防抖", "Add 90s inverter offline alert debounce"),
      priority: "medium",
      assignee: alderMemberName("linqi", locale),
      tags: ["telemetry", "alerts"],
    },
    {
      id: "k2",
      columnId: "doing",
      code: "AG-214",
      title: t("校准格尔木 B3 低温充电倍率阈值", "Calibrate Golmud B3 sub-zero C-rate"),
      priority: "high",
      assignee: alderMemberName("zhiyao", locale),
      tags: ["storage", "pcs"],
    },
    {
      id: "k3",
      columnId: "doing",
      code: "AG-227",
      title: t("验证北海道风场固件签名回滚通道", "Verify Hokkaido wind rollback signing"),
      priority: "urgent",
      assignee: alderMemberName("mina", locale),
      tags: ["firmware"],
    },
    {
      id: "k4",
      columnId: "done",
      code: "AG-223",
      title: t("核对鹿特丹港区微网峰谷电价切换日志", "Audit Rotterdam tariff switch logs"),
      priority: "low",
      assignee: alderMemberName("alexandrina", locale),
      tags: ["audit"],
    },
  ];
}

function KanbanBoardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [selectedId, setSelectedId] = React.useState<string | null>("k2");
  const [cards, setCards] = React.useState<ToneKanbanCard[]>(() =>
    createInitialKanbanCards(locale, t)
  );

  React.useEffect(() => {
    setCards(createInitialKanbanCards(locale, t));
  }, [locale, t]);

  const columns: ToneKanbanColumn[] = [
    { id: "todo", title: t("待规划", "Backlog"), dotColor: "var(--tone-ink-muted)" },
    {
      id: "doing",
      title: t("进行中", "In Progress"),
      dotColor: "var(--tone-accent)",
      wipLimit: 3,
    },
    { id: "done", title: t("已完成", "Done"), dotColor: "var(--tone-success)" },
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
              code: `AG-${230 + prev.length}`,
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
  { id: "owner", label: "Owner" },
  { id: "maintainer", label: "Maintainer" },
  { id: "viewer", label: "Viewer" },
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
  const t = useLocaleCopy("components-blocks", locale);
  const [matrix, setMatrix] = React.useState<TonePermissionMap>(INITIAL_PERMISSIONS);

  const resources = React.useMemo<TonePermissionResource[]>(
    () => [
      {
        id: "reg:read",
        group: t("遥测", "Telemetry"),
        label: t("读取场站实时遥测", "Read station telemetry"),
      },
      {
        id: "reg:publish",
        group: t("调度", "Dispatch"),
        label: t("下发充放电限幅策略", "Push charge policies"),
      },
      {
        id: "deploy:preview",
        group: t("固件", "Firmware"),
        label: t("创建灰度演练窗口", "Stage firmware dry-run"),
      },
      {
        id: "deploy:prod",
        group: t("固件", "Firmware"),
        label: t("推送生产逆变器集群", "Roll out to fleet"),
      },
      {
        id: "keys:manage",
        group: t("安全", "Security"),
        label: t("轮换与吊销网关密钥", "Rotate & revoke ingest keys"),
      },
    ],
    [t]
  );

  return (
    <div className="w-full">
      <TonePermissionMatrix
        roles={PERMISSION_ROLES}
        resources={resources}
        value={matrix}
        inherited={INHERITED_PERMISSIONS}
        locale={locale}
        onSave={setMatrix}
      />
    </div>
  );
}

function createInitialApiKeys(t: LocaleCopyFn, tMeta: LocaleCopyFn): ToneApiKeyItem[] {
  return [
    {
      id: "key-1",
      name: t("边缘遥测写入网关", "Edge Telemetry Ingest"),
      prefix: "ag_live_7d3c",
      secret: "ag_live_7d3c9b41e0a8f215d60e",
      scope: "read-write",
      lastUsed: tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en),
      expiresAt: "2027-06-15",
      status: "active",
    },
    {
      id: "key-2",
      name: t("季度研报只读通道", "Quarterly Report Reader"),
      prefix: "ag_read_41f8",
      secret: "ag_read_41f877b29e0411ac9b20",
      scope: "read-only",
      lastUsed: tMeta(ALDER_TIMESTAMPS.yesterday.zh, ALDER_TIMESTAMPS.yesterday.en),
      expiresAt: "2026-12-28",
      status: "expiring",
    },
    {
      id: "key-3",
      name: t("测试场站模拟器", "Staging Site Simulator"),
      prefix: "ag_stg_19e4",
      secret: "ag_stg_19e433f8901c22e47d11",
      scope: "read-only",
      lastUsed: tMeta(ALDER_TIMESTAMPS.nov28.zh, ALDER_TIMESTAMPS.nov28.en),
      expiresAt: "2026-11-30",
      status: "expired",
    },
  ];
}

function ApiKeyListDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [keys, setKeys] = React.useState<ToneApiKeyItem[]>(() => createInitialApiKeys(t, tMeta));

  React.useEffect(() => {
    setKeys(createInitialApiKeys(t, tMeta));
  }, [t, tMeta]);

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
            lastUsed: t("刚刚", "Just now"),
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
                lastUsed: t("刚轮换", "Rotated now"),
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
  const t = useLocaleCopy("components-blocks", locale);
  const [activeTierId, setActiveTierId] = React.useState<string | null>(null);

  const tiers = React.useMemo<TonePricingTier[]>(
    () => [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: 0,
        yearlyPrice: 0,
        unit: t("/月", "/mo"),
        ctaLabel:
          activeTierId === "starter" ? t("当前方案", "Selected") : t("免费开始", "Start free"),
        features: [
          t("全部开源基础组件", "All open-source UI primitives"),
          t("CLI 本地源码安装", "CLI source install"),
          t("社区讨论支持", "Community support"),
        ],
      },
      {
        id: "pro",
        name: "Pro",
        monthlyPrice: 39,
        yearlyPrice: 29,
        unit: t("/席位/月", "/seat/mo"),
        badge: t("推荐", "Popular"),
        featured: true,
        ctaLabel:
          activeTierId === "pro" ? t("已选择 Pro", "Selected") : t("升级 Pro", "Upgrade to Pro"),
        features: [
          t("含 AI / 图表 / SaaS 全部专业套件", "Full AI, Charts & SaaS suites"),
          t("私有组件库与多品牌主题", "Private registry & brand themes"),
          t("远程 MCP 文档索引", "Remote MCP docs index"),
        ],
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: t("定制", "Custom"),
        yearlyPrice: t("定制", "Custom"),
        ctaLabel:
          activeTierId === "enterprise"
            ? t("已选择", "Selected")
            : t("联系架构团队", "Contact sales"),
        features: [
          t("SSO / SCIM 权限矩阵同步", "SSO / SCIM permission sync"),
          t("私有化镜像与审计日志", "Self-hosted mirror & audit logs"),
          t("专属设计工程顾问", "Dedicated design engineering"),
        ],
      },
    ],
    [activeTierId, t]
  );

  const comparisonRows = React.useMemo<TonePricingComparisonRow[]>(
    () => [
      {
        id: "r1",
        label: t("垂直业务套件", "Vertical suites"),
        values: { starter: false, pro: true, enterprise: true },
      },
      {
        id: "r2",
        label: t("私有组件注册表", "Private registry"),
        values: { starter: false, pro: "3 workspaces", enterprise: "Unlimited" },
      },
      {
        id: "r3",
        label: t("审计日志留存", "Audit log retention"),
        values: { starter: "7d", pro: "90d", enterprise: "365d+" },
      },
    ],
    [t]
  );

  return (
    <div className="w-full">
      <TonePricingTable
        tiers={tiers}
        comparisonRows={comparisonRows}
        defaultBilling="yearly"
        yearlySavingsLabel={t("年付省 25%", "Save 25%")}
        locale={locale}
        onSelectTier={(tier) => setActiveTierId(tier.id)}
      />
    </div>
  );
}

export const PATTERNS_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "shortcut-recorder",
    name: "Shortcut Recorder",
    nameZh: "快捷键录制器",
    exportName: "ToneShortcutRecorder",
    category: "blocks",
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
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          Palette
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink)]">
            ⌘
          </kbd>
          <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink)]">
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
    category: "blocks",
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
      <div className="w-48 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          edge-gateway
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--tone-ink-muted)]">Status</span>
          <span className="text-[var(--tone-success-ink)]">● Healthy</span>
        </div>
        <div className="flex justify-between font-mono">
          <span className="text-[var(--tone-ink-muted)]">Timeout</span>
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
    category: "blocks",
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
      <div className="grid min-h-[64px] w-56 grid-cols-5 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="col-span-2 space-y-1 border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1.5 text-[length:calc(13px*var(--tone-font-scale,1))]">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5 font-mono text-[var(--tone-ink)]">
            AG-214
          </div>
          <div className="px-1.5 font-mono text-[var(--tone-ink-muted)]">AG-219</div>
        </div>
        <div className="col-span-3 space-y-1.5 p-2 text-left">
          <div className="truncate font-medium text-[var(--tone-ink)]">Golmud B3 C-rate</div>
          <div className="h-1.5 w-16 rounded-full bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "notification-center",
    name: "Notification Center",
    nameZh: "通知中心",
    exportName: "ToneNotificationCenter",
    category: "blocks",
    registryItem: "patterns",
    keywords: ["notification", "inbox", "bell", "alerts", "unread", "通知中心", "消息铃铛"],
    code: `import { ToneNotificationCenter } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [items, setItems] = React.useState([
    { id: "1", category: "approval" as const, title: "Approve firmware 3.4.2 rollout", timestamp: "Today 09:14", read: false },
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
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          Notifications
        </span>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--tone-accent)] px-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink-on-accent)]">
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
    category: "blocks",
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
          actor: "Shen Zhiyao",
          action: "updated C-rate cap",
          target: "qinghai-b3-pcs",
          timestamp: "09:14",
          changes: [{ field: "charge_c_rate", before: "0.65C", after: "0.42C" }],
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
      <div className="w-48 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex justify-between text-[var(--tone-ink)]">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
            Shen Zhiyao
          </span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            09:14
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 text-[var(--tone-danger-ink)] line-through">
            0.65C
          </span>
          <span>→</span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 text-[var(--tone-success-ink)]">
            0.42C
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
    category: "blocks",
    registryItem: "patterns",
    keywords: ["kanban", "board", "columns", "tasks", "wip", "sprint", "看板", "任务流"],
    wideStage: true,
    code: `import { ToneKanbanBoard } from "@/components/tone/patterns";
import * as React from "react";

export function Example() {
  const [cards, setCards] = React.useState([
    { id: "1", columnId: "todo", code: "AG-219", title: "Add 90s inverter offline debounce", priority: "medium" as const },
    { id: "2", columnId: "doing", code: "AG-214", title: "Calibrate Golmud B3 sub-zero C-rate", priority: "high" as const },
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
      <div className="grid w-44 grid-cols-3 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
        {[2, 2, 1].map((count, colIdx) => (
          <div
            key={colIdx}
            className="space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1"
          >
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
    category: "blocks",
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
        descriptionZh: "传入后自动追踪草稿变更并在底部浮现浮层玻璃保存条。",
        descriptionEn: "Enables draft diff tracking with floating Overlay Glass save bar.",
      },
    ],
    renderDemo: (locale) => <PermissionMatrixDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="grid grid-cols-3 pb-1 text-[var(--tone-ink-muted)]">
          <span>Scope</span>
          <span className="text-center">Admin</span>
          <span className="text-center">User</span>
        </div>
        <div className="grid grid-cols-3 border-t border-[var(--tone-border-subtle)] py-1">
          <span className="text-[var(--tone-ink)]">Deploy</span>
          <span className="text-center text-[var(--tone-success-ink)]">✓</span>
          <span className="text-center text-[var(--tone-ink-muted)]">–</span>
        </div>
      </div>
    ),
  },
  {
    slug: "api-key-list",
    name: "API Key List",
    nameZh: "密钥管理列表",
    exportName: "ToneApiKeyList",
    category: "blocks",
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
      <div className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            Edge CI
          </span>
          <span className="text-[var(--tone-success-ink)]">● active</span>
        </div>
        <div className="text-[var(--tone-ink-muted)]">tk_live_9f2a••••</div>
      </div>
    ),
  },
  {
    slug: "pricing-table",
    name: "Pricing Table",
    nameZh: "定价方案表",
    exportName: "TonePricingTable",
    category: "blocks",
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
        { id: "pro", name: "Pro", monthlyPrice: 39, yearlyPrice: 29, featured: true, badge: "Popular", ctaLabel: "Upgrade", features: ["All Pro Suites"] },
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
      <div className="grid w-52 grid-cols-3 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-center font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-1.5 text-[var(--tone-ink-muted)]">
          $0
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] py-1.5 font-semibold text-[var(--tone-ink)] ring-1 ring-[var(--tone-primary)]">
          $29
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-1.5 text-[var(--tone-ink-muted)]">
          $99
        </div>
      </div>
    ),
  },
];
