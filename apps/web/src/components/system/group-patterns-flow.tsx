import { ToneReasoningPanel, ToneToolCallCard } from "@registry/systems/brands/tone/modules/ai";
import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { ToneGlass, ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE, ToneFileIcon } from "@registry/systems/brands/tone/modules/icons";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
import { ToneSettingsSection } from "@registry/systems/brands/tone/modules/shells";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneApprovalCard } from "@registry/systems/brands/tone/modules/ui/approval-card";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCallout } from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneConfirmDialog } from "@registry/systems/brands/tone/modules/ui/confirm-dialog";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneField } from "@registry/systems/brands/tone/modules/ui/field";
import { ToneFloatingBar } from "@registry/systems/brands/tone/modules/ui/floating-bar";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import {
  TonePopover,
  TonePopoverBody,
  TonePopoverFooter,
} from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneThinkingShimmer } from "@registry/systems/brands/tone/modules/ui/thinking-shimmer";
import type { Locale } from "@tonenote/core";
import {
  Archive,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Globe,
  Link2,
  Plus,
  RotateCcw,
  Share2,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { AI_SITE_STATS } from "@/data/ai-site-stats.generated";
import { isChineseLocale } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

function guardImeEnter(e: React.KeyboardEvent<HTMLElement>): void {
  if (e.key === "Enter" && isImeComposing(e)) {
    e.preventDefault();
  }
}

/* ==========================================================================
 * 29 · Settings & Preferences (设置与偏好)
 * ========================================================================== */

function SettingsTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-patterns", locale);

  // Immediate-save preference toggles
  const [desktopNotify, setDesktopNotify] = React.useState(true);
  const [syncSystemTheme, setSyncSystemTheme] = React.useState(true);
  const [instantSavedAt, setInstantSavedAt] = React.useState<string | null>(null);
  const instantTimer = React.useRef<number | null>(null);

  // Explicit-save workspace profile fields
  const [committed, setCommitted] = React.useState({
    name: "Tone Studio",
    domain: "design.tonenote.dev",
    region: "ap-east",
  });
  const [draft, setDraft] = React.useState(committed);
  const [savingExplicit, setSavingExplicit] = React.useState(false);
  const [explicitReceipt, setExplicitReceipt] = React.useState<string | null>(null);
  const saveTimer = React.useRef<number | null>(null);

  // Progressive disclosure for rare/advanced workspace config
  const [advancedOpen, setAdvancedOpen] = React.useState(false);

  // Danger zone feedback
  const [workspaceSuspended, setWorkspaceSuspended] = React.useState(false);
  const [dangerNotice, setDangerNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    return () => {
      if (instantTimer.current) window.clearTimeout(instantTimer.current);
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, []);

  const dirtyCount =
    Number(draft.name !== committed.name) +
    Number(draft.domain !== committed.domain) +
    Number(draft.region !== committed.region);
  const isDirty = dirtyCount > 0;

  const emitInstantSaved = () => {
    if (instantTimer.current) window.clearTimeout(instantTimer.current);
    setInstantSavedAt(t("刚刚", "Just now"));
    instantTimer.current = window.setTimeout(() => setInstantSavedAt(null), 3200);
  };

  const handleSaveExplicit = () => {
    if (!isDirty || savingExplicit) return;
    setSavingExplicit(true);
    saveTimer.current = window.setTimeout(() => {
      setCommitted(draft);
      setSavingExplicit(false);
      setExplicitReceipt(t("刚刚", "Just now"));
    }, 650);
  };

  const handleDiscardExplicit = () => {
    setDraft(committed);
    setExplicitReceipt(null);
  };

  const handleSimulateEdit = () => {
    setDraft({
      ...committed,
      name: committed.name === "Tone Studio" ? "Tone Core Systems" : "Tone Studio",
      domain:
        committed.domain === "design.tonenote.dev" ? "tokens.tonenote.dev" : "design.tonenote.dev",
    });
  };

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-success-ink",
      value: "Auto-Save Cue",
      note: t("开关切换即刻自动保存", "Instant-save switch confirmation"),
      swatch: "var(--tone-success-ink)",
    },
    {
      token: "--tone-glass-floating-bg",
      value: "Dirty Floating Bar",
      note: t("未保存变更悬浮操作条", "Floating unsaved-changes action bar"),
      swatch: "var(--tone-glass-floating-bg)",
    },
    {
      token: "--tone-danger-border",
      value: "Danger Isolation",
      note: t("危险区用克制的细线隔开", "Restrained hairline for Danger Zone"),
      swatch: "var(--tone-danger-border)",
    },
    {
      token: "--tone-danger-soft",
      value: "Soft Danger Tint",
      note: t("危险区只铺一层淡警示底色", "Restrained danger surface tint"),
      swatch: "var(--tone-danger-soft)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneButton size="xs" variant="secondary" onClick={handleSimulateEdit}>
          {t("模拟编辑", "Simulate edit")}
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame
        id="settings-save-model"
        label={t("即时保存与表单提交", "Instant save & form commit")}
      >
        <div className="space-y-6">
          {/* Section 1: Immediate-save Switches (flat on stage well, zero card matryoshka) */}
          <ToneSettingsSection
            surface={false}
            title={t("偏好开关", "Preferences")}
            status={
              instantSavedAt ? (
                <ToneBadge tone="success" className="tone-tabular">
                  {t("已保存 · {instantSavedAt}", "Saved · {instantSavedAt}", { instantSavedAt })}
                </ToneBadge>
              ) : null
            }
          >
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("被提及或需审批时桌面通知", "Desktop alerts for mentions & approvals")}
                  </div>
                </div>
                <ToneSwitch
                  checked={desktopNotify}
                  onCheckedChange={(v) => {
                    setDesktopNotify(v);
                    emitInstantSaved();
                  }}
                  ariaLabel={t(
                    "被提及或需审批时桌面通知",
                    "Desktop alerts for mentions & approvals"
                  )}
                />
              </div>

              <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("跟随系统明暗外观", "Sync appearance with OS")}
                  </div>
                </div>
                <ToneSwitch
                  checked={syncSystemTheme}
                  onCheckedChange={(v) => {
                    setSyncSystemTheme(v);
                    emitInstantSaved();
                  }}
                  ariaLabel={t("跟随系统明暗外观", "Sync appearance with OS")}
                />
              </div>
            </div>
          </ToneSettingsSection>

          {/* Section 2: Explicit-save Configuration + Progressive Disclosure + Floating Glass Bar */}
          <ToneSettingsSection
            surface={false}
            bordered
            title={t("工作区资料", "Workspace profile")}
            status={
              !isDirty && explicitReceipt ? (
                <ToneBadge tone="success" className="tone-tabular">
                  {t("已更新 {explicitReceipt}", "Saved {explicitReceipt}", { explicitReceipt })}
                </ToneBadge>
              ) : null
            }
          >
            <div className="space-y-4">
              <ToneField label={t("工作区名称", "Workspace name")}>
                <ToneInput
                  value={draft.name}
                  locale={locale}
                  onKeyDown={guardImeEnter}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                />
              </ToneField>

              {/* Rare infrastructure settings folded cleanly by default (Progressive Disclosure) */}
              <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                <button
                  type="button"
                  aria-expanded={advancedOpen}
                  onClick={() => setAdvancedOpen((prev) => !prev)}
                  className="tone-focus tone-touch-target group flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] py-1 text-left"
                >
                  <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                    {t("域名与部署区域", "Domain & edge region")}
                  </span>
                  <ChevronDown
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className={[
                      "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
                      advancedOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                <ToneCollapse open={advancedOpen} innerClassName="pt-3">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <ToneField label={t("自定义文档域名", "Custom docs domain")}>
                      <ToneInput
                        value={draft.domain}
                        locale={locale}
                        leadingIcon={
                          <Globe size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        }
                        onKeyDown={guardImeEnter}
                        onChange={(e) => setDraft((d) => ({ ...d, domain: e.target.value }))}
                      />
                    </ToneField>

                    <ToneField label={t("部署区域", "Edge region")}>
                      <ToneSelect
                        value={draft.region}
                        onValueChange={(val) => setDraft((d) => ({ ...d, region: val }))}
                        locale={locale}
                        options={[
                          {
                            value: "ap-east",
                            label: t("亚太东部 · 香港 / 东京", "Asia Pacific · HK / Tokyo"),
                          },
                          {
                            value: "us-west",
                            label: t("北美西部 · 旧金山", "US West · San Francisco"),
                          },
                          {
                            value: "eu-central",
                            label: t("欧洲中部 · 法兰克福", "EU Central · Frankfurt"),
                          },
                        ]}
                      />
                    </ToneField>
                  </div>
                </ToneCollapse>
              </div>

              {/* Floating Glass Unsaved-Changes Bar */}
              <ToneFloatingBar
                open={isDirty}
                position="inline"
                count={dirtyCount}
                label={t("项未保存的变更", "unsaved changes")}
                locale={locale}
                className="w-full justify-between"
              >
                <ToneButton
                  size="xs"
                  variant="ghost"
                  disabled={savingExplicit}
                  onClick={handleDiscardExplicit}
                >
                  {t("放弃", "Discard")}
                </ToneButton>
                <ToneButton
                  size="xs"
                  variant="primary"
                  loading={savingExplicit}
                  onClick={handleSaveExplicit}
                >
                  {t("保存变更", "Save changes")}
                </ToneButton>
              </ToneFloatingBar>
            </div>
          </ToneSettingsSection>

          {/* Section 3: Restrained Danger Zone (same 12-col rhythm, subtle danger hairline) */}
          <ToneSettingsSection
            surface={false}
            bordered
            title={
              <span className="text-[var(--tone-danger-ink)]">{t("危险操作", "Danger zone")}</span>
            }
          >
            <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-surface)] px-4">
              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("转让工作区所有权", "Transfer workspace ownership")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("移交管理与账单权限", "Transfers admin & billing control")}
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setWorkspaceSuspended(false);
                    setDangerNotice(
                      t(
                        "已向 yan@tonenote.dev 发送身份验证邮件。",
                        "Verification email sent to yan@tonenote.dev."
                      )
                    );
                  }}
                >
                  {t("转让所有权", "Transfer ownership")}
                </ToneButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("停用并归档工作区", "Suspend workspace")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("停止 Webhook 与公开页面", "Disables webhooks & public docs")}
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="destructive"
                  disabled={workspaceSuspended}
                  onClick={() => {
                    setWorkspaceSuspended(true);
                    setDangerNotice(
                      t(
                        "已暂停 Tone Studio 的公开访问与 Webhook 推送。",
                        "Tone Studio public access and webhooks are paused."
                      )
                    );
                  }}
                >
                  {workspaceSuspended
                    ? t("已停用", "Suspended")
                    : t("停用工作区", "Suspend workspace")}
                </ToneButton>
              </div>

              {dangerNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]"
                >
                  <span>{dangerNotice}</span>
                  <div className="flex items-center gap-1.5">
                    {workspaceSuspended && (
                      <ToneButton
                        size="xs"
                        variant="ghost"
                        onClick={() => {
                          setWorkspaceSuspended(false);
                          setDangerNotice(null);
                        }}
                      >
                        {t("恢复访问", "Restore access")}
                      </ToneButton>
                    )}
                    <button
                      type="button"
                      onClick={() => setDangerNotice(null)}
                      aria-label={t("关闭提示", "Dismiss")}
                      className="tone-focus tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </ToneSettingsSection>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-10 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 30 · Undo & Destructive Confirmation (撤销与破坏性确认)
 * ========================================================================== */

const WORKSPACE_TARGET_NAME = "tonenote-prod";

function UndoDestructiveTopic({
  locale,
  embedded = false,
}: {
  locale: Locale;
  embedded?: boolean;
}) {
  const t = useLocaleCopy("system-patterns", locale);

  // Tier 1: Reversible Archive -> Instant + Undo bar (no modal!)
  const [archived, setArchived] = React.useState(false);
  const [undoSeconds, setUndoSeconds] = React.useState(0);
  const undoInterval = React.useRef<number | null>(null);

  // Tier 2: Single-item irreversible -> ConfirmDialog (Cancel focused first)
  const [draftDeleted, setDraftDeleted] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  // Tier 3: Workspace-wide destruction -> Typed Name OR Slide-to-Confirm
  const [unlockMode, setUnlockMode] = React.useState<"type" | "slide">("type");
  const [typedName, setTypedName] = React.useState("");
  const [destroyed, setDestroyed] = React.useState(false);

  React.useEffect(() => {
    return () => {
      if (undoInterval.current) window.clearInterval(undoInterval.current);
    };
  }, []);

  const handleArchiveNow = () => {
    if (undoInterval.current) window.clearInterval(undoInterval.current);
    setArchived(true);
    setUndoSeconds(8);
    undoInterval.current = window.setInterval(() => {
      setUndoSeconds((s) => {
        if (s <= 1) {
          if (undoInterval.current) window.clearInterval(undoInterval.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const handleUndoArchive = () => {
    if (undoInterval.current) window.clearInterval(undoInterval.current);
    setArchived(false);
    setUndoSeconds(0);
  };

  const handleResetAll = () => {
    handleUndoArchive();
    setDraftDeleted(false);
    setConfirmOpen(false);
    setTypedName("");
    setDestroyed(false);
  };

  const exactMatch = typedName.trim() === WORKSPACE_TARGET_NAME;
  const hasInteracted = archived || draftDeleted || destroyed || typedName.length > 0;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "Tier 1 · Reversible",
      value: "Instant + Undo Bar",
      note: t("可撤销操作直接执行，并提供撤销入口", "Immediate execution with Undo"),
    },
    {
      token: "Tier 2 · Single Delete",
      value: "ToneConfirmDialog",
      note: t("默认聚焦取消，明确危险动词", "Cancel focused first, clear verb"),
      swatch: "var(--tone-danger)",
    },
    {
      token: "Tier 3 · Global Destroy",
      value: "Exact Match / Slide",
      note: t("输入精确名称或滑动确认", "Typed exact name or ToneSlideToConfirm"),
      swatch: "var(--tone-danger-solid)",
    },
    {
      token: "role='alertdialog'",
      value: "ARIA Modal",
      note: t("高危确认声明 alertdialog 语义", "Semantic alertdialog for danger prompts"),
    },
  ];

  return (
    <div
      id={embedded ? "undo-destructive-tiers" : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
          : "min-w-0 space-y-5"
      }
    >
      <SystemStageFrame
        id={embedded ? "undo-destructive-tiers-stage" : "undo-destructive-tiers"}
        label={embedded ? t("可撤销与破坏性分级", "Undo & destructive tiers") : undefined}
        tocLabel={t("可撤销与破坏性分级", "Undo & destructive tiers")}
        actions={
          hasInteracted ? (
            <ToneButton size="xs" variant="ghost" onClick={handleResetAll}>
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("重新开始", "Start over")}</span>
            </ToneButton>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {/* Tier 1: Low-risk Reversible -> Immediate + Undo Bar */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("可以撤销的操作", "Reversible actions")}
            </div>

            {!archived ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("Q4 设计评审纪要", "Q4 Design Review Notes")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("林溪 · 2 小时前更新", "Lin Xi · Updated 2h ago")}
                  </div>
                </div>
                <ToneButton size="xs" variant="secondary" onClick={handleArchiveNow}>
                  <Archive size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("移出并归档", "Archive")}</span>
                </ToneButton>
              </div>
            ) : (
              <ToneGlass
                tier="floating"
                rounded="lg"
                className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  <CheckCircle2
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-success)]"
                  />
                  <span className="truncate">
                    {t("已归档「Q4 设计评审纪要」", 'Archived "Q4 Design Review Notes"')}
                  </span>
                  {undoSeconds > 0 && (
                    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      ({undoSeconds}s)
                    </span>
                  )}
                </div>
                <ToneButton size="xs" variant="primary" onClick={handleUndoArchive}>
                  <Undo2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("撤销归档", "Undo")}</span>
                </ToneButton>
              </ToneGlass>
            )}
          </div>

          {/* Tier 2: Medium-risk Single-Item Irreversible -> ConfirmDialog */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("永久删除单项", "Permanent single delete")}
            </div>

            {!draftDeleted ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("旧版变量迁移草稿", "Legacy Token Migration Draft")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("含 14 条评论 · 3 天前", "14 comments · 3d ago")}
                  </div>
                </div>
                <ToneButton size="xs" variant="destructive" onClick={() => setConfirmOpen(true)}>
                  <Trash2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("彻底删除草稿", "Delete draft")}</span>
                </ToneButton>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("草稿已永久删除", "Draft permanently deleted")}</span>
                <ToneButton size="xs" variant="ghost" onClick={() => setDraftDeleted(false)}>
                  {t("重置", "Reset")}
                </ToneButton>
              </div>
            )}
          </div>

          {/* Tier 3: High-risk Global Destruction -> Exact Name OR Slide-to-Confirm */}
          <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("删除工作区", "Destroy workspace")}
              </span>
              <ToneSegmentedControl
                size="sm"
                value={unlockMode}
                onChange={(v) => {
                  setUnlockMode(v);
                  setDestroyed(false);
                }}
                options={[
                  { value: "type", label: t("输入名称", "Type name") },
                  {
                    value: "slide",
                    label: t("滑动确认", "Slide gesture"),
                  },
                ]}
              />
            </div>

            {!destroyed ? (
              unlockMode === "type" ? (
                <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    <span>
                      {t(
                        "输入 {WORKSPACE_TARGET_NAME} 以确认删除",
                        "Type {WORKSPACE_TARGET_NAME} to confirm",
                        { WORKSPACE_TARGET_NAME }
                      )}
                    </span>
                    {exactMatch ? (
                      <span className="font-medium text-[var(--tone-success-ink)]">
                        {t("名称已匹配", "Matched")}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="min-w-0 flex-1">
                      <ToneInput
                        value={typedName}
                        locale={locale}
                        placeholder={WORKSPACE_TARGET_NAME}
                        aria-label={t(
                          "输入 {WORKSPACE_TARGET_NAME} 以确认删除",
                          "Type {WORKSPACE_TARGET_NAME} to confirm",
                          { WORKSPACE_TARGET_NAME }
                        )}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            if (isImeComposing(e)) {
                              e.preventDefault();
                              return;
                            }
                            if (exactMatch) {
                              e.preventDefault();
                              setDestroyed(true);
                            }
                          }
                        }}
                        onChange={(e) => setTypedName(e.target.value)}
                      />
                    </div>
                    <ToneButton
                      variant="destructive"
                      size="sm"
                      disabled={!exactMatch}
                      onClick={() => setDestroyed(true)}
                      className="shrink-0"
                    >
                      <Trash2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("删除工作区", "Destroy workspace")}</span>
                    </ToneButton>
                  </div>
                </div>
              ) : (
                <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                  <ToneSlideToConfirm
                    fill
                    size="md"
                    label={t(
                      "右滑确认删除 {WORKSPACE_TARGET_NAME}",
                      "Slide to destroy {WORKSPACE_TARGET_NAME}",
                      { WORKSPACE_TARGET_NAME }
                    )}
                    successLabel={t("已确认删除", "Destruction confirmed")}
                    onConfirm={() => {
                      setDestroyed(true);
                    }}
                  />
                </div>
              )
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-danger-ink)]">
                <span className="font-medium">
                  {t(
                    "工作区 {WORKSPACE_TARGET_NAME} 已开始删除",
                    "Workspace {WORKSPACE_TARGET_NAME} queued for permanent deletion",
                    { WORKSPACE_TARGET_NAME }
                  )}
                </span>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setDestroyed(false);
                    setTypedName("");
                  }}
                >
                  {t("重置", "Reset")}
                </ToneButton>
              </div>
            )}
          </div>
        </div>
      </SystemStageFrame>

      {/* Real ToneConfirmDialog for Tier 2 */}
      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          setDraftDeleted(true);
        }}
        destructive
        locale={locale}
        title={t("永久删除「旧版变量迁移草稿」？", 'Delete "Legacy Token Migration Draft"?')}
        message={t(
          "删除后该草稿及关联评论将无法恢复。",
          "This draft and its comments cannot be recovered."
        )}
        cancelLabel={t("取消", "Cancel")}
        confirmLabel={t("彻底删除草稿", "Delete draft")}
      />

      {!embedded ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * 31 · Onboarding & Empty States (引导与空状态)
 * ========================================================================== */

type OnboardingStage = "empty" | "first-item" | "populated";

function OnboardingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-patterns", locale);
  const [stage, setStage] = React.useState<OnboardingStage>("empty");
  const [tipDismissed, setTipDismissed] = React.useState(false);

  const stageItems =
    stage === "empty"
      ? []
      : stage === "first-item"
        ? [
            {
              id: "spec-1",
              name: "tokens-v1.md",
              statusZh: "草稿",
              statusEn: "Draft",
              updatedZh: "刚刚创建",
              updatedEn: "Just created",
            },
          ]
        : [
            {
              id: "spec-1",
              name: "tokens-v1.md",
              statusZh: "已发布",
              statusEn: "Published",
              updatedZh: "2 分钟前",
              updatedEn: "2m ago",
            },
            {
              id: "spec-2",
              name: "glass-surfaces.md",
              statusZh: "评审中",
              statusEn: "In Review",
              updatedZh: "14 分钟前",
              updatedEn: "14m ago",
            },
            {
              id: "spec-3",
              name: "motion-springs.md",
              statusZh: "已发布",
              statusEn: "Published",
              updatedZh: "1 小时前",
              updatedEn: "1h ago",
            },
          ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "Stage 1 · Empty",
      value: "Icon + 1 Line + 1 CTA",
      note: t("1.5px 单色图标 + 一句说明 + 单个主按钮", "1.5px icon + 1 fact + 1 primary CTA"),
    },
    {
      token: "Stage 2 · Disclosure",
      value: "ToneCallout (info)",
      note: t("有了第一条内容再展示进阶提示", "Reveal next steps after 1st item"),
    },
    {
      token: "Stage 3 · Populated",
      value: "Dismissible Tip",
      note: t("轻提示随时可关，不遮挡列表", "Non-blocking, dismissible shortcut hint"),
    },
    {
      token: "--tone-bg-subtle",
      value: "Calm Ground",
      note: t("空状态保持安静的暖中性底色", "Warm neutral inset for empty containers"),
      swatch: "var(--tone-bg-subtle)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSegmentedControl
          size="sm"
          value={stage}
          onChange={(v) => {
            setStage(v);
            if (v === "populated") setTipDismissed(false);
          }}
          options={[
            {
              value: "empty",
              label: t("空状态", "Empty"),
            },
            {
              value: "first-item",
              label: t("首份文档", "First doc"),
            },
            {
              value: "populated",
              label: t("常用态", "Populated"),
            },
          ]}
        />
        {stage === "populated" && tipDismissed && (
          <ToneButton size="xs" variant="ghost" onClick={() => setTipDismissed(false)}>
            {t("恢复轻提示", "Show tip")}
          </ToneButton>
        )}
      </SystemControlBar>

      <SystemStageFrame
        id="onboarding-progression"
        label={t("渐进式引导与空态", "Progressive onboarding")}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {/* Workspace Panel Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("Tone UI · 规范文档库", "Tone UI · Spec Library")}
              </span>
              {stageItems.length > 0 && (
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("{length} 份文档", "{length} docs", { length: stageItems.length })}
                </span>
              )}
            </div>
            {stage !== "empty" && (
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() => setStage(stage === "first-item" ? "populated" : "empty")}
              >
                {stage === "first-item" ? (
                  <>
                    <Plus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("再添两份", "Add two more")}</span>
                  </>
                ) : (
                  <>
                    <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("清空文档", "Clear docs")}</span>
                  </>
                )}
              </ToneButton>
            )}
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            {stage === "empty" ? (
              <ToneEmptyState
                icon={<FileText size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
                title={t("还没有设计规范", "No design specs yet")}
                action={
                  <ToneButton size="sm" variant="primary" onClick={() => setStage("first-item")}>
                    <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("新建第一份规范", "Create first spec")}</span>
                  </ToneButton>
                }
              />
            ) : (
              <>
                {/* Populated workspace dismissible tip (Stage 3) */}
                {stage === "populated" && !tipDismissed && (
                  <ToneAlert
                    tone="info"
                    dismissible
                    locale={locale}
                    onDismiss={() => setTipDismissed(true)}
                    title={t("快捷跳转", "Quick jump")}
                  >
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>{t("随时按", "Press")}</span>
                      <ToneKbd>⌘K</ToneKbd>
                      <span>
                        {t(
                          "可在全部文档与变量间快速切换。",
                          "to jump between docs and tokens fast."
                        )}
                      </span>
                    </span>
                  </ToneAlert>
                )}

                {/* Document Rows (flat on solid card surface, zero nested subtle box) */}
                <div className="divide-y divide-[var(--tone-border-subtle)]">
                  {stageItems.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <ToneFileIcon
                          fileName={doc.name}
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {doc.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t(doc.updatedZh, doc.updatedEn)}
                        </span>
                        <ToneBadge tone={doc.statusEn === "Published" ? "success" : "neutral"}>
                          {t(doc.statusZh, doc.statusEn)}
                        </ToneBadge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stage 2 Progressive Disclosure Contextual Callout */}
                {stage === "first-item" && (
                  <ToneCallout
                    tone="info"
                    collapsible
                    defaultOpen
                    locale={locale}
                    title={t("下一步：同步 Figma 变量", "Next: sync Figma variables")}
                    action={
                      <ToneButton
                        size="xs"
                        variant="secondary"
                        onClick={() => setStage("populated")}
                      >
                        {t("同步并继续", "Sync & continue")}
                      </ToneButton>
                    }
                  >
                    {t(
                      "把本地颜色与间距变量推送到团队的 Figma 变量库。",
                      "Push your color and spacing tokens directly to your team's Figma library."
                    )}
                  </ToneCallout>
                )}
              </>
            )}
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 32 · Collaboration, Sharing & Files (协作、分享与文件)
 * ========================================================================== */

type MemberRole = "viewer" | "editor" | "admin";

interface CollaboratorMember {
  id: string;
  nameZh: string;
  nameEn: string;
  email: string;
  status: "online" | "busy" | "away";
  role: MemberRole;
}

const INITIAL_MEMBERS: readonly CollaboratorMember[] = [
  {
    id: "m-1",
    nameZh: "沈砚",
    nameEn: "Shen Yan",
    email: "yan@tonenote.dev",
    status: "online",
    role: "admin",
  },
  {
    id: "m-2",
    nameZh: "林溪",
    nameEn: "Lin Xi",
    email: "lin@tonenote.dev",
    status: "online",
    role: "editor",
  },
  {
    id: "m-3",
    nameZh: "陈舟",
    nameEn: "Chen Zhou",
    email: "zhou@tonenote.dev",
    status: "away",
    role: "viewer",
  },
];

function CollaborationTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-patterns", locale);
  const [members, setMembers] = React.useState<CollaboratorMember[]>(() => [...INITIAL_MEMBERS]);
  const [linkAccess, setLinkAccess] = React.useState<"viewer" | "editor">("viewer");
  const [shareOpen, setShareOpen] = React.useState(false);
  const [roleReceipt, setRoleReceipt] = React.useState<string | null>(null);

  // File export / upload card state
  const [fileState, setFileState] = React.useState<"exporting" | "ready">("ready");
  const [filePct, setFilePct] = React.useState(100);
  const [downloadCount, setDownloadCount] = React.useState(0);
  const fileTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (fileTimer.current) window.clearInterval(fileTimer.current);
    };
  }, []);

  const roleOptions = [
    { value: "viewer", label: t("查看", "Viewer") },
    { value: "editor", label: t("编辑", "Editor") },
    { value: "admin", label: t("管理", "Admin") },
  ];

  const handleRoleChange = (id: string, nextRole: MemberRole) => {
    const target = members.find((m) => m.id === id);
    if (!target) return;
    const adminCount = members.filter((m) => m.role === "admin").length;
    if (target.role === "admin" && nextRole !== "admin" && adminCount <= 1) {
      setRoleReceipt(t("至少保留一位工作区管理员", "Keep at least one workspace admin"));
      return;
    }
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: nextRole } : m)));
    const roleLabel = roleOptions.find((r) => r.value === nextRole)?.label ?? nextRole;
    const targetName = t(target.nameZh, target.nameEn);
    setRoleReceipt(
      t("已将 {nameZh} 的权限更新为「{roleLabel}」", "Updated {nameEn} to {roleLabel}", {
        nameZh: targetName,
        nameEn: targetName,
        roleLabel,
      })
    );
  };

  const startExportJob = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setFileState("exporting");
    setFilePct(12);
    fileTimer.current = window.setInterval(() => {
      setFilePct((p) => {
        if (p >= 100) {
          if (fileTimer.current) window.clearInterval(fileTimer.current);
          setFileState("ready");
          return 100;
        }
        return Math.min(100, p + 16);
      });
    }, 240);
  };

  const cancelExportJob = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setFileState("ready");
    setFilePct(100);
  };

  const shareUrl = `https://tonenote.dev/s/v1-tokens?access=${linkAccess}`;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-success (online)",
      value: "Active Presence",
      note: t("在线状态点配文字标签", "Presence dot paired with label"),
      swatch: "var(--tone-success)",
    },
    {
      token: "--tone-warning (away)",
      value: "Idle Presence",
      note: t("离开/空闲状态", "Away / idle collaborator indicator"),
      swatch: "var(--tone-warning)",
    },
    {
      token: "TonePopover (floating)",
      value: "Share Overlay",
      note: t("浮层玻璃分享面板与链接复制", "Floating share popover + copy action"),
    },
    {
      token: "ToneProgress / Ring",
      value: "File Transfer",
      note: t("文件导出进度与完成状态卡", "File export progress & ready card"),
    },
  ];

  const onlineCount = members.filter((m) => m.status === "online").length;
  const awayCount = members.length - onlineCount;

  const resetCollaboration = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setMembers([...INITIAL_MEMBERS]);
    setLinkAccess("viewer");
    setShareOpen(false);
    setRoleReceipt(null);
    setFileState("ready");
    setFilePct(100);
    setDownloadCount(0);
  };

  const isCollabDirty =
    Boolean(roleReceipt) ||
    linkAccess !== "viewer" ||
    fileState !== "ready" ||
    downloadCount > 0 ||
    members.some((m, idx) => m.role !== INITIAL_MEMBERS[idx]?.role);

  return (
    <div className="min-w-0 space-y-5">
      <SystemStageFrame
        id="collaboration-workspace"
        label={t("多人在线与权限协作", "Presence & role collaboration")}
        actions={
          roleReceipt || isCollabDirty ? (
            <div className="flex flex-wrap items-center gap-2">
              {roleReceipt ? <ToneBadge tone="neutral">{roleReceipt}</ToneBadge> : null}
              {isCollabDirty ? (
                <ToneButton size="xs" variant="ghost" onClick={resetCollaboration}>
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("恢复初始状态", "Reset")}</span>
                </ToneButton>
              ) : null}
            </div>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {/* Top Collaboration Bar: Document + Stacked Presence Avatars + Share Popover */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  tone-v1-tokens.fig
                </span>
                <ToneBadge tone="success">{t("实时同步", "Live")}</ToneBadge>
              </div>
              <div className="tone-tabular mt-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t(
                  "{onlineCount} 人正在查看 · {awayCount} 人离开",
                  "{onlineCount} editing now · {awayCount} away",
                  { onlineCount, awayCount }
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Stacked collaborator avatars with presence dots */}
              <div className="flex items-center -space-x-1.5">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-full ring-2 ring-[var(--tone-bg-surface)]"
                    title={(() => {
                      const memberName = t(m.nameZh, m.nameEn);
                      return t("{nameZh}（{v1}）", "{nameEn} ({v1})", {
                        nameZh: memberName,
                        nameEn: memberName,
                        v1: m.status === "online" ? t("在线", "Online") : t("离开", "Away"),
                      });
                    })()}
                  >
                    <ToneAvatar name={t(m.nameZh, m.nameEn)} size="sm" status={m.status} />
                  </div>
                ))}
              </div>

              {/* Share Popover with Role + Copy Link */}
              <TonePopover
                open={shareOpen}
                onOpenChange={setShareOpen}
                align="end"
                locale={locale}
                title={t("分享链接与权限", "Share link & access")}
                trigger={
                  <ToneButton size="sm" variant="primary">
                    <Share2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("分享", "Share")}</span>
                  </ToneButton>
                }
              >
                <TonePopoverBody className="w-[min(300px,calc(100vw-3rem))] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {t("拿到链接的人默认权限", "Anyone with link")}
                    </span>
                    <div className="w-24">
                      <ToneSelect
                        size="sm"
                        value={linkAccess}
                        onValueChange={(v) => setLinkAccess(v as "viewer" | "editor")}
                        locale={locale}
                        options={[
                          {
                            value: "viewer",
                            label: t("仅查看", "Viewer"),
                          },
                          {
                            value: "editor",
                            label: t("可编辑", "Editor"),
                          },
                        ]}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                    <Link2
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-faint)]"
                    />
                    <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {shareUrl}
                    </span>
                  </div>
                </TonePopoverBody>
                <TonePopoverFooter>
                  <ToneCopyButton
                    value={shareUrl}
                    size="xs"
                    variant="secondary"
                    locale={locale}
                    label={t("复制分享链接", "Copy link")}
                    copiedLabel={t("已复制", "Copied")}
                  />
                </TonePopoverFooter>
              </TonePopover>
            </div>
          </div>

          {/* Bottom Grid: Member Permissions Matrix + File Export Status Card */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Role Selector List */}
            <div className="min-w-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
              <div className="mb-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("成员权限管理", "Member Roles")}
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)]">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ToneAvatar name={t(m.nameZh, m.nameEn)} size="sm" status={m.status} />
                      <div className="min-w-0">
                        <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t(m.nameZh, m.nameEn)}
                        </div>
                        <div className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {m.email}
                        </div>
                      </div>
                    </div>

                    <div className="w-24 shrink-0">
                      <ToneSelect
                        size="sm"
                        value={m.role}
                        locale={locale}
                        onValueChange={(v) => handleRoleChange(m.id, v as MemberRole)}
                        options={roleOptions}
                        ariaLabel={t("{name} 权限", "{name} role", {
                          name: t(m.nameZh, m.nameEn),
                        })}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* File Export / Ready-to-Download Status Card (flat, no nested box or boxed icon) */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("文件导出", "File export")}
                </span>
                <ToneBadge tone={fileState === "ready" ? "success" : "info"}>
                  {fileState === "ready" ? t("可下载", "Ready") : t("打包中", "Exporting")}
                </ToneBadge>
              </div>

              <div className="space-y-3 border-y border-[var(--tone-border-subtle)] py-3">
                <div className="flex items-center gap-3">
                  {fileState === "exporting" ? (
                    <ToneProgressRing
                      value={filePct}
                      size="sm"
                      tone="accent"
                      showValue
                      locale={locale}
                    />
                  ) : (
                    <ToneFileIcon
                      fileName="tone-brand-kit-v1.zip"
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("Tone 品牌与 Token 资源包", "Tone Brand & Token Kit")}
                    </div>
                    <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {fileState === "exporting"
                        ? t("正在生成跨端资源包…", "Packaging cross-platform assets…")
                        : "ZIP · 4.8 MB · SVG / DTCG / SwiftUI"}
                    </div>
                  </div>
                </div>

                {fileState === "exporting" ? (
                  <ToneProgress value={filePct} tone="accent" size="sm" />
                ) : downloadCount > 0 ? (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]"
                  >
                    <CheckCircle2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>
                      {t(
                        "已开始下载（第 {downloadCount} 次）",
                        "Download started (×{downloadCount})",
                        {
                          downloadCount,
                        }
                      )}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {fileState === "exporting" ? (
                  <ToneButton size="xs" variant="secondary" onClick={cancelExportJob}>
                    {t("取消导出", "Cancel")}
                  </ToneButton>
                ) : (
                  <>
                    <ToneButton size="xs" variant="ghost" onClick={startExportJob}>
                      <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("重新打包", "Rebuild")}</span>
                    </ToneButton>
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => setDownloadCount((c) => c + 1)}
                    >
                      <Download size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("下载归档", "Download")}</span>
                    </ToneButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 33 · Generative AI Experience (生成式 AI 体验)
 * ========================================================================== */

type AiStreamPhase = "thinking" | "tool" | "streaming" | "approval";
type GenUiSpecTab = "protocol" | "hitl-webmcp" | "ecosystem";

const FULL_STREAM_ZH =
  "审计发现深色模式下 --tone-ai-ink 对比度为 4.2:1，略低于 WCAG AA (4.5:1)。建议仅将暗色墨迹校准至 #b1a9ff，保持零霓虹克制紫靛色相。";
const FULL_STREAM_EN =
  "Audit found dark-mode --tone-ai-ink at 4.2:1, slightly below WCAG AA (4.5:1). Proposing a calibrated shift to #b1a9ff while preserving calm indigo restraint.";

const DIFF_LINES = [
  { kind: "ctx" as const, text: ".dark {" },
  { kind: "del" as const, text: "  --tone-ai-ink: #8f82c4; /* 4.2:1 */" },
  { kind: "add" as const, text: "  --tone-ai-ink: #b1a9ff; /* AA+ */" },
  { kind: "ctx" as const, text: "}" },
] as const;

function GenerativeAiTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-patterns", locale);
  const [phase, setPhase] = React.useState<AiStreamPhase>("approval");
  const [streamLen, setStreamLen] = React.useState(999);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [reasoningOpen, setReasoningOpen] = React.useState(false);
  const [genUiTab, setGenUiTab] = React.useState<GenUiSpecTab>("protocol");
  const [promptInput, setPromptInput] = React.useState("");
  const [submittedPrompt, setSubmittedPrompt] = React.useState<string | null>(null);
  const timersRef = React.useRef<number[]>([]);

  const fullText = t(FULL_STREAM_ZH, FULL_STREAM_EN);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleReplay = () => {
    clearTimers();
    setApprovalStatus("pending");
    setPhase("thinking");
    setReasoningOpen(true);
    setStreamLen(0);

    const t1 = window.setTimeout(() => {
      setPhase("tool");
      setReasoningOpen(false);
    }, 1050);

    const t2 = window.setTimeout(() => {
      setPhase("streaming");
      let count = 0;
      const step = () => {
        count += isChineseLocale(locale) ? 5 : 9;
        setStreamLen(count);
        if (count < fullText.length) {
          const nextId = window.setTimeout(step, 42);
          timersRef.current.push(nextId);
        } else {
          const doneId = window.setTimeout(() => setPhase("approval"), 240);
          timersRef.current.push(doneId);
        }
      };
      step();
    }, 2050);

    timersRef.current.push(t1, t2);
  };

  const visibleSummary =
    phase === "thinking" || phase === "tool" ? "" : fullText.slice(0, streamLen);

  const phaseText =
    phase === "thinking"
      ? t("正在思考…", "Thinking…")
      : phase === "tool"
        ? t("正在检查…", "Checking…")
        : phase === "streaming"
          ? t("正在整理结论…", "Writing summary…")
          : approvalStatus === "approved"
            ? t("已批准", "Approved")
            : approvalStatus === "rejected"
              ? t("已拒绝", "Rejected")
              : t("等你确认改动", "Waiting for your approval");

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-ai",
      value: "#5b5bd6 / #6262d5",
      note: t("克制紫靛 AI 语义色", "Calm semantic indigo for AI"),
      swatch: "var(--tone-ai)",
    },
    {
      token: "--tone-ai-soft / border",
      value: "Tinted Surface",
      note: t("AI 徽标与推理块底色", "Subtle AI badges & reasoning chrome"),
      swatch: "var(--tone-ai-soft)",
    },
    {
      token: "ToneReasoningPanel",
      value: "Collapsible + Shimmer",
      note: t("可折叠的思考过程与耗时", "Collapsible thinking trace with duration"),
    },
    {
      token: "ToneApprovalCard",
      value: "Human-in-the-Loop",
      note: t("高风险改动前先做 Diff 确认", "Structured Diff approval gate"),
    },
    {
      token: "@tone-ui/json-render",
      value: `${AI_SITE_STATS.reactCatalogCount} Comps · GenUI 2.0`,
      note: t(
        "受约束 Flat Element Map + OpenUI / AG-UI / A2UI / 8 渠道",
        "Constrained Flat Element Map + OpenUI / AG-UI / A2UI / 8 channels"
      ),
    },
    {
      token: "/r/tone/guides/genui.md",
      value: "L2 GenUI Guide",
      note: t(
        "紧凑目录 Prompt、模块化安装与安全护栏速查",
        "Compact prompt budget, modular registry & guardrails"
      ),
    },
  ];

  const genUiSpecPanels: Record<
    GenUiSpecTab,
    {
      badge: string;
      items: ReadonlyArray<{ title: string; spec: string; detail: string }>;
      contractCmd: string;
    }
  > = {
    protocol: {
      badge: t("59 组件白名单 · RFC 6902 JSONL", "59-Comp Allowlist · RFC 6902 JSONL"),
      items: [
        {
          title: t("紧凑目录与分组 Prompt", "Compact Grouped Prompt"),
          spec: "toneCatalog.prompt({ includeGroups })",
          detail: t(
            "8 大分组 59 组件单一真源；Core 26 组件仅 ~2.2K tokens，比完整 JSON Schema 省 ~68%。",
            "59 components across 8 groups from one source; Core-26 prompts take ~2.2K tokens (~68% smaller than full JSON Schema)."
          ),
        },
        {
          title: t("流式防闪烁与自愈", "Anti-Flicker & Self-Healing"),
          spec: "lastValidChildren · createToneRepairStream",
          detail: t(
            "单节点错误边界隔离并保留最近合法子树，遇截断或非法字段自动增量修补，不闪白屏。",
            "Per-node error boundaries keep last valid children while repair streams patch malformed chunks without blank flashes."
          ),
        },
        {
          title: t("用户输入防覆写", "User-Input Preservation"),
          spec: "dirtyPaths · resetDirtyPaths()",
          detail: t(
            "用户已编辑的表单路径记入 dirtyPaths，后续流式状态补丁自动跳过该分支，直至显式重置。",
            "Paths modified by users are tracked in dirtyPaths so incoming stream state patches never clobber in-progress input."
          ),
        },
        {
          title: t("安全硬拦截", "Zero-Trust Guardrails"),
          spec: "isForbiddenObjectKey · isSafeCatalogUrl",
          detail: t(
            "统一阻断 __proto__/constructor、javascript:/data: URL、inline on* 与模型可控正则 ReDoS。",
            "Blocks __proto__/constructor pollution, javascript:/data: URLs, inline on* handlers, and model-authored ReDoS patterns."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-core.json",
    },
    "hitl-webmcp": {
      badge: t("Fail-Closed 审批 · 100% 离线 DevTools", "Fail-Closed HITL · Offline DevTools"),
      items: [
        {
          title: t("对话内嵌 HITL 闭环", "In-Chat HITL Loop"),
          spec: "ToneGenUIMessage · present / prompt",
          detail: t(
            "present 展示卡片、prompt 收集表单并回传结构化回执。",
            "present renders cards; prompt collects structured receipts."
          ),
        },
        {
          title: t("高危动作强制人工审批", "Fail-Closed Destructive Gate"),
          spec: "risk: destructive · ticketOnlyApprovalGate",
          detail: t(
            "高危动作按 action + 参数绑定一次性审批票据，并发调用绝不静默放行。",
            "Destructive actions require a single-use approval ticket bound to action and params — zero silent auto-approval."
          ),
        },
        {
          title: t("W3C WebMCP 表面桥接", "W3C WebMCP Surface Bridge"),
          spec: "agent={toneAgent} · setField / validateForm",
          detail: t(
            "向浏览器 Agent 暴露结构化绑定字段、表单校验与动作清单，与人类操作共享同一状态源。",
            "Exposes bound fields, form validation, and declared actions to browser agents on the same state store as humans."
          ),
        },
        {
          title: t("100% 离线零遥测 DevTools", "100% Offline DevTools"),
          spec: "ToneGenUIDevtools · 0 CDN · 0 Telemetry",
          detail: t(
            "实时回放流式补丁、审查状态树与事件总线，零外部 CDN 与零 postinstall 遥测。",
            "Inspects live specs, stream patches, state trees, and event bus fully offline with zero CDN or postinstall scripts."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-devtools.json",
    },
    ecosystem: {
      badge: t("多协议互通 · 8 渠道 · 三端原生", "Multi-Protocol · 8 Channels · Native"),
      items: [
        {
          title: t("OpenUI 4 层零强依赖兼容", "OpenUI 4-Layer Compatibility"),
          spec: "createToneOpenUILibrary · fromOpenUIParseResult",
          detail: t(
            "3 行把 59 React 或 38 Vue SFC 注入 @openuidev/{react,vue}-lang，或零改 Prompt 迁移存量 OpenUI 应用。",
            "Inject 59 React or 38 Vue SFCs into @openuidev/{react,vue}-lang in 3 lines, or migrate ParseResult with zero prompt edits."
          ),
        },
        {
          title: t("AG-UI 零依赖 SSE 适配", "AG-UI Zero-Dep SSE"),
          spec: "createToneAgUiAdapter · STATE_DELTA",
          detail: t(
            "直连 LangGraph、CopilotKit、Mastra、ADK 事件流，内置工具参数前缀去重与断帧容错。",
            "Consumes LangGraph, CopilotKit, Mastra, and ADK SSE streams with tool-arg dedup and split-frame recovery."
          ),
        },
        {
          title: t("Google A2UI 1.0 双向桥", "Google A2UI 1.0 Bridge"),
          spec: "createToneA2UIAdapter · a2ui-catalog.json",
          detail: t(
            "支持多 Surface 隔离渲染（createSurface / updateComponents / updateDataModel）并回传标准 userAction。",
            "Multi-surface isolated rendering (createSurface / updateComponents / updateDataModel) with standard userAction output."
          ),
        },
        {
          title: t("8 路 IM/Email 与三端原生", "8 IM/Email Channels & Native"),
          spec: "createToneChannelEngine · Swift / Kotlin / MP",
          detail: t(
            "同一 ToneSpec 编译飞书/钉钉/企微/Slack/Discord/Teams/Telegram/Email 原地更新卡片及三端 59 原生组件。",
            "Compiles one ToneSpec to 8 IM/Email channels (zero-LLM in-place updates) plus 59-comp SwiftUI, Compose & Mini Program."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json",
    },
  };
  const activeGenUiPanel = genUiSpecPanels[genUiTab];

  const handleRunPrompt = () => {
    const trimmed = promptInput.trim();
    if (trimmed) {
      setSubmittedPrompt(trimmed);
      setPromptInput("");
    }
    handleReplay();
  };

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneBadge
          tone={
            phase === "approval" && approvalStatus === "approved"
              ? "success"
              : phase === "approval" && approvalStatus === "rejected"
                ? "neutral"
                : "ai"
          }
        >
          {phaseText}
        </ToneBadge>
        <ToneButton size="xs" variant="secondary" onClick={handleReplay}>
          <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          <span>{t("重播", "Replay")}</span>
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame
        id="generative-ai-stream"
        label={t("生成式 AI 流式与审阅", "Generative AI stream & review")}
      >
        <div className="space-y-3.5">
          {/* AI Prompt Input with CJK IME isComposing Protection */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="min-w-0 flex-1">
              <ToneInput
                value={promptInput}
                locale={locale}
                placeholder={t(
                  "输入审计指令，按 Enter 运行（支持中文输入法）…",
                  "Ask AI to audit a token, press Enter…"
                )}
                aria-label={t("AI 审计指令", "AI audit prompt")}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (isImeComposing(e)) return;
                    e.preventDefault();
                    handleRunPrompt();
                  }
                }}
              />
            </div>
            <ToneButton
              size="sm"
              variant="secondary"
              onClick={handleRunPrompt}
              className="shrink-0"
            >
              {t("运行审计", "Run audit")}
            </ToneButton>
          </div>

          {/* AI Trigger Header + Shimmer while Thinking */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {submittedPrompt ?? t("AI 对比度审计", "AI Contrast Audit")}
              </span>
              {phase === "thinking" && (
                <ToneThinkingShimmer
                  text={t("正在检查暗色模式 Token 对比度…", "Checking dark-mode WCAG contrast…")}
                />
              )}
            </div>
            <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("深色模式 · WCAG AA", "Dark mode · WCAG AA")}
            </span>
          </div>

          {/* 1. Collapsible Reasoning / Thinking Panel */}
          <ToneReasoningPanel
            status={phase === "thinking" ? "thinking" : "done"}
            durationSec={phase === "thinking" ? undefined : 1.4}
            open={reasoningOpen}
            onOpenChange={setReasoningOpen}
            locale={locale}
            steps={[
              t(
                "读取 registry/systems/brands/tone/tokens.css 暗色语义段",
                "Read dark-mode semantic block in registry/systems/brands/tone/tokens.css"
              ),
              t(
                "核算 --tone-ai-ink 在深色画布与卡片表面的对比度",
                "Compute --tone-ai-ink contrast over dark canvas and card surfaces"
              ),
              t(
                "仅提亮墨迹到 6.4:1，保持克制紫靛色相不变",
                "Lift lightness to 6.4:1 while locking calm indigo hue"
              ),
            ]}
          />

          {/* 2. Structured Tool Call Card (running -> success + expandable payload) */}
          {phase !== "thinking" && (
            <ToneToolCallCard
              kind="terminal"
              toolName="audit_token_contrast"
              title={t("校验暗色模式语义对比度", "Audit dark-mode semantic contrast")}
              status={phase === "tool" ? "running" : "success"}
              durationMs={phase === "tool" ? undefined : 340}
              command="npx @tonenote/cli audit registry/systems/brands/tone/tokens.css --mode dark"
              logs={
                phase === "tool"
                  ? ["[1/2] scanning semantic tokens..."]
                  : [
                      "[1/2] scanned 42 dark-mode pairs in 340ms",
                      "[2/2] 1 warning: --tone-ai-ink (4.2:1 < 4.5:1)",
                    ]
              }
              output={
                phase === "tool"
                  ? undefined
                  : {
                      token: "--tone-ai-ink",
                      current: "4.2:1",
                      proposed: "#b1a9ff (AA+)",
                    }
              }
              locale={locale}
            />
          )}

          {/* 3. Streaming Assistant Summary */}
          {visibleSummary && (
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              <span>{visibleSummary}</span>
              {phase === "streaming" && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-1.5 bg-[var(--tone-ai)] align-middle"
                />
              )}
            </div>
          )}

          {/* 4. Structured Diff Preview + Human-in-the-Loop Approval Card */}
          {phase === "approval" && (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-3.5 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>tokens.css · L794</span>
                  <span className="tone-tabular">−1 / +1</span>
                </div>
                <div
                  role="region"
                  aria-label={t("代码变更对比", "Code diff preview")}
                  className="tone-scrollbar overflow-x-auto p-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-6 whitespace-pre"
                >
                  {DIFF_LINES.map((line, i) => (
                    <div
                      key={`${line.kind}-${i}`}
                      className={
                        line.kind === "add"
                          ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 text-[var(--tone-success-ink)]"
                          : line.kind === "del"
                            ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 text-[var(--tone-danger-ink)]"
                            : "px-2 text-[var(--tone-ink-muted)]"
                      }
                    >
                      {line.kind === "add" ? "+ " : line.kind === "del" ? "− " : "  "}
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>

              <ToneApprovalCard
                title={t(
                  "应用暗色 --tone-ai-ink 对比度补丁",
                  "Apply dark-mode --tone-ai-ink contrast patch"
                )}
                riskLevel="medium"
                scope={["registry/systems/brands/tone/tokens.css", "WCAG AA+"]}
                parameters={[
                  { key: "token", value: "--tone-ai-ink" },
                  { key: "dark", value: "#8f82c4 → #b1a9ff" },
                ]}
                status={approvalStatus}
                locale={locale}
                approveLabel={t("批准写入", "Approve patch")}
                rejectLabel={t("拒绝变更", "Reject")}
                onApprove={() => setApprovalStatus("approved")}
                onReject={() => setApprovalStatus("rejected")}
              />
            </div>
          )}
        </div>
      </SystemStageFrame>

      <SystemStageFrame
        id="generative-ai-constrained-ui"
        label={t("受约束生成式 UI 规范", "Constrained GenUI architecture")}
        actions={
          <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
            <ToneSegmentedControl<GenUiSpecTab>
              ariaLabel={t("切换受约束生成式 UI 规范维度", "Switch constrained GenUI spec view")}
              size="sm"
              value={genUiTab}
              onChange={setGenUiTab}
              options={[
                {
                  value: "protocol",
                  label: t("协议与容错", "Protocol & Resilience"),
                },
                {
                  value: "hitl-webmcp",
                  label: t("HITL 与 WebMCP", "HITL & WebMCP"),
                },
                {
                  value: "ecosystem",
                  label: t("OpenUI · AG-UI · A2UI · 渠道", "OpenUI · AG-UI · A2UI · Channels"),
                },
              ]}
            />
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              {activeGenUiPanel.badge}
            </span>
            <a
              href="/r/tone/guides/genui.md"
              target="_blank"
              rel="noreferrer"
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>/r/tone/guides/genui.md</span>
            </a>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {activeGenUiPanel.items.map((item) => (
              <div
                key={item.title}
                className="flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
              >
                <div className="space-y-1.5">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {item.title}
                  </div>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    {item.detail}
                  </p>
                </div>
                <code className="block truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {item.spec}
                </code>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
            <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[length:calc(13px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
              {activeGenUiPanel.contractCmd}
            </code>
            <ToneCopyButton
              value={activeGenUiPanel.contractCmd}
              size="xs"
              variant="secondary"
              locale={locale}
              label={t("复制命令", "Copy")}
              copiedLabel={t("已复制", "Copied")}
            />
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Group Export Router
 * ========================================================================== */

export function PatternsFlowGroupTopic({
  slug,
  locale,
  embedded = false,
  children,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
  children?: React.ReactNode;
}): React.ReactElement | null {
  switch (slug) {
    case "settings":
      return <SettingsTopic locale={locale}>{children}</SettingsTopic>;
    case "onboarding":
      return <OnboardingTopic locale={locale} />;
    case "collaboration":
      return <CollaborationTopic locale={locale} />;
    case "generative-ai":
      return <GenerativeAiTopic locale={locale} />;
    case "undo-destructive":
      return <UndoDestructiveTopic locale={locale} embedded={embedded} />;
    default:
      return null;
  }
}
