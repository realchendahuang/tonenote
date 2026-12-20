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
import { Bell, BellOff } from "lucide-react";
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

function ShortcutRecorderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [binding, setBinding] = React.useState("mod+k");
  const [conflictKey, setConflictKey] = React.useState<string | null>(null);
  const conflictTarget = "mod+shift+i";

  return (
    <div className="w-full max-w-[236px] space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start">
      <div className="flex items-center justify-between gap-2 text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="font-medium text-[var(--tone-ink)]">
          {t("命令面板", "Command palette")}
        </span>
        <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
          {conflictKey ? t("冲突", "Conflict") : "⌘⇧I"}
        </span>
      </div>
      <ToneShortcutRecorder
        value={binding}
        onChange={(next) => {
          setConflictKey(null);
          setBinding(next);
        }}
        conflictKeys={[conflictTarget]}
        onConflict={(keys) => setConflictKey(keys)}
        locale={locale}
        className="w-full"
      />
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
  service: "docs-sync",
  status: "healthy",
  timeoutMs: 1200,
  canary: true,
  tags: ["handbook", "sync"],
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
            { value: "healthy", label: t("正常", "Healthy"), dotColor: "var(--tone-success)" },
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
      title: t("同步策略", "Sync Policy"),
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
          label: t("灰度同步", "Canary"),
          kind: "boolean",
          value: draft.canary,
          dirty: draft.canary !== saved.canary,
        },
        {
          id: "region",
          label: t("区域", "Region"),
          kind: "readonly",
          value: "cn-east-1",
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
        title="docs-sync"
        headerAction={<ToneBadge tone="success">v3.4</ToneBadge>}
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
  const t = useLocaleCopy("components-blocks", locale);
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
                    {active.status === "done"
                      ? t("已完成", "Done")
                      : active.status === "review"
                        ? t("待审阅", "Review")
                        : t("待处理", "Open")}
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
                {t("范围：", "Scope: ")}
                {active.scope}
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
      title: t("请求审阅《文档同步协议 v3.4》", "Requested review for Doc Sync Spec v3.4"),
      body: t(
        "包含游标分页上限与弱网 90 秒重连防抖说明。",
        "Includes 100-row cursor cap and 90s reconnect debounce notes."
      ),
      timestamp: tMeta(ALDER_TIMESTAMPS.justNow.zh, ALDER_TIMESTAMPS.justNow.en),
      read: false,
      actionLabel: t("批准发布", "Approve"),
    },
    {
      id: "n2",
      category: "mention",
      actor: alderMemberName("mina", locale),
      title: t("在 TN-214 中提到了你", "Mentioned you in TN-214"),
      body: t(
        "请确认 iOS 软键盘升起时的底部工具栏间距。",
        "Please confirm bottom toolbar inset when the iOS keyboard opens."
      ),
      timestamp: tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en),
      read: false,
    },
    {
      id: "n3",
      category: "system",
      title: t("知识库外链巡检全部通过", "Docs link audit passed"),
      body: t("148 份文档 · 0 死链 · 37 ms P95", "148 docs · 0 broken links · 37 ms P95"),
      timestamp: tMeta(ALDER_TIMESTAMPS.yesterday.zh, ALDER_TIMESTAMPS.yesterday.en),
      read: true,
    },
    {
      id: "n4",
      category: "update",
      title: t("handbook.tonenote.app 证书已自动续期", "handbook.tonenote.app TLS cert renewed"),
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
  const [tab, setTab] = React.useState<"all" | "unread">("all");

  React.useEffect(() => {
    setItems(createInitialNotifications(locale, t, tMeta));
  }, [locale, t, tMeta]);

  const markRead = (id: string) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, read: true } : it)));
  const markAllRead = () => setItems((prev) => prev.map((it) => ({ ...it, read: true })));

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
  const visible = tab === "unread" ? enriched.filter((it) => !it.read) : enriched;

  return (
    <div className="w-full max-w-md space-y-2.5">
      <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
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
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
            locale={locale}
          />
        </div>
      </div>

      {/* Inline expanded preview so users can read and triage notifications on load */}
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "all", label: t("全部", "All") },
                { id: "unread", label: t("未读", "Unread") },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={tab === opt.id}
                onClick={() => setTab(opt.id)}
                className={
                  tab === opt.id
                    ? "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                    : "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                }
              >
                {opt.label}
                {opt.id === "unread" && unread > 0 ? (
                  <span className="tone-tabular ms-1 text-[var(--tone-accent-ink)]">{unread}</span>
                ) : null}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-pressed={quietHours}
              aria-label={t("切换勿扰模式", "Toggle quiet hours")}
              onClick={() => setQuietHours((q) => !q)}
              className={
                quietHours
                  ? "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }
            >
              {quietHours ? (
                <BellOff className="size-3.5" strokeWidth={1.6} />
              ) : (
                <Bell className="size-3.5" strokeWidth={1.6} />
              )}
            </button>
            {unread > 0 ? (
              <ToneButton size="sm" variant="ghost" onClick={markAllRead}>
                {t("全部已读", "Mark all read")}
              </ToneButton>
            ) : null}
          </div>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {visible.length === 0 ? (
            <div className="px-4 py-6 text-center text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("暂无未读通知", "No unread notifications")}
            </div>
          ) : (
            visible.map((item) => (
              <div
                key={item.id}
                className={
                  item.read
                    ? "px-3.5 py-2.5 text-start"
                    : "bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-start"
                }
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      {!item.read ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]"
                        />
                      ) : null}
                      <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {item.title}
                      </span>
                    </div>
                    {item.body ? (
                      <p className="mt-0.5 line-clamp-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {item.body}
                      </p>
                    ) : null}
                  </div>
                  <span className="tone-tabular shrink-0 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
                    {item.timestamp}
                  </span>
                </div>
                {item.actionLabel || !item.read ? (
                  <div className="mt-2 flex items-center justify-end gap-2">
                    {!item.read && !item.onAction ? (
                      <ToneButton size="sm" variant="ghost" onClick={() => markRead(item.id)}>
                        {t("标为已读", "Mark read")}
                      </ToneButton>
                    ) : null}
                    {item.actionLabel && item.onAction ? (
                      <ToneButton size="sm" variant="primary" onClick={item.onAction}>
                        {item.actionLabel}
                      </ToneButton>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))
          )}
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
        action: t("调整分页上限", "updated page cap"),
        target: "handbook-v3",
        scope: t("文档", "Docs"),
        tone: "info",
        timestamp: "09:14",
        changes: [
          { field: "page_cap", before: "50", after: "100" },
          { field: "debounce_sec", before: "30", after: "90" },
        ],
        metadata: {
          actorRole: t("产品负责人", "Product Lead"),
          commit: ALDER_BRAND.commitHash,
          region: ALDER_BRAND.region,
        },
      },
      {
        id: "a2",
        dateGroup: t("今天", "Today"),
        actor: t("文档同步", "Docs Sync"),
        action: t("完成外链巡检", "audited links"),
        target: "docs-index",
        scope: t("巡检", "Audit"),
        tone: "success",
        timestamp: "08:52",
        metadata: { docs: 148, p95Ms: 37 },
      },
      {
        id: "a3",
        dateGroup: t("昨天", "Yesterday"),
        actor: tMeta(ALDER_MEMBERS[2].zh, ALDER_MEMBERS[2].en),
        action: t("吊销过期密钥", "revoked key"),
        target: "tn_stg_19e4",
        scope: t("安全", "Security"),
        tone: "warning",
        timestamp: "16:42",
      },
    ],
    [t, tMeta]
  );

  return (
    <div className="w-full max-w-lg min-w-0 break-words">
      <ToneActivityFeed
        items={items}
        searchable
        locale={locale}
        className="min-w-0 [&_code]:max-w-full [&_code]:break-all"
      />
    </div>
  );
}

function createInitialKanbanCards(locale: Locale, t: LocaleCopyFn): ToneKanbanCard[] {
  return [
    {
      id: "k1",
      columnId: "todo",
      code: "TN-219",
      title: t("补充离线编辑 90 秒重连防抖", "Add 90s offline reconnect alert debounce"),
      priority: "medium",
      assignee: alderMemberName("linqi", locale),
      tags: ["sync", "alerts"],
    },
    {
      id: "k2",
      columnId: "doing",
      code: "TN-214",
      title: t("优化移动端编辑器键盘弹出间距", "Refine mobile editor keyboard inset"),
      priority: "high",
      assignee: alderMemberName("zhiyao", locale),
      tags: ["editor", "ios"],
    },
    {
      id: "k3",
      columnId: "doing",
      code: "TN-227",
      title: t("统一双语术语表与校对检查项", "Align bilingual glossary review checks"),
      priority: "urgent",
      assignee: alderMemberName("mina", locale),
      tags: ["i18n"],
    },
    {
      id: "k4",
      columnId: "done",
      code: "TN-223",
      title: t("核对团队月度导出配额与账单明细", "Audit team export quota and billing ledger"),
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
              code: `TN-${230 + prev.length}`,
              title,
              priority: "medium",
            },
          ])
        }
      />
    </div>
  );
}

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

  const roles = React.useMemo<readonly TonePermissionRole[]>(
    () => [
      { id: "owner", label: t("所有者", "Owner") },
      { id: "maintainer", label: t("编辑者", "Maintainer") },
      { id: "viewer", label: t("只读成员", "Viewer") },
    ],
    [t]
  );

  const resources = React.useMemo<TonePermissionResource[]>(
    () => [
      {
        id: "reg:read",
        group: t("文档", "Docs"),
        label: t("读取团队知识库文档", "Read workspace docs"),
      },
      {
        id: "reg:publish",
        group: t("协作", "Review"),
        label: t("合并行内批注与修订", "Merge inline revisions"),
      },
      {
        id: "deploy:preview",
        group: t("发布", "Release"),
        label: t("创建灰度预览链接", "Create preview links"),
      },
      {
        id: "deploy:prod",
        group: t("发布", "Release"),
        label: t("发布至公开手册空间", "Publish to handbook"),
      },
      {
        id: "keys:manage",
        group: t("安全", "Security"),
        label: t("轮换与吊销同步密钥", "Rotate & revoke sync keys"),
      },
    ],
    [t]
  );

  return (
    <div className="w-full">
      <TonePermissionMatrix
        roles={roles}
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
      name: t("文档同步写入密钥", "Doc Sync Ingest Key"),
      prefix: "tn_live_7d3c",
      secret: "tn_live_7d3c9b41e0a8f215d60e",
      scope: t("读写", "read-write"),
      lastUsed: tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en),
      expiresAt: "2027-06-15",
      status: "active",
    },
    {
      id: "key-2",
      name: t("季报只读访问密钥", "Quarterly Report Reader"),
      prefix: "tn_live_41f8",
      secret: "tn_live_41f877b29e0411ac9b20",
      scope: t("只读", "read-only"),
      lastUsed: tMeta(ALDER_TIMESTAMPS.yesterday.zh, ALDER_TIMESTAMPS.yesterday.en),
      expiresAt: "2026-12-28",
      status: "expiring",
    },
    {
      id: "key-3",
      name: t("预发工作区测试密钥", "Staging Workspace Key"),
      prefix: "tn_stg_19e4",
      secret: "tn_stg_19e433f8901c22e47d11",
      scope: t("只读", "read-only"),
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

  const scopes = React.useMemo(
    () => [
      { value: t("读写", "read-write"), label: t("读写", "read-write") },
      { value: t("只读", "read-only"), label: t("只读", "read-only") },
      { value: t("发布", "deploy"), label: t("发布", "deploy") },
    ],
    [t]
  );

  return (
    <div className="w-full">
      <ToneApiKeyList
        items={keys}
        locale={locale}
        scopes={scopes}
        onCreate={({ name, scope }) => {
          const suffix = Math.random().toString(16).slice(2, 10);
          const created: ToneApiKeyItem = {
            id: `key-${Date.now()}`,
            name,
            prefix: `tn_live_${suffix.slice(0, 4)}`,
            secret: `tn_live_${suffix}c49e10ab`,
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
                prefix: `tn_live_${nextHex.slice(0, 4)}`,
                secret: `tn_live_${nextHex}a81d44f0`,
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
        name: t("免费", "Free"),
        monthlyPrice: 0,
        yearlyPrice: 0,
        unit: t("/月", "/mo"),
        ctaLabel:
          activeTierId === "starter" ? t("当前方案", "Selected") : t("免费开始", "Start free"),
        features: [
          t("不限个人笔记与 Markdown 导出", "Unlimited personal notes & MD export"),
          t("7 天历史版本与离线快照", "7-day history & offline snapshots"),
          t("基础全文检索", "Core full-text search"),
        ],
      },
      {
        id: "pro",
        name: t("专业", "Pro"),
        monthlyPrice: 39,
        yearlyPrice: 29,
        unit: t("/席位/月", "/seat/mo"),
        featured: true,
        ctaLabel:
          activeTierId === "pro"
            ? t("已选择专业版", "Selected")
            : t("升级专业版", "Upgrade to Pro"),
        features: [
          t("实时协同编辑与行内批注", "Live co-editing & inline annotations"),
          t("90 天历史版本与双语校对流", "90-day history & bilingual review"),
          t("团队权限与公开手册域名", "Team roles & custom handbook domain"),
        ],
      },
      {
        id: "enterprise",
        name: t("团队", "Team"),
        monthlyPrice: 129,
        yearlyPrice: 99,
        unit: t("/席位/月", "/seat/mo"),
        ctaLabel:
          activeTierId === "enterprise"
            ? t("已选择团队版", "Selected")
            : t("升级团队版", "Upgrade to Team"),
        features: [
          t("无限历史版本与审计日志", "Unlimited history & audit logs"),
          t("SSO / SCIM 成员与权限同步", "SSO / SCIM member & role sync"),
          t("独立同步节点与专属支持", "Dedicated sync node & support"),
        ],
      },
    ],
    [activeTierId, t]
  );

  const comparisonRows = React.useMemo<TonePricingComparisonRow[]>(
    () => [
      {
        id: "r1",
        label: t("行内批注与审阅", "Inline annotations"),
        values: { starter: false, pro: true, enterprise: true },
      },
      {
        id: "r2",
        label: t("团队文档空间", "Team workspaces"),
        values: {
          starter: false,
          pro: t("3 个空间", "3 workspaces"),
          enterprise: t("不限", "Unlimited"),
        },
      },
      {
        id: "r3",
        label: t("历史版本留存", "Version history"),
        values: {
          starter: t("7 天", "7d"),
          pro: t("90 天", "90d"),
          enterprise: t("不限", "Unlimited"),
        },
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
    renderThumbnail: (locale) => <ShortcutRecorderThumb locale={locale} />,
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
      title="docs-sync"
      sections={[
        {
          id: "sync",
          title: "Sync Policy",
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
    { id: "1", category: "approval" as const, title: "Approve Doc Sync Spec v3.4 rollout", timestamp: "Today 09:14", read: false },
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
  },
  {
    slug: "activity-feed",
    name: "Activity Feed",
    nameZh: "变更动态",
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
          action: "updated cursor page cap",
          target: "handbook-v3",
          timestamp: "09:14",
          changes: [{ field: "page_cap", before: "50", after: "100" }],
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
    { id: "1", columnId: "todo", code: "TN-219", title: "Add 90s offline reconnect alert debounce", priority: "medium" as const },
    { id: "2", columnId: "doing", code: "TN-214", title: "Refine mobile editor keyboard inset", priority: "high" as const },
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
        descriptionZh: "传入后自动追踪草稿变更，并在底部浮现毛玻璃浮层保存条。",
        descriptionEn: "Enables draft diff tracking with floating Overlay Glass save bar.",
      },
    ],
    renderDemo: (locale) => <PermissionMatrixDemo locale={locale} />,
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
      name: "Doc Sync Ingest Key",
      prefix: "tn_live_9f2a",
      secret: "tn_live_9f2a8c41e0b7d312f68a",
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
        { id: "starter", name: "Free", monthlyPrice: 0, yearlyPrice: 0, ctaLabel: "Start free", features: ["Core docs"] },
        { id: "pro", name: "Pro", monthlyPrice: 39, yearlyPrice: 29, featured: true, ctaLabel: "Upgrade", features: ["Team workspaces"] },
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
  },
];
